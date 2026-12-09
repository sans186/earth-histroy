<script setup lang="ts">
/**
 * First-visit feature tour.
 *
 * The overlay owns its own lifecycle: the `earth.onboarded` marker, which
 * steps are reachable, the highlight and the focus trap. App only mounts it and
 * Settings asks it to replay, so no business component carries tour logic.
 *
 * Targets are agreed `[data-tour]` hooks. A step whose target is missing or
 * hidden (for example a control that only exists in a different layout) is
 * dropped instead of failing, which keeps the tour usable when the interface
 * changes around it.
 */
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import type { MessageKey } from '@/lib/i18n';
import { useUiStore } from '@/stores/ui';

const STORAGE_KEY = 'earth.onboarded';
const CARD_WIDTH = 360;
const CARD_GAP = 14;
const EDGE = 16;
/** Breathing room between the target and the highlight frame. */
const RING_PAD = 6;

type Placement = 'above' | 'below' | 'left';

interface TourStep {
  id: 'timeline' | 'layers' | 'search' | 'compare' | 'story';
  title: MessageKey;
  hint: MessageKey;
  selector: string;
  placement: Placement;
}

const STEPS: TourStep[] = [
  {
    id: 'timeline',
    title: 'onboarding.timeline.title',
    hint: 'onboarding.timeline.hint',
    selector: '[data-tour="timeline"]',
    placement: 'above',
  },
  {
    id: 'layers',
    title: 'onboarding.layers.title',
    hint: 'onboarding.layers.hint',
    selector: '[data-tour="layers"]',
    placement: 'below',
  },
  {
    id: 'search',
    title: 'onboarding.search.title',
    hint: 'onboarding.search.hint',
    selector: '[data-tour="search"]',
    placement: 'below',
  },
  {
    id: 'compare',
    title: 'onboarding.compare.title',
    hint: 'onboarding.compare.hint',
    selector: '[data-tour="people"]',
    placement: 'left',
  },
  {
    id: 'story',
    title: 'onboarding.story.title',
    hint: 'onboarding.story.hint',
    selector: '[data-tour="story"]',
    placement: 'below',
  },
];

const ui = useUiStore();

const active = ref(false);
const ready = ref(false);
const index = ref(0);
const available = ref<TourStep[]>([]);
const target = ref<HTMLElement | null>(null);
const rect = ref<DOMRect | null>(null);
const card = ref<HTMLElement | null>(null);
const cardHeight = ref(210);

let lastFocus: HTMLElement | null = null;
/** Guards async step changes so a late measurement cannot land on a new step. */
let stepToken = 0;
let disposed = false;
let startTimer: number | null = null;

const titleId = 'onboarding-title';
const hintId = 'onboarding-hint';

const step = computed(() => available.value[index.value] ?? null);
const total = computed(() => available.value.length);
const isLast = computed(() => index.value >= available.value.length - 1);

const ringStyle = computed(() => {
  const box = rect.value;
  if (!box) return {};
  return {
    top: `${box.top - RING_PAD}px`,
    left: `${box.left - RING_PAD}px`,
    width: `${box.width + RING_PAD * 2}px`,
    height: `${box.height + RING_PAD * 2}px`,
  };
});

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

const cardStyle = computed(() => {
  const box = rect.value;
  if (!box || typeof window === 'undefined') return {};
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const width = Math.min(CARD_WIDTH, vw - EDGE * 2);
  const height = cardHeight.value;
  const placement = step.value?.placement ?? 'below';

  let left = box.left + box.width / 2 - width / 2;
  let top: number;

  if (placement === 'left' && box.left - width - CARD_GAP >= EDGE) {
    left = box.left - width - CARD_GAP;
    top = box.top + 8;
  } else if (placement === 'above') {
    top = box.top - CARD_GAP - height;
    if (top < EDGE) top = box.top + box.height + CARD_GAP;
  } else {
    top = box.top + box.height + CARD_GAP;
    if (top + height > vh - EDGE) top = box.top - CARD_GAP - height;
  }

  left = clamp(left, EDGE, vw - width - EDGE);
  top = clamp(top, EDGE, vh - height - EDGE);

  return {
    left: `${Math.round(left)}px`,
    top: `${Math.round(top)}px`,
    width: `${Math.round(width)}px`,
    opacity: ready.value ? '1' : '0',
  };
});

function hasOnboarded(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function markOnboarded() {
  try {
    localStorage.setItem(STORAGE_KEY, '1');
  } catch {
    /* storage unavailable: the tour simply offers itself again next time */
  }
}

function isVisible(el: HTMLElement): boolean {
  const box = el.getBoundingClientRect();
  return (
    box.width > 0 &&
    box.height > 0 &&
    box.bottom > 0 &&
    box.right > 0 &&
    box.top < window.innerHeight &&
    box.left < window.innerWidth
  );
}

/** Keep only the steps whose target is mounted and on screen right now. */
function resolveSteps(): TourStep[] {
  return STEPS.filter((entry) => {
    const el = document.querySelector<HTMLElement>(entry.selector);
    return Boolean(el && isVisible(el));
  });
}

function focusables(root: HTMLElement): HTMLElement[] {
  return Array.from(
    root.querySelectorAll<HTMLElement>(
      'button:not([disabled]):not([tabindex="-1"]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((el) => el.getClientRects().length > 0);
}

/**
 * Keep Tab inside the card. Only the edges are intercepted, so the browser's
 * natural order still runs between Skip, Back and Next.
 */
function trapTab(event: KeyboardEvent) {
  const root = card.value;
  if (!root) return;
  const items = focusables(root);
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  const current = document.activeElement as HTMLElement | null;
  const inside = Boolean(current && root.contains(current));

  if (event.shiftKey) {
    if (!inside || current === first || current === root) {
      event.preventDefault();
      last.focus();
    }
  } else if (!inside || current === last) {
    event.preventDefault();
    first.focus();
  }
}

function onKeydown(event: KeyboardEvent) {
  if (!active.value) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    event.stopPropagation();
    skip();
    return;
  }
  if (event.key === 'Tab') {
    trapTab(event);
    event.stopPropagation();
    return;
  }
  // App binds arrows and "p" globally; the tour must not trigger them.
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight' || event.key.toLowerCase() === 'p') {
    event.stopPropagation();
  }
}

async function showStep(nextIndex: number, moveFocus = false) {
  const entry = available.value[nextIndex];
  if (!entry) {
    close();
    return;
  }

  const token = ++stepToken;
  const el = document.querySelector<HTMLElement>(entry.selector);
  if (!el || !isVisible(el)) {
    // The target vanished (route changed, panel folded, layout switched).
    // Drop that step and keep the reader on the same index.
    const remaining = available.value.filter((item) => item.id !== entry.id);
    if (!remaining.length) {
      close();
      return;
    }
    available.value = remaining;
    await showStep(Math.min(nextIndex, remaining.length - 1), moveFocus);
    return;
  }

  index.value = nextIndex;
  target.value = el;
  rect.value = el.getBoundingClientRect();

  await nextTick();
  if (token !== stepToken || disposed) return;
  cardHeight.value = card.value?.offsetHeight ?? cardHeight.value;
  ready.value = true;
  if (moveFocus) card.value?.focus({ preventScroll: true });
}

async function start() {
  if (typeof window === 'undefined') return;
  const steps = resolveSteps();
  if (!steps.length) return;
  lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  available.value = steps;
  index.value = 0;
  ready.value = false;
  active.value = true;
  await nextTick();
  await showStep(0, true);
}

async function reopen() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage unavailable: nothing to clear */
  }
  if (active.value) close();
  // One tick lets the caller close its drawer, so the targets are unobstructed.
  await nextTick();
  await start();
}

function next() {
  if (isLast.value) {
    markOnboarded();
    close();
    return;
  }
  void showStep(index.value + 1);
}

function previous() {
  if (index.value > 0) void showStep(index.value - 1);
}

function skip() {
  markOnboarded();
  close();
}

function close() {
  if (!active.value) return;
  active.value = false;
  ready.value = false;
  available.value = [];
  rect.value = null;
  target.value = null;
  stepToken += 1;

  const back = lastFocus && document.contains(lastFocus) ? lastFocus : document.body;
  lastFocus = null;
  void nextTick().then(() => {
    if (disposed) return;
    back.focus({ preventScroll: true });
  });
}

/** Keep the frame on the target when the window is resized, and re-wrap the card. */
function onViewportChange() {
  if (!active.value) return;
  const el = target.value;
  if (!el || !el.isConnected || !isVisible(el)) {
    void showStep(index.value);
    return;
  }
  rect.value = el.getBoundingClientRect();
  void nextTick().then(() => {
    if (disposed || !active.value) return;
    cardHeight.value = card.value?.offsetHeight ?? cardHeight.value;
  });
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown, true);
  window.addEventListener('resize', onViewportChange);
  if (!hasOnboarded()) {
    // Two frames let the head, side panel and time scale reach their final
    // layout before the targets are measured.
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (disposed) return;
        startTimer = window.setTimeout(() => {
          startTimer = null;
          void start();
        }, 120);
      });
    });
  }
});

onBeforeUnmount(() => {
  disposed = true;
  if (startTimer !== null) window.clearTimeout(startTimer);
  window.removeEventListener('keydown', onKeydown, true);
  window.removeEventListener('resize', onViewportChange);
});

defineExpose({ reopen, start });
</script>

<template>
  <Transition name="tour-fade">
    <div v-if="active" class="tour">
      <div class="blocker" aria-hidden="true" @wheel.prevent @touchmove.prevent />
      <div v-if="rect" class="ring" :style="ringStyle" aria-hidden="true" />

      <section
        ref="card"
        class="card"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="titleId"
        :aria-describedby="hintId"
        tabindex="-1"
        :style="cardStyle"
      >
        <p class="step mono">{{ ui.tf('onboarding.step', { n: index + 1, total }) }}</p>
        <h2 :id="titleId">{{ step ? ui.t(step.title) : ui.t('onboarding.title') }}</h2>
        <p :id="hintId" class="hint">{{ step ? ui.t(step.hint) : '' }}</p>

        <div class="dots" aria-hidden="true">
          <i v-for="(entry, at) in available" :key="entry.id" :class="{ on: at === index }" />
        </div>

        <footer class="actions">
          <button class="skip" type="button" @click="skip">{{ ui.t('onboarding.skip') }}</button>
          <span class="spacer" />
          <button class="ghost" type="button" :disabled="index === 0" @click="previous">
            {{ ui.t('onboarding.prev') }}
          </button>
          <button class="primary" type="button" @click="next">
            {{ ui.t(isLast ? 'onboarding.done' : 'onboarding.next') }}
          </button>
        </footer>
      </section>
    </div>
  </Transition>
</template>

<style scoped>
.tour {
  position: fixed;
  inset: 0;
  z-index: 70;
  pointer-events: none;
}

/* Catches clicks and wheel input outside the card; the visible dimming is the
   ring's shadow, so this layer stays transparent. */
.blocker {
  position: absolute;
  inset: 0;
  pointer-events: auto;
}

.ring {
  position: fixed;
  z-index: 1;
  pointer-events: none;
  border: 2px solid var(--rust);
  border-radius: 3px;
  /* The huge spread dims everything outside the frame, leaving the cut-out. */
  box-shadow: 0 0 0 9999px rgba(24, 26, 30, 0.55);
  transition:
    top 180ms var(--ease),
    left 180ms var(--ease),
    width 180ms var(--ease),
    height 180ms var(--ease);
}

.card {
  position: fixed;
  z-index: 2;
  max-width: calc(100vw - 32px);
  padding: 16px 18px 14px;
  background: var(--card);
  border: 1px solid var(--rule-2);
  box-shadow: var(--shadow-2);
  pointer-events: auto;
  transition: opacity 120ms var(--ease);
}

.step {
  margin: 0 0 6px;
  font-size: 10.5px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink-4);
}

.card h2 {
  margin: 0 0 8px;
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 0.04em;
  padding-right: 4px;
}

.hint {
  margin: 0;
  font-size: var(--fs-sm);
  line-height: 1.7;
  color: var(--ink-3);
}

.dots {
  display: flex;
  gap: 5px;
  margin-top: 12px;
}
.dots i {
  width: 18px;
  height: 2px;
  background: var(--rule-2);
  transition: background var(--dur) var(--ease);
}
.dots i.on {
  background: var(--rust);
}

.actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid var(--rule);
}
.spacer {
  flex: 1;
}

.skip {
  font-size: 13px;
  color: var(--ink-3);
  padding: 4px 2px;
  border-bottom: 1px solid var(--rule-2);
}
.skip:hover {
  color: var(--ink);
  border-bottom-color: var(--rule-3);
}

.ghost {
  min-width: 64px;
  padding: 5px 12px;
  border: 1px solid var(--rule-2);
  background: var(--paper);
  color: var(--ink-2);
  font-size: 13px;
}
.ghost:hover:not(:disabled) {
  border-color: var(--rule-3);
  color: var(--ink);
}
.ghost:disabled {
  opacity: 0.45;
  cursor: default;
}

.primary {
  min-width: 84px;
  padding: 6px 14px;
  background: var(--ink);
  border: 1px solid var(--ink);
  color: var(--card);
  font-size: 13px;
  letter-spacing: 0.04em;
}
.primary:hover {
  background: var(--rust);
  border-color: var(--rust);
}

.tour-fade-enter-active,
.tour-fade-leave-active {
  transition: opacity 160ms var(--ease);
}
.tour-fade-enter-from,
.tour-fade-leave-to {
  opacity: 0;
}
</style>
