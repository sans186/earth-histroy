import type { Story } from '@/types/story';
import { PLACES } from '@/data/storyPlaces';
import { ANCIENT_STORIES } from '@/data/stories.ancient';
import { MEDIEVAL_STORIES } from '@/data/stories.medieval';
import { MODERN_STORIES } from '@/data/stories.modern';

/**
 * Guided stories. Coordinates are real city centres; durations are in
 * milliseconds, long enough to read a two-line caption without rushing.
 * Chinese copy is the original; `*En` carries the English translation.
 */
export const STORIES: Story[] = [
  {
    id: 'silk-road',
    title: '丝绸之路',
    titleEn: 'Silk Road',
    subtitle: '从长安出发，经河西走廊与中亚绿洲抵达地中海，商队把丝绸、香料与信仰带到彼此的城市',
    subtitleEn: 'From Changan through the Hexi corridor and Central Asian oases to the Mediterranean, caravans carried silk, spices and faith between distant cities',
    steps: [
      {
        year: -138,
        lon: 108.9,
        lat: 34.3,
        height: 1200000,
        title: '长安',
        titleEn: "Chang'an",
        route: 'land',
        caption:
          '公元前 138 年，张骞奉汉武帝之命自长安西行，欲联络大月氏共击匈奴，以断其右臂。使团取道陇西进入河西，为匈奴所扣，滞留多年，据载前后十余年方得东归。汉朝随后经营河西、设郡置关，长安遂成丝路东端的起点，丝绸、漆器与文书由此西传。',
        captionEn:
          "In 138 BCE Zhang Qian set out west from Chang'an. The city became the eastern terminus of the Silk Road, sending silk, lacquerware and documents into the Hexi Corridor.",
        radiusKm: 220,
        duration: 4500,
      },
      {
        year: -128,
        lon: 66.9,
        lat: 39.6,
        height: 1200000,
        title: '撒马尔罕',
        titleEn: 'Samarkand',
        route: 'land',
        caption:
          '公元前 128 年前后，张骞的副使抵达粟特城邦。据载，撒马尔罕一带的市集上可见来自中国的丝帛与邛竹杖，印度的香料与波斯的银器亦汇于此。粟特商人往来于草原与绿洲之间，充当货物与消息的中介，其商站网络绵延至长安。',
        captionEn:
          "Zhang Qian's envoys reached the Sogdian city-states. In Samarkand's bazaar, Chinese silk met Indian spices and Persian silverwork.",
        radiusKm: 250,
        duration: 4300,
      },
      {
        year: -111,
        lon: 94.7,
        lat: 40.1,
        height: 1150000,
        title: '敦煌',
        titleEn: 'Dunhuang',
        route: 'land',
        caption:
          '公元前 111 年，汉武帝分置敦煌郡，玉门关与阳关控扼西域门户，河西四郡至此完备。商队出关需验传符、补给粮秣，僧人亦在此驻足译经。莫高窟自十六国时期开凿，壁画与经卷累积千年，敦煌成为丝路上宗教与商贸交汇的枢纽。',
        captionEn:
          'Emperor Wu of Han established Dunhuang Commandery; the Yumen and Yangguan passes guarded the gateway to the Western Regions. Caravans and monks resupplied and translated sutras here, and the lamps of Mogao burned for a thousand years.',
        // Rough footprint of the Hexi Corridor between the Qilian mountains and the desert.
        region: [
          [103.5, 38.8],
          [101.5, 36.5],
          [96.0, 37.5],
          [94.0, 39.0],
          [93.5, 40.5],
          [99.0, 41.8],
          [103.0, 40.0],
        ],
        regionLabel: '河西走廊',
        duration: 4200,
      },
      {
        year: 73,
        lon: 79.92,
        lat: 37.11,
        height: 1200000,
        title: '于阗',
        titleEn: 'Khotan',
        route: 'land',
        caption:
          '约公元 73 年，班超经营西域，于阗归附汉朝，塔里木盆地南道的商队由此通行。于阗位于昆仑山北麓，玉龙喀什河出产美玉，僧人自印度携经卷东来，在此建寺译经。绿洲依靠雪山融水灌溉，商队以驼马换取丝帛与玉石，南道与北道在疏勒会合。',
        captionEn:
          'Around 73 CE Ban Chao brought Khotan under Han influence and the southern Tarim route reopened. The oasis, watered by mountain meltwater, traded jade for silk while monks from India founded monasteries and translated sutras.',
        radiusKm: 220,
        duration: 4400,
      },
      {
        year: 117,
        lon: 12.5,
        lat: 41.9,
        height: 1100000,
        title: '罗马',
        titleEn: 'Rome',
        route: 'land',
        caption:
          '117 年，图拉真在位末期，罗马帝国版图达到极盛，地中海几乎成为内海。东方丝绸经帕提亚与红海航路运抵罗马，价格极为高昂，据载与同等重量的黄金相当。元老院曾多次下令限制男子穿着丝绸，以遏制金银外流，然禁令收效有限。',
        captionEn:
          'Under Trajan the Roman Empire reached its height. Eastern silk was a luxury in Rome, and the Senate repeatedly tried to restrict its consumption.',
        radiusKm: 320,
        duration: 4200,
      },
      {
        year: 226,
        lon: 44.58,
        lat: 33.09,
        height: 1200000,
        title: '泰西封',
        titleEn: 'Ctesiphon',
        route: 'land',
        caption:
          '226 年，萨珊王朝取代帕提亚，仍以泰西封为都，控制波斯湾与两河之间的商路。萨珊王室对过境丝绸课税，银币随商队流入中亚与印度。城中宫廷、火庙与作坊并存，丝绸在此换手后经叙利亚港口转运地中海，丝路西段的秩序由波斯维持。',
        captionEn:
          'In 226 the Sasanians replaced the Parthians and kept Ctesiphon as their capital, taxing silk that moved between the Persian Gulf and Mesopotamia. Silver drachms travelled with the caravans, linking the overland route to Syrian ports.',
        radiusKm: 300,
        duration: 4400,
      },
      {
        year: 330,
        lon: 28.9,
        lat: 41.0,
        height: 1150000,
        title: '君士坦丁堡',
        titleEn: 'Constantinople',
        route: 'land',
        caption:
          '330 年，君士坦丁大帝将帝国新都定于博斯普鲁斯海峡西岸，以自己之名命名。城市扼守欧亚之间的水路，黑海的粮食与东方的货物皆须经此转运。丝绸在此被课以重税，朝廷设专门机构控制紫色丝料，丝路西端的贸易秩序由此确立。',
        captionEn:
          'Constantinople became the new capital of the Roman Empire. The Bosphorus held the passage between Europe and Asia, and silk was transshipped here under heavy tariffs.',
        radiusKm: 220,
        duration: 4300,
      },
      {
        year: 661,
        lon: 36.3,
        lat: 33.5,
        height: 1250000,
        title: '大马士革',
        titleEn: 'Damascus',
        route: 'land',
        caption:
          '661 年，穆阿维叶在大马士革被拥立为哈里发，倭马亚王朝自此定都于此。商队由城中出发，西连地中海港口，东经两河流域通往中亚与长安，南北则接阿拉伯半岛的商路。沿途驿站相继设立，货物与钱币随之流通，大马士革成为东西贸易的重要中转站。',
        captionEn:
          "The Umayyads made Damascus their capital. Caravans left here to link Mediterranean ports with Mesopotamia, and onward to Central Asia and Chang'an.",
        radiusKm: 240,
        duration: 4500,
      },
      {
        year: 762,
        lon: 44.4,
        lat: 33.3,
        height: 1200000,
        title: '巴格达',
        titleEn: 'Baghdad',
        route: 'land',
        caption:
          '762 年，阿拔斯哈里发曼苏尔在底格里斯河畔营建巴格达，以圆形城墙环护宫殿与清真寺。城市地处两河与波斯湾航路之间，东方货物可经海路入港，再由陆路转往叙利亚与地中海。巴格达遂成西段商路枢纽，丝绸、瓷器与香料在此集散。',
        captionEn:
          'The Abbasids founded Baghdad; the Round City on the Tigris became the hub of the western route, gathering eastern goods via the Persian Gulf and the overland roads.',
        radiusKm: 320,
        duration: 4400,
      },
      {
        year: 1087,
        lon: 118.59,
        lat: 24.91,
        height: 1200000,
        title: '泉州',
        titleEn: 'Quanzhou',
        route: 'sea',
        caption:
          '1087 年，北宋在泉州设市舶司，管理海上贸易与关税。泉州港连接南海与印度洋，瓷器、丝绸与香料在此装卸，阿拉伯与波斯商人聚居城南。南宋时泉州跃居东方大港，市舶收入成为财政重要来源，海上丝路与陆路并行的格局至此成形。',
        captionEn:
          'In 1087 the Northern Song set up a maritime trade office at Quanzhou. The port linked the South China Sea with the Indian Ocean, handling porcelain, silk and spices, and under the Southern Song it became one of the great harbours of Asia.',
        radiusKm: 220,
        duration: 4400,
      },
      {
        year: 1271,
        lon: 12.3,
        lat: 45.4,
        height: 1200000,
        title: '威尼斯',
        titleEn: 'Venice',
        route: 'land',
        caption:
          '1271 年，马可·波罗随父亲与叔父自威尼斯启程东行，取道地中海东岸与蒙古驿路前往上都。威尼斯凭舰队与商站网络控制亚得里亚海贸易，并从埃及与黑海两路转运东方货物。此后数百年，这座潟湖城邦长期居于欧洲与东方贸易的前列。',
        captionEn:
          'Marco Polo set out east from Venice. With its fleet and trading stations, the lagoon city carried Silk Road commerce toward its later peak.',
        radiusKm: 220,
        duration: 4300,
      },
    ],
  },
  {
    id: 'age-of-discovery',
    title: '大航海',
    titleEn: 'Age of Discovery',
    subtitle: '十五到十六世纪，葡萄牙与西班牙船队绕过非洲、横渡大西洋与太平洋，把各大洲连成一张地图',
    subtitleEn: 'In the fifteenth and sixteenth centuries Portuguese and Spanish fleets rounded Africa and crossed the Atlantic and Pacific, drawing the continents onto one map',
    steps: [
      {
        year: 1415,
        lon: -9.14,
        lat: 38.72,
        height: 1200000,
        title: '里斯本',
        titleEn: 'Lisbon',
        route: 'sea',
        caption:
          '15 世纪初，葡萄牙以里斯本为基地探索非洲西岸，恩里克王子主持航海事务，资助船队南下。航海者在马德拉、亚速尔与几内亚湾积累风向、洋流与海图知识。里斯本由此成为大西洋航行的情报与补给中心，为后来的远洋探索奠定基础。',
        captionEn:
          'In the early 15th century Portugal explored West Africa from Lisbon; Prince Henry funded voyages that built up knowledge of winds and sea charts.',
        radiusKm: 220,
        duration: 4200,
      },
      {
        year: 1415,
        lon: -5.32,
        lat: 35.89,
        height: 1000000,
        title: '休达',
        titleEn: 'Ceuta',
        route: 'sea',
        caption:
          '1415 年，葡萄牙国王若昂一世率军攻占北非的休达，控制直布罗陀海峡南岸，并在此修筑城防。此役被视为葡萄牙海外扩张的开端，王室由此获得北非贸易与十字军声望。随后船队沿非洲西岸南下，寻找通往西非黄金与香料产地的新航路。',
        captionEn:
          'In 1415 Portugal seized Ceuta, controlling the southern shore of the Strait of Gibraltar and turning its ambitions toward the Atlantic and Africa.',
        radiusKm: 200,
        duration: 4000,
      },
      {
        year: 1420,
        lon: -16.91,
        lat: 32.65,
        height: 1000000,
        title: '马德拉',
        titleEn: 'Madeira',
        route: 'sea',
        caption:
          '1420 年前后，葡萄牙航海者抵达马德拉群岛并开始殖民，在岛上试种甘蔗与葡萄，引入牲畜与作物。甘蔗种植需要大量劳力与水源，灌溉渠与种植园制度随之建立。马德拉的糖与葡萄酒成为王室收入来源，也为大西洋岛屿的殖民经营提供了范本。',
        captionEn:
          'Portugal settled Madeira; sugar planting and victualling turned the Atlantic island into a testing ground for ocean voyages.',
        // Rough footprint of the Madeira archipelago.
        region: [
          [-17.3, 32.9],
          [-16.6, 32.9],
          [-16.6, 32.6],
          [-17.3, 32.6],
        ],
        regionLabel: '马德拉群岛',
        duration: 4000,
      },
      {
        year: 1462,
        lon: -23.51,
        lat: 14.93,
        height: 1300000,
        title: '佛得角',
        titleEn: 'Cape Verde',
        route: 'sea',
        caption:
          '1462 年前后，葡萄牙船队抵达佛得角群岛并建立据点，大西洋航线继续向南延伸。群岛地处几内亚湾航路要冲，成为贩运西非黄金、象牙与奴隶的中转站，葡萄牙王室在此设立商站并课税。甘蔗种植与奴隶贸易由此进入跨洋体系，大西洋经济开始成形。',
        captionEn:
          'The fleet reached the Cape Verde Islands, pushing the Atlantic route further south and drawing the slave trade and sugar into a transoceanic system.',
        // Rough footprint of the Cape Verde archipelago.
        region: [
          [-25.5, 17.3],
          [-22.6, 17.3],
          [-22.6, 14.7],
          [-25.5, 14.7],
        ],
        regionLabel: '佛得角群岛',
        duration: 4100,
      },
      {
        year: 1488,
        lon: 18.47,
        lat: -34.36,
        height: 1500000,
        title: '好望角',
        titleEn: 'Cape of Good Hope',
        route: 'sea',
        caption:
          '1488 年，迪亚士率船队自葡萄牙南下，遭遇风暴后绕过非洲南端，命名风暴角，后由国王改称好望角。此行证明大西洋与印度洋相通，为直达印度的航线扫清了最后障碍。达伽马十年后沿此航路抵达卡利卡特，欧洲与印度洋的直航自此建立。',
        captionEn:
          'In 1488 Dias rounded the Cape of Good Hope, proving the Atlantic and Indian Oceans connect and clearing the last obstacle to a sea route to India.',
        // Rough footprint of the Cape of Good Hope and its approaches.
        region: [
          [18.0, -33.9],
          [19.2, -34.0],
          [19.6, -34.9],
          [18.2, -34.9],
        ],
        regionLabel: '好望角',
        duration: 4300,
      },
      {
        year: 1492,
        lon: -74.48,
        lat: 24.04,
        height: 1800000,
        title: '圣萨尔瓦多',
        titleEn: 'San Salvador',
        route: 'sea',
        caption:
          '1492 年，哥伦布率船队横渡大西洋，在巴哈马群岛登陆，随后在伊斯帕尼奥拉岛建立据点。此行的目标本是寻找通往亚洲的西航路，却将美洲纳入欧洲的视野。此后西班牙以美洲为基地开采白银、经营种植园，欧洲与美洲被纳入同一贸易网络。',
        captionEn:
          'In 1492 Columbus crossed the Atlantic and landed in the Bahamas, binding Europe and the Americas into one trading network.',
        // Rough footprint of the Bahamas, where the first landfall was made.
        region: [
          [-78.5, 26.0],
          [-72.0, 26.5],
          [-72.5, 22.5],
          [-78.0, 22.0],
        ],
        regionLabel: '巴哈马群岛',
        duration: 4500,
      },
      {
        year: 1498,
        lon: 75.78,
        lat: 11.25,
        height: 1400000,
        title: '卡利卡特',
        titleEn: 'Calicut',
        route: 'sea',
        caption:
          '1498 年，达伽马绕过好望角抵达印度西海岸的卡利卡特，与当地统治者商谈通商，因关税与礼物之争未果。葡萄牙人绕开地中海与阿拉伯中间商，直接采购胡椒与香料，触动了旧有的贸易格局。此后葡萄牙在科钦、果阿设立商站，以舰队维持海上优势。',
        captionEn:
          "In 1498 Vasco da Gama reached Calicut on India's west coast, bypassing Mediterranean middlemen and bringing the spice trade to Europe by sea.",
        // Rough footprint of the Malabar coast around Calicut.
        region: [
          [74.6, 12.5],
          [76.4, 12.0],
          [77.0, 10.0],
          [75.0, 9.8],
        ],
        regionLabel: '马拉巴尔海岸',
        duration: 4400,
      },
      {
        year: 1510,
        lon: 73.83,
        lat: 15.5,
        height: 1200000,
        title: '果阿',
        titleEn: 'Goa',
        route: 'sea',
        caption:
          '1510 年，阿尔布克尔克攻占果阿，设葡属印度的总督府与商站。果阿扼守印度西海岸，连接霍尔木兹、马六甲与里斯本，葡萄牙以舰队与要塞维持航线。城中建教堂、医院与货栈，香料与布匹在此集散，欧洲人在印度洋的据点体系由此成形。',
        captionEn:
          'In 1510 Albuquerque took Goa and made it the seat of Portuguese India. The port linked Hormuz, Malacca and Lisbon, and warehouses, churches and a garrison sustained a chain of fortified stations across the Indian Ocean.',
        radiusKm: 220,
        duration: 4400,
      },
      {
        year: 1511,
        lon: 102.25,
        lat: 2.19,
        height: 1200000,
        title: '马六甲',
        titleEn: 'Malacca',
        route: 'sea',
        caption:
          '1511 年，葡萄牙将领阿尔布克尔克攻占马六甲，控制东西方海上咽喉。马六甲素为印度洋与南海商路的交汇处，货物在此转运、征税。葡萄牙据城设防，向过往商船征收关税，招徕各地商人经营贸易，印度洋与南海商路被连成一体。',
        captionEn:
          'In 1511 Portugal took Malacca, seizing the maritime choke point between East and West and linking the Indian Ocean and South China Sea routes.',
        // Rough footprint of the Strait of Malacca.
        region: [
          [100.0, 3.0],
          [103.5, 2.8],
          [104.0, 1.2],
          [100.5, 1.0],
        ],
        regionLabel: '马六甲海峡',
        duration: 4300,
      },
      {
        year: 1519,
        lon: -5.99,
        lat: 37.39,
        height: 1200000,
        title: '塞维利亚',
        titleEn: 'Seville',
        route: 'sea',
        caption:
          '1519 年，麦哲伦船队自塞维利亚出航，经大西洋南下，沿南美东岸寻找海峡，绕过南美大陆进入太平洋，向西寻找香料群岛。途中麦哲伦死于菲律宾，部分船员被当地人所杀，船队由埃尔卡诺带领继续西行。1522 年余部返回西班牙，完成人类首次环球航行。',
        captionEn:
          "In 1519 Magellan's fleet sailed from Seville westward for the Spice Islands, completing the first circumnavigation of the globe.",
        radiusKm: 220,
        duration: 4300,
      },
      {
        year: 1521,
        lon: -99.13,
        lat: 19.43,
        height: 1300000,
        title: '特诺奇蒂特兰',
        titleEn: 'Tenochtitlan',
        route: 'sea',
        caption:
          '1521 年，科尔特斯攻陷阿兹特克都城特诺奇蒂特兰，帝国随之瓦解。西班牙人在湖上城墟营建墨西哥城，以教堂取代神庙，推行委托监护制并开采银矿。美洲的人口与作物由此卷入大西洋贸易，玉米、马铃薯与白银开始改变欧洲与亚洲的市场。',
        captionEn:
          'In 1521 Cortés took Tenochtitlan and the Aztec empire collapsed. Mexico City rose on the ruins; encomiendas and silver mines drew American labour, maize, potatoes and bullion into an Atlantic economy that soon reached Asia.',
        radiusKm: 220,
        duration: 4400,
      },
      {
        year: 1565,
        lon: -99.9,
        lat: 16.85,
        height: 2000000,
        title: '阿卡普尔科',
        titleEn: 'Acapulco',
        route: 'sea',
        caption:
          '1565 年，乌尔达内塔自菲律宾返航，发现自西向东横渡太平洋的航线，阿卡普尔科成为大帆船的终点。此后每年船队自墨西哥运白银至马尼拉，换取中国丝绸与瓷器，跨太平洋贸易定期化。白银经此流入中国，把美洲、亚洲与欧洲连成一条循环的商路。',
        captionEn:
          'In 1565 Urdaneta found the westward return route across the Pacific, and Acapulco became the terminus of the Manila galleons. Silver sailed west to Manila for Chinese silk and porcelain, tying the Americas, Asia and Europe into one circuit.',
        radiusKm: 220,
        duration: 4400,
      },
      {
        year: 1571,
        lon: 120.98,
        lat: 14.6,
        height: 1600000,
        title: '马尼拉',
        titleEn: 'Manila',
        route: 'sea',
        caption:
          '1571 年，西班牙人莱加斯皮在吕宋岛建立马尼拉城，以其为统治菲律宾的中心。大帆船每年自阿卡普尔科运来美洲白银，换取中国的丝绸、瓷器与东南亚的香料。跨太平洋贸易网由此成形，白银大量流入中国，也改变了东亚的货币与市场格局。',
        captionEn:
          'In 1571 Spain founded Manila; the galleons carried American silver to China, bringing a trans-Pacific trade network into being.',
        // Rough footprint of Manila Bay and its approaches.
        region: [
          [120.5, 14.9],
          [121.4, 15.0],
          [121.6, 14.3],
          [120.6, 14.2],
        ],
        regionLabel: '马尼拉湾',
        duration: 4500,
      },
    ],
  },
  {
    id: 'world-wars',
    title: '世界大战',
    titleEn: 'World Wars',
    subtitle: '1914 到 1945 年，两场全球战争从萨拉热窝打到柏林，重塑了帝国、边界与普通人的生活',
    subtitleEn: 'From Sarajevo to Berlin, two global wars between 1914 and 1945 remade empires, borders and the lives of ordinary people',
    steps: [
      {
        year: 1914,
        lon: 18.41,
        lat: 43.86,
        height: 900000,
        title: '萨拉热窝',
        titleEn: 'Sarajevo',
        caption:
          '1914 年，奥匈帝国皇储斐迪南大公在萨拉热窝遇刺，凶手为波斯尼亚塞族青年普林西普，刺杀由塞尔维亚的秘密组织策动。奥匈在德国支持下向塞尔维亚发出最后通牒，俄国随即动员，同盟体系连锁启动。数周之内，欧洲主要国家相继动员、宣战，战火遍及全欧。',
        captionEn:
          'In 1914 Archduke Franz Ferdinand was assassinated in Sarajevo; alliance commitments cascaded and Europe slid into the First World War within weeks.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1914,
        lon: 3.4,
        lat: 49.05,
        height: 900000,
        title: '马恩河',
        titleEn: 'Marne',
        caption:
          '1914 年，德军逼近巴黎，法军与英国远征军在马恩河一线发起反攻，即第一次马恩河战役。联军利用德军右翼兵力削弱、战线过长的空隙，迫使其后撤，施里芬计划宣告破产。西线从此转入漫长的堑壕战，双方沿阵地长期对峙，反复争夺。',
        captionEn:
          'The 1914 Battle of the Marne stopped the German advance on Paris, ruined the Schlieffen Plan and turned the Western Front into long trench warfare.',
        // Rough footprint of the Marne front east of Paris.
        region: [
          [2.2, 49.2],
          [3.8, 49.3],
          [4.0, 48.7],
          [2.3, 48.6],
        ],
        regionLabel: '马恩河',
        duration: 4300,
      },
      {
        year: 1916,
        lon: 5.38,
        lat: 49.16,
        height: 850000,
        title: '凡尔登',
        titleEn: 'Verdun',
        caption:
          '1916 年，德军以凡尔登为目标，意图消耗法军主力，法军由贝当指挥，沿唯一补给公路昼夜增援。同年英法联军在索姆河发起攻势以牵制德军，坦克首次投入战场，却因数量稀少未能突破。两役伤亡以数十万计，战线几乎未动，工业化战争的残酷暴露无遗。',
        captionEn:
          "In 1916 Germany attacked Verdun to bleed the French army, while the British and French struck on the Somme. Tanks went into battle for the first time there, yet neither offensive moved the line and the cost in lives exposed industrial war at its worst.",
        // Rough footprint of the Verdun salient on the Meuse.
        region: [
          [4.9, 49.4],
          [5.9, 49.4],
          [6.0, 49.0],
          [4.8, 49.0],
        ],
        regionLabel: '凡尔登',
        duration: 4300,
      },
      {
        year: 1917,
        lon: 30.32,
        lat: 59.93,
        height: 1200000,
        title: '彼得格勒',
        titleEn: 'Petrograd',
        route: 'land',
        caption:
          '1917 年，彼得格勒爆发二月革命，沙皇尼古拉二世退位，临时政府继续作战；十月革命后布尔什维克掌权，次年与德国签约退出战争。同年美国以无限制潜艇战为由对德宣战，兵员与贷款源源运抵欧洲。战争天平转向协约国，各国后方的粮食与兵员动员也接近极限。',
        captionEn:
          'In 1917 the February Revolution in Petrograd forced Tsar Nicholas II to abdicate, and after the October Revolution the Bolsheviks took power and left the war. The United States entered the same year, tipping the balance toward the Allies.',
        radiusKm: 300,
        duration: 4400,
      },
      {
        year: 1918,
        lon: 2.83,
        lat: 49.42,
        height: 1000000,
        title: '贡比涅',
        titleEn: 'Compiègne',
        route: 'land',
        caption:
          '1918 年秋，协约国在西线发起总攻，德军防线接连崩溃，同盟国相继退出战争。11 月 11 日，双方在贡比涅森林的火车车厢内签署停战协定，西线战事当日停止。四年战争造成约千万军人死亡，四个帝国相继瓦解，欧洲地图被改写。',
        captionEn:
          'In autumn 1918 the Allied counter-offensive broke the German line and the Central Powers sought peace. The armistice was signed in a railway carriage at Compiègne on 11 November; some ten million soldiers had died and four empires had fallen.',
        radiusKm: 220,
        duration: 4400,
      },
      {
        year: 1919,
        lon: 2.13,
        lat: 48.8,
        height: 1000000,
        title: '凡尔赛',
        titleEn: 'Versailles',
        caption:
          '1919 年，《凡尔赛条约》在凡尔赛宫镜厅签署，战胜国依据各自的利益重划欧洲版图。德国被要求承担战争责任、割让领土、限制军备并支付赔款，莱茵兰实行非军事化。条约埋下新的冲突种子，也深刻影响了此后二十年的欧洲秩序与民族关系。',
        captionEn:
          'The Treaty of Versailles was signed in 1919, redrawing Europe and punishing Germany, and sowing the seeds of a new conflict.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1939,
        lon: 18.65,
        lat: 54.35,
        height: 900000,
        title: '格但斯克',
        titleEn: 'Gdańsk',
        caption:
          '1939 年，德国军队进攻波兰，但泽与波兰走廊的归属成为导火索，德军以装甲部队与空军协同推进，实施闪击战。英法依约对德宣战，苏联亦自东面出兵，波兰在数周内陷落，政府流亡海外。欧洲再次陷入战火，第二次世界大战全面爆发。',
        captionEn:
          'In 1939 Germany invaded Poland and Britain and France declared war, beginning the Second World War across Europe.',
        radiusKm: 220,
        duration: 4400,
      },
      {
        year: 1940,
        lon: 2.38,
        lat: 51.03,
        height: 850000,
        title: '敦刻尔克',
        titleEn: 'Dunkirk',
        caption:
          '1940 年，德军装甲部队切断英法联军退路，将联军压缩在敦刻尔克海滨的狭小地带。英国动员军舰与民用船只参与救援，据载约三十万人撤回本土，其中多为英军。联军虽丢弃重装装备，却保住了日后反攻的骨干力量，士气得以维系。',
        captionEn:
          'In 1940 the British and French armies withdrew from Dunkirk to Britain; they abandoned heavy equipment but saved the core of a future counter-offensive.',
        // Rough footprint of the Dunkirk evacuation perimeter.
        region: [
          [2.1, 51.15],
          [2.7, 51.15],
          [2.8, 50.85],
          [2.2, 50.85],
        ],
        regionLabel: '敦刻尔克',
        duration: 4300,
      },
      {
        year: 1941,
        lon: 37.62,
        lat: 55.75,
        height: 1100000,
        title: '莫斯科',
        titleEn: 'Moscow',
        caption:
          '1941 年，德军发动对莫斯科的进攻，代号台风，装甲部队一度推进至城郊。苏军依托纵深防御与预备队反击，加之冬季严寒与补给困难，德军的闪电战首次遭遇战略失败。东线战局由此转向长期消耗，苏军随后在斯大林格勒一线展开反攻。',
        captionEn:
          'The German drive on Moscow faltered in 1941, the first strategic failure of blitzkrieg, and the Eastern Front settled into a war of attrition.',
        radiusKm: 300,
        duration: 4400,
      },
      {
        year: 1941,
        lon: -157.95,
        lat: 21.35,
        height: 2500000,
        title: '珍珠港',
        titleEn: 'Pearl Harbor',
        route: 'sea',
        caption:
          '1941 年，日本海军机动部队自北方航线隐蔽接近，偷袭珍珠港，港内舰船与飞机损失严重。次日美国对日宣战，德国与意大利随即对美宣战，太平洋战争全面爆发。反法西斯同盟正式形成，战争的规模扩至全球，美国由此全面卷入。',
        captionEn:
          'In 1941 Japan attacked Pearl Harbor; the United States declared war, the Pacific War began and the anti-fascist alliance took shape.',
        radiusKm: 180,
        // Rough footprint of Pearl Harbor on O'ahu.
        region: [
          [-158.1, 21.45],
          [-157.7, 21.45],
          [-157.6, 21.15],
          [-158.0, 21.15],
        ],
        regionLabel: '珍珠港',
        duration: 4500,
      },
      {
        year: 1942,
        lon: 44.5,
        lat: 48.7,
        height: 1200000,
        title: '斯大林格勒',
        titleEn: 'Stalingrad',
        route: 'land',
        caption:
          '1942 年，德军进攻斯大林格勒，企图切断伏尔加河运输并夺取高加索油田。苏军依托城市废墟逐屋抵抗，随后以两翼反攻合围德军第六集团军，保卢斯于 1943 年初投降。德军首次整建制覆灭，苏军转入战略反攻，此役被视为欧洲战场的转折点。',
        captionEn:
          'In 1942 Germany attacked Stalingrad to cut the Volga and reach the Caucasus oilfields. Soviet troops held the ruins, then counter-attacked on both flanks and encircled the Sixth Army, which surrendered in early 1943, the turning point in Europe.',
        radiusKm: 250,
        duration: 4500,
      },
      {
        year: 1944,
        lon: -0.85,
        lat: 49.36,
        height: 850000,
        title: '诺曼底',
        titleEn: 'Normandy',
        caption:
          '1944 年，盟军渡过英吉利海峡，在诺曼底海滩登陆，行动代号霸王，开辟欧洲第二战场。登陆前盟军实施空中轰炸与欺骗行动，以分散德军注意力，登陆后逐步扩大滩头阵地。德军陷入东西两线夹击的困境，西线的态势由此逆转，巴黎随后获得解放。',
        captionEn:
          'In 1944 the Allies landed in Normandy, opening a second front in Europe and trapping Germany between east and west.',
        // Rough footprint of the Normandy coast where the landings took place.
        region: [
          [-1.9, 49.75],
          [0.6, 49.9],
          [1.6, 49.3],
          [-0.1, 48.5],
          [-1.7, 48.4],
        ],
        regionLabel: '诺曼底',
        duration: 4300,
      },
      {
        year: 1945,
        lon: 13.4,
        lat: 52.52,
        height: 900000,
        title: '柏林',
        titleEn: 'Berlin',
        caption:
          '1945 年，苏军发起柏林战役，突破德军外围防线后攻入城区，巷战在废墟间持续多日。希特勒在总理府地下室自杀，德国随后签署无条件投降书，欧洲战场的战争宣告结束。战后德国由盟国分区占领，欧洲格局重新划定，德国的分裂与冷战对峙由此埋下伏笔。',
        captionEn:
          'In 1945 Soviet forces took Berlin, Hitler took his own life and Germany surrendered unconditionally, ending the war in Europe.',
        radiusKm: 250,
        duration: 4500,
      },
      {
        year: 1945,
        lon: 132.45,
        lat: 34.39,
        height: 1300000,
        title: '广岛',
        titleEn: 'Hiroshima',
        route: 'air',
        caption:
          '1945 年 8 月，美国在广岛投下原子弹，城市大面积损毁，数日后长崎再遭核击。苏联同时对日宣战并出兵中国东北，日本天皇宣布接受《波茨坦公告》，9 月 2 日在密苏里号舰上签署投降书。二战至此结束，核武器与联合国主导的战后秩序确立。',
        captionEn:
          'In August 1945 an atomic bomb destroyed Hiroshima and a second fell on Nagasaki days later. The Soviet Union declared war and invaded Manchuria; Japan accepted the Potsdam Declaration and signed the surrender on USS Missouri, ending the Second World War.',
        radiusKm: 220,
        duration: 4500,
      },
    ],
  },
  {
    id: 'alexander-conquest',
    title: '亚历山大东征',
    titleEn: 'The Campaigns of Alexander',
    subtitle: '公元前四世纪，马其顿国王亚历山大用十余年东征，把希腊的语言与制度带到埃及、波斯和中亚',
    subtitleEn: 'In the fourth century BCE Alexander of Macedon campaigned east for more than a decade, carrying Greek language and institutions into Egypt, Persia and Central Asia',
    steps: [
      {
        year: -336,
        lon: PLACES.pella.lon,
        lat: PLACES.pella.lat,
        height: 1200000,
        title: PLACES.pella.name,
        titleEn: 'Pella',
        route: 'land',
        caption:
          '公元前 336 年，腓力二世遇刺身亡，其子亚历山大在马其顿首都佩拉即位。他迅即平定希腊诸邦的反抗，并镇压底比斯的反叛，以科林斯同盟的名义取得联军统帅之权。随后他筹划东征波斯，借口为希腊城邦复仇，集结马其顿与盟邦军队准备渡海。',
        captionEn:
          'In 336 BCE Philip II was assassinated and Alexander succeeded him at Pella. He crushed Greek revolts, took command of the Corinthian League and prepared an expedition against Persia in the name of avenging the Greek cities.',
        radiusKm: 200,
        duration: 4500,
      },
      {
        year: -334,
        lon: PLACES.troy.lon,
        lat: PLACES.troy.lat,
        height: 1150000,
        title: PLACES.troy.name,
        titleEn: 'Troy',
        route: 'land',
        caption:
          '公元前 334 年，亚历山大率军渡过赫勒斯滂海峡，在特洛伊故地祭祀，宣示对波斯的战争。波斯总督在小亚细亚西北的格拉尼库斯河列阵迎击，马其顿骑兵突破其阵线。此战之后，小亚细亚西部诸希腊城邦相继归附，波斯在该地区的统治瓦解。',
        captionEn:
          'In 334 BCE Alexander crossed the Hellespont and sacrificed at Troy. At the Granicus his cavalry broke the Persian satraps, and the Greek cities of western Asia Minor came over to him as Persian rule there collapsed.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: -334,
        lon: 27.3,
        lat: 40.2,
        height: 1100000,
        title: '格拉尼库斯河',
        titleEn: 'Granicus',
        route: 'land',
        caption:
          '公元前 334 年，亚历山大在小亚细亚西北的格拉尼库斯河与波斯诸总督交战。马其顿骑兵率先冲阵，亚历山大亲率卫队突击，击溃波斯骑兵，希腊雇佣兵被围歼。此役打开小亚细亚西部门户，沿海希腊城邦相继归附，波斯在该地的统治随之瓦解。',
        captionEn:
          'In 334 BCE Alexander met the Persian satraps at the Granicus. His Companion cavalry charged first, the satraps fled, and the Greek mercenaries in Persian service were surrounded, opening western Asia Minor to Macedonian rule.',
        radiusKm: 200,
        duration: 4300,
      },
      {
        year: -333,
        lon: PLACES.issus.lon,
        lat: PLACES.issus.lat,
        height: 1200000,
        title: PLACES.issus.name,
        titleEn: 'Issus',
        route: 'land',
        caption:
          '公元前 333 年，亚历山大与波斯国王大流士三世在伊苏斯平原交战，波斯军据河列阵。马其顿方阵正面推进，骑兵从右翼突击，击穿波斯阵线，大流士弃阵而逃。此役使波斯王室辎重尽失，通往叙利亚与埃及的道路洞开，腓尼基与巴勒斯坦诸城随之动摇。',
        captionEn:
          'In 333 BCE Alexander met Darius III at Issus. The phalanx advanced while cavalry broke the Persian line, and Darius fled, abandoning his baggage and opening the road to Syria, Phoenicia and Egypt.',
        // Rough footprint of the Issus battlefield near the Pinarus river.
        region: [
          [35.7, 37.1],
          [36.7, 37.1],
          [36.8, 36.5],
          [35.6, 36.5],
        ],
        regionLabel: '伊苏斯',
        duration: 4500,
      },
      {
        year: -332,
        lon: PLACES.tyre.lon,
        lat: PLACES.tyre.lat,
        height: 1200000,
        title: PLACES.tyre.name,
        titleEn: 'Tyre',
        route: 'land',
        caption:
          '公元前 332 年，亚历山大围攻腓尼基海港推罗，推罗依据海岛与城墙顽强抵抗，久攻不下。马其顿军修筑跨海堤道，并以舰队封锁海面，据载围城数月方得破城。推罗陷落后，亚历山大控制腓尼基海港，切断波斯海军在地中海的补给与兵源。',
        captionEn:
          'In 332 BCE Alexander besieged the island city of Tyre, building a causeway and blockading the sea with his fleet. Its fall gave him the Phoenician harbours and cut the Persian navy from its bases.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: -331,
        lon: PLACES.alexandria.lon,
        lat: PLACES.alexandria.lat,
        height: 1200000,
        title: PLACES.alexandria.name,
        titleEn: 'Alexandria',
        route: 'land',
        caption:
          '公元前 331 年，亚历山大在尼罗河口选址建城，以自己之名命名，史称亚历山大港。城市位于海港与内陆之间，规划棋盘式街道与防波堤，兼得海陆之利，并借尼罗河支流连接内陆。此后托勒密王朝经营此地，亚历山大港成为地中海东部的学术与商贸中心。',
        captionEn:
          'In 331 BCE Alexander founded a city at the Nile mouth. Its harbours, grid plan and link to the river made it the centre of the eastern Mediterranean under the Ptolemies, and a seat of scholarship and trade.',
        radiusKm: 220,
        duration: 4500,
      },
      {
        year: -331,
        lon: 43.9,
        lat: 36.6,
        height: 1200000,
        title: '高加米拉',
        titleEn: 'Gaugamela',
        route: 'land',
        caption:
          '公元前 331 年，亚历山大与波斯国王大流士三世在美索不达米亚北部的高加米拉平原决战。波斯以战车与骑兵冲击，马其顿方阵推进，骑兵从右翼撕开缺口，大流士弃阵而逃。此役摧毁阿契美尼德王朝的主力，巴比伦与苏萨相继开城，波斯腹地尽入马其顿之手。',
        captionEn:
          'In 331 BCE Alexander defeated Darius again at Gaugamela in northern Mesopotamia. Chariots and cavalry charged the Macedonian line, but a gap opened on the Persian left and Darius fled, leaving Babylon and Susa to the victor.',
        radiusKm: 300,
        duration: 4500,
      },
      {
        year: -331,
        lon: PLACES.babylon.lon,
        lat: PLACES.babylon.lat,
        height: 1200000,
        title: PLACES.babylon.name,
        titleEn: 'Babylon',
        route: 'land',
        caption:
          '公元前 331 年，高加米拉战役后，亚历山大率军进入巴比伦，接受当地祭司与贵族的归附。波斯帝国的核心区域被纳入马其顿版图，亚历山大沿用波斯的行省与驿站制度。此后他继续东进，经波斯波利斯追逐大流士三世，直至其被部下所杀。',
        captionEn:
          'After Gaugamela Alexander entered Babylon, where priests and nobles accepted him. He kept Persian satraps and the road system, then marched east through Persepolis in pursuit of Darius until the king was killed by his own men.',
        radiusKm: 320,
        duration: 4500,
      },
      {
        year: -330,
        lon: 52.89,
        lat: 29.94,
        height: 1200000,
        title: '波斯波利斯',
        titleEn: 'Persepolis',
        route: 'land',
        caption:
          '公元前 330 年，亚历山大追击大流士三世进入波斯腹地，占领礼仪都城波斯波利斯，夺取王宫财宝。宫殿随后起火，古代文献对火因说法不一。阿契美尼德王朝告终，亚历山大沿用波斯的行省与驿道治理原帝国领土，波斯贵族亦被纳入新政权。',
        captionEn:
          'In 330 BCE Alexander reached Persepolis and took the palace treasury. The palace burned, though ancient sources disagree on the cause; the Achaemenid state ended and Alexander ruled its provinces through Persian satraps and roads.',
        radiusKm: 220,
        duration: 4500,
      },
      {
        year: -326,
        lon: PLACES.indus.lon,
        lat: PLACES.indus.lat,
        height: 1300000,
        title: PLACES.indus.name,
        titleEn: 'Indus',
        route: 'land',
        view: { headingOffset: 30 },
        caption:
          '公元前 326 年，马其顿军队抵达印度河，在希达斯皮斯河与波罗斯王交战，渡河取胜。因士卒疲惫、雨季将至，加之军中思归，亚历山大停止继续东进，在河边筑坛后班师。此次远征奠定希腊化世界在东方的影响范围，也打通了印度与地中海之间的商路。',
        captionEn:
          'In 326 BCE the army crossed the Indus and defeated King Porus at the Hydaspes. Exhausted and facing the monsoon, the troops refused to go further; Alexander built altars and turned back, leaving Greek influence across the east.',
        // Rough footprint of the Indus valley around the Hydaspes crossing.
        region: [
          [72.0, 34.4],
          [73.6, 34.5],
          [73.8, 33.3],
          [71.8, 33.2],
        ],
        regionLabel: '印度河',
        duration: 4500,
      },
      {
        year: -323,
        lon: PLACES.babylon.lon,
        lat: PLACES.babylon.lat,
        height: 1200000,
        title: PLACES.babylon.name,
        titleEn: 'Babylon',
        route: 'land',
        caption:
          '公元前 323 年，亚历山大在巴比伦病逝，年仅三十二岁，未指定明确继承人。部将随后瓜分征服地，形成托勒密、塞琉古与安提柯等希腊化王国。希腊语、城市制度与铸币随殖民城市扩散至埃及、叙利亚与中亚，东征的遗产延续数百年。',
        captionEn:
          'In 323 BCE Alexander died at Babylon aged thirty-two, leaving no clear heir. His generals divided the conquests into the Hellenistic kingdoms, carrying Greek cities, language and coinage from Egypt to Bactria.',
        radiusKm: 320,
        duration: 4500,
      },
    ],
  },
  {
    id: 'mongol-westward',
    title: '蒙古西征',
    titleEn: 'The Mongol Campaigns in the West',
    subtitle: '十三世纪，成吉思汗及其子孙的骑兵从蒙古高原出发，建立起横跨欧亚的陆上帝国',
    subtitleEn: 'In the thirteenth century the horsemen of Genghis Khan and his successors rode out of the Mongolian plateau to build an empire across Eurasia',
    steps: [
      {
        year: 1215,
        lon: 116.4,
        lat: 39.9,
        height: 1200000,
        title: '中都',
        titleEn: 'Zhongdu',
        route: 'land',
        caption:
          '1215 年，蒙古军攻陷金朝中都，金室南迁汴京，黄河以北落入蒙古之手。成吉思汗此前以复仇为名南下，突破居庸关后进围中都，城中粮尽而降。蒙古由此获得中原的工匠、火器与行政经验，为日后的西征与灭金积累了资源。',
        captionEn:
          'In 1215 the Mongols took Zhongdu, the Jin capital, and the court fled south to Kaifeng. Genghis Khan had broken through the Juyong pass and starved the city into surrender, gaining Chinese craftsmen, siege engineers and administrators for later campaigns.',
        radiusKm: 220,
        duration: 4400,
      },
      {
        year: 1219,
        lon: PLACES.karakorum.lon,
        lat: PLACES.karakorum.lat,
        height: 1200000,
        title: PLACES.karakorum.name,
        titleEn: 'Karakorum',
        route: 'land',
        caption:
          '1219 年，成吉思汗以蒙古高原为基地兴兵西征，讨伐中亚的花剌子模。此前花剌子模守将杀害蒙古商队与使者，成吉思汗遣使交涉未果。蒙古军分路西进，草原上的驿站与牧场为大军提供了补给，中亚诸城相继陷落，铁骑由此踏入西方。',
        captionEn:
          'In 1219 Genghis Khan marched west against the Khwarazmian empire after its governor killed a Mongol caravan and envoys. The army crossed the steppe supplied by its pasture and relay system, and the cities of Central Asia fell in turn.',
        radiusKm: 250,
        duration: 4500,
      },
      {
        year: 1220,
        lon: PLACES.samarkand.lon,
        lat: PLACES.samarkand.lat,
        height: 1200000,
        title: PLACES.samarkand.name,
        titleEn: 'Samarkand',
        route: 'land',
        view: { headingOffset: 30 },
        caption:
          '1220 年，蒙古军围攻花剌子模重镇撒马尔罕，先以俘获的百姓与工匠充作前驱。守军抵抗数日后投降，城内的工匠与艺人被迁往东方，城市遭到严重破坏。河中地区自此被纳入蒙古统治，商路与灌溉系统逐步恢复，撒马尔罕仍是中亚的商贸中心。',
        captionEn:
          'In 1220 the Mongols besieged Samarkand, driving captured townsfolk ahead of the assault. The garrison surrendered after days; artisans were deported east and the city was badly damaged, while the oasis remained a centre of trade under Mongol rule.',
        radiusKm: 300,
        duration: 4400,
      },
      {
        year: 1221,
        lon: 59.15,
        lat: 42.33,
        height: 1200000,
        title: '玉龙杰赤',
        titleEn: 'Gurganj',
        route: 'land',
        caption:
          '1221 年，蒙古军围攻花剌子模旧都玉龙杰赤，城破后遭大规模破坏，居民多被屠杀或掳走。阿姆河改道，灌溉系统失修，绿洲城市长期衰落。花剌子模沙阿摩诃末败死后，其子札兰丁在印度河畔继续抵抗，终为蒙古追兵所败。',
        captionEn:
          'In 1221 the Mongols stormed Gurganj, the old Khwarazmian capital, and destroyed it, killing or deporting much of the population. Canals fell into disrepair and the oasis declined; Jalal al-Din held out on the Indus but was beaten by pursuing Mongol troops.',
        radiusKm: 300,
        duration: 4400,
      },
      {
        year: 1240,
        lon: PLACES.kyiv.lon,
        lat: PLACES.kyiv.lat,
        height: 1200000,
        title: PLACES.kyiv.name,
        titleEn: 'Kyiv',
        route: 'land',
        caption:
          '1240 年，拔都率蒙古军攻破城墙，基辅罗斯的核心城市遭到严重破坏，政治中心自此衰落。城中的教堂与修道院多被焚毁，工匠与居民或被杀或被掳。此后东欧诸公国长期向金帐汗国称臣纳贡，蒙古的统治深刻改变了当地的权力格局与商路走向。',
        captionEn:
          'In 1240 Batu breached the walls of Kyiv, and the political centre of Kievan Rus declined. Churches and monasteries were burned and craftsmen and residents killed or deported; the eastern principalities paid tribute to the Golden Horde for centuries.',
        radiusKm: 250,
        duration: 4400,
      },
      {
        year: 1241,
        lon: PLACES.legnica.lon,
        lat: PLACES.legnica.lat,
        height: 1100000,
        title: PLACES.legnica.name,
        titleEn: 'Legnica',
        route: 'land',
        caption:
          '1241 年，蒙古军在莱格尼察与波兰、德意志联军交战，以骑兵佯退诱敌，再以弓骑与重骑合围取胜。此役震动西欧，各地纷纷加紧修筑城防，教皇亦呼吁组织抵抗。蒙古军随后南下与匈牙利主力会合，西欧各国直面来自东方的军事压力。',
        captionEn:
          'In 1241 a Mongol force met a Polish and German army at Legnica, using a feigned retreat and encircling wings. News of the defeat alarmed western Europe, where fortifications were strengthened; the Mongols then turned south to join the main army in Hungary.',
        // Rough footprint of the Legnica battlefield in Silesia.
        region: [
          [15.6, 51.5],
          [16.8, 51.5],
          [16.9, 50.9],
          [15.5, 50.9],
        ],
        regionLabel: '莱格尼察',
        duration: 4400,
      },
      {
        year: 1242,
        lon: PLACES.vienna.lon,
        lat: PLACES.vienna.lat,
        height: 1100000,
        title: PLACES.vienna.name,
        titleEn: 'Vienna',
        route: 'land',
        caption:
          '1242 年，蒙古军进抵维也纳附近，侦察骑兵一度抵达维也纳新城，中欧为之震动。窝阔台汗去世的消息传来，拔都率军东归，中欧暂避兵锋。此后金帐汗国以萨莱为都，控制东欧商路与罗斯诸公国，蒙古势力在西方长期留存，影响延续数百年。',
        captionEn:
          "In 1242 Mongol scouts reached Wiener Neustadt and central Europe braced for invasion. News of Ögedei Khan's death recalled Batu eastward; the Golden Horde settled at Sarai and controlled the steppe routes and the Rus principalities for centuries.",
        radiusKm: 220,
        duration: 4400,
      },
      {
        year: 1242,
        lon: 47.5,
        lat: 46.5,
        height: 1200000,
        title: '萨莱',
        titleEn: 'Sarai',
        route: 'land',
        caption:
          '1242 年，拔都在伏尔加河下游营建萨莱城，作为金帐汗国的都城。汗国控制从伏尔加河到多瑙河的草原与罗斯诸公国的贡赋，商队经此往来于中亚与黑海。蒙古治下的道路与驿站使东西贸易得以维持，罗斯王公须赴萨莱领取册封。',
        captionEn:
          'In 1242 Batu founded Sarai on the lower Volga as the capital of the Golden Horde. The khanate drew tribute from the steppe and the Rus principalities, and caravans passed between Central Asia and the Black Sea along Mongol roads and relay stations.',
        radiusKm: 300,
        duration: 4400,
      },
      {
        year: 1256,
        lon: 50.58,
        lat: 36.44,
        height: 1200000,
        title: '阿拉穆特',
        titleEn: 'Alamut',
        route: 'land',
        caption:
          '1256 年，旭烈兀率军攻陷阿萨辛派的山中要塞阿拉穆特，伊斯玛仪派伊玛目投降。蒙古军拆除堡垒，收缴藏书与仪器，随后进军巴格达。此役扫清伊朗西部的割据势力，为蒙古在两河流域建立直接统治铺平道路。',
        captionEn:
          'In 1256 Hulagu took Alamut, the mountain stronghold of the Assassins, and the Ismaili imam surrendered. The Mongols dismantled the fortress and seized its library before marching on Baghdad, clearing the way for direct rule in Iraq.',
        radiusKm: 220,
        duration: 4400,
      },
      {
        year: 1258,
        lon: PLACES.baghdad.lon,
        lat: PLACES.baghdad.lat,
        height: 1200000,
        title: PLACES.baghdad.name,
        titleEn: 'Baghdad',
        route: 'land',
        caption:
          '1258 年，旭烈兀率蒙古军攻陷巴格达，阿拔斯哈里发被杀，历时数百年的哈里发政权灭亡。蒙古军入城后纵掠，图书馆与清真寺遭到严重破坏，两河流域人口与经济大受打击。蒙古在伊朗与两河设立伊儿汗国，灌溉农业长期未能复原。',
        captionEn:
          'In 1258 Hulagu took Baghdad and the last Abbasid caliph was killed, ending the caliphate. The city was plundered, libraries and mosques were damaged, and the irrigation economy of Mesopotamia never fully recovered under the Ilkhanate.',
        radiusKm: 300,
        duration: 4500,
      },
      {
        year: 1260,
        lon: 35.35,
        lat: 32.55,
        height: 1100000,
        title: '艾因贾鲁特',
        titleEn: 'Ain Jalut',
        route: 'land',
        caption:
          '1260 年，蒙古军在艾因贾鲁特被埃及马穆鲁克军队击败，将领怯的不花战死。此前蒙古已占领大马士革，此役阻止其向埃及推进，成为蒙古西征的极限。马穆鲁克苏丹忽都斯与拜巴尔斯借此确立威望，伊斯兰世界的重心转向开罗。',
        captionEn:
          'In 1260 a Mamluk army from Egypt defeated the Mongols at Ain Jalut and their general Kitbuqa was killed. The victory checked the Mongol advance on Egypt and marked the limit of their westward conquest, shifting the centre of the Islamic world to Cairo.',
        radiusKm: 220,
        duration: 4400,
      },
    ],
  },
  {
    id: 'crusades',
    title: '十字军东征',
    titleEn: 'The Crusades',
    subtitle: '十一到十三世纪，拉丁欧洲以收复圣地之名多次远征，把地中海世界拖入两百年的战争与交流',
    subtitleEn: 'Between the eleventh and thirteenth centuries Latin Europe launched repeated expeditions to recover the holy places, drawing the Mediterranean world into two centuries of war and exchange',
    steps: [
      {
        year: 1095,
        lon: 3.08,
        lat: 45.78,
        height: 1100000,
        title: '克莱蒙会议',
        titleEn: 'Council of Clermont',
        route: 'land',
        caption:
          '1095 年，教宗乌尔班二世在法国克莱蒙召开宗教会议，号召基督徒前往东方收复圣地，并许诺参战者罪赦。响应者以十字为标记，各地领主自行筹款出征。这次会议把朝圣热情与封建军事力量结合，开启了延续近两百年的十字军运动。',
        captionEn:
          'In 1095 Pope Urban II called for a campaign to recover the Holy Land at the Council of Clermont, promising remission of sins. Lords took the cross and raised their own funds, fusing pilgrimage zeal with feudal warfare into two centuries of crusading.',
        radiusKm: 250,
        duration: 4400,
      },
      {
        year: 1096,
        lon: 28.98,
        lat: 41.01,
        height: 1200000,
        title: '人民十字军',
        titleEn: "The People's Crusade",
        route: 'land',
        caption:
          '1096 年，隐修士彼得率贫民与骑士组成的「人民十字军」先行东进，沿途劫掠，在安纳托利亚被塞尔柱军队击溃。这支队伍缺乏组织与补给，大多未能抵达圣地。但他们的行动表明，宗教动员已能迅速聚集跨地域的人众，为正规十字军铺路。',
        captionEn:
          "In 1096 Peter the Hermit led an undisciplined People's Crusade eastward; it plundered its way through the Balkans and was destroyed by the Seljuks in Anatolia. Few reached the Holy Land, yet the movement showed how quickly religious fervour could mobilise crowds across Europe.",
        radiusKm: 250,
        duration: 4400,
      },
      {
        year: 1097,
        lon: 29.72,
        lat: 40.43,
        height: 1100000,
        title: '尼西亚',
        titleEn: 'Nicaea',
        route: 'land',
        caption:
          '1097 年，各路十字军会合于君士坦丁堡，渡海围攻塞尔柱罗姆苏丹国的都城尼西亚。拜占庭军队参与围城，城破后按约定将城市交给皇帝阿莱克修斯一世。十字军继续向安纳托利亚内陆推进，在多利留姆附近击退塞尔柱骑兵的袭扰。',
        captionEn:
          'In 1097 the crusader armies gathered at Constantinople and besieged Nicaea, capital of the Seljuk Sultanate of Rum. The city surrendered to the Byzantines under their agreement with Alexios I, and the crusaders marched inland, beating off Seljuk horse archers near Dorylaeum.',
        radiusKm: 220,
        duration: 4400,
      },
      {
        year: 1098,
        lon: 36.16,
        lat: 36.2,
        height: 1100000,
        title: '安条克',
        titleEn: 'Antioch',
        route: 'land',
        caption:
          '1098 年，十字军围攻安条克八个月，城破后旋即被摩苏尔总督克尔波加的援军反围于城内。守军以「圣枪」传说鼓舞士气，出城突袭击溃援军。博希蒙德随后占据安条克，建立安条克公国，十字军国家开始成形。',
        captionEn:
          "In 1098 the crusaders took Antioch after an eight-month siege, only to be besieged inside by Kerbogha's relief army from Mosul. Inspired by the discovery of the Holy Lance, they sallied out and routed him; Bohemond kept the city and founded the Principality of Antioch.",
        radiusKm: 220,
        duration: 4400,
      },
      {
        year: 1099,
        lon: 35.21,
        lat: 31.77,
        height: 1000000,
        title: '耶路撒冷',
        titleEn: 'Jerusalem',
        route: 'land',
        caption:
          '1099 年，十字军攻入耶路撒冷，对城中居民进行大规模屠杀，阿克萨清真寺与圆顶清真寺一带死伤惨重。十字军随即建立耶路撒冷王国，推举戈弗雷为「圣墓守护者」。圣地易手震动伊斯兰世界，也改变了地中海东岸的政治版图。',
        captionEn:
          'In 1099 the crusaders stormed Jerusalem and massacred much of its population, including those sheltering near the Aqsa and Dome of the Rock. They founded the Kingdom of Jerusalem under Godfrey of Bouillon; the loss of the holy city shocked the Islamic world.',
        radiusKm: 150,
        duration: 4400,
      },
      {
        year: 1109,
        lon: 35.84,
        lat: 34.44,
        height: 1000000,
        title: '的黎波里',
        titleEn: 'Tripoli',
        route: 'land',
        caption:
          '1109 年，图卢兹的雷蒙德之子贝特朗与热那亚舰队合作，经长期围困攻占的黎波里，建立黎波里伯国。十字军国家至此形成耶路撒冷、安条克、埃德萨与黎波里四足鼎立之势。沿海港口的夺取使意大利城邦得以介入东方贸易，威尼斯与热那亚获利丰厚。',
        captionEn:
          'In 1109 Bertrand of Toulouse and a Genoese fleet took Tripoli after a long siege and founded the County of Tripoli, completing the four crusader states. Control of the ports drew the Italian maritime republics into Levantine trade, enriching Venice and Genoa.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1146,
        lon: 38.79,
        lat: 37.15,
        height: 1100000,
        title: '埃德萨',
        titleEn: 'Edessa',
        route: 'land',
        caption:
          '1146 年，摩苏尔总督赞吉攻陷埃德萨伯国，十字军在东方的第一个据点陷落。消息传到欧洲，教宗尤金三世发布通谕号召新的远征，克莱尔沃的伯尔纳四处讲道。埃德萨的失守成为第二次十字军的直接导火索，也显示伊斯兰势力正在重新整合。',
        captionEn:
          'In 1146 Zengi of Mosul captured Edessa, the first crusader state to fall. News of the loss prompted Pope Eugene III to call a new expedition and Bernard of Clairvaux to preach it; the disaster also showed that the Muslim powers of Syria were regrouping.',
        radiusKm: 220,
        duration: 4400,
      },
      {
        year: 1147,
        lon: 28.98,
        lat: 41.01,
        height: 1200000,
        title: '第二次十字军东征',
        titleEn: 'The Second Crusade',
        route: 'land',
        caption:
          '1147 年，法王路易七世与德意志国王康拉德三世分别率军东进，第二次十字军启程。两军在安纳托利亚遭到塞尔柱骑兵袭击，损失惨重。德意志军队在多利留姆附近溃散，法军勉强抵达安条克，远征成效有限，欧洲对十字军的热情开始降温。',
        captionEn:
          "In 1147 Louis VII of France and Conrad III of Germany led the Second Crusade east. Both armies suffered heavily from Seljuk attacks in Anatolia; Conrad's force was shattered near Dorylaeum and Louis limped to Antioch. The modest results cooled European enthusiasm for crusading.",
        radiusKm: 250,
        duration: 4400,
      },
      {
        year: 1149,
        lon: 36.29,
        lat: 33.51,
        height: 1100000,
        title: '大马士革之围',
        titleEn: 'Siege of Damascus',
        route: 'land',
        caption:
          '1149 年，第二次十字军在大马士革城下围攻数日，未能破城，被迫撤退。此役失败使拉丁东方诸国与赞吉王朝的力量对比进一步恶化。努尔丁逐步统一叙利亚，向埃及扩张，为萨拉丁日后崛起与收复耶路撒冷奠定了基础。',
        captionEn:
          "In 1149 the Second Crusade besieged Damascus for several days before withdrawing. The failure worsened the balance of power against the Latin states; Nur al-Din gradually united Syria and pressed into Egypt, preparing the ground for Saladin's rise and the recovery of Jerusalem.",
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1187,
        lon: 35.55,
        lat: 32.8,
        height: 1000000,
        title: '哈丁与耶路撒冷',
        titleEn: 'Hattin and Jerusalem',
        route: 'land',
        caption:
          '1187 年，萨拉丁在哈丁附近以水源诱敌，全歼耶路撒冷王国主力，国王吕西尼昂的居伊被俘，真十字架落入穆斯林之手。同年萨拉丁攻占耶路撒冷，十字军国家仅存沿海据点。欧洲闻讯后发起第三次十字军，力图挽回局势。',
        captionEn:
          'In 1187 Saladin lured the army of the Kingdom of Jerusalem away from water and destroyed it near Hattin, capturing King Guy and the True Cross. He then took Jerusalem, leaving the crusaders only coastal strongholds; Europe answered with the Third Crusade.',
        radiusKm: 180,
        duration: 4400,
      },
      {
        year: 1191,
        lon: 35.07,
        lat: 32.93,
        height: 1000000,
        title: '阿卡与雅法',
        titleEn: 'Acre and Jaffa',
        route: 'land',
        caption:
          '1191 年，英王理查一世与法王腓力二世率第三次十字军围攻阿卡，守军投降。理查与萨拉丁在雅法一带多次交战，最终签订停战协议，基督徒可前往耶路撒冷朝圣。第三次十字军未能夺回耶路撒冷，但维持了沿海十字军国家的生存。',
        captionEn:
          'In 1191 Richard I of England and Philip II of France took Acre. Richard fought Saladin around Jaffa and finally concluded a truce allowing Christian pilgrims to visit Jerusalem. The Third Crusade failed to retake the city but preserved the coastal crusader states.',
        radiusKm: 150,
        duration: 4400,
      },
    ],
  },
  {
    id: 'islamic-expansion',
    title: '伊斯兰世界的扩张',
    titleEn: 'The Expansion of the Islamic World',
    subtitle: '七到八世纪，阿拉伯穆斯林从麦地那出发，在百年间建立起横跨亚非欧三洲的哈里发国家',
    subtitleEn: 'In the seventh and eighth centuries Arab Muslims set out from Medina and within a century built a caliphate spanning Asia, Africa and Europe',
    steps: [
      {
        year: 622,
        lon: 39.6,
        lat: 24.47,
        height: 1100000,
        title: '麦地那',
        titleEn: 'Medina',
        route: 'land',
        caption:
          '622 年，穆罕默德与麦加的追随者迁往绿洲城市叶斯里布，即后来的麦地那。他在此建立以信仰为纽带的社群，订立宪章协调迁士与辅士的关系。这次迁徙被定为伊斯兰历元年，麦地那由此成为早期伊斯兰国家的政治中心。',
        captionEn:
          'In 622 Muhammad and his followers migrated from Mecca to the oasis of Yathrib, later Medina. There he built a community bound by faith and concluded agreements among the emigrants and local tribes; the hijra became year one of the Islamic calendar.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 630,
        lon: 39.83,
        lat: 21.42,
        height: 1000000,
        title: '麦加',
        titleEn: 'Mecca',
        route: 'land',
        caption:
          '630 年，穆罕默德率军进入麦加，几乎没有遇到抵抗，随即清除了克尔白内的偶像，确立麦加的宗教地位。此前双方在侯代比亚订立停战协议，穆斯林获准朝觐。麦加的归附使伊斯兰运动从绿洲社群扩展为阿拉伯半岛的政治力量。',
        captionEn:
          'In 630 Muhammad entered Mecca almost unopposed, cleared the idols from the Kaaba and made the city the centre of the new faith. The earlier truce at Hudaybiyya had allowed Muslims to perform the pilgrimage, and the surrender of Mecca turned a local community into a peninsular power.',
        radiusKm: 160,
        duration: 4400,
      },
      {
        year: 636,
        lon: 35.72,
        lat: 32.76,
        height: 1100000,
        title: '雅尔穆克',
        titleEn: 'Yarmouk',
        route: 'land',
        caption:
          '636 年，阿拉伯军队在雅尔穆克河畔击败拜占庭主力，皇帝希拉克略的军队溃退。此役之后，叙利亚与巴勒斯坦相继落入穆斯林之手，耶路撒冷于数年后投降。拜占庭失去东方省份，帝国的重心退缩至安纳托利亚与巴尔干。',
        captionEn:
          'In 636 Arab forces destroyed the main Byzantine army at the Yarmouk river and Heraclius withdrew. Syria and Palestine fell to the Muslims within years and Jerusalem surrendered soon after, leaving Byzantium to hold Anatolia and the Balkans.',
        radiusKm: 220,
        duration: 4400,
      },
      {
        year: 642,
        lon: 29.92,
        lat: 31.2,
        height: 1100000,
        title: '亚历山大港',
        titleEn: 'Alexandria',
        route: 'land',
        caption:
          '642 年，阿拉伯军队攻占亚历山大港，埃及归入哈里发国家。尼罗河谷的粮食与税收成为帝国的重要财源，福斯塔特营城逐渐发展为后来的开罗。埃及的陷落使拜占庭在地中海的势力进一步收缩，也为阿拉伯海军提供了港口与造船资源。',
        captionEn:
          "In 642 Arab troops took Alexandria and Egypt passed under caliphal rule. The Nile valley's grain and taxes became a major revenue source, and the garrison town of Fustat grew into later Cairo; Egypt also gave the Arabs harbours and shipyards for their fleets.",
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 661,
        lon: 36.29,
        lat: 33.51,
        height: 1200000,
        title: '大马士革',
        titleEn: 'Damascus',
        route: 'land',
        caption:
          '661 年，穆阿维叶一世在大马士革建立倭马亚王朝，哈里发由推举转为世袭。他依托叙利亚的阿拉伯部落与拜占庭式的行政机构，设立驿站与登记制度，并组建海军进攻君士坦丁堡。倭马亚王朝把帝国的中心从阿拉伯半岛移向地中海东岸。',
        captionEn:
          "In 661 Mu'awiya I founded the Umayyad caliphate at Damascus, making the office hereditary. Relying on Syrian tribes and Byzantine-style administration, he built a postal and registry system and a navy that attacked Constantinople, shifting the empire's centre to the Levant.",
        radiusKm: 250,
        duration: 4400,
      },
      {
        year: 680,
        lon: 44.03,
        lat: 32.62,
        height: 1000000,
        title: '卡尔巴拉',
        titleEn: 'Karbala',
        route: 'land',
        caption:
          '680 年，侯赛因·伊本·阿里在卡尔巴拉附近被倭马亚军队击杀，随行家属与支持者多遭屠戮。这一事件加深了什叶派与逊尼派的分裂，成为什叶派最重要的纪念日。此后阿里家族的支持者在各地持续反抗，伊斯兰世界的政治与教派格局由此定型。',
        captionEn:
          'In 680 Husayn ibn Ali was killed with most of his family and followers by Umayyad troops near Karbala. The massacre deepened the Sunni-Shia split and became the central commemoration of Shia Islam, while Alid sympathies fuelled later revolts.',
        radiusKm: 160,
        duration: 4400,
      },
      {
        year: 711,
        lon: 5.35,
        lat: 36.13,
        height: 1100000,
        title: '瓜达莱特',
        titleEn: 'Guadalete',
        route: 'land',
        caption:
          '711 年，柏柏尔将领塔里克率军渡过直布罗陀海峡，在瓜达莱特河畔击败西哥特国王罗德里克，后者阵亡。穆斯林军队随后占领托莱多与伊比利亚南部，建立安达卢斯。半岛的征服使伊斯兰势力抵达西欧边缘，也开启了数百年的文化交融。',
        captionEn:
          'In 711 the Berber commander Tariq crossed the strait of Gibraltar and defeated the Visigothic king Roderic at the Guadalete, where Roderic died. Muslim armies then took Toledo and southern Iberia, founding al-Andalus and carrying Islam to the western edge of Europe.',
        radiusKm: 250,
        duration: 4400,
      },
      {
        year: 732,
        lon: 0.69,
        lat: 46.95,
        height: 1100000,
        title: '图尔战役',
        titleEn: 'Battle of Tours',
        route: 'land',
        caption:
          '732 年，法兰克宫相查理·马特在图尔与普瓦捷之间迎击倭马亚军队，以步兵方阵抵挡骑兵冲击，击杀敌军将领。倭马亚的北进受挫，此后逐渐退出高卢。此役常被视为伊斯兰势力向西欧扩张的极限，也提升了加洛林家族的威望。',
        captionEn:
          'In 732 Charles Martel met an Umayyad raiding army between Tours and Poitiers, holding a defensive infantry square against cavalry and killing its commander. The Umayyads withdrew from Gaul, and the battle became a symbol of the limit of Islamic expansion in western Europe.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 750,
        lon: 36.29,
        lat: 33.51,
        height: 1200000,
        title: '阿拔斯革命',
        titleEn: 'The Abbasid Revolution',
        route: 'land',
        caption:
          '750 年，阿拔斯家族借助呼罗珊的起义推翻倭马亚王朝，末代哈里发马尔万二世在埃及被杀。新王朝把首都迁往伊拉克，依靠波斯官僚与地方精英治理帝国。阿拔斯革命改变了统治集团与权力中心，伊斯兰世界进入新的文化繁荣期。',
        captionEn:
          "In 750 the Abbasids overthrew the Umayyads with support from Khurasan, and the last Umayyad caliph Marwan II was killed in Egypt. The new dynasty moved its capital to Iraq and relied on Persian administrators, changing the ruling elite and the empire's centre of gravity.",
        radiusKm: 250,
        duration: 4400,
      },
      {
        year: 751,
        lon: 71.37,
        lat: 42.87,
        height: 1100000,
        title: '怛罗斯',
        titleEn: 'Talas',
        route: 'land',
        caption:
          '751 年，阿拔斯军队与吐蕃、突厥联军在怛罗斯河畔击败唐朝安西都护府的军队，唐军将领高仙芝败退。此役并未立即改变中亚的政治格局，但阿拉伯势力在中亚的立足更趋稳固。造纸术据传由此西传，中亚成为东西技术交流的通道。',
        captionEn:
          'In 751 an Abbasid army allied with Tibetan and Turkic forces defeated the Tang protectorate troops at the Talas river, and the Tang general Gao Xianzhi withdrew. The battle did not immediately redraw Central Asia, but it consolidated Arab influence there and, by tradition, carried papermaking westward.',
        radiusKm: 250,
        duration: 4400,
      },
      {
        year: 762,
        lon: 44.36,
        lat: 33.31,
        height: 1100000,
        title: '巴格达',
        titleEn: 'Baghdad',
        route: 'land',
        caption:
          '762 年，哈里发曼苏尔在底格里斯河畔营建新都巴格达，城市以圆形布局，设城墙、宫殿与市场。巴格达迅速成为帝国的行政与商业中心，连接波斯湾、叙利亚与中亚的商路在此交汇。阿拔斯王朝的黄金时代由此展开，学术与翻译事业兴盛。',
        captionEn:
          "In 762 Caliph al-Mansur founded Baghdad on the Tigris as a circular walled capital with palace and markets. It quickly became the empire's administrative and commercial hub where routes from the Gulf, Syria and Central Asia met, and the Abbasid golden age of scholarship and translation began.",
        radiusKm: 220,
        duration: 4400,
      },
    ],
  },
  {
    id: 'renaissance',
    title: '文艺复兴',
    titleEn: 'The Renaissance',
    subtitle: '十四到十六世纪，意大利城市共和国重新发现古典文化，人文主义与印刷术改变了欧洲的知识世界',
    subtitleEn: 'From the fourteenth to the sixteenth century Italian city-republics rediscovered classical culture, and humanism and printing transformed the intellectual world of Europe',
    steps: [
      {
        year: 1401,
        lon: 11.25,
        lat: 43.77,
        height: 1000000,
        title: '佛罗伦萨',
        titleEn: 'Florence',
        route: 'land',
        caption:
          '约 1401 年，佛罗伦萨为圣乔瓦尼洗礼堂的青铜门举办设计竞赛，吉贝尔蒂与布鲁内莱斯基等艺术家同场应征。吉贝尔蒂胜出，此后花数十年完成浮雕。竞赛把公共工程变成展示技艺的舞台，年轻的艺术家在竞争中脱颖而出，被视为文艺复兴艺术的开端。',
        captionEn:
          'Around 1401 Florence held a competition for the bronze doors of the Baptistery, drawing Ghiberti and Brunelleschi among others. Ghiberti won and worked on the panels for decades; turning a public commission into a showcase of skill, the contest is often taken as the start of Renaissance art.',
        radiusKm: 150,
        duration: 4400,
      },
      {
        year: 1436,
        lon: 11.25,
        lat: 43.77,
        height: 1000000,
        title: '圣母百花穹顶',
        titleEn: 'The Cathedral Dome',
        route: 'land',
        caption:
          '1436 年，布鲁内莱斯基设计的圣母百花大教堂穹顶完工，教宗主持祝圣。穹顶不用传统木拱架，以鱼骨形砌法与链锁固定，直径四十余米。它证明古典比例与工程智慧可以结合，成为文艺复兴建筑与城市自豪感的象征。',
        captionEn:
          "In 1436 Brunelleschi's dome for Florence cathedral was consecrated. Built without a traditional wooden centring, using herringbone brickwork and hidden chains over a span of more than forty metres, it married classical proportion with engineering and became a symbol of civic pride.",
        radiusKm: 150,
        duration: 4400,
      },
      {
        year: 1455,
        lon: 8.27,
        lat: 50.0,
        height: 1000000,
        title: '美因茨',
        titleEn: 'Mainz',
        route: 'land',
        caption:
          '1455 年，古腾堡在美因茨完成以活字印刷的拉丁文圣经，字母可重复使用，纸张与油墨工艺配套。印刷术使书籍成本骤降，文本得以大规模复制。知识传播的速度由此改变，宗教改革与科学革命都受益于这一技术扩散。',
        captionEn:
          'Around 1455 Gutenberg finished printing a Latin Bible with reusable metal type at Mainz, matched by new paper and ink techniques. Book costs collapsed and texts could be reproduced in quantity, accelerating the spread of knowledge that later served the Reformation and the scientific revolution.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1478,
        lon: 11.25,
        lat: 43.77,
        height: 1000000,
        title: '帕齐阴谋',
        titleEn: 'The Pazzi Conspiracy',
        route: 'land',
        caption:
          '1478 年，帕齐家族在复活节弥撒中袭击美第奇兄弟，朱利亚诺被杀，洛伦佐负伤逃脱。事后帕齐家族被清算，洛伦佐的地位反而更稳固。这场阴谋显示佛罗伦萨共和政治中的家族竞争，也让美第奇对城市的控制更为集中。',
        captionEn:
          "In 1478 the Pazzi family attacked the Medici brothers during Easter mass; Giuliano was killed and Lorenzo escaped wounded. The conspirators were punished and Lorenzo emerged stronger, revealing how family rivalry worked inside Florence's republic and tightening Medici control of the city.",
        radiusKm: 120,
        duration: 4400,
      },
      {
        year: 1492,
        lon: -3.6,
        lat: 37.17,
        height: 1100000,
        title: '格拉纳达',
        titleEn: 'Granada',
        route: 'land',
        caption:
          '1492 年，格拉纳达陷落，伊比利亚半岛的收复失地运动结束，同年哥伦布在西班牙王室资助下西航。摩尔人政权退出半岛，西班牙走向统一，宗教与政治的重组随之展开。欧洲的注意力转向大西洋，新的贸易路线逐渐成形。',
        captionEn:
          "In 1492 Granada fell, ending the Reconquista in Iberia, and Columbus sailed west under Spanish patronage the same year. Muslim rule left the peninsula, Spain moved toward unity, and Europe's attention shifted to the Atlantic and new trade routes.",
        radiusKm: 250,
        duration: 4400,
      },
      {
        year: 1494,
        lon: 9.19,
        lat: 45.46,
        height: 1000000,
        title: '意大利战争',
        titleEn: 'The Italian Wars',
        route: 'land',
        caption:
          '1494 年，法王查理八世率军越过阿尔卑斯山进入意大利，宣称继承那不勒斯王位。各国结成反法同盟，战事断断续续数十年。战争暴露了意大利城邦的分裂与雇佣军的局限，马基雅维利由此思考国家与权力的现实逻辑。',
        captionEn:
          "In 1494 Charles VIII of France crossed the Alps to claim Naples, setting off decades of intermittent war among the Italian states and their foreign allies. The conflicts exposed the fragmentation of the peninsula and the limits of mercenary armies, prompting Machiavelli's realism about power.",
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1498,
        lon: -9.14,
        lat: 38.72,
        height: 1100000,
        title: '里斯本',
        titleEn: 'Lisbon',
        route: 'sea',
        caption:
          '1498 年，达伽马从里斯本出发绕过好望角抵达印度西海岸，带回香料与航线信息。葡萄牙由此绕开地中海中间商，直接经营印度洋贸易。海路的开通改变了欧洲的商贸格局，也使里斯本成为连接大西洋与印度洋的枢纽。',
        captionEn:
          'In 1498 Vasco da Gama reached the west coast of India after rounding the Cape of Good Hope, returning with spices and navigation knowledge. Portugal could now bypass Mediterranean middlemen and trade directly in the Indian Ocean, making Lisbon a hinge between the Atlantic and Asia.',
        radiusKm: 250,
        duration: 4400,
      },
      {
        year: 1504,
        lon: 11.25,
        lat: 43.77,
        height: 1000000,
        title: '大卫像',
        titleEn: "Michelangelo's David",
        route: 'land',
        caption:
          '1504 年，米开朗基罗的大理石雕像《大卫》在佛罗伦萨揭幕，取材圣经故事，以裸体青年的姿态面对城市广场。雕像成为共和精神的象征，也展示了解剖学与古典雕塑的融合。文艺复兴艺术由此进入盛期。',
        captionEn:
          "In 1504 Michelangelo's marble David was unveiled in Florence, a biblical hero carved as a nude youth confronting the city's square. The statue came to symbolise republican resolve and displayed the union of anatomy and classical sculpture that marked the High Renaissance.",
        radiusKm: 120,
        duration: 4400,
      },
      {
        year: 1508,
        lon: 12.5,
        lat: 41.9,
        height: 1000000,
        title: '西斯廷天顶',
        titleEn: 'The Sistine Ceiling',
        route: 'land',
        caption:
          '1508 年，米开朗基罗受教宗尤利乌斯二世之命，为西斯廷礼拜堂绘制天顶画。他独自设计构图，历时数年完成《创世纪》系列。壁画把宗教叙事与人体美学结合，成为盛期文艺复兴的巅峰之作，也确立了艺术家在宫廷中的地位。',
        captionEn:
          "In 1508 Michelangelo began the ceiling of the Sistine Chapel for Pope Julius II, designing the whole scheme himself over several years and painting the Genesis cycle. Combining sacred narrative with monumental anatomy, it became a summit of the High Renaissance and raised the artist's standing at court.",
        radiusKm: 150,
        duration: 4400,
      },
      {
        year: 1517,
        lon: 12.65,
        lat: 51.87,
        height: 1000000,
        title: '维滕贝格',
        titleEn: 'Wittenberg',
        route: 'land',
        caption:
          '1517 年，马丁·路德在维滕贝格提出《九十五条论纲》，质疑赎罪券与教会的权力。印刷术使文本迅速传遍欧洲，各诸侯与城市相继支持改革。宗教改革分裂了西欧的教会，也改变了政治与教育的版图。',
        captionEn:
          'In 1517 Martin Luther issued the Ninety-five Theses at Wittenberg, attacking indulgences and ecclesiastical authority. Printed pamphlets carried the argument across Europe, princes and cities backed reform, and the Reformation split western Christendom, reshaping politics and schooling.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1543,
        lon: 19.68,
        lat: 54.36,
        height: 1000000,
        title: '弗龙堡',
        titleEn: 'Frombork',
        route: 'land',
        caption:
          '1543 年，哥白尼在纽伦堡出版《天体运行论》，提出太阳位于宇宙中心、地球绕日运行。书中保留圆形轨道等旧有假设，却动摇了地心说。教会的反应尚不激烈，但这一模型为开普勒与伽利略的后续工作开辟了道路。',
        captionEn:
          "In 1543 Copernicus's De revolutionibus appeared in Nuremberg, placing the Sun at the centre and the Earth in orbit around it. Still using circular orbits, it nevertheless unsettled the geocentric model and opened the way for Kepler and Galileo.",
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1564,
        lon: 10.4,
        lat: 43.72,
        height: 1000000,
        title: '比萨',
        titleEn: 'Pisa',
        route: 'land',
        caption:
          '1564 年，伽利略出生于比萨，同年莎士比亚出生。伽利略后来以望远镜观测与落体实验挑战亚里士多德学说，强调数学与实验的结合。文艺复兴晚期的科学兴趣与艺术观察相互滋养，近代科学的方法在此间成形。',
        captionEn:
          'In 1564 Galileo was born at Pisa, the same year as Shakespeare. His telescope observations and experiments on falling bodies later challenged Aristotle and joined mathematics to experiment; late Renaissance curiosity and artistic observation together shaped the method of modern science.',
        radiusKm: 150,
        duration: 4400,
      },
    ],
  },
  {
    id: 'industrial-revolution',
    title: '工业革命',
    titleEn: 'The Industrial Revolution',
    subtitle: '十八到十九世纪，蒸汽机、纺织机械与铁路把手工作坊变成工厂，欧洲的社会结构随之剧变',
    subtitleEn: 'In the eighteenth and nineteenth centuries steam engines, textile machinery and railways turned workshops into factories and transformed European society',
    steps: [
      {
        year: 1712,
        lon: -1.61,
        lat: 54.97,
        height: 1000000,
        title: '纽科门蒸汽机',
        titleEn: 'Newcomen Engine',
        route: 'land',
        caption:
          '1712 年，纽科门在英格兰北部的煤矿区制成第一台实用蒸汽机，用蒸汽推动活塞带动水泵，为矿井排水。机器耗煤多、效率低，却首次把燃料转化为稳定动力，取代了部分人力与畜力，为后来的动力革命提供原型。',
        captionEn:
          'In 1712 Thomas Newcomen built the first practical steam engine in the coal country of northern England, using steam to drive a piston and pump water from mines. Though inefficient and coal-hungry, it turned fuel into steady power and became the prototype of the power revolution.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1769,
        lon: -4.25,
        lat: 55.86,
        height: 1000000,
        title: '瓦特改良',
        titleEn: "Watt's Improvement",
        route: 'land',
        caption:
          '1769 年，瓦特改良蒸汽机，增设单独的冷凝器，使气缸不必反复冷却，大幅降低煤耗。他与博尔顿合作，在伯明翰制造并推广机器。蒸汽动力从此可用于纺织、冶金与交通，工厂不再依赖水力的地理位置。',
        captionEn:
          'In 1769 James Watt patented a separate condenser that kept the cylinder hot and cut coal consumption sharply. With Matthew Boulton he built engines at Birmingham and marketed them widely, freeing factories from dependence on water power.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1776,
        lon: -1.9,
        lat: 52.48,
        height: 1000000,
        title: '伯明翰',
        titleEn: 'Birmingham',
        route: 'land',
        caption:
          '1776 年，瓦特与博尔顿在伯明翰安装商用蒸汽机，同年亚当·斯密在伦敦出版《国富论》。机器生产与市场分工互相呼应，劳动分工、资本积累与自由贸易成为新的经济语言。工业化的观念基础由此奠定。',
        captionEn:
          'In 1776 Boulton and Watt installed commercial steam engines at Birmingham while Adam Smith published The Wealth of Nations in London. Machine production and market specialisation reinforced each other, and division of labour, capital and free trade became the new economic vocabulary.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1785,
        lon: -2.24,
        lat: 53.48,
        height: 1000000,
        title: '曼彻斯特',
        titleEn: 'Manchester',
        route: 'land',
        caption:
          '1785 年，瓦特蒸汽机被用于棉纺织厂，取代水力驱动。工厂可以建在城市与煤田附近，生产规模迅速扩大，曼彻斯特等城市人口激增。纺织业的机械化带动机械制造、煤炭与运输，英国经济结构开始转向工业。',
        captionEn:
          'In 1785 a Watt engine drove a cotton mill, replacing water wheels. Factories could now rise near cities and coalfields, output expanded and towns such as Manchester grew fast; mechanised textiles pulled along machine-making, coal and transport.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1811,
        lon: -1.15,
        lat: 52.95,
        height: 1000000,
        title: '卢德运动',
        titleEn: 'The Luddites',
        route: 'land',
        caption:
          '1811 年，卢德运动在英格兰中部爆发，织工以破坏机器抗议工资下降与失业。政府调集军队镇压，以绞刑与流放回应。这场运动显示技术变革的代价落在普通劳动者身上，也促使后来的工会与劳工立法出现。',
        captionEn:
          'In 1811 Luddite weavers in the English Midlands smashed machines to protest falling wages and unemployment. Troops were sent in and courts answered with hangings and transportation; the episode exposed who bore the costs of mechanisation and fed later trade unionism and labour law.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1825,
        lon: -1.56,
        lat: 54.53,
        height: 1000000,
        title: '达灵顿铁路',
        titleEn: 'Stockton and Darlington Railway',
        route: 'land',
        caption:
          '1825 年，斯托克顿至达灵顿的铁路通车，斯蒂芬森的机车牵引列车运行，首次以蒸汽动力承担公共运输。铁路把煤炭与货物快速送往港口与城市，运输成本下降，沿线出现新的市镇与市场，交通革命由此开始。',
        captionEn:
          'In 1825 the Stockton and Darlington Railway opened, with a Stephenson locomotive hauling the first public steam train. Coal and goods moved swiftly to ports and towns, transport costs fell and new settlements and markets appeared along the line.',
        radiusKm: 180,
        duration: 4400,
      },
      {
        year: 1830,
        lon: -2.98,
        lat: 53.41,
        height: 1000000,
        title: '利物浦至曼彻斯特',
        titleEn: 'Liverpool and Manchester Railway',
        route: 'land',
        caption:
          '1830 年，利物浦至曼彻斯特铁路开通，连接港口与棉纺城市，客运与货运同时经营。铁路公司成为大型企业，需要资本、工程与时刻表管理。铁路网扩展改变了市场范围与生活节奏，也催生了标准时间与电报的需求。',
        captionEn:
          'In 1830 the Liverpool and Manchester Railway linked port and cotton town, carrying both passengers and freight. Railway companies became large enterprises needing capital, engineers and timetables; as networks spread, standard time and the telegraph followed.',
        radiusKm: 180,
        duration: 4400,
      },
      {
        year: 1848,
        lon: -0.13,
        lat: 51.51,
        height: 1000000,
        title: '伦敦',
        titleEn: 'London',
        route: 'land',
        caption:
          '1848 年，马克思与恩格斯在伦敦发表《共产党宣言》，分析工业资本主义的阶级结构与扩张逻辑。同年欧洲多地爆发革命。宣言把工厂制度与贫富分化置于政治讨论中心，成为后来工人运动的重要文本。',
        captionEn:
          'In 1848 Marx and Engels published the Communist Manifesto in London, analysing the class structure and expansion of industrial capitalism while revolutions broke out across Europe. The text put the factory system and inequality at the centre of political debate and shaped later labour movements.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1851,
        lon: -0.13,
        lat: 51.51,
        height: 1000000,
        title: '万国博览会',
        titleEn: 'The Great Exhibition',
        route: 'land',
        caption:
          '1851 年，伦敦举办万国工业博览会，水晶宫展出各国机器、纺织品与工艺品。参观者数以百万计，展览把技术进步塑造成国家实力与文明进步的象征。博览会也成为国际比较与产业竞争的舞台。',
        captionEn:
          'In 1851 London hosted the Great Exhibition in the Crystal Palace, showing machines, textiles and manufactures from many countries. Millions of visitors saw technical progress presented as national strength and civilisation, and the exhibition became a stage for industrial rivalry.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1856,
        lon: -1.47,
        lat: 53.38,
        height: 1000000,
        title: '贝塞麦炼钢',
        titleEn: 'The Bessemer Process',
        route: 'land',
        caption:
          '1856 年，贝塞麦在谢菲尔德公布转炉炼钢法，用空气吹炼铁水除去杂质，使钢的产量与成本大幅改善。钢取代熟铁用于铁轨、桥梁与船舶，重工业与铁路建设因此加速。现代钢铁工业的基础由此奠定。',
        captionEn:
          'In 1856 Henry Bessemer announced his converter process at Sheffield, blowing air through molten iron to burn out impurities and making steel far cheaper in bulk. Steel replaced wrought iron in rails, bridges and ships, speeding heavy industry and railway building.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1876,
        lon: -71.06,
        lat: 42.36,
        height: 1000000,
        title: '电话',
        titleEn: 'The Telephone',
        route: 'land',
        caption:
          '1876 年，贝尔在波士顿展示电话，声音首次通过电流传输。电话与电报一起缩短了信息传递的时间，商业与新闻业随之改变。通信技术的进步使管理半径扩大，城市与工厂之间的联系更为紧密。',
        captionEn:
          'In 1876 Alexander Graham Bell demonstrated the telephone at Boston, carrying speech over an electric current for the first time. Together with the telegraph it compressed the time of communication, changing business and news and widening the reach of management.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1896,
        lon: 11.34,
        lat: 44.49,
        height: 1000000,
        title: '无线电报',
        titleEn: 'Wireless Telegraphy',
        route: 'land',
        caption:
          '1896 年，马可尼在意大利演示无线电报，随后在英国申请专利并实现跨海传输。无线通信摆脱了电线的束缚，航运与军事通信首先受益。信息传输的速度与范围再次扩展，为二十世纪的广播与雷达奠定基础。',
        captionEn:
          'In 1896 Marconi demonstrated wireless telegraphy in Italy, then patented it in Britain and sent signals across the sea. Freed from cables, radio first served shipping and the military, preparing the way for twentieth-century broadcasting and radar.',
        radiusKm: 200,
        duration: 4400,
      },
    ],
  },
  {
    id: 'american-revolution',
    title: '美国独立战争',
    titleEn: 'The American Revolution',
    subtitle: '1765 到 1787 年，十三殖民地因税制与自治权与英国决裂，经战争与制宪建立联邦共和国',
    subtitleEn: 'Between 1765 and 1787 the thirteen colonies broke with Britain over taxation and self-government, winning independence and framing a federal republic',
    steps: [
      {
        year: 1765,
        lon: -71.06,
        lat: 42.36,
        height: 1000000,
        title: '波士顿',
        titleEn: 'Boston',
        route: 'land',
        caption:
          '1765 年，英国议会通过《印花税法》，对殖民地印刷品征税，以支付驻军费用。殖民地以「无代表不纳税」为口号抗议，商会与议会抵制，税吏被迫辞职。印花税虽在次年废除，但《汤森税法》等新税接踵而至，矛盾持续累积。',
        captionEn:
          'In 1765 Parliament passed the Stamp Act, taxing colonial printed matter to pay for troops. The colonies protested under the slogan of no taxation without representation; officials were forced to resign and the act was repealed, yet new duties soon revived the quarrel.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1770,
        lon: -71.06,
        lat: 42.36,
        height: 1000000,
        title: '波士顿惨案',
        titleEn: 'The Boston Massacre',
        route: 'land',
        caption:
          '1770 年，波士顿驻军在街头与市民冲突，士兵开枪打死数人，史称「波士顿惨案」。事件经版画与宣传传播，激化反英情绪。此后英国部分让步，撤走军队，但殖民地与母国之间的信任已经破裂。',
        captionEn:
          'In 1770 a squad of British soldiers fired on a Boston crowd, killing several people in what became the Boston Massacre. Engravings and pamphlets spread the shock, and though ministers later withdrew troops, trust between colonies and mother country had broken.',
        radiusKm: 150,
        duration: 4400,
      },
      {
        year: 1773,
        lon: -71.06,
        lat: 42.36,
        height: 1000000,
        title: '波士顿倾茶事件',
        titleEn: 'The Boston Tea Party',
        route: 'land',
        caption:
          '1773 年，为抵制东印度公司的茶叶垄断，殖民地民众登上停泊在波士顿港的茶船，将茶叶倾入海中。英国以《强制法案》回应，关闭港口并削弱自治。这一事件把局部抗议推向各殖民地联合行动。',
        captionEn:
          'In 1773 colonists boarded tea ships in Boston harbour and dumped their cargo to resist the East India Company monopoly. Britain answered with the Coercive Acts, closing the port and curbing self-government, which pushed separate protests toward united action.',
        radiusKm: 150,
        duration: 4400,
      },
      {
        year: 1774,
        lon: -75.16,
        lat: 39.95,
        height: 1000000,
        title: '费城',
        titleEn: 'Philadelphia',
        route: 'land',
        caption:
          '1774 年，各殖民地代表在费城召开第一届大陆会议，协调抵制英货并起草请愿书。会议虽未宣布独立，却建立起跨殖民地的政治协商机制。华盛顿等人参与其中，殖民地开始以统一身分行动。',
        captionEn:
          'In 1774 delegates met at Philadelphia for the First Continental Congress, coordinating a boycott and drafting a petition to the king. Without declaring independence, the colonies built a joint political machinery and began to act with one voice.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1775,
        lon: -71.23,
        lat: 42.45,
        height: 1000000,
        title: '列克星敦',
        titleEn: 'Lexington',
        route: 'land',
        caption:
          '1775 年，英军前往康科德收缴军火，在列克星敦与民兵交火，美国独立战争爆发。民兵以「一分钟人」闻名，随后在邦克山与英军激战。第二届大陆会议任命华盛顿为大陆军总司令，战争全面展开。',
        captionEn:
          'In 1775 British troops marched to seize arms at Concord and exchanged fire with militia at Lexington, opening the war. The militia fought again at Bunker Hill, and the Second Continental Congress appointed Washington to command the army.',
        radiusKm: 120,
        duration: 4400,
      },
      {
        year: 1776,
        lon: -75.16,
        lat: 39.95,
        height: 1000000,
        title: '独立宣言',
        titleEn: 'The Declaration of Independence',
        route: 'land',
        caption:
          '1776 年，第二届大陆会议通过《独立宣言》，杰斐逊起草，宣布人人生而平等并拥有天赋权利。宣言把殖民地与英国的冲突上升为普遍的政治原则，在法国与欧洲引起回响，也成为后来革命与立宪的参照。',
        captionEn:
          'In 1776 the Continental Congress adopted the Declaration of Independence, drafted by Jefferson, holding that all men are created equal and endowed with rights. It raised a colonial quarrel to universal principle, echoing in France and Europe and shaping later revolutions.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1777,
        lon: -73.78,
        lat: 43.08,
        height: 1000000,
        title: '萨拉托加',
        titleEn: 'Saratoga',
        route: 'land',
        caption:
          '1777 年，美军在萨拉托加迫使英军将领伯戈因投降，成为战争的转折点。此役促使法国与美国结盟，西班牙与荷兰随后卷入。英军的战略企图受挫，战争从新英格兰扩展到北美之外的海域与殖民地。',
        captionEn:
          "In 1777 American forces forced General Burgoyne to surrender at Saratoga, a turning point that brought France into alliance with the United States and later Spain and the Netherlands. Britain's northern strategy collapsed and the war spread to the seas.",
        radiusKm: 150,
        duration: 4400,
      },
      {
        year: 1778,
        lon: 2.35,
        lat: 48.86,
        height: 1000000,
        title: '巴黎',
        titleEn: 'Paris',
        route: 'land',
        caption:
          '1778 年，富兰克林在巴黎与法国签订同盟条约，法国承认美国并派兵参战。法国海军与远征军的介入改变了战争平衡，约克镇围城时法军发挥了关键作用。美国的独立事业由此获得欧洲的财政与外交支援。',
        captionEn:
          'In 1778 Franklin concluded treaties of alliance with France at Paris; France recognised the United States and sent troops and ships. French naval power shifted the balance, proving decisive at Yorktown and supplying money and diplomacy to the American cause.',
        radiusKm: 250,
        duration: 4400,
      },
      {
        year: 1781,
        lon: -76.51,
        lat: 37.24,
        height: 1000000,
        title: '约克镇',
        titleEn: 'Yorktown',
        route: 'land',
        caption:
          '1781 年，华盛顿与法军将领罗尚博合力围攻约克镇，康沃利斯麾下的英军投降。此役实际上结束了北美大陆的主要战事，英国议会的战争意志动摇。同年《邦联条例》生效，新国家的政治框架开始运转。',
        captionEn:
          "In 1781 Washington and the French general Rochambeau besieged Yorktown, and Cornwallis surrendered. The capitulation effectively ended the main fighting in North America and sapped Parliament's will for war; the Articles of Confederation took effect that year.",
        radiusKm: 150,
        duration: 4400,
      },
      {
        year: 1783,
        lon: 2.35,
        lat: 48.86,
        height: 1000000,
        title: '巴黎和约',
        titleEn: 'Treaty of Paris',
        route: 'land',
        caption:
          '1783 年，美英在巴黎签订和约，英国承认美国独立，并划定以密西西比河为西界。法国、西班牙与荷兰的领土安排同期确定。新国家获得扩张空间，但债务、邦联体制与西部土地问题随之而来。',
        captionEn:
          'In 1783 Britain and the United States signed the Treaty of Paris, recognising independence and setting the Mississippi as the western boundary. Settlements with France, Spain and the Netherlands followed; the new state gained room to expand but faced debt and weak confederation.',
        radiusKm: 250,
        duration: 4400,
      },
      {
        year: 1787,
        lon: -75.16,
        lat: 39.95,
        height: 1000000,
        title: '制宪会议',
        titleEn: 'The Constitutional Convention',
        route: 'land',
        caption:
          '1787 年，各州代表在费城召开制宪会议，围绕大州与小州的代表权、奴隶制与联邦权力展开辩论，最终拟定宪法。宪法确立三权分立与联邦制，经各州批准后生效。它把独立战争的政治诉求转化为可运作的制度。',
        captionEn:
          'In 1787 delegates met at Philadelphia to draft a constitution, bargaining over representation, slavery and federal power. The document established separated powers and federalism and, once ratified, turned revolutionary claims into a working institutional order.',
        radiusKm: 200,
        duration: 4400,
      },
    ],
  },
  {
    id: 'french-revolution',
    title: '法国大革命',
    titleEn: 'The French Revolution',
    subtitle: '1789 到 1799 年，法国从等级君主制走向共和国，又在内忧外患中滑入恐怖统治与军人政治',
    subtitleEn: 'From 1789 to 1799 France moved from estates monarchy to republic, then slid through terror and foreign war into military rule',
    steps: [
      {
        year: 1789,
        lon: 2.13,
        lat: 48.8,
        height: 1000000,
        title: '凡尔赛三级会议',
        titleEn: 'Estates-General at Versailles',
        route: 'land',
        caption:
          '1789 年，路易十六在凡尔赛召开三级会议，试图解决财政危机。第三等级代表要求按人数表决，遭拒后自行组成国民议会，并在网球场宣誓制定宪法。等级会议由此转变为国民制宪议会，革命的政治进程正式启动。',
        captionEn:
          'In 1789 Louis XVI summoned the Estates-General at Versailles to solve a fiscal crisis. The Third Estate demanded voting by head, broke away as the National Assembly and swore at the tennis court to give France a constitution, turning a royal assembly into a revolutionary one.',
        radiusKm: 150,
        duration: 4400,
      },
      {
        year: 1789,
        lon: 2.35,
        lat: 48.86,
        height: 1000000,
        title: '攻占巴士底狱',
        titleEn: 'Storming of the Bastille',
        route: 'land',
        caption:
          '1789 年 7 月，巴黎民众为夺取火药包围巴士底狱，守军投降，要塞被拆毁。这座监狱象征王权的专断，攻占行动使巴黎成为革命的中心。国王被迫承认国民议会，各地城市纷纷效仿建立自治机构。',
        captionEn:
          'In July 1789 Parisians surrounded the Bastille to seize gunpowder; the garrison surrendered and the fortress was demolished. The prison stood for royal arbitrariness, and its fall made Paris the centre of the Revolution as towns across France formed their own assemblies.',
        radiusKm: 120,
        duration: 4400,
      },
      {
        year: 1789,
        lon: 2.35,
        lat: 48.86,
        height: 1000000,
        title: '人权宣言',
        titleEn: 'Declaration of the Rights of Man',
        route: 'land',
        caption:
          '1789 年 8 月，国民议会通过《人权与公民权宣言》，宣布自由、平等、主权在民与法律面前人人平等。宣言以普世语言表述政治原则，影响欧洲与拉美的立宪运动。封建特权在同期被废除，旧制度的社会基础开始瓦解。',
        captionEn:
          'In August 1789 the National Assembly adopted the Declaration of the Rights of Man and of the Citizen, proclaiming liberty, equality, popular sovereignty and equal standing before the law. Its universal language influenced constitutions in Europe and Latin America while feudal privileges were abolished.',
        radiusKm: 150,
        duration: 4400,
      },
      {
        year: 1791,
        lon: 5.03,
        lat: 49.15,
        height: 1000000,
        title: '瓦雷讷出逃',
        titleEn: 'Flight to Varennes',
        route: 'land',
        caption:
          '1791 年，路易十六携王室秘密出逃，在瓦雷讷被认出并押回巴黎。国王的出走证明他并不接受革命安排，君主立宪的信任基础动摇。此后共和派声音增强，战争与废黜君主的主张逐渐占据上风。',
        captionEn:
          "In 1791 Louis XVI and the royal family fled Paris in disguise but were recognised at Varennes and brought back. The flight showed the king's rejection of the revolutionary settlement, eroded faith in constitutional monarchy and strengthened the republican cause.",
        radiusKm: 150,
        duration: 4400,
      },
      {
        year: 1792,
        lon: 4.68,
        lat: 49.08,
        height: 1000000,
        title: '瓦尔米',
        titleEn: 'Valmy',
        route: 'land',
        caption:
          '1792 年，法军在瓦尔米以炮火击退普鲁士军队，阻止了反法联军向巴黎推进。这场胜利鼓舞了革命军队与国民公会，共和国的存亡危机暂缓。歌德在场观战，称此为世界历史新纪元的开端。',
        captionEn:
          "In 1792 French artillery halted the Prussian advance at Valmy, blocking the road to Paris. The victory heartened the revolutionary armies and the Convention, easing the republic's survival crisis; Goethe, present at the battle, called it the start of a new epoch.",
        radiusKm: 150,
        duration: 4400,
      },
      {
        year: 1792,
        lon: 2.35,
        lat: 48.86,
        height: 1000000,
        title: '法兰西第一共和国',
        titleEn: 'The First Republic',
        route: 'land',
        caption:
          '1792 年 9 月，国民公会宣布废除君主制，建立法兰西第一共和国。此前八月起义攻占杜伊勒里宫，国王被囚。共和国在战争与内乱中诞生，普选、公民军队与新历法等制度实验相继展开。',
        captionEn:
          'In September 1792 the National Convention abolished the monarchy and proclaimed the French First Republic, after the August insurrection had stormed the Tuileries and imprisoned the king. Born amid war and unrest, it experimented with universal male suffrage, citizen armies and a new calendar.',
        radiusKm: 150,
        duration: 4400,
      },
      {
        year: 1793,
        lon: 2.35,
        lat: 48.86,
        height: 1000000,
        title: '处决路易十六',
        titleEn: 'Execution of Louis XVI',
        route: 'land',
        caption:
          '1793 年 1 月，国民公会以叛国罪判处路易十六死刑，国王在革命广场被送上断头台。处决君主震动了欧洲各国宫廷，反法同盟扩大。革命从此更难回头，国内的政治斗争也愈演愈烈。',
        captionEn:
          "In January 1793 the Convention condemned Louis XVI for treason and guillotined him on the Place de la Révolution. Regicide shocked Europe's courts and widened the coalition against France; the Revolution could no longer turn back and internal factional strife intensified.",
        radiusKm: 150,
        duration: 4400,
      },
      {
        year: 1793,
        lon: 2.35,
        lat: 48.86,
        height: 1000000,
        title: '恐怖统治',
        titleEn: 'The Terror',
        route: 'land',
        caption:
          '1793 年，面对外敌入侵与旺代叛乱，公安委员会在罗伯斯庇尔主导下实行恐怖统治，嫌疑犯法令与革命法庭大规模处决异己。恐怖维持了共和国的军事动员，也造成数万人死亡。政治恐惧成为革命的阴影。',
        captionEn:
          'In 1793, with invasion and the Vendée revolt at hand, the Committee of Public Safety under Robespierre imposed the Terror, using a law of suspects and revolutionary tribunals to execute opponents on a large scale. It sustained mobilisation but killed tens of thousands.',
        radiusKm: 150,
        duration: 4400,
      },
      {
        year: 1794,
        lon: 2.35,
        lat: 48.86,
        height: 1000000,
        title: '热月政变',
        titleEn: 'Thermidor',
        route: 'land',
        caption:
          '1794 年 7 月，国民公会中的反对派发动热月政变，逮捕罗伯斯庇尔并将其处决。恐怖统治结束，革命进入更为保守的阶段。热月党人释放部分政治犯，但物价、战争与保王党叛乱仍是难题。',
        captionEn:
          'In July 1794 opponents in the Convention staged the Thermidorian coup, arresting and executing Robespierre. The Terror ended and the Revolution entered a more conservative phase; prisoners were released, yet prices, war and royalist revolt remained unresolved.',
        radiusKm: 150,
        duration: 4400,
      },
      {
        year: 1795,
        lon: 2.35,
        lat: 48.86,
        height: 1000000,
        title: '督政府',
        titleEn: 'The Directory',
        route: 'land',
        caption:
          '1795 年，新宪法确立两院制与五人督政府，政权由财产所有者把持。督政府镇压了保王党与平等派的起义，依靠军队维持秩序。频繁的政变与财政困难削弱了它的合法性，为军人干政留下空间。',
        captionEn:
          'In 1795 a new constitution set up two chambers and a five-man Directory, with power in the hands of property owners. It crushed both royalist and egalitarian risings and leaned on the army for order; repeated coups and financial strain sapped its legitimacy and opened the way to military rule.',
        radiusKm: 150,
        duration: 4400,
      },
      {
        year: 1799,
        lon: 2.35,
        lat: 48.86,
        height: 1000000,
        title: '雾月政变',
        titleEn: 'The Brumaire Coup',
        route: 'land',
        caption:
          '1799 年，拿破仑从埃及返回，联合西哀士等发动雾月政变，推翻督政府，建立执政府并自任第一执政。革命十年间的共和实验告一段落，权力集中于军人出身的强人。此后法国进入拿破仑时代。',
        captionEn:
          'In 1799 Napoleon returned from Egypt and, with Sieyès and others, overthrew the Directory in the Brumaire coup, setting up the Consulate with himself as First Consul. A decade of republican experiment gave way to concentrated military power and the Napoleonic era.',
        radiusKm: 150,
        duration: 4400,
      },
    ],
  },
  {
    id: 'cold-war',
    title: '冷战',
    titleEn: 'The Cold War',
    subtitle: '1945 到 1991 年，美苏两大阵营在核威慑下对峙，欧洲分裂、东亚热战与第三世界革命交织',
    subtitleEn: 'From 1945 to 1991 the American and Soviet blocs faced each other under nuclear deterrence, with a divided Europe, hot wars in East Asia and revolution across the Third World',
    steps: [
      {
        year: 1945,
        lon: 34.17,
        lat: 44.5,
        height: 1000000,
        title: '雅尔塔',
        titleEn: 'Yalta',
        route: 'land',
        caption:
          '1945 年 2 月，罗斯福、丘吉尔与斯大林在雅尔塔会晤，商定战后德国的分区占领、联合国安理会机制与对日作战安排。会议划分了欧洲的势力范围，也埋下东西方互不信任的伏笔。战后秩序的基本框架在此成形。',
        captionEn:
          'In February 1945 Roosevelt, Churchill and Stalin met at Yalta to settle the occupation of Germany, the Security Council of the United Nations and terms for war against Japan. The conference divided spheres in Europe and sowed distrust, fixing the frame of the postwar order.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1946,
        lon: -91.95,
        lat: 38.85,
        height: 1000000,
        title: '铁幕演说',
        titleEn: 'The Iron Curtain Speech',
        route: 'land',
        caption:
          '1946 年 3 月，丘吉尔在美国富尔顿发表演说，称「从波罗的海到亚得里亚海，一道铁幕已经落下」。他把苏联在东欧的扩张描述为对自由世界的威胁，呼吁英美联合应对。演说成为冷战话语的标志性文本。',
        captionEn:
          'In March 1946 Churchill spoke at Fulton, Missouri, declaring that an iron curtain had descended across the continent from the Baltic to the Adriatic. Casting Soviet expansion as a threat to the free world, he urged Anglo-American unity, and the speech became a landmark of Cold War rhetoric.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1947,
        lon: -77.04,
        lat: 38.9,
        height: 1000000,
        title: '杜鲁门主义',
        titleEn: 'The Truman Doctrine',
        route: 'land',
        caption:
          '1947 年 3 月，杜鲁门在国会宣布美国将援助受共产主义威胁的国家，以希腊与土耳其为起点。这一政策把遏制确立为美国对外战略的核心，并伴随马歇尔计划向西欧输血。冷战的制度与阵营对抗由此定型。',
        captionEn:
          'In March 1947 Truman told Congress that America would aid nations threatened by communism, beginning with Greece and Turkey. The doctrine made containment the core of US strategy and was paired with the Marshall Plan for Western Europe, fixing the institutional shape of the Cold War.',
        radiusKm: 250,
        duration: 4400,
      },
      {
        year: 1948,
        lon: 13.4,
        lat: 52.52,
        height: 1000000,
        title: '柏林封锁',
        titleEn: 'The Berlin Blockade',
        route: 'land',
        caption:
          '1948 年，苏联封锁西柏林对外陆路通道，试图迫使西方放弃西柏林。盟军以空运维持城市供给，持续近一年。封锁失败后，西德与东德相继成立，欧洲的分裂从城市层面固定下来，柏林成为冷战前沿。',
        captionEn:
          'In 1948 the Soviet Union blockaded land routes to West Berlin, hoping to force the Western powers out. An airlift sustained the city for nearly a year; when the blockade failed, West and East Germany were founded and the division of Europe hardened, with Berlin as its front line.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1949,
        lon: 4.35,
        lat: 50.85,
        height: 1000000,
        title: '北约成立',
        titleEn: 'NATO Founded',
        route: 'land',
        caption:
          '1949 年，美国、加拿大与西欧十国在华盛顿签署《北大西洋公约》，建立集体防御组织。公约规定对一国的攻击视为对全体的攻击。北约把美国的安全承诺制度化，苏联随即以华约回应，军事集团对峙成形。',
        captionEn:
          'In 1949 the United States, Canada and ten West European states signed the North Atlantic Treaty in Washington, creating a collective defence organisation in which an attack on one was an attack on all. It institutionalised US commitment, and the Soviet answer came with the Warsaw Pact.',
        radiusKm: 250,
        duration: 4400,
      },
      {
        year: 1950,
        lon: 127.0,
        lat: 38.0,
        height: 1000000,
        title: '朝鲜战争',
        titleEn: 'The Korean War',
        route: 'land',
        caption:
          '1950 年 6 月，朝鲜军队越过三八线南下，联合国安理会通过决议组织多国部队介入。战争在半岛反复拉锯，中国于同年参战。朝鲜战争是冷战第一次大规模局部热战，也把东亚的安全格局固定为长期对峙。',
        captionEn:
          "In June 1950 North Korean forces crossed the 38th parallel and the Security Council authorised a multinational force. The fighting surged back and forth and China entered the war that year. Korea was the Cold War's first large proxy war and froze East Asian security into lasting confrontation.",
        radiusKm: 300,
        duration: 4400,
      },
      {
        year: 1953,
        lon: 126.68,
        lat: 37.96,
        height: 1000000,
        title: '板门店停战',
        titleEn: 'The Panmunjom Armistice',
        route: 'land',
        caption:
          '1953 年 7 月，交战各方在板门店签署停战协定，以军事分界线取代三八线，朝鲜半岛分裂固化。协定并未带来和平条约，双方长期维持重兵对峙。斯大林去世同年，冷战进入相对缓和的阶段。',
        captionEn:
          'In July 1953 the belligerents signed an armistice at Panmunjom, replacing the 38th parallel with a military demarcation line and freezing the division of Korea. No peace treaty followed, and both sides kept heavy forces; Stalin died that year and the Cold War entered a milder phase.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1955,
        lon: 21.01,
        lat: 52.23,
        height: 1000000,
        title: '华沙条约',
        titleEn: 'The Warsaw Pact',
        route: 'land',
        caption:
          '1955 年，苏联与东欧七国在华沙签署友好合作互助条约，建立统一的军事指挥体系。华约的成立是对西德加入北约的直接回应，欧洲由此形成两大军事集团。东欧国家的军队被整合进苏联主导的防务框架。',
        captionEn:
          'In 1955 the Soviet Union and seven East European states signed the Warsaw Treaty in Poland, creating a unified military command. Formed in direct response to West Germany joining NATO, it split Europe into two armed blocs and folded East European armies into a Soviet-led defence system.',
        radiusKm: 250,
        duration: 4400,
      },
      {
        year: 1961,
        lon: 13.4,
        lat: 52.52,
        height: 1000000,
        title: '柏林墙',
        titleEn: 'The Berlin Wall',
        route: 'land',
        caption:
          '1961 年 8 月，东德开始修建柏林墙，封锁东西柏林之间的通道，以阻止居民外流。墙体成为冷战的具象符号，也隔断了家庭与街区。西方以象征性抗议回应，柏林的地位问题被长期冻结。',
        captionEn:
          'In August 1961 East Germany began building the Berlin Wall, sealing crossings between the two halves of the city to halt the flight of residents. It became the visible emblem of the Cold War and cut families and neighbourhoods apart, while the West answered with symbolic protest.',
        radiusKm: 150,
        duration: 4400,
      },
      {
        year: 1962,
        lon: -82.37,
        lat: 23.11,
        height: 1000000,
        title: '古巴导弹危机',
        titleEn: 'The Cuban Missile Crisis',
        route: 'land',
        caption:
          '1962 年 10 月，美国发现苏联在古巴部署导弹，肯尼迪宣布海上封锁，双方进入核对峙。经过秘密谈判，苏联撤走导弹，美国承诺不入侵古巴并撤除在土耳其的导弹。世界在核战争边缘后退，此后建立热线与军控机制。',
        captionEn:
          'In October 1962 US reconnaissance found Soviet missiles in Cuba; Kennedy imposed a naval quarantine and the superpowers stood at the brink of nuclear war. Secret bargaining removed the missiles in exchange for a no-invasion pledge and US missiles from Turkey, prompting a hotline and early arms control.',
        radiusKm: 250,
        duration: 4400,
      },
      {
        year: 1989,
        lon: 13.4,
        lat: 52.52,
        height: 1000000,
        title: '柏林墙倒塌',
        titleEn: 'The Wall Falls',
        route: 'land',
        caption:
          '1989 年 11 月，东德在抗议浪潮与开放旅行规定的混乱中放开边界，民众涌向柏林墙并拆毁墙体。柏林墙倒塌成为东欧剧变的标志性时刻。次年德国统一，冷战的安全架构开始瓦解。',
        captionEn:
          'In November 1989, amid protests and a confused travel decree, East Germany opened its borders and crowds surged to the Wall and began demolishing it. The fall became the emblem of the revolutions in Eastern Europe; German reunification followed and the Cold War order began to dissolve.',
        radiusKm: 200,
        duration: 4400,
      },
      {
        year: 1991,
        lon: 37.62,
        lat: 55.75,
        height: 1000000,
        title: '苏联解体',
        titleEn: 'The Soviet Collapse',
        route: 'land',
        caption:
          '1991 年 12 月，苏联最高苏维埃宣布停止存在，俄罗斯等共和国各自独立，冷战的两极格局结束。解体源于经济停滞、改革失控与民族分离，也终结了华约与经互会。世界进入以美国为主导的单极时期。',
        captionEn:
          'In December 1991 the Soviet legislature declared the union dissolved and the republics, Russia among them, went their own way, ending the bipolar Cold War order. Economic stagnation, reform running out of control and nationalist secession had done their work, and a US-led unipolar era began.',
        radiusKm: 300,
        duration: 4400,
      },
    ],
  },
  {
    id: 'china-dynasties',
    title: '中国王朝更替',
    titleEn: 'Chinese Dynasties',
    subtitle: '从公元前 221 年秦统一到 1912 年清帝退位，两千年间王朝更替不断，制度与文化的连续性延续至今',
    subtitleEn: 'From the Qin unification in 221 BCE to the abdication of the last Qing emperor in 1912, dynasties rose and fell while institutions and culture persisted',
    steps: [
      {
        year: -221,
        lon: 108.71,
        lat: 34.33,
        height: 1000000,
        title: '咸阳 秦统一',
        titleEn: 'Xianyang: The Qin Unification',
        route: 'land',
        caption:
          '公元前 221 年，秦王嬴政灭亡六国，建立中国历史上第一个大一统王朝，自称始皇帝。他推行郡县制、统一文字与度量衡，修筑驰道与长城，把分散的诸侯国整合为中央集权的帝国。秦制成为此后两千年王朝政治的基本框架。',
        captionEn:
          'In 221 BCE King Zheng of Qin conquered the six rival states and founded the first unified empire in Chinese history, taking the title of First Emperor. He imposed commanderies and counties, standardised script, weights and measures, and built roads and walls, creating a centralised empire whose institutions shaped two millennia of dynastic rule.',
        radiusKm: 250,
        duration: 4400,
      },
      {
        year: -202,
        lon: 108.94,
        lat: 34.34,
        height: 1000000,
        title: '长安 汉朝建立',
        titleEn: 'Changan: The Han Dynasty',
        route: 'land',
        caption:
          '公元前 202 年，刘邦击败项羽，建立汉朝，定都长安。汉初以黄老之术休养生息，文帝、景帝轻徭薄赋，国力渐复。武帝时北伐匈奴、通西域，独尊儒术，官僚与察举制度成形，汉成为此后中原王朝的文化标识。',
        captionEn:
          'In 202 BCE Liu Bang defeated Xiang Yu and founded the Han dynasty with its capital at Changan. Early rulers governed lightly and cut taxes, reviving the economy; Emperor Wu struck north against the Xiongnu, opened the Western Regions, patronised Confucianism and built a bureaucratic recruitment system, and Han became the name of the Chinese cultural tradition.',
        radiusKm: 250,
        duration: 4400,
      },
      {
        year: 220,
        lon: 112.45,
        lat: 34.62,
        height: 1000000,
        title: '洛阳 汉魏禅代',
        titleEn: 'Luoyang: Fall of the Han',
        route: 'land',
        caption:
          '220 年，曹丕接受汉献帝禅让，建立魏国，东汉灭亡。此前黄巾之乱与军阀混战已使统一帝国崩解，随后魏、蜀、吴三国鼎立。三国时期虽有诸葛亮的北伐与吴国的江东开发，但长期战乱使人口锐减、经济残破，直到西晋才短暂统一。',
        captionEn:
          'In 220 Cao Pi accepted the abdication of the last Han emperor and founded Wei, ending the Eastern Han. The Yellow Turban revolt and warlord wars had already broken the empire, and Wei, Shu and Wu now divided China. Despite campaigns such as Zhuge Liangs northern expeditions, long war depopulated and impoverished the country until Jin reunited it briefly.',
        radiusKm: 250,
        duration: 4400,
      },
      {
        year: 589,
        lon: 108.94,
        lat: 34.34,
        height: 1000000,
        title: '长安 隋统一南北',
        titleEn: 'Changan: Sui Reunification',
        route: 'land',
        caption:
          '589 年，隋军渡江灭陈，结束近三百年的南北分裂。隋朝重建中央集权，推行三省六部与科举制，开凿大运河沟通南北经济。炀帝的征役与远征高句丽激起民变，隋在农民起义中迅速崩溃，制度成果却由唐朝继承。',
        captionEn:
          'In 589 Sui armies crossed the Yangtze and destroyed the Chen, ending nearly three centuries of north-south division. The Sui rebuilt central government, created the Three Departments and Six Ministries, began examination recruitment and dug the Grand Canal linking north and south. Conscript labour and campaigns in Korea provoked revolt and the dynasty fell quickly, but Tang inherited its institutions.',
        radiusKm: 300,
        duration: 4400,
      },
      {
        year: 618,
        lon: 108.94,
        lat: 34.34,
        height: 1000000,
        title: '长安 唐朝建立',
        titleEn: 'Changan: The Tang Dynasty',
        route: 'land',
        caption:
          '618 年，李渊在长安称帝，建立唐朝。唐太宗时完善三省六部与科举，击败东突厥，被北方部族尊为天可汗。贞观之治与开元盛世使长安成为国际都会，丝路贸易、佛教传播与诗歌艺术达到高峰。安史之乱后藩镇割据，唐于 907 年灭亡。',
        captionEn:
          'In 618 Li Yuan took the imperial title at Changan and founded the Tang. Taizong perfected the institutions of government and examinations, defeated the Eastern Turks and was acclaimed Heavenly Khan by northern peoples. The Zhenguan and Kaiyuan eras made Changan a cosmopolitan capital of Silk Road trade, Buddhist learning and poetry; after the An Lushan rebellion warlords divided the empire and Tang fell in 907.',
        radiusKm: 300,
        duration: 4400,
      },
      {
        year: 960,
        lon: 114.31,
        lat: 34.8,
        height: 1000000,
        title: '开封 宋朝建立',
        titleEn: 'Kaifeng: The Song Dynasty',
        route: 'land',
        caption:
          '960 年，赵匡胤在陈桥兵变后建立宋朝，定都开封。宋朝重文抑武，以科举选拔士大夫，商业与城市经济繁荣，活字印刷、火药与指南针逐渐普及。与辽、西夏的战争使北方边防空虚，1127 年金军攻破开封，北宋灭亡。',
        captionEn:
          'In 960 Zhao Kuangyin seized power at Chenqiao and founded the Song with its capital at Kaifeng. The dynasty prized civil officials over generals, recruited scholar-officials by examination and saw booming commerce and cities, with printing, gunpowder and the compass spreading. Wars with the Liao and Western Xia left the north exposed, and Jin armies took Kaifeng in 1127.',
        radiusKm: 250,
        duration: 4400,
      },
      {
        year: 1127,
        lon: 120.15,
        lat: 30.27,
        height: 1000000,
        title: '临安 南宋',
        titleEn: 'Linan: The Southern Song',
        route: 'land',
        caption:
          '1127 年，金军攻陷开封，掳走徽钦二帝，宋室南渡，赵构在临安（杭州）重建朝廷，史称南宋。南宋凭江淮与川陕防线与金对峙，海外贸易与江南经济持续繁荣。此后蒙古崛起，南宋于 1279 年崖山之战后灭亡。',
        captionEn:
          'In 1127 Jin forces sacked Kaifeng and carried off the Song emperors; the court fled south and Zhao Gou re-established it at Linan, now Hangzhou, as the Southern Song. Holding the Huai and Sichuan frontiers against Jin, the dynasty prospered through overseas trade and the Jiangnan economy until the Mongol conquest ended it at Yamen in 1279.',
        radiusKm: 300,
        duration: 4400,
      },
      {
        year: 1271,
        lon: 116.4,
        lat: 39.9,
        height: 1000000,
        title: '大都 元朝',
        titleEn: 'Dadu: The Yuan Dynasty',
        route: 'land',
        caption:
          '1271 年，忽必烈定国号为元，定都大都（今北京）。元朝以行省治理地方，建立驿站网络，贯通南北运河，并推行纸钞。蒙古帝国的欧亚联系使东西方交流空前密切，但等级制度与赋役负担激化矛盾，元末农民起义最终推翻其统治。',
        captionEn:
          'In 1271 Kublai proclaimed the Yuan dynasty and made Dadu, modern Beijing, its capital. The Yuan governed through provinces, built a post-station network, connected the Grand Canal and issued paper money. Mongol links across Eurasia intensified exchange between East and West, but ranked status and heavy levies bred revolt that toppled the dynasty in the 1360s.',
        radiusKm: 300,
        duration: 4400,
      },
      {
        year: 1368,
        lon: 118.78,
        lat: 32.06,
        height: 1000000,
        title: '应天 明朝建立',
        titleEn: 'Yingtian: The Ming Dynasty',
        route: 'land',
        caption:
          '1368 年，朱元璋在应天（南京）称帝，建立明朝，同年明军攻入大都，元朝北退。明初废丞相、设锦衣卫，强化皇权；推行屯田与里甲制度恢复生产。郑和七下西洋展示国威，后期海禁与财政危机使帝国转向内敛。',
        captionEn:
          'In 1368 Zhu Yuanzhang took the throne at Yingtian, modern Nanjing, founding the Ming; Ming armies entered Dadu that year and the Yuan withdrew north. The early Ming abolished the chancellorship, strengthened the throne and used military colonies and local registers to restore production. Zheng He sailed to the Indian Ocean, but later sea bans and fiscal strain turned the empire inward.',
        radiusKm: 250,
        duration: 4400,
      },
      {
        year: 1644,
        lon: 116.4,
        lat: 39.9,
        height: 1000000,
        title: '北京 清朝入主',
        titleEn: 'Beijing: The Qing Dynasty',
        route: 'land',
        caption:
          '1644 年，李自成攻入北京，崇祯帝自尽，明朝灭亡；吴三桂引清军入关，清廷定都北京。清朝继承明朝的官僚体系，以八旗与绿营维持统治，康雍乾时期平定边疆、编纂典籍，疆域达到极盛。此后闭关与人口压力渐显。',
        captionEn:
          'In 1644 Li Zicheng took Beijing and the Chongzhen emperor took his own life, ending the Ming; Wu Sangui let Qing armies through the passes and the Qing court made Beijing its capital. Inheriting Ming bureaucracy and ruling through the Eight Banners and Green Standard armies, the Qing expanded the frontier and compiled great works, reaching their greatest extent before seclusion and population pressure set in.',
        radiusKm: 300,
        duration: 4400,
      },
      {
        year: 1840,
        lon: 113.26,
        lat: 23.13,
        height: 1000000,
        title: '广州 鸦片战争',
        titleEn: 'Guangzhou: The Opium War',
        route: 'land',
        caption:
          '1840 年，英国以禁烟为借口发动第一次鸦片战争，清军战败，1842 年签订《南京条约》，割让香港岛、开放五口通商。这是中国近代不平等条约体系的开端，也迫使清朝正视西方的军事与技术优势。此后洋务运动与维新变法相继而起。',
        captionEn:
          'In 1840 Britain went to war over the destruction of opium stocks, defeated the Qing forces and in 1842 imposed the Treaty of Nanking, ceding Hong Kong Island and opening five ports. It began the unequal treaty system of modern China and forced the court to confront Western military and technical superiority, prompting the Self-Strengthening Movement and later reform.',
        radiusKm: 250,
        duration: 4400,
      },
      {
        year: 1911,
        lon: 114.3,
        lat: 30.54,
        height: 1000000,
        title: '武昌 辛亥革命',
        titleEn: 'Wuchang: The 1911 Revolution',
        route: 'land',
        caption:
          '1911 年 10 月，武昌新军起义，各省相继响应，清廷失去对南方的控制。1912 年 1 月中华民国临时政府在南京成立，孙中山任临时大总统，2 月清帝溥仪退位，两千余年的帝制终结。共和初立，军阀割据与政治动荡随之而来。',
        captionEn:
          'In October 1911 the New Army garrison at Wuchang rose in revolt and province after province followed, stripping the Qing of the south. The Provisional Government of the Republic of China was set up at Nanjing in January 1912 with Sun Yat-sen as president, and in February the boy emperor abdicated, ending more than two thousand years of imperial rule amid warlord politics and instability.',
        radiusKm: 250,
        duration: 4400,
      },
    ],
  },
  ...ANCIENT_STORIES,
  ...MEDIEVAL_STORIES,
  ...MODERN_STORIES,
];

/**
 * Cheap sanity check for authored data: years inside the timeline's domain,
 * coordinates on the globe, and every story actually has something to show.
 * Reports through `console.error` so a bad record is loud in development.
 */
export function validateStories(stories: Story[] = STORIES): boolean {
  let ok = true;
  const fail = (message: string) => {
    ok = false;
    console.error(`[stories] ${message}`);
  };

  for (const story of stories) {
    if (story.steps.length < 6) {
      fail(`"${story.id}" has only ${story.steps.length} steps (need at least 6)`);
      continue;
    }
    story.steps.forEach((step, i) => {
      const where = `"${story.id}" step ${i + 1} (${step.title})`;
      if (!Number.isFinite(step.year) || step.year < -3200 || step.year > 2026) {
        fail(`${where}: year ${step.year} is outside -3200..2026`);
      }
      if (!Number.isFinite(step.lon) || step.lon < -180 || step.lon > 180) {
        fail(`${where}: longitude ${step.lon} is invalid`);
      }
      if (!Number.isFinite(step.lat) || step.lat < -90 || step.lat > 90) {
        fail(`${where}: latitude ${step.lat} is invalid`);
      }
      if (step.route !== undefined && !['land', 'air', 'sea'].includes(step.route)) {
        fail(`${where}: route "${step.route}" is invalid`);
      }
    });
  }

  return ok;
}

if (import.meta.env.DEV) validateStories(STORIES);
