import type { Story } from '@/types/story';

/**
 * Modern guided stories: early modern to the twentieth century.
 * Coordinates are real city centres; durations are in milliseconds.
 * Chinese copy is the original; `*En` carries the English translation.
 */
export const MODERN_STORIES: Story[] = [
  {
    id: 'reformation',
    title: '宗教改革',
    titleEn: 'The Reformation',
    subtitle: '1517 年路德质疑赎罪券，欧洲的宗教统一随之破裂，新教与天主教在战争与改革中重新划界',
    subtitleEn:
      'When Luther challenged indulgences in 1517 the religious unity of Europe broke, and Protestants and Catholics redrew boundaries through war and reform',
    steps: [
      {
        year: 1517,
        lon: 12.65,
        lat: 51.87,
        height: 1000000,
        title: '维滕贝格',
        titleEn: 'Wittenberg',
        route: 'land',
        caption:
          '1517 年，维滕贝格大学神学教授马丁·路德就赎罪券提出九十五条论纲，质疑教会出售赦罪的做法。论纲以拉丁文写成，本为学术辩论之用，被印坊翻印后数年间传遍德意志各邦与欧洲主要城市。围绕赎罪券的争论由此演变为对教廷权威的公开质疑。',
        captionEn:
          'In 1517 Martin Luther, a theology professor at Wittenberg, published ninety-five theses against the sale of indulgences. Written for academic debate, they were reprinted and circulated across Germany within a few years, turning a dispute over indulgences into an open challenge to papal authority.',
        duration: 4600,
      },
      {
        year: 1534,
        lon: 7.63,
        lat: 51.96,
        height: 1000000,
        title: '明斯特',
        titleEn: 'Münster',
        route: 'land',
        caption:
          '1534 年，重洗派信徒进入明斯特，驱逐主教并建立公社，实行财产共有与成人再洗礼。主教联合邻近诸侯围城，城内饥荒与内斗加剧，1535 年城破，起义者被处死。此役之后，重洗派在德意志的公开活动受到严厉压制，各地城市加强了对宗教异见的管控。',
        captionEn:
          'In 1534 Anabaptists took over Münster, expelled the bishop and set up a communal order with adult rebaptism. The bishop and neighbouring princes besieged the city; it fell in 1535 and the leaders were executed, after which Anabaptist public activity in Germany was harshly suppressed.',
        duration: 4500,
      },
      {
        year: 1536,
        lon: 6.14,
        lat: 46.2,
        height: 1100000,
        title: '日内瓦',
        titleEn: 'Geneva',
        route: 'land',
        caption:
          '1536 年，加尔文途经日内瓦被挽留，随即参与城市的宗教改革，同年在巴塞尔刊行《基督教要义》初版。日内瓦议会采纳其教会法规，设立牧师、长老与执事，并约束市民的信仰与日常行为。此后日内瓦成为归正宗的教育与印刷中心，多语译本流向欧洲各地。',
        captionEn:
          'Calvin was persuaded to stay in Geneva in 1536 and helped reform the city; his Institutes of the Christian Religion appeared in Basel the same year. Geneva adopted his church ordinances and became a centre for Reformed teaching and printing, sending French, English and Italian editions across Europe.',
        radiusKm: 200,
        duration: 4700,
      },
      {
        year: 1545,
        lon: 11.12,
        lat: 46.07,
        height: 1000000,
        title: '特伦托',
        titleEn: 'Trento',
        route: 'land',
        caption:
          '1545 年，特伦托会议召开，以回应新教挑战并整顿教会。会议断续进行至 1563 年，确认拉丁文通俗译本与七项圣事，重申教义立场，同时规定神学院制度、禁止滥售赎罪券并整顿主教驻节。会后天主教会逐步推行改革，欧洲的教派分界也更趋固定。',
        captionEn:
          'The Council of Trent opened in 1545 and sat, on and off, until 1563. It reaffirmed Catholic doctrine and the seven sacraments, required seminaries for clergy and curbed abuses in the sale of indulgences, hardening the confessional divide across Europe.',
        duration: 4700,
      },
      {
        year: 1618,
        lon: 14.44,
        lat: 50.08,
        height: 1000000,
        title: '布拉格',
        titleEn: 'Prague',
        route: 'land',
        caption:
          '1618 年，波希米亚新教贵族闯入布拉格城堡，将两名皇帝委任的官员掷出窗外，史称布拉格掷出窗外事件。波希米亚随即推举新教君主，与哈布斯堡开战，冲突沿帝国境内的教派与领地矛盾扩散。三十年战争由此爆发，战火先后波及德意志、丹麦、瑞典与法国。',
        captionEn:
          'In 1618 Protestant nobles in Prague threw two imperial officials out of a castle window. Bohemia rose against the Habsburgs, and the dispute widened along confessional and territorial lines into the Thirty Years War, drawing in Denmark, Sweden and France.',
        duration: 4600,
      },
      {
        year: 1648,
        lon: 7.63,
        lat: 51.96,
        height: 1000000,
        title: '明斯特',
        titleEn: 'Münster',
        route: 'land',
        caption:
          '1648 年，威斯特伐利亚和约在明斯特与奥斯纳布吕克签订，结束三十年战争。和约确认加尔文宗的合法地位，规定各邦可自行决定其领地宗教，并以条约而非教廷裁决处理帝国争端。此后欧洲的外交逐步以多国条约与势力均衡为常态。',
        captionEn:
          'The Peace of Westphalia, signed at Münster and Osnabrück in 1648, ended the Thirty Years War. It recognised Calvinism, left each territory to settle its own confession and handled imperial disputes by treaty rather than papal ruling, a pattern that shaped later European diplomacy.',
        duration: 4800,
      },
      {
        year: 1685,
        lon: 2.13,
        lat: 48.8,
        height: 1000000,
        title: '凡尔赛',
        titleEn: 'Versailles',
        route: 'land',
        caption:
          '1685 年，路易十四废除《南特敕令》，禁止新教崇拜，胡格诺派大量流亡荷兰、普鲁士与北美。法国的宗教统一以人才与资本外流为代价，新教欧洲的实力相对增强。',
        captionEn:
          'In 1685 Louis XIV revoked the Edict of Nantes and banned Protestant worship; Huguenots fled in large numbers to the Netherlands, Prussia and North America. Religious unity cost France talent and capital and strengthened Protestant Europe.',
        radiusKm: 220,
        duration: 4400,
      },
      {
        year: 1817,
        lon: 10.31,
        lat: 51.0,
        height: 1000000,
        title: '瓦特堡',
        titleEn: 'Wartburg',
        route: 'land',
        caption:
          '1817 年，德意志学生在瓦特堡集会，纪念宗教改革三百周年，同时要求民族统一与政治自由。宗教改革的记忆被民族主义运动挪用，成为德意志认同的符号。',
        captionEn:
          'In 1817 German students gathered at the Wartburg to mark the tercentenary of the Reformation and demand national unity and political liberty. The memory of the Reformation was appropriated by nationalism and became a symbol of German identity.',
        radiusKm: 220,
        duration: 4400,
      },
      {
        year: 1962,
        lon: 12.45,
        lat: 41.9,
        height: 1000000,
        title: '梵蒂冈',
        titleEn: 'Vatican',
        route: 'land',
        caption:
          '1962 年，天主教召开第二次梵蒂冈大公会议，推动礼仪本地化与教会现代化。会议回应了宗教改革以来的分裂，也开启与东正教、新教及其他宗教的对话。',
        captionEn:
          'In 1962 the Catholic Church opened the Second Vatican Council, promoting vernacular liturgy and modernisation. The council responded to divisions dating from the Reformation and opened dialogue with Orthodox, Protestant and other faiths.',
        radiusKm: 220,
        duration: 4400,
      },
      {
        year: 1999,
        lon: 10.9,
        lat: 48.37,
        height: 1000000,
        title: '奥格斯堡',
        titleEn: 'Augsburg',
        route: 'land',
        caption:
          '1999 年，世界信义宗联合会与天主教会签署《因信称义联合声明》，就核心教义争议达成共识。这项协议被视为宗教改革以来最具实质性的和解一步。',
        captionEn:
          'In 1999 the Lutheran World Federation and the Catholic Church signed the Joint Declaration on the Doctrine of Justification, reaching consensus on the central dispute. The agreement was seen as the most substantial step toward reconciliation since the Reformation.',
        radiusKm: 220,
        duration: 4400,
      },
    ],
  },
  {
    id: 'napoleon',
    title: '拿破仑战争',
    titleEn: 'The Napoleonic Wars',
    subtitle: '从雾月政变到滑铁卢，拿破仑以战争与法典把革命的遗产带向欧洲，也最终被列强击败',
    subtitleEn:
      'From Brumaire to Waterloo Napoleon carried the legacy of the Revolution across Europe through war and law, until the powers defeated him',
    steps: [
      {
        year: 1799,
        lon: 2.35,
        lat: 48.86,
        height: 1100000,
        title: '巴黎',
        titleEn: 'Paris',
        route: 'land',
        caption:
          '1799 年，拿破仑自埃及返回巴黎，参与雾月政变，推翻督政府，出任第一执政。新政权集中行政权，与教会和解，并整顿财政与法典。此后数年间，法国在与第二次反法同盟的战争中取得优势，拿破仑的军政权力不断扩大。',
        captionEn:
          'Napoleon returned from Egypt in 1799 and joined the coup of 18 Brumaire, overthrowing the Directory and becoming First Consul. The new regime centralised administration, reached a settlement with the Church and reformed finance and law, while victories against the Second Coalition widened his power.',
        radiusKm: 200,
        duration: 4500,
      },
      {
        year: 1805,
        lon: 16.76,
        lat: 49.13,
        height: 1400000,
        title: '奥斯特里茨',
        titleEn: 'Austerlitz',
        route: 'land',
        caption:
          '1805 年 12 月，拿破仑在奥斯特里茨附近迎战俄奥联军，以诱敌分兵之计击破其中路。联军伤亡与被俘者逾万，第三次反法同盟随之瓦解，奥地利割地求和。法国此后在德意志西部组建莱茵邦联，神圣罗马帝国于次年解体。',
        captionEn:
          'In December 1805 Napoleon met the Russian and Austrian armies near Austerlitz and broke their centre by deliberately weakening his own right flank. The Third Coalition collapsed and Austria sued for peace; France then organised the Confederation of the Rhine, and the Holy Roman Empire dissolved the following year.',
        duration: 4600,
      },
      {
        year: 1812,
        lon: 37.62,
        lat: 55.75,
        height: 1800000,
        title: '莫斯科',
        titleEn: 'Moscow',
        route: 'land',
        caption:
          '1812 年 6 月，拿破仑率大军渡过涅曼河进入俄国，9 月在博罗季诺与俄军激战，随后进入莫斯科。俄军放弃城市并纵火，法军补给断绝，10 月起撤退，冬季行军与俄军追击造成大量减员。此役之后，法国在东欧的军事优势明显削弱。',
        captionEn:
          'In June 1812 Napoleon crossed the Niemen into Russia, fought the Russians at Borodino in September and entered Moscow. The city burned, supplies ran out and the army retreated from October; winter and pursuit destroyed much of it, and French dominance in eastern Europe began to fall away.',
        radiusKm: 200,
        duration: 4700,
      },
      {
        year: 1813,
        lon: 12.37,
        lat: 51.34,
        height: 1800000,
        title: '莱比锡',
        titleEn: 'Leipzig',
        route: 'land',
        caption:
          '1813 年 10 月，普鲁士、俄国、奥地利与瑞典联军在莱比锡附近与法军会战，史称民族大会战。萨克森军队临阵倒戈，法军撤退时桥梁被炸，损失惨重。战后德意志诸邦脱离法国控制，联军于次年攻入法国本土。',
        captionEn:
          'In October 1813 Prussian, Russian, Austrian and Swedish forces fought Napoleon at Leipzig. Saxon troops changed sides, and the French retreat ended in a premature bridge explosion and heavy losses. Germany slipped from French control, and the allies invaded France the next year.',
        duration: 4600,
      },
      {
        year: 1814,
        lon: 10.4,
        lat: 42.78,
        height: 1100000,
        title: '厄尔巴岛',
        titleEn: 'Elba',
        route: 'sea',
        caption:
          '1814 年 4 月，巴黎陷落后拿破仑退位，依枫丹白露条约保留皇帝称号，被流放至厄尔巴岛。波旁王朝在法国复辟，路易十八颁布宪章。拿破仑留居岛上不足一年，仍关注法国的政局与复辟政府的处境。',
        captionEn:
          'After Paris fell in April 1814 Napoleon abdicated under the Treaty of Fontainebleau and was exiled to Elba, keeping the title of emperor. The Bourbons returned under Louis XVIII and issued a charter, while Napoleon spent less than a year on the island watching French politics.',
        duration: 4500,
      },
      {
        year: 1815,
        lon: 4.41,
        lat: 50.68,
        height: 1100000,
        title: '滑铁卢',
        titleEn: 'Waterloo',
        route: 'land',
        caption:
          '1815 年 3 月，拿破仑离岛登陆法国，重返巴黎，建立百日王朝。6 月，法军在滑铁卢与威灵顿指挥的英荷联军交战，普鲁士布吕歇尔部赶到战场，法军溃败。拿破仑再度退位，被流放至圣赫勒拿岛，战后的维也纳体系得以维持。',
        captionEn:
          "Napoleon landed in France in March 1815 and returned to Paris for the Hundred Days. In June his army met Wellington near Waterloo; Blücher\'s Prussians arrived late in the day and the French line broke. Napoleon abdicated again and was sent to Saint Helena, leaving the Vienna settlement intact.",
        duration: 4700,
      },
      {
        year: 1821,
        lon: -5.71,
        lat: -15.94,
        height: 1000000,
        title: '圣赫勒拿',
        titleEn: 'Saint Helena',
        route: 'land',
        caption:
          '1821 年，拿破仑在圣赫勒拿岛去世，结束流放生涯。他的《拿破仑法典》与行政改革已随军队传播到欧洲各地，成为大陆法系与近代国家建构的重要参照。',
        captionEn:
          'In 1821 Napoleon died on Saint Helena, ending his exile. His civil code and administrative reforms had travelled with his armies across Europe and became a major reference for civil law and modern state building.',
        radiusKm: 240,
        duration: 4400,
      },
      {
        year: 1840,
        lon: 2.35,
        lat: 48.86,
        height: 1000000,
        title: '巴黎',
        titleEn: 'Paris',
        route: 'land',
        caption:
          '1840 年，拿破仑的遗骸从圣赫勒拿运回巴黎，安葬于荣军院，数万市民观礼。七月王朝借纪念拿破仑巩固合法性，拿破仑的军事与立法遗产成为法国民族记忆的核心。',
        captionEn:
          'In 1840 The remains of Napoleon were brought back from Saint Helena and buried at Les Invalides before huge crowds. The July Monarchy used the memory to bolster its legitimacy, and his military and legal legacy became central to French national memory.',
        radiusKm: 220,
        duration: 4400,
      },
      {
        year: 1848,
        lon: 2.35,
        lat: 48.86,
        height: 1000000,
        title: '巴黎',
        titleEn: 'Paris',
        route: 'land',
        caption:
          '1848 年，欧洲革命浪潮中，拿破仑的侄子路易·波拿巴当选法国总统，随后于 1851 年政变称帝，建立第二帝国。拿破仑的 name 仍具动员力，其遗产被不同政治力量争夺。',
        captionEn:
          'In 1848, amid revolutions across Europe, the nephew of Napoleon, Louis Bonaparte was elected president of France, then seized power in 1851 and made himself emperor of the Second Empire. The Napoleonic name still mobilised politics and was claimed by rival camps.',
        radiusKm: 220,
        duration: 4400,
      },
      {
        year: 1870,
        lon: 4.94,
        lat: 49.7,
        height: 1000000,
        title: '色当',
        titleEn: 'Sedan',
        route: 'land',
        caption:
          '1870 年，普法战争爆发，法军在色当战败，拿破仑三世被俘，第二帝国崩溃。德意志在凡尔赛宫镜厅宣布统一，欧洲的均势转向以德国为中心。',
        captionEn:
          'In 1870 the Franco-Prussian War broke out; France lost at Sedan, Napoleon III was captured and the Second Empire collapsed. Germany was proclaimed united in the Hall of Mirrors at Versailles and the European balance shifted toward Berlin.',
        radiusKm: 240,
        duration: 4400,
      },
    ],
  },
  {
    id: 'latin-america',
    title: '拉丁美洲独立',
    titleEn: 'Latin American Independence',
    subtitle: '十九世纪初，西属与葡属美洲在玻利瓦尔、圣马丁等人的领导下独立，形成一批新的共和国',
    subtitleEn:
      'In the early nineteenth century Spanish and Portuguese America won independence under Bolivar, San Martin and others, becoming a group of new republics',
    steps: [
      {
        year: 1810,
        lon: -66.9,
        lat: 10.48,
        height: 1200000,
        title: '加拉加斯',
        titleEn: 'Caracas',
        route: 'land',
        caption:
          '1810 年 4 月，加拉加斯市政议会罢黜西班牙都督，成立执政委员会，次年宣布委内瑞拉独立。玻利瓦尔参与其中，此后率军辗转于委内瑞拉与哥伦比亚之间。独立战争在平原与海岸反复拉锯，城市数度易手。',
        captionEn:
          'In April 1810 Caracas removed the Spanish captain-general and set up a junta, declaring Venezuelan independence the following year. Bolívar took part and then fought back and forth across Venezuela and New Granada, as towns changed hands repeatedly.',
        radiusKm: 200,
        duration: 4500,
      },
      {
        year: 1816,
        lon: -58.38,
        lat: -34.6,
        height: 1800000,
        title: '布宜诺斯艾利斯',
        titleEn: 'Buenos Aires',
        route: 'sea',
        caption:
          '1816 年 7 月，图库曼议会宣布拉普拉塔联合省独立，布宜诺斯艾利斯成为革命政府的中心。圣马丁此前已着手组建安第斯军，筹划翻越山脉进攻秘鲁。此后数年，阿根廷的独立政府一边应对内陆与保王派的冲突，一边为远征筹备粮秣与骡马。',
        captionEn:
          'In July 1816 the Congress of Tucumán declared the United Provinces of the Río de la Plata independent, with Buenos Aires as the centre of the revolutionary government. San Martín had already begun organising the Army of the Andes, and the province spent the following years supplying an expedition across the mountains.',
        radiusKm: 200,
        duration: 4600,
      },
      {
        year: 1819,
        lon: -74.07,
        lat: 4.71,
        height: 1800000,
        title: '波哥大',
        titleEn: 'Bogotá',
        route: 'land',
        caption:
          '1819 年，玻利瓦尔率军自委内瑞拉平原出发，翻越安第斯山进入新格拉纳达，在博亚卡河畔击败保王派军队。8 月，革命军进入波哥大，随后宣布成立大哥伦比亚共和国，辖委内瑞拉、新格拉纳达与基多。此后独立战争的重心转向南方。',
        captionEn:
          'In 1819 Bolívar marched from the Venezuelan plains over the Andes into New Granada and defeated royalist forces at the Boyacá bridge. His army entered Bogotá in August, and the Republic of Gran Colombia was proclaimed to join Venezuela, New Granada and Quito.',
        radiusKm: 200,
        duration: 4600,
      },
      {
        year: 1821,
        lon: -77.04,
        lat: -12.05,
        height: 1200000,
        title: '利马',
        titleEn: 'Lima',
        route: 'land',
        caption:
          '1821 年 7 月，圣马丁率安第斯军与舰队进抵利马，西班牙总督弃城退往山区。圣马丁在利马宣布秘鲁独立，并就政体形式与当地精英商议。保王派军队仍控制内地，战争并未结束，此后数年战事转入安第斯山区。',
        captionEn:
          'In July 1821 San Martín brought his army and fleet to Lima; the Spanish viceroy abandoned the city for the highlands. San Martín proclaimed Peruvian independence and consulted local elites on a form of government, but royalist forces still held the interior and the war continued in the Andes.',
        radiusKm: 200,
        duration: 4500,
      },
      {
        year: 1821,
        lon: -99.13,
        lat: 19.43,
        height: 2400000,
        title: '墨西哥城',
        titleEn: 'Mexico City',
        route: 'air',
        caption:
          '1821 年 9 月，伊图尔维德率军进入墨西哥城，依据伊瓜拉计划宣布墨西哥独立，并组建摄政政府。此前十余年，墨西哥各地已爆发多轮起义与镇压，地方武装与保王派军队反复交战。独立后政局未定，1822 年伊图尔维德称帝，次年即被推翻。',
        captionEn:
          'In September 1821 Iturbide entered Mexico City and declared independence under the Plan of Iguala, forming a regency. More than a decade of revolts and royalist counter-insurgency preceded this; the political order remained unsettled when Iturbide took the throne in 1822 and was overthrown the next year.',
        radiusKm: 200,
        duration: 4700,
      },
      {
        year: 1822,
        lon: -79.92,
        lat: -2.17,
        height: 1400000,
        title: '瓜亚基尔',
        titleEn: 'Guayaquil',
        route: 'sea',
        caption:
          '1822 年 7 月，玻利瓦尔与圣马丁在瓜亚基尔会晤，商谈秘鲁战事与南美独立后的政治安排，会谈内容未留下正式记录。会晤后圣马丁辞去保护者职务并离开秘鲁，玻利瓦尔继续率军作战。此后数年间，西班牙军队在秘鲁与上秘鲁相继被击败。',
        captionEn:
          'In July 1822 Bolívar and San Martín met at Guayaquil to discuss the Peruvian campaign and the political future of the continent; no official record of their talks survives. San Martín resigned his protectorate and left Peru, while Bolívar carried on the war until Spanish forces were defeated in Peru and Upper Peru.',
        duration: 4700,
      },
      {
        year: 1823,
        lon: -77.04,
        lat: 38.9,
        height: 1000000,
        title: '华盛顿',
        titleEn: 'Washington',
        route: 'land',
        caption:
          '1823 年，美国总统门罗在国情咨文中警告欧洲列强不得在美洲建立新殖民地，即门罗主义。它名义上保护拉美独立，实际确立了美国在西半球的势力范围，影响持续至今。',
        captionEn:
          'In 1823 President Monroe warned European powers against new colonies in the Americas, the Monroe Doctrine. Nominally protecting Latin American independence, it established a US sphere of influence in the hemisphere that endures today.',
        radiusKm: 240,
        duration: 4400,
      },
      {
        year: 1825,
        lon: -65.26,
        lat: -19.05,
        height: 1000000,
        title: '苏克雷',
        titleEn: 'Sucre',
        route: 'land',
        caption:
          '1825 年，上秘鲁独立，以玻利瓦尔之名命名为玻利维亚，西属南美的独立战争基本结束。新国家面临边界、奴隶制与考迪罗政治的难题，宪政秩序长期不稳。',
        captionEn:
          'In 1825 Upper Peru became independent as Bolivia, named after Bolivar, and the wars of Spanish American independence largely ended. The new states faced borders, slavery and caudillo politics, and constitutional order remained fragile.',
        radiusKm: 240,
        duration: 4400,
      },
      {
        year: 1889,
        lon: -43.17,
        lat: -22.91,
        height: 1000000,
        title: '里约热内卢',
        titleEn: 'Rio de Janeiro',
        route: 'land',
        caption:
          '1889 年，巴西军方发动政变，推翻皇帝佩德罗二世，建立共和国。拉美最大的国家由帝制转向共和，联邦制与咖啡出口经济塑造了此后数十年的政治格局。',
        captionEn:
          'In 1889 the army overthrew Emperor Pedro II and proclaimed a republic in Brazil. The largest country in Latin America moved from monarchy to republic, and federalism and coffee exports shaped its politics for decades.',
        radiusKm: 240,
        duration: 4400,
      },
      {
        year: 1903,
        lon: -79.52,
        lat: 8.98,
        height: 1000000,
        title: '巴拿马城',
        titleEn: 'Panama City',
        route: 'land',
        caption:
          '1903 年，巴拿马在美国支持下脱离哥伦比亚独立，随后签订条约出让运河区。运河于 1914 年通航，美国长期控制这一战略水道，干预主义在拉美引起持续反抗。',
        captionEn:
          'In 1903 Panama, backed by the United States, seceded from Colombia and signed a treaty ceding the Canal Zone. The canal opened in 1914 and US control of the strategic waterway provoked lasting resistance to intervention in Latin America.',
        radiusKm: 240,
        duration: 4400,
      },
    ],
  },
  {
    id: 'meiji',
    title: '明治维新',
    titleEn: 'The Meiji Restoration',
    subtitle: '1853 年佩里叩关后，日本以明治维新迅速工业化，在半个世纪内成为东亚强国',
    subtitleEn:
      'After Commodore Perry forced open the country in 1853, Japan industrialised through the Meiji reforms and became an East Asian power within half a century',
    steps: [
      {
        year: 1853,
        lon: 139.68,
        lat: 35.24,
        height: 900000,
        title: '浦贺',
        titleEn: 'Uraga',
        route: 'sea',
        caption:
          '1853 年 7 月，美国东印度舰队司令佩里率舰抵达浦贺，要求日本开国通商，幕府以需请示天皇为由暂缓答复。次年舰队再次来航，幕府在压力下签订日美亲善条约，开放下田与函馆。通商口岸的开放引发物价波动与政治争论，尊王攘夷运动随之兴起。',
        captionEn:
          'In July 1853 Commodore Perry arrived at Uraga with an American squadron and demanded that Japan open its ports. The shogunate stalled, but after a second visit it signed a treaty in 1854 opening Shimoda and Hakodate. Trade brought inflation and political conflict, and the movement to expel the foreigners and restore imperial rule gathered force.',
        duration: 4500,
      },
      {
        year: 1868,
        lon: 135.77,
        lat: 35.01,
        height: 900000,
        title: '京都',
        titleEn: 'Kyoto',
        route: 'land',
        caption:
          '1868 年 1 月，明治天皇颁布王政复古大号令，宣布废除幕府，要求将军德川庆喜辞官纳地，戊辰战争随即爆发。同年 4 月，新政府发布五条誓文，提出广兴会议、上下同心与求知识于世界。此后倒幕各藩的军队沿东海道东进，幕府势力节节败退。',
        captionEn:
          'In January 1868 the young Meiji emperor issued a decree restoring imperial rule and abolishing the shogunate; the Boshin War broke out soon afterwards. In April the new government issued the Charter Oath, promising deliberative assemblies and the pursuit of knowledge worldwide, as anti-shogunate forces moved east along the Tokaido.',
        duration: 4600,
      },
      {
        year: 1869,
        lon: 139.69,
        lat: 35.68,
        height: 900000,
        title: '东京',
        titleEn: 'Tokyo',
        route: 'land',
        caption:
          '1869 年，江户改名东京，天皇自京都迁居至此，东京成为实际的政治中心。同年，各藩主在压力下上表奉还版籍，藩主改任知藩事。1871 年废藩置县，旧藩界被府县取代，中央政府的税收与人事权由此确立。',
        captionEn:
          'Edo was renamed Tokyo in 1869, and the emperor moved there from Kyoto, making it the political centre. The same year the daimyo were pressed to return their domains to the throne, and in 1871 the domains were replaced by prefectures, giving the central government control over taxation and appointments.',
        radiusKm: 200,
        duration: 4600,
      },
      {
        year: 1872,
        lon: 139.64,
        lat: 35.44,
        height: 900000,
        title: '横滨',
        titleEn: 'Yokohama',
        route: 'land',
        caption:
          '1872 年，新桥至横滨的铁路开通，为日本第一条铁路，初期由英国工程师参与修建。同年政府颁布学制，划分学区，推行小学义务教育，并陆续设立工部省所属的官营工厂与矿山。交通、教育与产业的改造自此同步推进。',
        captionEn:
          'In 1872 Japan opened its first railway, linking Shimbashi and Yokohama with British engineering help. That year the government also issued an education system establishing school districts and elementary schooling, alongside state-run factories and mines, so transport, schooling and industry were reshaped together.',
        duration: 4500,
      },
      {
        year: 1877,
        lon: 130.56,
        lat: 31.6,
        height: 1400000,
        title: '鹿儿岛',
        titleEn: 'Kagoshima',
        route: 'sea',
        caption:
          '1877 年 2 月，西乡隆盛在鹿儿岛起兵，反抗新政府的废刀与改革措施，西南战争爆发。政府军以征募兵与新式装备应战，经数月激战于 9 月平定，西乡战死。此役之后，士族武装反抗基本结束，征兵制军队成为国家军事力量的主体。',
        captionEn:
          'In February 1877 Saigo Takamori raised troops in Kagoshima against the new government, beginning the Satsuma Rebellion. Conscript troops with modern equipment defeated the samurai after months of fighting; Saigo died in September. Armed samurai resistance largely ended, and the conscript army became the core of the state forces.',
        duration: 4600,
      },
      {
        year: 1889,
        lon: 139.69,
        lat: 35.68,
        height: 1200000,
        title: '东京',
        titleEn: 'Tokyo',
        route: 'land',
        caption:
          '1889 年 2 月，明治天皇颁布大日本帝国宪法，确立立宪君主制，设帝国议会，众议院由纳税额达标的男性选举产生。宪法规定天皇统帅军队、臣民在法律范围内享有权利，内阁对天皇负责。此后议会政治与藩阀、军部之间的权力关系成为日本政局的主要线索。',
        captionEn:
          'In February 1889 the emperor promulgated the Constitution of the Empire of Japan, creating a constitutional monarchy with a bicameral Diet whose lower house was elected by propertied men. The emperor commanded the military and the cabinet answered to him, so parliamentary politics, oligarchic factions and the armed services shaped the decades that followed.',
        radiusKm: 200,
        duration: 4800,
      },
      {
        year: 1894,
        lon: 126.98,
        lat: 37.57,
        height: 1000000,
        title: '汉城',
        titleEn: 'Seoul',
        route: 'land',
        caption:
          '1894 年，日本在甲午战争中击败清朝，次年签订《马关条约》，割让台湾并取得赔款。战争的胜利验证了明治改革的军事与工业成果，也把日本推上东亚强权的道路。',
        captionEn:
          'In 1894 Japan defeated Qing China in the Sino-Japanese War and in 1895 imposed the Treaty of Shimonoseki, taking Taiwan and an indemnity. Victory confirmed the military and industrial results of Meiji reform and set Japan on the path of an East Asian power.',
        radiusKm: 240,
        duration: 4400,
      },
      {
        year: 1904,
        lon: 121.26,
        lat: 38.81,
        height: 1000000,
        title: '旅顺',
        titleEn: 'Port Arthur',
        route: 'land',
        caption:
          '1904 年，日俄战争爆发，日本在旅顺与对马海战中击败俄国。战争改变了东亚的力量格局，日本成为首个战胜欧洲列强的亚洲国家，也刺激了殖民地民族主义。',
        captionEn:
          'In 1904 the Russo-Japanese War began and Japan defeated Russia at Port Arthur and Tsushima. The war changed the balance of power in East Asia, made Japan the first Asian state to defeat a European power and stimulated colonial nationalism.',
        radiusKm: 240,
        duration: 4400,
      },
      {
        year: 1912,
        lon: 139.69,
        lat: 35.69,
        height: 1000000,
        title: '东京',
        titleEn: 'Tokyo',
        route: 'land',
        caption:
          '1912 年，明治天皇去世，大正天皇即位，明治时代结束。日本已建成工业化国家与立宪政体，但军部权力扩大、殖民地经营与民主运动之间的张力开始显现。',
        captionEn:
          'In 1912 the Meiji emperor died, the Taisho emperor succeeded and the Meiji era ended. Japan had become an industrial state with constitutional government, but the expanding power of the military, colonial rule and democratic movements created growing tension.',
        radiusKm: 240,
        duration: 4400,
      },
      {
        year: 1945,
        lon: 139.69,
        lat: 35.69,
        height: 1000000,
        title: '东京',
        titleEn: 'Tokyo',
        route: 'land',
        caption:
          '1945 年，日本战败投降，明治以来建立的帝国体制在占领改革中被拆解：财阀解散、土地改革与新宪法确立议会民主与和平主义。明治维新的遗产在战后被重新评价。',
        captionEn:
          'In 1945 Japan surrendered and the imperial system built since Meiji was dismantled by occupation reform: zaibatsu dissolved, land redistributed, and a new constitution established parliamentary democracy and pacifism. The Meiji legacy was reassessed after the war.',
        radiusKm: 240,
        duration: 4400,
      },
    ],
  },
  {
    id: 'scramble-africa',
    title: '非洲瓜分',
    titleEn: 'The Scramble for Africa',
    subtitle: '1884 到 1914 年，欧洲列强以条约与武力瓜分非洲，划定许多延续至今的边界',
    subtitleEn:
      'Between 1884 and 1914 European powers partitioned Africa by treaty and force, drawing many of the borders that still exist',
    steps: [
      {
        year: 1882,
        lon: 31.24,
        lat: 30.04,
        height: 1200000,
        title: '开罗',
        titleEn: 'Cairo',
        route: 'land',
        caption:
          '1882 年，英国以保护苏伊士运河与本国债权为由出兵埃及，在泰勒凯比尔击败埃及军队后占领开罗，此后长期驻军。埃及名义上仍属奥斯曼帝国，实际由英国领事与顾问主导财政与外交。运河与尼罗河航路由此纳入英国的帝国交通体系。',
        captionEn:
          'In 1882 Britain intervened in Egypt to protect the Suez Canal and its creditors, defeated the Egyptian army at Tel el-Kebir and occupied Cairo, keeping troops there for decades. Egypt remained nominally Ottoman but British consuls and advisers controlled its finances and foreign policy, and the canal became part of an imperial route.',
        radiusKm: 200,
        duration: 4600,
      },
      {
        year: 1884,
        lon: 13.4,
        lat: 52.52,
        height: 1800000,
        title: '柏林',
        titleEn: 'Berlin',
        route: 'air',
        caption:
          '1884 年 11 月至 1885 年 2 月，俾斯麦主持柏林会议，英、法、德、葡、比等十四国参加，非洲代表缺席。会议就刚果河流域的贸易自由与有效占领原则达成协议，划定部分边界。会后列强加速向内陆推进，以条约、军事远征与公司特许状确立控制。',
        captionEn:
          'From November 1884 to February 1885 Bismarck hosted a conference in Berlin with fourteen powers, including Britain, France, Germany, Portugal and Belgium, but no African representatives. It agreed on free trade and navigation in the Congo basin and on the principle of effective occupation, and the powers then pressed inland through treaties, expeditions and chartered companies.',
        radiusKm: 200,
        duration: 4800,
      },
      {
        year: 1896,
        lon: 38.74,
        lat: 9.03,
        height: 2400000,
        title: '亚的斯亚贝巴',
        titleEn: 'Addis Ababa',
        route: 'air',
        caption:
          '1896 年 3 月，埃塞俄比亚皇帝孟尼利克二世在阿杜瓦击败意大利远征军，意大利承认埃塞俄比亚独立，双方随后划定边界。亚的斯亚贝巴作为都城在此前后扩建，成为帝国行政与外交的中心。埃塞俄比亚由此成为瓜分时期少数保持独立地位的非洲国家。',
        captionEn:
          'In March 1896 Emperor Menelik II defeated an Italian expeditionary force at Adwa, and Italy recognised Ethiopian independence, with a boundary settled shortly afterwards. Addis Ababa was being expanded as the imperial capital and centre of diplomacy, and Ethiopia remained one of the few African states to keep its independence during the scramble.',
        radiusKm: 200,
        duration: 4700,
      },
      {
        year: 1899,
        lon: 28.19,
        lat: -25.75,
        height: 2400000,
        title: '比勒陀利亚',
        titleEn: 'Pretoria',
        route: 'air',
        caption:
          '1899 年 10 月，英国与德兰士瓦、奥兰治自由邦的战争爆发，史称第二次布尔战争。布尔人先期围攻英军据点，英国调集大军并采取焦土与集中营政策。1902 年布尔方投降，两个共和国并入英国殖民地，1910 年与开普、纳塔尔合并为南非联邦。',
        captionEn:
          'In October 1899 war broke out between Britain and the Transvaal and Orange Free State, the Second Boer War. Boer forces besieged British garrisons before large imperial reinforcements arrived and adopted scorched-earth tactics and concentration camps. The republics surrendered in 1902 and were absorbed into the British colonies, later joining the Union of South Africa in 1910.',
        radiusKm: 200,
        duration: 4700,
      },
      {
        year: 1903,
        lon: 8.52,
        lat: 12.0,
        height: 2400000,
        title: '卡诺',
        titleEn: 'Kano',
        route: 'air',
        caption:
          '1903 年 2 月，英国军队攻占卡诺，随后进入索科托，索科托哈里发国战败，其领土被并入北尼日利亚保护地。英国在此推行间接统治，保留酋长与伊斯兰法庭，同时由驻节官掌控税收与司法终审。卡诺的商路与手工业由此被纳入殖民地经济。',
        captionEn:
          "In February 1903 British troops took Kano and then Sokoto, defeating the Sokoto Caliphate and incorporating its lands into the Protectorate of Northern Nigeria. Britain ruled indirectly through emirs and Islamic courts while residents controlled taxation and final appeals, tying Kano\'s trade and crafts to a colonial economy.",
        duration: 4700,
      },
      {
        year: 1914,
        lon: 3.39,
        lat: 6.45,
        height: 1200000,
        title: '拉各斯',
        titleEn: 'Lagos',
        route: 'land',
        caption:
          '1914 年，英国将北尼日利亚保护地与南尼日利亚殖民地合并为尼日利亚殖民地和保护国。同年第一次世界大战爆发，英国与德国在非洲的殖民地相互开战，喀麦隆、多哥、德属东非与西南非洲相继成为战场。战后原德国殖民地以委任统治形式转交协约国。',
        captionEn:
          'In 1914 Britain merged the Protectorate of Northern Nigeria with the Colony and Protectorate of Southern Nigeria, with Lagos as the administrative centre. When the First World War broke out that year, British and German colonies fought in Africa, making Kamerun, Togoland, German East Africa and South West Africa battlegrounds; after the war the German colonies became mandates.',
        radiusKm: 200,
        duration: 4800,
      },
      {
        year: 1919,
        lon: 2.35,
        lat: 48.86,
        height: 1000000,
        title: '巴黎',
        titleEn: 'Paris',
        route: 'land',
        caption:
          '1919 年，《凡尔赛条约》剥夺德国在非洲的殖民地，由英、法、比利时以委任统治名义接管。殖民体系在战后重组，非洲人的政治诉求仍被排除在安排之外。',
        captionEn:
          'In 1919 the Treaty of Versailles stripped Germany of its African colonies, which passed to Britain, France and Belgium as mandates. The colonial system was reorganised after the war, and African political demands were still excluded from the settlement.',
        radiusKm: 240,
        duration: 4400,
      },
      {
        year: 1960,
        lon: 15.31,
        lat: -4.32,
        height: 1000000,
        title: '利奥波德维尔',
        titleEn: 'Leopoldville',
        route: 'land',
        caption:
          '1960 年，刚果独立，随后十七个非洲国家相继建国，这一年被称为「非洲年」。殖民统治在法理上终结，但边界、经济结构与族群政治遗留的难题延续至今。',
        captionEn:
          'In 1960 Congo became independent and seventeen African states followed, making it the Year of Africa. Colonial rule ended in law, but the borders, economies and ethnic politics it left behind remained unresolved.',
        radiusKm: 240,
        duration: 4400,
      },
      {
        year: 1994,
        lon: 30.06,
        lat: -1.95,
        height: 1000000,
        title: '基加利',
        titleEn: 'Kigali',
        route: 'land',
        caption:
          '1994 年，卢旺达发生针对图西族的大屠杀，约八十万人死亡。殖民时期人为强化的族群划分被指为深层原因之一，事件促使国际社会反思干预与殖民遗产。',
        captionEn:
          'In 1994 genocide in Rwanda killed some eight hundred thousand people, mostly Tutsi. Colonial-era hardening of ethnic categories was widely cited as a root cause, and the world was forced to reconsider intervention and the colonial legacy.',
        radiusKm: 240,
        duration: 4400,
      },
      {
        year: 2002,
        lon: 28.05,
        lat: -26.2,
        height: 1000000,
        title: '约翰内斯堡',
        titleEn: 'Johannesburg',
        route: 'land',
        caption:
          '2002 年，非洲联盟取代非洲统一组织，推动大陆一体化与冲突调解。殖民时代形成的边界被普遍承认，但资源、债务与治理能力仍是结构性约束。',
        captionEn:
          'In 2002 the African Union replaced the Organisation of African Unity, promoting continental integration and conflict mediation. The borders drawn in the colonial era were generally accepted, but resources, debt and weak governance remained structural constraints.',
        radiusKm: 240,
        duration: 4400,
      },
    ],
  },
  {
    id: 'decolonization',
    title: '去殖民化',
    titleEn: 'Decolonization',
    subtitle: '二战后，亚洲与非洲的殖民地相继独立，帝国体系三十年内瓦解，新的民族国家进入冷战格局',
    subtitleEn:
      'After the Second World War colonies in Asia and Africa won independence, the imperial system dissolved within thirty years and new nation-states entered the Cold War',
    steps: [
      {
        year: 1947,
        lon: 77.21,
        lat: 28.61,
        height: 1100000,
        title: '德里',
        titleEn: 'Delhi',
        route: 'land',
        caption:
          '1947 年 8 月，英国结束对印度的统治，印度与巴基斯坦分别独立，分治引发大规模人口迁移与教派暴力。新德里成为印度首都，两国随即因克什米尔归属爆发第一次印巴战争。此后数十年，南亚的政治格局围绕分治遗产与边界争端展开。',
        captionEn:
          'In August 1947 British rule in India ended and India and Pakistan became independent; partition set off mass migration and communal violence. New Delhi became the capital of India, and the two states fought over Kashmir within months. The legacy of partition and disputed borders shaped South Asian politics for decades.',
        radiusKm: 200,
        duration: 4600,
      },
      {
        year: 1954,
        lon: 105.85,
        lat: 21.03,
        height: 1800000,
        title: '河内',
        titleEn: 'Hanoi',
        route: 'air',
        caption:
          '1954 年 5 月，越盟在奠边府战役中击败法国军队，日内瓦会议随即召开，与会各方签署协议，法国撤出印度支那，越南沿北纬十七度线暂时分治。河内成为越南民主共和国的首都。分治条款规定 1956 年举行统一选举，选举未举行，南北对峙延续。',
        captionEn:
          'In May 1954 the Viet Minh defeated the French at Dien Bien Phu, and the Geneva Conference that followed provided for a French withdrawal and a temporary division of Vietnam at the seventeenth parallel. Hanoi became the capital of the Democratic Republic of Vietnam; the promised unification elections of 1956 were never held and the division endured.',
        radiusKm: 200,
        duration: 4700,
      },
      {
        year: 1955,
        lon: 107.6,
        lat: -6.9,
        height: 1400000,
        title: '万隆',
        titleEn: 'Bandung',
        route: 'sea',
        caption:
          '1955 年 4 月，二十九个亚非国家与地区的代表在万隆举行会议，讨论反殖民、经济发展与和平共处，通过万隆会议十项原则。会议未设常设机构，但为不结盟运动与南南合作提供了舆论与组织经验。与会国在冷战格局中寻求独立于两大阵营的立场。',
        captionEn:
          'In April 1955 delegates from twenty-nine Asian and African states and territories met at Bandung to discuss decolonisation, economic development and peaceful coexistence, adopting ten principles. The conference created no permanent body, but it gave the Non-Aligned Movement and South-South cooperation a platform, as participants sought positions independent of the Cold War blocs.',
        duration: 4600,
      },
      {
        year: 1957,
        lon: -0.19,
        lat: 5.6,
        height: 2400000,
        title: '阿克拉',
        titleEn: 'Accra',
        route: 'air',
        caption:
          '1957 年 3 月，黄金海岸在恩克鲁玛领导下独立，改名加纳，成为撒哈拉以南非洲第一个摆脱殖民统治的独立国家。新政府推行义务教育与基础设施计划，并支持非洲大陆的反殖民运动。此后十年，法属与英属非洲殖民地陆续通过谈判或武装斗争取得独立。',
        captionEn:
          'In March 1957 the Gold Coast became independent as Ghana under Kwame Nkrumah, the first colony in sub-Saharan Africa to win freedom. The new government expanded schooling and infrastructure and supported anti-colonial movements elsewhere, and within a decade French and British territories across Africa followed through negotiation or armed struggle.',
        radiusKm: 200,
        duration: 4700,
      },
      {
        year: 1962,
        lon: 3.06,
        lat: 36.75,
        height: 1800000,
        title: '阿尔及尔',
        titleEn: 'Algiers',
        route: 'air',
        caption:
          '1962 年 3 月，法国与阿尔及利亚民族解放阵线签署埃维昂协议，7 月阿尔及利亚经公投宣布独立，结束自 1954 年起的战争。独立前后大批欧洲裔居民迁离，土地与产业所有权随之转移。阿尔及尔成为首都，北非政治版图此后继续变动。',
        captionEn:
          'In March 1962 France and the National Liberation Front signed the Evian Accords, and Algeria declared independence after a July referendum, ending a war that had begun in 1954. Large numbers of European settlers left before and after independence, and ownership of land and industry changed hands. Algiers became the capital of the new state as North Africa continued to shift.',
        radiusKm: 200,
        duration: 4700,
      },
      {
        year: 1975,
        lon: 32.57,
        lat: -25.97,
        height: 2400000,
        title: '马普托',
        titleEn: 'Maputo',
        route: 'air',
        caption:
          '1975 年 6 月，莫桑比克解放阵线宣布独立，结束葡萄牙近五百年的殖民统治，马普托成为首都。同年，安哥拉、佛得角、圣多美和普林西比相继独立，葡属非洲帝国瓦解。独立后的莫桑比克与安哥拉随即陷入长期内战，战事与冷战阵营的介入相互交织。',
        captionEn:
          'In June 1975 Frelimo declared Mozambican independence, ending nearly five centuries of Portuguese rule, with Maputo as the capital. Angola, Cape Verde and Sao Tome and Principe became independent the same year, and the Portuguese African empire dissolved. Mozambique and Angola then fell into long civil wars that became entangled with Cold War alignments.',
        radiusKm: 200,
        duration: 4800,
      },
      {
        year: 1990,
        lon: 17.08,
        lat: -22.56,
        height: 1000000,
        title: '温得和克',
        titleEn: 'Windhoek',
        route: 'land',
        caption:
          '1990 年，纳米比亚独立，非洲最后一块主要殖民地获得主权。南非结束对西南非洲的委任统治，种族隔离制度也在同期走向终结。',
        captionEn:
          'In 1990 Namibia became independent, the last major colony in Africa to gain sovereignty. South Africa ended its mandate over South West Africa, and apartheid moved toward its own end in the same years.',
        radiusKm: 240,
        duration: 4400,
      },
      {
        year: 1997,
        lon: 114.17,
        lat: 22.32,
        height: 1000000,
        title: '香港',
        titleEn: 'Hong Kong',
        route: 'land',
        caption:
          '1997 年，英国将香港主权交还中国，成为后殖民时代和平移交的典型案例。亚洲的殖民地相继独立或回归，殖民帝国的全球体系基本瓦解。',
        captionEn:
          'In 1997 Britain returned sovereignty over Hong Kong to China, a rare case of peaceful post-colonial transfer. As Asian colonies became independent or returned to their neighbours, the global system of colonial empire largely dissolved.',
        radiusKm: 240,
        duration: 4400,
      },
      {
        year: 2002,
        lon: 125.57,
        lat: -8.56,
        height: 1000000,
        title: '帝力',
        titleEn: 'Dili',
        route: 'land',
        caption:
          '2002 年，东帝汶正式独立，结束葡萄牙殖民与印尼占领的历史。联合国维和与公投机制在此接受检验，也成为小国自决的象征。此后东帝汶以石油收入与农业重建经济，并与澳大利亚就帝汶海资源长期谈判。',
        captionEn:
          'In 2002 East Timor became independent, ending a history of Portuguese rule and Indonesian occupation. UN peacekeeping and referendum mechanisms were tested there, and the case became a symbol of self-determination for small states.',
        radiusKm: 240,
        duration: 4400,
      },
      {
        year: 2011,
        lon: 31.58,
        lat: 4.85,
        height: 1000000,
        title: '朱巴',
        titleEn: 'Juba',
        route: 'land',
        caption:
          '2011 年，南苏丹经公投独立，成为非洲最新的国家。殖民时代划定的边界与石油资源分配仍是冲突根源，2013 年内战爆发，和平进程反复。',
        captionEn:
          'In 2011 South Sudan became independent after a referendum, the newest state in Africa. Colonial borders and oil revenue sharing remained sources of conflict; civil war broke out in 2013 and peacemaking stalled repeatedly.',
        radiusKm: 240,
        duration: 4400,
      },
    ],
  },
];
