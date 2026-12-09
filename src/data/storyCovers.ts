/**
 * Copy for the story picker. Cover art is resolved from
 * `src/assets/stories/<story id>.jpg` (3:2 landscape recommended); a missing
 * file falls back to a typographic plate, so photos can be added one at a time.
 */
export interface StoryCover {
  /** One or two sentences shown under the title in the picker. */
  intro: string;
  introEn: string;
}

export const STORY_COVERS: Record<string, StoryCover> = {
  'silk-road': {
    intro:
      '公元前二世纪张骞出使西域之后，商队从长安出发，经敦煌、撒马尔罕与巴格达，把丝绸、瓷器与纸张运往地中海，也把佛教、伊斯兰教与玻璃器带入中原。沿途的绿洲城市因驿站与关税而兴，又在王朝更替与战乱中反复衰落，这张商路网络维系了欧亚大陆两千年的交流。',
    introEn:
      'After Zhang Qian opened the Western Regions in the second century BCE caravans left Changan for Dunhuang, Samarkand and Baghdad, carrying silk, porcelain and paper toward the Mediterranean and bringing Buddhism, Islam and glassware into China. Oasis towns prospered on relay posts and customs and declined in wars, yet the network kept Eurasia connected for two thousand years.',
  },
  'age-of-discovery': {
    intro:
      '从 1415 年葡萄牙攻占休达，到 1565 年西班牙在菲律宾建立马尼拉，欧洲航海者沿非洲海岸南下，越过好望角进入印度洋，又向西横渡大西洋抵达美洲。达伽马、哥伦布与麦哲伦的航线重新画出世界地图，也带来殖民、奴隶贸易与物种交换，全球化的第一阶段由此开始。',
    introEn:
      'From the Portuguese capture of Ceuta in 1415 to the founding of Manila in 1565 European navigators followed the African coast, rounded the Cape of Good Hope into the Indian Ocean and crossed the Atlantic to the Americas. The voyages of da Gama, Columbus and Magellan redrew the world map and brought colonisation, the slave trade and the exchange of species.',
  },
  'world-wars': {
    intro:
      '1914 年萨拉热窝的刺杀引爆欧洲列强的同盟体系，第一次世界大战在堑壕、毒气与潜艇战中吞噬一代人，1919 年的凡尔赛安排又埋下新的怨恨。1939 年德国入侵波兰，战争扩大到全球，1945 年广岛的蘑菇云与纽伦堡审判一起，宣告一个以核武器与联合国为标志的新秩序开始。',
    introEn:
      'The assassination at Sarajevo in 1914 activated the alliance system and the First World War consumed a generation in trenches, gas and submarines, while the settlement of 1919 planted new grievances. When Germany invaded Poland in 1939 the war turned global, ending in 1945 with Hiroshima and the Nuremberg trials and a new order built on nuclear weapons and the United Nations.',
  },
  'alexander-conquest': {
    intro:
      '公元前 334 年，二十岁的亚历山大率马其顿与希腊联军渡过赫勒斯滂，先后在格拉尼库斯河、伊苏斯与高加米拉击败波斯大军，攻占推罗、埃及与巴比伦，最终抵达印度河。他沿途建立以自己名字命名的城市，推动希腊语与东方文化的融合；三十三岁病逝于巴比伦后，帝国随即被部将瓜分。',
    introEn:
      'In 334 BCE Alexander led Macedonian and Greek forces across the Hellespont and defeated Persian armies at the Granicus, Issus and Gaugamela, taking Tyre, Egypt and Babylon before reaching the Indus. He founded cities bearing his name and fused Greek and eastern cultures; he died at thirty-three in Babylon and his generals divided the empire.',
  },
  'mongol-westward': {
    intro:
      '1206 年铁木真统一蒙古诸部，称成吉思汗；此后半个世纪，蒙古骑兵南征金与南宋，西灭花剌子模、基辅罗斯与阿拔斯王朝，建立起从太平洋到黑海的驿站网络。帝国依靠千户制、怯薛军与商业保护维持运转，促进了欧亚的物资、技术与疾病传播，其西进在 1260 年艾因贾鲁特之后停止。',
    introEn:
      'In 1206 Temujin united the Mongol tribes as Genghis Khan; within half a century Mongol armies pressed south against the Jin and Song and destroyed Khwarezm, Kyivan Rus and the Abbasid caliphate, building a relay network from the Pacific to the Black Sea. Decimal organisation, the imperial guard and protected trade spread goods, techniques and disease until the advance stopped at Ain Jalut in 1260.',
  },
  'crusades': {
    intro:
      '1095 年，教皇乌尔班二世在克莱蒙会议上号召基督徒前往耶路撒冷，此后的远征先后攻占尼西亚、安条克与耶路撒冷，建立十字军国家。萨拉丁于 1187 年收复耶路撒冷，第三次十字军无功而返；1291 年阿卡陷落，十字军在黎凡特的据点全部丧失。战争也带来了贸易、翻译与军事技术的交流。',
    introEn:
      'At Clermont in 1095 Pope Urban II called Christians to Jerusalem; the expeditions that followed took Nicaea, Antioch and Jerusalem and founded crusader states. Saladin retook Jerusalem in 1187, the Third Crusade failed to recover it, and with the fall of Acre in 1291 the last Latin outposts were lost, though trade, translation and military technique passed between the sides.',
  },
  'islamic-expansion': {
    intro:
      '622 年穆罕默德迁往麦地那，此后阿拉伯部落在信仰与战利品的驱动下迅速扩张：636 年雅尔穆克之战击败拜占庭，642 年进入埃及，661 年倭马亚王朝定都大马士革，711 年越过直布罗陀进入伊比利亚。到 750 年阿拔斯革命时，哈里发国家的疆域西起西班牙、东至印度河，伊斯兰教与阿拉伯语成为广阔地区的共同纽带。',
    introEn:
      'After Muhammad moved to Medina in 622 Arab tribes expanded rapidly: the Byzantines were beaten at Yarmuk in 636, Egypt was entered in 642, the Umayyads made Damascus their capital in 661 and crossed into Iberia in 711. By the Abbasid revolution of 750 the caliphate stretched from Spain to the Indus, with Islam and Arabic binding a vast region together.',
  },
  'renaissance': {
    intro:
      '从佛罗伦萨的布鲁内莱斯基穹顶到美第奇的宫廷，文艺复兴的艺术家与学者以古希腊罗马为范本，重新思考人、自然与政治。达芬奇、米开朗基罗与拉斐尔把解剖学与透视法引入绘画，马基雅维利写下《君主论》；十五世纪中叶的活字印刷使书籍价格骤降，宗教改革与近代科学都从中受益。',
    introEn:
      'From the dome of Florence cathedral to the Medici court, Renaissance artists and scholars returned to Greek and Roman models and rethought humanity, nature and politics. Leonardo, Michelangelo and Raphael brought anatomy and perspective into painting, Machiavelli wrote The Prince, and printing made books cheap enough to feed the Reformation and modern science.',
  },
  'industrial-revolution': {
    intro:
      '1712 年纽科门蒸汽机用于矿井排水，1769 年瓦特改良的蒸汽机大幅提高效率，纺织、冶金与运输相继机械化。1825 年斯托克顿至达灵顿的铁路通车，1830 年利物浦至曼彻斯特线投入运营；工厂制度、城市化与工人运动随之出现，煤烟与贫富分化也成为工业文明长期的问题。',
    introEn:
      'Newcomen engines drained mines from 1712, the Watt engine of 1769 raised efficiency and textiles, iron and transport were mechanised in turn. The Stockton and Darlington railway opened in 1825 and the Liverpool and Manchester line in 1830; factory discipline, urbanisation and labour movements followed, along with smoke and inequality.',
  },
  'american-revolution': {
    intro:
      '1765 年《印花税法》引发「无代表不纳税」的抗议，1773 年波士顿倾茶事件后冲突升级，1775 年列克星敦的枪声开启独立战争。1776 年《独立宣言》宣布天赋人权，1777 年萨拉托加大捷带来法国参战，1781 年约克镇受降，1783 年巴黎和约确认独立；1787 年制宪会议确立三权分立的联邦体制。',
    introEn:
      'The Stamp Act of 1765 provoked the cry of no taxation without representation, the Boston Tea Party escalated the conflict in 1773 and shots at Lexington opened the war in 1775. The Declaration of Independence of 1776 proclaimed natural rights, Saratoga brought France in, Yorktown forced a surrender in 1781 and the Treaty of Paris confirmed independence; the convention of 1787 framed a federal constitution.',
  },
  'french-revolution': {
    intro:
      '1789 年三级会议与攻占巴士底狱打开革命的闸门，《人权宣言》宣布自由与平等，封建特权被废除。1792 年共和国成立，1793 年路易十六被处决，恐怖统治在内外战争中扩大处决规模；1794 年热月政变结束恐怖，1795 年督政府无力稳定政局，1799 年雾月政变把权力交给拿破仑。',
    introEn:
      'The Estates-General and the storming of the Bastille opened the Revolution in 1789; the Declaration of the Rights of Man proclaimed liberty and equality and feudal privilege was abolished. The republic came in 1792, Louis XVI was executed in 1793 and the Terror widened executions; Thermidor ended it in 1794, the Directory failed and in 1799 Brumaire handed power to Napoleon.',
  },
  'cold-war': {
    intro:
      '1945 年雅尔塔会议划分欧洲势力范围，1946 年丘吉尔的铁幕演说与 1947 年杜鲁门主义把遏制确立为美国战略。1948 年柏林封锁与空运、1949 年北约成立、1950 年朝鲜战争，使冷战从欧洲扩展到亚洲；1962 年古巴导弹危机把世界推到核战争边缘，1989 年柏林墙倒塌与 1991 年苏联解体终结了两极格局。',
    introEn:
      'Yalta divided Europe in 1945, the iron curtain speech of 1946 and the Truman Doctrine of 1947 made containment American strategy, and the Berlin blockade, NATO and the Korean War spread the Cold War from Europe to Asia. The Cuban missile crisis of 1962 brought the world to the nuclear brink; the fall of the Berlin Wall in 1989 and the Soviet collapse in 1991 ended the bipolar order.',
  },
  'china-dynasties': {
    intro:
      '本故事为补全中国王朝主线而新增。公元前 221 年秦灭六国，建立郡县制与统一文字；汉承秦制，武帝通西域、尊儒术，奠定此后王朝的治理框架。隋唐重建统一，科举与大运河把南北连为一体；宋元明清在商业、疆域与人口上各有突破，也在 1840 年的鸦片战争中被卷入世界体系，1911 年辛亥革命结束了帝制。',
    introEn:
      'This story was added to fill the main line of Chinese dynasties. Qin unified the warring states in 221 BCE with commanderies and a common script; Han inherited its institutions, opened the Western Regions and patronised Confucianism. Sui and Tang reunified the country and joined north and south by examinations and the Grand Canal; Song, Yuan, Ming and Qing expanded commerce, territory and population before the Opium War drew China into the world system, and the revolution of 1911 ended the empire.',
  },
  'mesopotamia': {
    intro:
      '约公元前 3100 年，乌鲁克的祭司与工匠在泥板上刻下最早的楔形文字，城市、神庙与灌溉系统随之成形。此后苏美尔、阿卡德、巴比伦与亚述相继称霸，汉谟拉比法典与尼尼微的图书馆留下法律与文学；公元前 539 年巴比伦落入波斯之手，两河流域仍是帝国争衡的核心。',
    introEn:
      'Around 3100 BCE scribes at Uruk pressed the first cuneiform signs into clay, and cities, temples and irrigation followed. Sumerians, Akkadians, Babylonians and Assyrians ruled in turn, leaving the Code of Hammurabi and the library of Nineveh; when Babylon fell to Persia in 539 BCE Mesopotamia remained the heart of imperial rivalry.',
  },
  'ancient-egypt': {
    intro:
      '约公元前 3100 年，上埃及与下埃及统一，法老以神王身分统治尼罗河谷。古王国时期建造吉萨金字塔，中王国与新王国向外扩张，图特摩斯三世与拉美西斯二世把疆域推到努比亚与叙利亚；阿肯那顿的宗教改革、图坦卡蒙的陵墓与罗塞塔石碑，让后世得以重建这段历史。',
    introEn:
      'Around 3100 BCE Upper and Lower Egypt were united under a divine king ruling the Nile valley. The Old Kingdom raised the pyramids of Giza, the Middle and New Kingdoms expanded into Nubia and Syria under Thutmose III and Ramesses II, and the Amarna reform, the tomb of Tutankhamun and the Rosetta Stone let later ages reconstruct the story.',
  },
  'persian-empire': {
    intro:
      '公元前 550 年，居鲁士二世推翻米底，随后征服吕底亚、巴比伦与埃及，建立阿契美尼德帝国。大流士一世以行省总督、贡赋与御道治理帝国，波斯波利斯的浮雕记录万国来朝；公元前 480 年薛西斯在萨拉米斯败于希腊，公元前 330 年波斯波利斯被亚历山大焚毁，帕提亚与萨珊相继继承波斯传统。',
    introEn:
      'In 550 BCE Cyrus II overthrew the Medes and went on to conquer Lydia, Babylon and Egypt, founding the Achaemenid empire. Darius I governed through satraps, tribute and royal roads, and the reliefs of Persepolis record the peoples of the empire; Xerxes lost at Salamis in 480 BCE, Alexander burned Persepolis in 330 BCE, and Parthians and Sasanians inherited the Persian tradition.',
  },
  'rome': {
    intro:
      '公元前 509 年罗马废除王政，建立共和国，元老院与公民大会在战争中扩张；公元前 202 年击败迦太基，公元前 52 年凯撒征服高卢，公元 117 年图拉真把帝国推到最大版图。三世纪危机后帝国东西分治，410 年罗马城被洗劫，476 年西罗马灭亡；东罗马延续至 1453 年，罗马法与拉丁语则进入欧洲各地。',
    introEn:
      'Rome expelled its kings in 509 BCE and built a republic whose senate and assemblies expanded through war; Carthage was defeated in 202 BCE, Caesar conquered Gaul in 52 BCE and Trajan brought the empire to its greatest extent in 117 CE. Division, the sack of Rome in 410 and the fall of the west in 476 followed, while the eastern empire lasted until 1453 and Roman law and Latin spread across Europe.',
  },
  'india-classical': {
    intro:
      '公元前 322 年，旃陀罗笈多建立孔雀王朝，阿育王在公元前 250 年前后皈依佛教并以石柱敕令宣示治国理念；公元四世纪笈多王朝复兴印度教文化，那烂陀寺成为佛教学术中心。笈多之后次大陆长期分裂，1206 年德里苏丹国建立，1526 年莫卧儿入主，1757 年普拉西之战后英国东印度公司取得孟加拉征税权。',
    introEn:
      'Chandragupta founded the Mauryan empire in 322 BCE and Ashoka embraced Buddhism around 250 BCE, proclaiming his rule in pillar edicts; the Gupta revival of the fourth century CE restored Hindu culture and Nalanda became a great Buddhist university. Division followed, then the Delhi Sultanate in 1206, the Mughals in 1526 and, after Plassey in 1757, East India Company rule.',
  },
  'buddhist-path': {
    intro:
      '公元前 528 年，乔达摩在鹿野苑向五比丘初转法轮，僧团与居士网络逐渐形成。阿育王派遣传教使团，佛教经犍陀罗与丝绸之路传入中亚与中国；玄奘在七世纪西行求法，鉴真东渡日本。845 年唐武宗灭佛与 1203 年那烂陀被毁，使佛教在印度本土衰落，却在东亚与东南亚延续。',
    introEn:
      'In 528 BCE Gautama preached his first sermon at Sarnath and a monastic and lay network took shape. Ashoka sent missions and Buddhism travelled through Gandhara and the Silk Road into Central Asia and China; Xuanzang went west in the seventh century and Jianzhen reached Japan. The Tang persecution of 845 and the destruction of Nalanda in 1203 ended Buddhism in India but it flourished in East and Southeast Asia.',
  },
  'byzantium': {
    intro:
      '330 年君士坦丁在博斯普鲁斯海峡营建新都，东罗马帝国以此为中心延续千年。查士丁尼收复西部并编纂法典，1071 年曼齐克特战败后安纳托利亚失守，1204 年第四次十字军攻陷君士坦丁堡，1261 年巴列奥略王朝复国，1453 年奥斯曼攻陷都城，帝国终结；其遗产由东正教世界、俄国与希腊民族国家继承。',
    introEn:
      'Constantine founded his capital on the Bosphorus in 330 and the eastern empire lasted a thousand years around it. Justinian reconquered the west and codified the law; after Manzikert in 1071 Anatolia was lost, the Fourth Crusade sacked the city in 1204, the Palaeologi restored it in 1261 and the Ottomans took it in 1453, leaving the Orthodox world, Russia and Greece to inherit its legacy.',
  },
  'viking-age': {
    intro:
      '793 年林迪斯法恩修道院遭到袭击，维京时代由此开始。丹麦人、挪威人与瑞典人沿河流南下，围攻巴黎、占据约克、在冰岛与格陵兰定居；988 年基辅罗斯接受基督教，1016 年克努特建立北海帝国。1066 年斯坦福桥与黑斯廷斯之后，大规模入侵结束，维京人的贸易与定居网络融入中世纪欧洲。',
    introEn:
      'The raid on Lindisfarne in 793 opened the Viking age. Danes, Norwegians and Swedes sailed up rivers, besieged Paris, occupied York and settled Iceland and Greenland; Kyivan Rus adopted Christianity in 988 and Cnut built a North Sea empire in 1016. After Stamford Bridge and Hastings in 1066 large-scale invasion ended and Viking trade and settlement merged into medieval Europe.',
  },
  'islamic-golden-age': {
    intro:
      '762 年阿拔斯王朝营建巴格达，哈里发资助翻译运动，希腊哲学、印度数学与波斯天文学在此汇合；花拉子米的代数、伊本西那的医学与光学研究影响欧洲数百年。科尔多瓦与开罗的图书馆、医院与天文台同样兴盛。1258 年蒙古攻陷巴格达，阿拔斯王朝终结，但知识传统经伊比利亚与奥斯曼延续。',
    introEn:
      'The Abbasids founded Baghdad in 762 and caliphs sponsored translation, where Greek philosophy, Indian mathematics and Persian astronomy met; al-Khwarizmi on algebra and Ibn Sina on medicine shaped Europe for centuries. Libraries, hospitals and observatories flourished in Cordoba and Cairo too. Baghdad fell to the Mongols in 1258, but the tradition survived through Iberia and the Ottomans.',
  },
  'black-death': {
    intro:
      '1346 年，蒙古军队围攻黑海港口卡法，鼠疫随船只传入君士坦丁堡与威尼斯，1348 年波及法国南部与英格兰。此后疫情以数十年为周期复发，劳动力锐减、地租下降，农奴制松动；城市建立检疫与隔离制度，公共卫生管理逐渐成形。1894 年鼠疫杆菌被分离，这场瘟疫才被真正理解。',
    introEn:
      'In 1346 plague reached the Black Sea port of Kaffa and travelled by ship to Constantinople and Venice, spreading to southern France and England by 1348. Recurring outbreaks cut the labour force, lowered rents and weakened serfdom; cities built quarantine systems and public health took shape. The bacillus was identified in 1894, finally explaining the disease.',
  },
  'ottoman-rise': {
    intro:
      '1326 年奥斯曼人夺取布尔萨，1453 年攻陷君士坦丁堡，1517 年征服埃及并取得哈里发头衔，苏莱曼一世时期帝国达到鼎盛，控制巴尔干、两河流域与北非海岸。1683 年维也纳城下受挫后帝国转入守势，1699 年《卡尔洛维茨条约》首次大规模割地；十九世纪的改革未能阻止解体，1922 年苏丹制被废除。',
    introEn:
      'The Ottomans took Bursa in 1326, Constantinople in 1453 and Egypt with the caliphate in 1517; under Suleiman the empire reached its height across the Balkans, Mesopotamia and North Africa. After failing before Vienna in 1683 it went on the defensive and ceded lands at Karlowitz in 1699; nineteenth-century reform could not prevent dissolution and the sultanate was abolished in 1922.',
  },
  'indian-ocean': {
    intro:
      '印度洋的季风使帆船可以按季节往返，亚丁、摩加迪沙、基尔瓦、卡利卡特与马六甲因此成为节点。阿拉伯、印度与中国的商人用香料、棉布、瓷器与白银交易，伊斯兰教与佛教随商路传播。1498 年达伽马抵达印度，1511 年葡萄牙攻占马六甲，1602 年荷兰东印度公司成立，欧洲势力逐步介入；1869 年苏伊士运河通航再次改变航线。',
    introEn:
      'Monsoon winds let sailing ships cross the Indian Ocean seasonally, linking Aden, Mogadishu, Kilwa, Calicut and Malacca. Arab, Indian and Chinese merchants traded spices, cotton, porcelain and silver, and Islam and Buddhism travelled with them. Da Gama reached India in 1498, Portugal took Malacca in 1511, the Dutch East India Company was chartered in 1602 and the Suez Canal of 1869 changed the routes again.',
  },
  'reformation': {
    intro:
      '1517 年，维滕贝格的马丁路德发表《九十五条论纲》，质疑赎罪券与教皇权威；印刷术使论战迅速传遍欧洲。加尔文在日内瓦建立改革宗，英国国王与罗马决裂，1555 年《奥格斯堡和约》确认诸侯可决定领地的信仰。1618 年布拉格掷出窗外事件引发三十年战争，1648 年《威斯特伐利亚和约》确立了宗教与政治的新秩序。',
    introEn:
      'In 1517 Martin Luther issued his Ninety-five Theses against indulgences and papal authority, and printing carried the controversy across Europe. Calvin built a reformed church in Geneva, England broke with Rome, and the Peace of Augsburg of 1555 let princes choose the faith of their lands. The Defenestration of Prague in 1618 began the Thirty Years War, settled by the Peace of Westphalia in 1648.',
  },
  'napoleon': {
    intro:
      '1799 年雾月政变后，拿破仑以第一执政身分稳定法国，1804 年称帝并颁布《民法典》。1805 年奥斯特里茨、1806 年耶拿的胜利使他控制欧洲大陆，1812 年远征俄国失败成为转折；1813 年莱比锡战败，1814 年退位流放厄尔巴岛，1815 年百日王朝在滑铁卢终结。他的法典、行政制度与民族主义动员深刻影响了十九世纪。',
    introEn:
      'After Brumaire in 1799 Napoleon stabilised France as First Consul, crowned himself in 1804 and issued the Civil Code. Victories at Austerlitz in 1805 and Jena in 1806 gave him the continent, but the Russian campaign of 1812 broke his power; Leipzig in 1813 led to abdication, Elba and the Hundred Days that ended at Waterloo in 1815. His code, administration and nationalist mobilisation shaped the nineteenth century.',
  },
  'latin-america': {
    intro:
      '1808 年拿破仑入侵西班牙，宗主国权威动摇，拉美各地成立自治委员会。1810 年加拉加斯起义，1816 年阿根廷宣布独立，1819 年玻利瓦尔翻越安第斯山解放新格拉纳达，1821 年墨西哥与秘鲁独立，1822 年巴西脱离葡萄牙。独立后各国面临考迪罗政治、奴隶制与边界争端，巴拿马运河与美国的干预又长期塑造其命运。',
    introEn:
      'The Napoleonic invasion of Spain in 1808 weakened royal authority and juntas formed across Latin America. Caracas rose in 1810, Argentina declared independence in 1816, Bolivar crossed the Andes in 1819, Mexico and Peru became independent in 1821 and Brazil left Portugal in 1822. Caudillo politics, slavery and border disputes followed, while the Panama Canal and US intervention shaped the region.',
  },
  'meiji': {
    intro:
      '1853 年，美国舰队驶入浦贺，要求日本开国；幕府的权威动摇，1868 年倒幕派以「大政奉还」建立明治政府。废藩置县、征兵制、地税改革与殖产兴业使日本迅速工业化，1872 年铁路通车，1889 年颁布帝国宪法。1894 年甲午战争、1904 年日俄战争胜利后，日本跻身列强；1945 年战败后，明治体制在占领改革中被重塑。',
    introEn:
      'In 1853 a US squadron entered Uraga and forced Japan to open; the shogunate lost authority and in 1868 the Meiji government replaced it. Abolition of domains, conscription, land tax reform and state-led industry industrialised the country, with the first railway in 1872 and a constitution in 1889. Victories over China in 1894 and Russia in 1904 made Japan a great power; defeat in 1945 and occupation remade the Meiji system.',
  },
  'scramble-africa': {
    intro:
      '1884 年柏林会议为列强瓜分非洲制定规则，此后三十年法国、英国、德国、比利时与葡萄牙通过条约、探险与战争占领几乎整个大陆。1882 年英国占领埃及，1896 年埃塞俄比亚在阿杜瓦击败意大利，1899 年布尔战争爆发；1914 年非洲仅剩埃塞俄比亚与利比里亚独立。殖民统治留下边界、资源掠夺与族群政治的长久影响。',
    introEn:
      'The Berlin Conference of 1884 set rules for partition and over the next thirty years France, Britain, Germany, Belgium and Portugal took almost the whole continent by treaty, exploration and war. Britain occupied Egypt in 1882, Ethiopia defeated Italy at Adwa in 1896 and the Boer War began in 1899; by 1914 only Ethiopia and Liberia were independent, and colonial rule left lasting borders, extraction and ethnic politics.',
  },
  'decolonization': {
    intro:
      '1947 年印度与巴基斯坦独立，1954 年越南在奠边府击败法国，1955 年万隆会议提出不结盟与反殖民的诉求，1957 年加纳独立，1960 年十七个非洲国家建国。1962 年阿尔及利亚独立，1975 年莫桑比克与安哥拉摆脱葡萄牙统治；1990 年纳米比亚独立，1997 年香港回归中国，殖民帝国体系基本终结。独立后的国家面对边界、经济依附与冷战干预的难题。',
    introEn:
      'India and Pakistan became independent in 1947, Vietnam defeated France at Dien Bien Phu in 1954, the Bandung conference of 1955 voiced non-alignment and anti-colonial demands, Ghana became independent in 1957 and seventeen African states followed in 1960. Algeria left France in 1962, Mozambique and Angola left Portugal in 1975, Namibia became independent in 1990 and Hong Kong returned to China in 1997, ending the colonial empires.',
  },
};

export function coverFor(storyId: string): StoryCover | undefined {
  return STORY_COVERS[storyId];
}
