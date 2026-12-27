/* ============================================================
   山河经纬 · 历史时空图谱
   总序 · 历代王朝总览 数据集
   纪年以公元为准，上古诸朝多属约数；「总序带」宽窄依国祚长短，
   辽、西夏、金等并立政权另列于「并立带」，不入主导序列。
   ============================================================ */
window.DYNASTIES = (function () {
  'use strict';

  const META = {
    title: '历代王朝总览',
    volume: '总序',
    subtitle: '约前二千一百年 — 公元一九一二年 · 二十四朝 · 国祚四千余年',
    intro:
      '自夏禹传子，至清帝逊位，四千余年间二十余朝兴替。' +
      '或分或合，或盛或衰，皆在山水之间留下疆域与人物。此卷先立总序一图，' +
      '以国祚长短为宽窄，按时代先后相衔；点击一朝，可阅其要略，已成卷者径入本卷。',
    barRange: [-2100, 1950]
  };

  const PERIODS = [
    { id: 'ancient',  name: '上古三代',     note: '约前2070 — 前221',      span: '夏 · 商 · 周' },
    { id: 'qinhan',   name: '秦汉',         note: '前221 — 220',           span: '秦 · 汉' },
    { id: 'weijin',   name: '魏晋南北朝',   note: '220 — 589',             span: '三国 · 两晋 · 南北朝' },
    { id: 'suitang',  name: '隋唐',         note: '581 — 907',             span: '隋 · 唐' },
    { id: 'songyuan', name: '五代宋辽金元', note: '907 — 1368',            span: '五代 · 宋 · 辽 · 西夏 · 金 · 元' },
    { id: 'mingqing', name: '明清',         note: '1368 — 1912',           span: '明 · 清' }
  ];

  const LIST = [
    /* ---------- 上古三代 ---------- */
    {
      id: 'xia', name: '夏', full: '夏后氏', period: 'ancient',
      from: -2070, to: -1600, span: '约前2070 — 约前1600', years: '约四百七十年',
      capital: '阳城 · 斟鄩', founder: '禹', last: '桀', bar: true,
      summary:
        '禹传位于子启，禅让之制一变而为世袭，「家天下」由此肇端。历十四世十七王，' +
        '至桀暴虐失德，为商汤所灭。二里头遗址或当其都邑，礼乐制度已具雏形。',
      events: [
        { t: '约前2070', d: '禹崩，启继位，世袭之制立。' },
        { t: '约前1600', d: '商汤伐桀，战于鸣条，夏亡。' }
      ],
      status: 'ready', volume: '卷二', href: 'volume.html?id=xia', chapter: '玉牒序', volume: '卷二', href: 'volume.html?id=xia', chapter: '玉牒序'
    },
    {
      id: 'shang', name: '商', full: '殷商', period: 'ancient',
      from: -1600, to: -1046, span: '约前1600 — 前1046', years: '约五百五十年',
      capital: '亳 → 殷（今安阳）', founder: '成汤', last: '帝辛（纣）', bar: true,
      summary:
        '汤灭夏而有天下，屡迁其都，盘庚迁殷而后国势复振。甲骨占卜、青铜礼器冠绝上古，' +
        '文字信史自此可征。帝辛失德，牧野一战，鹿台自焚。',
      events: [
        { t: '约前1300', d: '盘庚迁殷，商道复兴。' },
        { t: '前1046', d: '牧野之战，纣自焚于鹿台，商亡。' }
      ],
      status: 'ready', volume: '卷三', href: 'volume.html?id=shang', chapter: '玉牒序', volume: '卷三', href: 'volume.html?id=shang', chapter: '玉牒序'
    },
    {
      id: 'xizhou', name: '西周', full: '周', period: 'ancient',
      from: -1046, to: -771, span: '前1046 — 前771', years: '二百七十五年',
      capital: '镐京', founder: '周武王姬发', last: '周幽王', bar: true,
      summary:
        '武王伐纣，定都镐京，封建诸侯，制礼作乐，宗法分封之制成一代典章。' +
        '成康之际刑措四十余年；至幽王失信于诸侯，犬戎破京，西周遂终。',
      events: [
        { t: '前1046', d: '牧野克商，武王即位。' },
        { t: '前841', d: '国人暴动，共和行政，确切纪年自此始。' },
        { t: '前771', d: '犬戎入镐京，幽王被杀。' }
      ],
      status: 'ready', volume: '卷四', href: 'volume.html?id=xizhou', chapter: '玉牒序', volume: '卷四', href: 'volume.html?id=xizhou', chapter: '玉牒序'
    },
    {
      id: 'chunqiu', name: '春秋', full: '东周前期', period: 'ancient',
      from: -770, to: -476, span: '前770 — 前476', years: '二百九十五年',
      capital: '洛邑', founder: '周平王', last: '—', bar: true,
      summary:
        '平王东迁洛邑，王室式微，诸侯争霸，齐桓、晋文相继称雄。礼崩乐坏之际，' +
        '孔子修《春秋》、老子著五千言，百家之说由此萌生。',
      events: [
        { t: '前770', d: '平王东迁洛邑，东周始。' },
        { t: '前651', d: '葵丘之会，齐桓公称霸。' },
        { t: '前486', d: '吴开邗沟，南北水路始通。' }
      ],
      status: 'ready', volume: '卷五', href: 'volume.html?id=dongzhou', chapter: '玉牒序'
    },
    {
      id: 'zhanguo', name: '战国', full: '东周后期', period: 'ancient',
      from: -475, to: -221, span: '前475 — 前221', years: '二百五十五年',
      capital: '七雄各都其国', founder: '—', last: '—', bar: true,
      summary:
        '七雄并立，兼并益烈。秦用商鞅之法，富国强兵；范雎远交近攻，六国终不能支。' +
        '百家争鸣，合纵连横，数百年裂土之局终归一统。',
      events: [
        { t: '前356', d: '商鞅变法于秦，奖励耕战。' },
        { t: '前260', d: '长平之战，赵卒四十万降而被坑。' },
        { t: '前221', d: '秦灭齐，六国尽亡。' }
      ],
      status: 'ready', volume: '卷五', href: 'volume.html?id=dongzhou', chapter: '玉牒序'
    },

    /* ---------- 秦汉 ---------- */
    {
      id: 'qin', name: '秦', full: '大秦', period: 'qinhan',
      from: -221, to: -207, span: '前221 — 前207', years: '十五年',
      capital: '咸阳', founder: '秦始皇嬴政', last: '子婴', bar: true,
      summary:
        '十年之间尽并六国，废封建、置郡县，书同文、车同轨，统一度量衡，自称始皇帝。' +
        '然刑役繁苛，沙丘一崩而天下云扰，二世而亡。',
      events: [
        { t: '前221', d: '秦王政称皇帝，废分封、立郡县。' },
        { t: '前209', d: '陈胜吴广揭竿大泽乡。' },
        { t: '前207', d: '子婴降刘邦，秦亡。' }
      ],
      status: 'ready', volume: '卷六', href: 'volume.html?id=qin', chapter: '玉牒序', volume: '卷五', href: 'volume.html?id=qin', chapter: '玉牒序'
    },
    {
      id: 'xihan', name: '西汉', full: '大汉', period: 'qinhan',
      from: -202, to: 8, span: '前202 — 公元8', years: '二百一十年',
      capital: '长安', founder: '汉高祖刘邦', last: '孺子婴', bar: true,
      summary:
        '楚汉相争，刘邦定鼎；文景轻徭薄赋，武帝北伐匈奴、凿通西域，丝绸之路自此而开。' +
        '昭宣中兴之后，外戚王氏渐专朝政，遂有代汉之变。',
      events: [
        { t: '前202', d: '垓下之战，项羽自刎，汉立。' },
        { t: '前138', d: '张骞出使西域，丝路遂通。' },
        { t: '公元8', d: '王莽受禅，西汉亡。' }
      ],
      status: 'ready', volume: '卷七', href: 'volume.html?id=xihan', chapter: '玉牒序', volume: '卷六', href: 'volume.html?id=xihan', chapter: '玉牒序'
    },
    {
      id: 'xin', name: '新', full: '新莽', period: 'qinhan',
      from: 9, to: 23, span: '公元9 — 23', years: '十五年',
      capital: '常安（长安）', founder: '王莽', last: '王莽', bar: true,
      summary:
        '王莽以外戚受禅代汉，托古改制，更名田、易币制，屡改而民不堪命。' +
        '绿林、赤眉并起，新莽十五年而覆。',
      events: [
        { t: '公元9', d: '王莽称帝，国号新。' },
        { t: '公元23', d: '昆阳之战，莽军大溃，王莽败死。' }
      ],
      status: 'ready', volume: '卷八', href: 'volume.html?id=xin', chapter: '玉牒序', volume: '卷七', href: 'volume.html?id=xin', chapter: '玉牒序'
    },
    {
      id: 'donghan', name: '东汉', full: '后汉', period: 'qinhan',
      from: 25, to: 220, span: '公元25 — 220', years: '一百九十五年',
      capital: '洛阳', founder: '汉光武帝刘秀', last: '汉献帝刘协', bar: true,
      summary:
        '光武中兴，明章之治，班超经营西域，佛教东传。中后期外戚与宦官交替用事，' +
        '党锢之祸迭兴；黄巾一起，群雄割据，汉祚遂移。',
      events: [
        { t: '公元25', d: '刘秀称帝，定都洛阳。' },
        { t: '公元184', d: '黄巾起义，州郡蜂起。' },
        { t: '公元220', d: '曹丕代汉，东汉亡。' }
      ],
      status: 'ready', volume: '卷九', href: 'volume.html?id=donghan', chapter: '玉牒序', volume: '卷八', href: 'volume.html?id=donghan', chapter: '玉牒序'
    },

    /* ---------- 魏晋南北朝 ---------- */
    {
      id: 'sanguo', name: '三国', full: '魏蜀吴', period: 'weijin',
      from: 220, to: 280, span: '公元220 — 280', years: '六十年',
      capital: '洛阳 · 成都 · 建业', founder: '曹丕 · 刘备 · 孙权', last: '—', bar: true,
      summary:
        '赤壁一战定三分之势：魏据中原，蜀守巴蜀，吴据江东。诸葛亮六出祁山，' +
        '司马氏专魏之政，终由西晋并而一之。',
      events: [
        { t: '公元220', d: '曹丕代汉建魏。' },
        { t: '公元221', d: '刘备称帝于成都。' },
        { t: '公元280', d: '西晋灭吴，三国归晋。' }
      ],
      status: 'ready', volume: '卷十', href: 'volume.html?id=sanguo', chapter: '玉牒序'
    },
    {
      id: 'xijin', name: '西晋', full: '晋', period: 'weijin',
      from: 266, to: 316, span: '公元266 — 316', years: '五十一年',
      capital: '洛阳', founder: '晋武帝司马炎', last: '晋愍帝', bar: true,
      summary:
        '司马炎受禅建晋，太康之治号称小康；然分封诸王，八王之乱自乱其国。' +
        '永嘉之乱，匈奴入洛，中原板荡，衣冠开始南渡。',
      events: [
        { t: '公元280', d: '灭吴一统，改元太康。' },
        { t: '公元291', d: '八王之乱起，晋室自耗。' },
        { t: '公元316', d: '刘曜陷长安，愍帝出降，西晋亡。' }
      ],
      status: 'ready', volume: '卷十一', href: 'volume.html?id=xijin', chapter: '玉牒序'
    },
    {
      id: 'dongjin', name: '东晋十六国', full: '东晋 · 十六国', period: 'weijin',
      from: 317, to: 420, span: '公元317 — 420', years: '一百零四年',
      capital: '建康', founder: '晋元帝司马睿', last: '晋恭帝', bar: true,
      summary:
        '衣冠南渡，司马睿建元于建康；北方五胡竞起，十六国迭兴。淝水一役，' +
        '谢安却苻坚百万之众，南北对峙之势遂定。',
      events: [
        { t: '公元317', d: '司马睿称晋王，东晋始。' },
        { t: '公元353', d: '王羲之书《兰亭集序》。' },
        { t: '公元383', d: '淝水之战，前秦大败。' }
      ],
      status: 'ready', volume: '卷十二', href: 'volume.html?id=dongjin', chapter: '玉牒序'
    },
    {
      id: 'nanbeichao', name: '南北朝', full: '南朝 · 北朝', period: 'weijin',
      from: 420, to: 589, span: '公元420 — 589', years: '一百七十年',
      capital: '建康 · 平城 · 洛阳', founder: '—', last: '—', bar: true,
      summary:
        '南朝宋、齐、梁、陈相继；北朝北魏、东西魏、北齐、北周。孝文帝迁洛改俗，' +
        '民族渐融；佛教鼎盛，石窟艺术千古。终由隋室并南陈而一统。',
      events: [
        { t: '公元439', d: '北魏统一北方，北朝始。' },
        { t: '公元494', d: '孝文帝迁都洛阳，推行汉化。' },
        { t: '公元589', d: '隋灭陈，南北朝终。' }
      ],
      status: 'ready', volume: '卷十三', href: 'volume.html?id=nanbeichao', chapter: '玉牒序'
    },

    /* ---------- 隋唐 ---------- */
    {
      id: 'sui', name: '隋', full: '大隋', period: 'suitang',
      from: 581, to: 618, span: '公元581 — 618', years: '三十七年',
      capital: '大兴（长安）', founder: '隋文帝杨坚', last: '隋炀帝杨广', bar: true,
      summary:
        '文帝受禅，八年后平陈，三百年分裂之局复归一统；创科举、定三省、开凿运河。' +
        '炀帝营东都、征高丽，役繁民困，江都之变而隋亡。',
      events: [
        { t: '公元589', d: '平陈，南北一统。' },
        { t: '公元605', d: '开凿大运河，营建东都。' },
        { t: '公元618', d: '江都兵变，炀帝被杀，隋亡。' }
      ],
      status: 'ready', volume: '卷十四', href: 'volume.html?id=sui', chapter: '玉牒序'
    },
    {
      id: 'tang', name: '唐', full: '大唐', period: 'suitang',
      from: 618, to: 907, span: '公元618 — 907', years: '二百八十九年',
      capital: '长安', founder: '唐高祖李渊', last: '哀帝李柷', bar: true,
      status: 'ready', volume: '卷一', href: 'tang.html', chapter: '玉牒序',
      summary:
        '太原一旅，定鼎长安；贞观之治、开元盛世照耀千古，武周改命、安史播迁、' +
        '甘露之变、黄巢入京接踵而至。二十一帝之序，即一部盛衰升降之编年。',
      events: [
        { t: '公元626', d: '玄武门之变，太宗即位，贞观之治。' },
        { t: '公元690', d: '武曌改唐为周，定都神都洛阳。' },
        { t: '公元755', d: '安史之乱起，盛唐骤衰。' },
        { t: '公元907', d: '朱温代唐，唐亡。' }
      ]
    },

    /* ---------- 五代宋辽金元 ---------- */
    {
      id: 'wudai', name: '五代十国', full: '五代 · 十国', period: 'songyuan',
      from: 907, to: 960, span: '公元907 — 960', years: '五十三年',
      capital: '汴梁 · 洛阳 · 太原', founder: '—', last: '—', bar: true,
      summary:
        '中原梁、唐、晋、汉、周五代更迭，皆以兵变得国，武人擅政；南方吴、南唐、吴越、' +
        '闽、楚、前后蜀、南汉、南平、北汉十国并立。后周世宗励精图治，为宋一统奠基。',
      events: [
        { t: '公元907', d: '朱温代唐，后梁立。' },
        { t: '公元936', d: '石敬瑭割燕云十六州于契丹。' },
        { t: '公元960', d: '赵匡胤陈桥兵变，北宋立。' }
      ],
      status: 'ready', volume: '卷十五', href: 'volume.html?id=wudai', chapter: '玉牒序'
    },
    {
      id: 'beisong', name: '北宋', full: '大宋', period: 'songyuan',
      from: 960, to: 1127, span: '公元960 — 1127', years: '一百六十八年',
      capital: '东京开封府', founder: '宋太祖赵匡胤', last: '宋钦宗', bar: true,
      summary:
        '陈桥兵变，杯酒释兵权，崇文抑武；经济文化之盛冠于前代，活字印刷、指南针、' +
        '交子之属皆兴于此。然积弱之弊难返，靖康之变而二帝北狩。',
      events: [
        { t: '公元961', d: '杯酒释兵权，收精兵于禁旅。' },
        { t: '公元1005', d: '澶渊之盟，宋辽罢兵。' },
        { t: '公元1127', d: '靖康之变，北宋亡。' }
      ],
      status: 'ready', volume: '卷十六', href: 'volume.html?id=beisong', chapter: '玉牒序'
    },
    {
      id: 'nansong', name: '南宋', full: '大宋', period: 'songyuan',
      from: 1127, to: 1279, span: '公元1127 — 1279', years: '一百五十三年',
      capital: '临安（杭州）', founder: '宋高宗赵构', last: '宋末帝赵昺', bar: true,
      summary:
        '高宗南渡，定都临安；岳飞北伐而功败，偏安一隅百五十余年。理学昌明，市井繁盛，' +
        '海贸大兴；终为蒙元所并，崖山一战而亡。',
      events: [
        { t: '公元1141', d: '绍兴和议，宋金划淮而治。' },
        { t: '公元1234', d: '联蒙灭金。' },
        { t: '公元1279', d: '崖山海战，南宋亡。' }
      ],
      status: 'ready', volume: '卷十七', href: 'volume.html?id=nansong', chapter: '玉牒序'
    },
    {
      id: 'liao', name: '辽', full: '大辽', period: 'songyuan',
      from: 916, to: 1125, span: '公元916 — 1125', years: '二百一十年',
      capital: '上京临潢府', founder: '辽太祖耶律阿保机', last: '天祚帝', parallel: true, lane: 0,
      summary:
        '契丹耶律阿保机建国，初号大契丹，后改称辽；据幽云十六州，行南北面官制，' +
        '与北宋南北对峙。终为女真金所灭，宗室西迁而立西辽。',
      events: [
        { t: '公元916', d: '耶律阿保机称帝，契丹立国。' },
        { t: '公元936', d: '得燕云十六州。' },
        { t: '公元1125', d: '金灭辽。' }
      ],
      status: 'ready', volume: '卷十八', href: 'volume.html?id=liao', chapter: '玉牒序'
    },
    {
      id: 'xixia', name: '西夏', full: '大白高国', period: 'songyuan',
      from: 1038, to: 1227, span: '公元1038 — 1227', years: '一百九十年',
      capital: '兴庆府（今银川）', founder: '夏景宗李元昊', last: '夏末主李睍', parallel: true, lane: 1,
      summary:
        '党项拓跋氏据河西，李元昊称帝建国，创西夏文，控丝路要冲。周旋于宋、辽、金之间' +
        '近二百年，终为蒙古所灭。',
      events: [
        { t: '公元1038', d: '元昊称帝，国号大夏。' },
        { t: '公元1227', d: '蒙古灭西夏。' }
      ],
      status: 'ready', volume: '卷十九', href: 'volume.html?id=xixia', chapter: '玉牒序'
    },
    {
      id: 'jin', name: '金', full: '大金', period: 'songyuan',
      from: 1115, to: 1234, span: '公元1115 — 1234', years: '一百二十年',
      capital: '会宁 → 中都（今北京）', founder: '金太祖完颜阿骨打', last: '金哀宗', parallel: true, lane: 2,
      summary:
        '女真完颜部起兵反辽，十年而灭辽，继而南下破汴，酿靖康之变；迁都燕京，汉化渐深。' +
        '后为蒙宋联军所灭。',
      events: [
        { t: '公元1115', d: '完颜阿骨打称帝，国号金。' },
        { t: '公元1127', d: '靖康之变，北宋亡。' },
        { t: '公元1234', d: '蔡州城破，金亡。' }
      ],
      status: 'ready', volume: '卷二十', href: 'volume.html?id=jin', chapter: '玉牒序'
    },
    {
      id: 'yuan', name: '元', full: '大元', period: 'songyuan',
      from: 1271, to: 1368, span: '公元1271 — 1368', years: '九十八年',
      capital: '大都（今北京）', founder: '元世祖忽必烈', last: '元顺帝妥懽贴睦尔', bar: true,
      summary:
        '忽必烈取《易》「大哉乾元」，建国号元；灭南宋，混一南北，疆域之广前古未有。' +
        '行省之制、驿站四通；然等级森严、赋役不均，红巾一起而天下乱。',
      events: [
        { t: '公元1279', d: '崖山灭宋，一统天下。' },
        { t: '公元1368', d: '明军入大都，顺帝北遁，元亡。' }
      ],
      status: 'ready', volume: '卷二十一', href: 'volume.html?id=yuan', chapter: '玉牒序'
    },

    /* ---------- 明清 ---------- */
    {
      id: 'ming', name: '明', full: '大明', period: 'mingqing',
      from: 1368, to: 1644, span: '公元1368 — 1644', years: '二百七十七年',
      capital: '应天（南京）→ 北京', founder: '明太祖朱元璋', last: '明思宗朱由检', bar: true,
      summary:
        '布衣起兵，驱元复汉，定都应天；成祖迁都北京，编《永乐大典》，遣郑和七下西洋。' +
        '中后期宦官擅权、党争不息，天灾民变并起，甲申国变而亡。',
      events: [
        { t: '公元1368', d: '朱元璋称帝，国号明。' },
        { t: '公元1405', d: '郑和首下西洋。' },
        { t: '公元1644', d: '李自成入北京，崇祯殉国，明亡。' }
      ],
      status: 'ready', volume: '卷二十二', href: 'volume.html?id=ming', chapter: '玉牒序'
    },
    {
      id: 'qing', name: '清', full: '大清', period: 'mingqing',
      from: 1636, to: 1912, span: '公元1636 — 1912', years: '二百七十七年',
      capital: '盛京 → 北京', founder: '清太宗皇太极', last: '宣统帝溥仪', bar: true,
      summary:
        '皇太极改国号大清，世祖入关定鼎燕京。康雍乾三朝拓土设治，奠定近代版图；' +
        '晚清列强东来，内忧外患交迫，辛亥一役，帝制终结。',
      events: [
        { t: '公元1644', d: '清军入关，定都北京。' },
        { t: '公元1840', d: '鸦片战争起，国门洞开。' },
        { t: '公元1912', d: '宣统退位，二千余年帝制终。' }
      ],
      status: 'ready', volume: '卷二十三', href: 'volume.html?id=qing', chapter: '玉牒序'
    }
  ];

  return { META: META, PERIODS: PERIODS, LIST: LIST };
})();
