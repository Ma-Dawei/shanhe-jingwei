/* ============================================================
   山河经纬 · 历史时空图谱 · 历代玉牒序 数据集
   由 tools/gen_volumes.py 生成；字段说明见 README「数据格式与扩展指南」
   ============================================================ */
window.VOLUMES = (function () {
  'use strict';
  return {
  'xia': {
      "id": "xia",
      "name": "夏",
      "fullName": "夏后氏",
      "shortName": "夏后",
      "volume": "卷二",
      "brandTitle": "卷二 · 夏后氏 · 玉牒序",
      "verticalTitle": "夏后玉牒",
      "seal": [
        "夏后",
        "玉牒"
      ],
      "sealChar": "王",
      "stamp": "夏",
      "rulerWord": "王",
      "titleLabel": "称号 / 姓名",
      "eraLabel": "纪年",
      "span": [
        -2070,
        -1600
      ],
      "subtitle": "约前二千零七十年 — 约前一千六百年 · 十七王 · 国祚约四百七十年",
      "source": "纪年参酌《史记·夏本纪》与《竹书纪年》，上古年代多属约数",
      "genealogy": false,
      "intro": "禹平水土，禅让终结，启继其位而「家天下」之局始成。自太康失国、少康中兴，至孔甲乱夏、桀走南巢，十七王四百七十年的兴替，是华夏由部落联盟迈入早期国家的第一段编年。",
      "periods": [
        {
          "name": "夏初",
          "from": -2070,
          "to": -1950,
          "note": "禹启建国 · 太康失国",
          "tone": "early"
        },
        {
          "name": "夏中",
          "from": -1950,
          "to": -1750,
          "note": "少康中兴 · 杼槐极盛",
          "tone": "high"
        },
        {
          "name": "夏末",
          "from": -1750,
          "to": -1600,
          "note": "孔甲乱夏 · 桀亡南巢",
          "tone": "late"
        }
      ],
      "milestones": [
        {
          "year": -2070,
          "title": "禹崩启立",
          "desc": "禹东巡崩于会稽，诸侯归启，世袭之制由此立。",
          "idx": 0
        },
        {
          "year": -1968,
          "title": "太康失国",
          "desc": "太康畋游不返，后羿拒之于河，遂失其国。",
          "idx": 2
        },
        {
          "year": -1923,
          "title": "少康中兴",
          "desc": "少康以一成之田、一旅之众灭寒浞，复禹之绩。",
          "idx": 5
        },
        {
          "year": -1711,
          "title": "孔甲乱夏",
          "desc": "孔甲好鬼神，诸侯多叛，夏道由是衰。",
          "idx": 13
        },
        {
          "year": -1600,
          "title": "鸣条之战",
          "desc": "商汤伐桀，战于鸣条，桀败走南巢，夏亡。",
          "idx": 16
        }
      ],
      "emperors": [
        {
          "idx": 0,
          "temple": "夏后·禹",
          "name": "姒禹",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前2070 — 约前2012",
          "from": -2070,
          "to": -2012,
          "reignYears": 58,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "鲧之子",
          "parent": null,
          "relation": "受舜禅让",
          "tone": "early",
          "epithet": "平水土 · 定九州",
          "bio": "鲧之子，承父志治水，疏川导滞，十三年而水患平。舜禅位于禹，都阳城，会诸侯于涂山，铸九鼎以象九州。东巡狩，崩于会稽，天下归其子启。",
          "events": [
            {
              "year": "约前2070",
              "text": "会诸侯于涂山，铸九鼎以象九州。"
            },
            {
              "year": "约前2070",
              "text": "东巡狩，崩于会稽，天下归启。"
            }
          ],
          "verdict": "治水之功与尧舜并称；禅让终结于其身，实为家天下之枢纽。"
        },
        {
          "idx": 1,
          "temple": "夏后·启",
          "name": "姒启",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前2012 — 约前2000",
          "from": -2012,
          "to": -2000,
          "reignYears": 12,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "禹之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "家天下之始",
          "bio": "禹之子。禹崩，诸侯不归益而归启，遂继王位，废禅让而立世袭。有扈氏不服，启伐之于甘，作《甘誓》，天下由此定于一姓。",
          "events": [
            {
              "year": "约前2012",
              "text": "诸侯朝于启，世袭之制立。"
            },
            {
              "year": "约前2010",
              "text": "战有扈氏于甘，作《甘誓》。"
            }
          ],
          "verdict": "一变禅让为世袭，功过皆自此始；家天下之局定于此。"
        },
        {
          "idx": 2,
          "temple": "夏后·太康",
          "name": "姒太康",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前2000 — 约前1968",
          "from": -2000,
          "to": -1968,
          "reignYears": 32,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "启之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "畋游失国",
          "bio": "启之子。即位后盘游无度，畋于洛表，十旬不返。有穷氏后羿乘民怨拒之于河，遂失其国，史称「太康失国」。",
          "events": [
            {
              "year": "约前1968",
              "text": "畋于洛表，十旬不返。"
            },
            {
              "year": "约前1968",
              "text": "后羿拒之于河，不得归国。"
            }
          ],
          "verdict": "以娱游失其社稷，为历代荒君之始鉴。"
        },
        {
          "idx": 3,
          "temple": "夏后·仲康",
          "name": "姒仲康",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1968 — 约前1953",
          "from": -1968,
          "to": -1953,
          "reignYears": 15,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "太康之弟",
          "parent": null,
          "relation": "兄终弟及",
          "tone": "early",
          "epithet": "寄居后羿之下",
          "bio": "太康之弟。太康失国后，后羿立仲康以号令诸侯，实居虚位。仲康欲收兵权，命胤侯征羲、和，终不能制羿。",
          "events": [
            {
              "year": "约前1968",
              "text": "后羿立仲康，以号令诸侯。"
            },
            {
              "year": "",
              "text": "命胤侯征羲、和，欲收兵权。"
            }
          ],
          "verdict": "徒守虚名，王权旁落，夏祚几绝。"
        },
        {
          "idx": 4,
          "temple": "夏后·相",
          "name": "姒相",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1953 — 约前1923",
          "from": -1953,
          "to": -1923,
          "reignYears": 30,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "仲康之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "流亡之君",
          "bio": "仲康之子。依同姓诸侯斟灌、斟鄩而居。后羿之臣寒浞杀羿自立，复攻相，相走帝丘，终为浞所灭。",
          "events": [
            {
              "year": "约前1953",
              "text": "迁于帝丘，依斟灌、斟鄩。"
            },
            {
              "year": "约前1923",
              "text": "寒浞攻杀相，夏统中绝。"
            }
          ],
          "verdict": "王室中绝，赖遗腹子少康而复续，可谓艰难。"
        },
        {
          "idx": 5,
          "temple": "夏后·少康",
          "name": "姒少康",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1923 — 约前1900",
          "from": -1923,
          "to": -1900,
          "reignYears": 23,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "相之遗腹子",
          "parent": null,
          "relation": "复国中兴",
          "tone": "high",
          "epithet": "少康中兴",
          "bio": "相之遗腹子。母逃归有仍，生少康。长为有仍牧正，奔有虞，有田一成、有众一旅，布德收民，卒灭寒浞，复禹之绩，祀夏配天。",
          "events": [
            {
              "year": "约前1923",
              "text": "起于有虞，有田一成、有众一旅。"
            },
            {
              "year": "约前1923",
              "text": "灭寒浞，复禹旧绩，诸侯归之。"
            }
          ],
          "verdict": "以一成之田、一旅之众复四十年之业，中兴之烈，千古称之。"
        },
        {
          "idx": 6,
          "temple": "夏后·杼",
          "name": "姒杼",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1900 — 约前1880",
          "from": -1900,
          "to": -1880,
          "reignYears": 20,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "少康之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "作甲拓土",
          "bio": "少康之子。作甲与矛，军威始振，东征至海，拓土以封诸侯，夏道复盛。",
          "events": [
            {
              "year": "",
              "text": "作甲，东征至海，拓土封诸侯。"
            }
          ],
          "verdict": "承中兴之后而能拓土，夏室之强，至此而极。"
        },
        {
          "idx": 7,
          "temple": "夏后·槐",
          "name": "姒槐",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1880 — 约前1852",
          "from": -1880,
          "to": -1852,
          "reignYears": 28,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "杼之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "九夷来御",
          "bio": "杼之子。在位时九夷来御，四方宾服，夏之疆宇最广。",
          "events": [
            {
              "year": "",
              "text": "九夷来御，宾于王庭。"
            }
          ],
          "verdict": "夷狄宾服，见夏室极盛之象。"
        },
        {
          "idx": 8,
          "temple": "夏后·芒",
          "name": "姒芒",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1852 — 约前1832",
          "from": -1852,
          "to": -1832,
          "reignYears": 20,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "槐之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "沉祭于河",
          "bio": "槐之子。始以玄圭沉祭于河，祈岁稔民安，后世祭河之礼多祖于此。",
          "events": [
            {
              "year": "",
              "text": "沉玄圭以祭河，后世纪之。"
            }
          ],
          "verdict": "守成之主，礼制渐备。"
        },
        {
          "idx": 9,
          "temple": "夏后·泄",
          "name": "姒泄",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1832 — 约前1814",
          "from": -1832,
          "to": -1814,
          "reignYears": 18,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "芒之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "赐爵诸侯",
          "bio": "芒之子。始加封爵于畿外夷狄诸侯，以羁縻四裔，夏之制益备。",
          "events": [
            {
              "year": "",
              "text": "加畿外诸侯以爵位。"
            }
          ],
          "verdict": "以爵禄怀柔四夷，制礼之渐也。"
        },
        {
          "idx": 10,
          "temple": "夏后·不降",
          "name": "姒不降",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1814 — 约前1755",
          "from": -1814,
          "to": -1755,
          "reignYears": 59,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "泄之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "在位最久",
          "bio": "泄之子。在位五十九年，为夏世在位最久者。晚年以弟扃贤，让位于弟而自居于逸。",
          "events": [
            {
              "year": "",
              "text": "在位五十九年，为夏世最。"
            },
            {
              "year": "约前1755",
              "text": "让位于弟扃。"
            }
          ],
          "verdict": "久于其位而能传贤于弟，夏世之贤君也。"
        },
        {
          "idx": 11,
          "temple": "夏后·扃",
          "name": "姒扃",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1755 — 约前1733",
          "from": -1755,
          "to": -1733,
          "reignYears": 22,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "不降之弟",
          "parent": null,
          "relation": "兄终弟及",
          "tone": "high",
          "epithet": "受兄之让",
          "bio": "不降之弟。受兄之让而即位，守成不改，国赖以宁。",
          "events": [
            {
              "year": "",
              "text": "受兄不降之让而立。"
            }
          ],
          "verdict": "兄让弟受，揖让之风犹存于家天下之际。"
        },
        {
          "idx": 12,
          "temple": "夏后·廑",
          "name": "姒廑",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1733 — 约前1711",
          "from": -1733,
          "to": -1711,
          "reignYears": 22,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "扃之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "迁都西河",
          "bio": "扃之子。即位后迁都于西河，国势渐衰，诸侯日懈。",
          "events": [
            {
              "year": "",
              "text": "迁都西河。"
            }
          ],
          "verdict": "迁都避祸，夏道始微。"
        },
        {
          "idx": 13,
          "temple": "夏后·孔甲",
          "name": "姒孔甲",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1711 — 约前1678",
          "from": -1711,
          "to": -1678,
          "reignYears": 33,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "不降之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "乱德好神",
          "bio": "不降之子。好方术鬼神，作《破斧》之歌，诸侯多叛，史称「孔甲乱夏」。",
          "events": [
            {
              "year": "",
              "text": "好鬼神之事，作《破斧》之歌。"
            },
            {
              "year": "",
              "text": "诸侯叛者渐众。"
            }
          ],
          "verdict": "好怪乱德，夏政自此衰。"
        },
        {
          "idx": 14,
          "temple": "夏后·皋",
          "name": "姒皋",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1678 — 约前1665",
          "from": -1678,
          "to": -1665,
          "reignYears": 13,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "孔甲之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "守成而已",
          "bio": "孔甲之子。承衰乱之后，无所改作，十一年而崩，夏祚益微。",
          "events": [
            {
              "year": "",
              "text": "承乱世而无大政。"
            }
          ],
          "verdict": "因循守成，无以振衰。"
        },
        {
          "idx": 15,
          "temple": "夏后·发",
          "name": "姒发",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1665 — 约前1652",
          "from": -1665,
          "to": -1652,
          "reignYears": 13,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "皋之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "四夷来宾",
          "bio": "皋之子。即位后夷来宾，然国势已倾，无力回天，传位于桀。",
          "events": [
            {
              "year": "",
              "text": "夷人来宾，而诸侯离心。"
            }
          ],
          "verdict": "外宾内离，夏祚将终之兆。"
        },
        {
          "idx": 16,
          "temple": "夏后·桀",
          "name": "姒桀",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1652 — 约前1600",
          "from": -1652,
          "to": -1600,
          "reignYears": 52,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "发之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "亡国之君",
          "bio": "发之子。智勇过人而暴虐无道，宠妹喜，作倾宫瑶台，酒池肉林。百姓怨怼，汤起而伐之，战于鸣条，桀败走南巢，夏亡。",
          "events": [
            {
              "year": "约前1600",
              "text": "汤伐桀，战于鸣条，桀败走南巢。"
            },
            {
              "year": "约前1600",
              "text": "夏亡，商汤代立。"
            }
          ],
          "verdict": "力足以抗天下而德不足以服人；桀之亡，非亡于汤，亡于己。"
        }
      ]
    },
  'shang': {
      "id": "shang",
      "name": "商",
      "fullName": "殷商",
      "shortName": "商",
      "volume": "卷三",
      "brandTitle": "卷三 · 殷商 · 玉牒序",
      "verticalTitle": "殷商玉牒",
      "seal": [
        "殷商",
        "玉牒"
      ],
      "sealChar": "王",
      "stamp": "殷",
      "rulerWord": "王",
      "titleLabel": "称号 / 姓名",
      "eraLabel": "纪年",
      "span": [
        -1600,
        -1046
      ],
      "subtitle": "约前一千六百年 — 约前一千零四十六年 · 三十王 · 国祚约五百五十年",
      "source": "纪年参酌《史记·殷本纪》与甲骨卜辞，上古年代多属约数",
      "genealogy": false,
      "intro": "成汤鸣条克夏而立国，屡迁其都，盘庚定殷而后三百年不复徙。甲骨占卜、青铜礼器冠绝上古，武丁中兴为极盛；至于帝辛，牧野一役，商祚遂终。三十王之序，即殷商盛衰之编年。",
      "periods": [
        {
          "name": "商初",
          "from": -1600,
          "to": -1400,
          "note": "成汤立国 · 太甲桐宫 · 太戊中兴",
          "tone": "early"
        },
        {
          "name": "商中",
          "from": -1400,
          "to": -1120,
          "note": "九世之乱 · 盘庚迁殷 · 武丁中兴",
          "tone": "high"
        },
        {
          "name": "商末",
          "from": -1120,
          "to": -1046,
          "note": "祖甲改制 · 帝辛亡国",
          "tone": "late"
        }
      ],
      "milestones": [
        {
          "year": -1600,
          "title": "鸣条克夏",
          "desc": "商汤伐桀，战于鸣条，夏亡，商立国于亳。",
          "idx": 0
        },
        {
          "year": -1305,
          "title": "盘庚迁殷",
          "desc": "盘庚率众迁都于殷，行汤之政，殷道复兴。",
          "idx": 18
        },
        {
          "year": -1184,
          "title": "武丁中兴",
          "desc": "武丁举傅说为相，修政行德，殷道极盛，号高宗。",
          "idx": 21
        },
        {
          "year": -1046,
          "title": "牧野之战",
          "desc": "武王伐纣，商军倒戈，纣自焚于鹿台，商亡。",
          "idx": 29
        }
      ],
      "emperors": [
        {
          "idx": 0,
          "temple": "商王·成汤",
          "name": "子履",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1600 — 约前1588",
          "from": -1600,
          "to": -1588,
          "reignYears": 12,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "主癸之子",
          "parent": null,
          "relation": "鸣条克夏",
          "tone": "early",
          "epithet": "网开三面 · 顺天应人",
          "bio": "契之后，亳邑之君。任伊尹为相，十一征而无敌于天下，鸣条一战灭夏，建都于亳，作《汤誓》以告天下。",
          "events": [
            {
              "year": "约前1600",
              "text": "鸣条之战灭夏，诸侯毕服。"
            },
            {
              "year": "",
              "text": "任伊尹为相，行宽政，去桀之虐。"
            }
          ],
          "verdict": "以仁义革暴政，汤武革命之始，后世取天下之典范。"
        },
        {
          "idx": 1,
          "temple": "商王·外丙",
          "name": "子胜",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1588 — 约前1586",
          "from": -1588,
          "to": -1586,
          "reignYears": 2,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "汤之次子",
          "parent": null,
          "relation": "弟承兄位",
          "tone": "early",
          "epithet": "即位二年",
          "bio": "汤之次子，因太子太丁早卒而立。在位二年而崩，国事仍决于伊尹。",
          "events": [
            {
              "year": "",
              "text": "伊尹摄政，商政粗定。"
            }
          ],
          "verdict": "享国日浅，无所表见。"
        },
        {
          "idx": 2,
          "temple": "商王·仲壬",
          "name": "子庸",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1586 — 约前1582",
          "from": -1586,
          "to": -1582,
          "reignYears": 4,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "汤之三子",
          "parent": null,
          "relation": "兄终弟及",
          "tone": "early",
          "epithet": "伊尹辅政",
          "bio": "汤之幼子，兄外丙崩而立。在位四年，伊尹辅之，商政无失。",
          "events": [
            {
              "year": "",
              "text": "伊尹辅政四年。"
            }
          ],
          "verdict": "传位之初，国赖老臣。"
        },
        {
          "idx": 3,
          "temple": "商王·太甲",
          "name": "子至",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1582 — 约前1570",
          "from": -1582,
          "to": -1570,
          "reignYears": 12,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "太丁之子",
          "parent": null,
          "relation": "嫡孙继统",
          "tone": "early",
          "epithet": "桐宫思过 · 太宗",
          "bio": "成汤嫡长孙。即位初暴虐乱德，伊尹放之于桐宫，使思先王之道。三年悔过自新，伊尹迎归授政，诸侯咸服，号曰太宗。",
          "events": [
            {
              "year": "约前1582",
              "text": "伊尹放太甲于桐宫。"
            },
            {
              "year": "约前1579",
              "text": "三年悔过，迎归复位，修德行政。"
            }
          ],
          "verdict": "一放一迎之间，君臣相得，成商初之治。"
        },
        {
          "idx": 4,
          "temple": "商王·沃丁",
          "name": "子绚",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1570 — 约前1541",
          "from": -1570,
          "to": -1541,
          "reignYears": 29,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "太甲之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "伊尹卒 · 任咎单",
          "bio": "太甲之子。伊尹卒，以咎单为相，行汤之政，商道不衰。",
          "events": [
            {
              "year": "",
              "text": "伊尹卒，咎单为相，行汤之政。"
            }
          ],
          "verdict": "守成不改，此商乃安。"
        },
        {
          "idx": 5,
          "temple": "商王·太庚",
          "name": "子辨",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1541 — 约前1516",
          "from": -1541,
          "to": -1516,
          "reignYears": 25,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "沃丁之弟",
          "parent": null,
          "relation": "兄终弟及",
          "tone": "early",
          "epithet": "行汤之政",
          "bio": "沃丁之弟。在位二十五年，遵汤之典，百姓便安。",
          "events": [
            {
              "year": "",
              "text": "修汤之旧政，民以宁。"
            }
          ],
          "verdict": "世守典刑，商祚得延。"
        },
        {
          "idx": 6,
          "temple": "商王·小甲",
          "name": "子高",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1516 — 约前1499",
          "from": -1516,
          "to": -1499,
          "reignYears": 17,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "太庚之子",
          "parent": null,
          "relation": "兄终弟及",
          "tone": "early",
          "epithet": "商道始衰",
          "bio": "太庚之子。时王道衰微，诸侯或不至，商政始弛。",
          "events": [
            {
              "year": "",
              "text": "诸侯渐不朝。"
            }
          ],
          "verdict": "守成而不振，衰象已露。"
        },
        {
          "idx": 7,
          "temple": "商王·雍己",
          "name": "子伷",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1499 — 约前1487",
          "from": -1499,
          "to": -1487,
          "reignYears": 12,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "小甲之弟",
          "parent": null,
          "relation": "兄终弟及",
          "tone": "early",
          "epithet": "诸侯莫朝",
          "bio": "小甲之弟。即位后殷道益衰，诸侯莫朝，王室威信扫地。",
          "events": [
            {
              "year": "",
              "text": "诸侯莫朝，王室不振。"
            }
          ],
          "verdict": "王室不振，群侯离心。"
        },
        {
          "idx": 8,
          "temple": "商王·太戊",
          "name": "子密",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1487 — 约前1427",
          "from": -1487,
          "to": -1427,
          "reignYears": 60,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "雍己之弟",
          "parent": null,
          "relation": "兄终弟及",
          "tone": "early",
          "epithet": "桑谷共生 · 中宗",
          "bio": "雍己之弟。初立时亳有桑谷共生于朝，一暮大拱，惧而修德，任伊陟、巫咸，商道复兴，诸侯归之，号中宗。",
          "events": [
            {
              "year": "",
              "text": "桑谷共生之异，修德以应。"
            },
            {
              "year": "",
              "text": "任伊陟、巫咸，殷道复兴。"
            }
          ],
          "verdict": "因灾修德，转衰为兴，中宗之称不虚。"
        },
        {
          "idx": 9,
          "temple": "商王·仲丁",
          "name": "子庄",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1427 — 约前1416",
          "from": -1427,
          "to": -1416,
          "reignYears": 11,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "太戊之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "迁都于隞",
          "bio": "太戊之子。迁都于隞以避河患，蓝夷为寇，仲丁征之，商势复弱。",
          "events": [
            {
              "year": "",
              "text": "迁都于隞，征蓝夷。"
            }
          ],
          "verdict": "迁都攘夷，然九世之乱自此始。"
        },
        {
          "idx": 10,
          "temple": "商王·外壬",
          "name": "子发",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1416 — 约前1406",
          "from": -1416,
          "to": -1406,
          "reignYears": 10,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "仲丁之弟",
          "parent": null,
          "relation": "兄终弟及",
          "tone": "early",
          "epithet": "九世之乱",
          "bio": "仲丁之弟。在位时邳人、侁人叛，诸侯纷争，王室内乱不已。",
          "events": [
            {
              "year": "",
              "text": "邳人、侁人叛。"
            }
          ],
          "verdict": "内乱外叛，殷室多故。"
        },
        {
          "idx": 11,
          "temple": "商王·河亶甲",
          "name": "子整",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1406 — 约前1397",
          "from": -1406,
          "to": -1397,
          "reignYears": 9,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "外壬之弟",
          "parent": null,
          "relation": "兄终弟及",
          "tone": "early",
          "epithet": "迁相征夷",
          "bio": "外壬之弟。迁都于相，征蓝夷、班方，国势稍振，然未复中宗之旧。",
          "events": [
            {
              "year": "",
              "text": "迁都于相，征蓝夷。"
            }
          ],
          "verdict": "艰难维持，商道未坠。"
        },
        {
          "idx": 12,
          "temple": "商王·祖乙",
          "name": "子滕",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1397 — 约前1378",
          "from": -1397,
          "to": -1378,
          "reignYears": 19,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "河亶甲之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "迁庇 · 殷道复兴",
          "bio": "河亶甲之子。迁都于庇，任巫贤为相，修德行政，诸侯归之，殷道复兴，号为贤王。",
          "events": [
            {
              "year": "",
              "text": "迁都于庇，任巫贤为相。"
            },
            {
              "year": "",
              "text": "殷道复兴，诸侯归之。"
            }
          ],
          "verdict": "中兴之主，与太戊并称。"
        },
        {
          "idx": 13,
          "temple": "商王·祖辛",
          "name": "子旦",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1378 — 约前1364",
          "from": -1378,
          "to": -1364,
          "reignYears": 14,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "祖乙之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "守成之主",
          "bio": "祖乙之子。承复兴之后，守成无失，商祚以宁。",
          "events": [
            {
              "year": "",
              "text": "守祖乙之政。"
            }
          ],
          "verdict": "守成之君，无大功亦无大过。"
        },
        {
          "idx": 14,
          "temple": "商王·沃甲",
          "name": "子逾",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1364 — 约前1339",
          "from": -1364,
          "to": -1339,
          "reignYears": 25,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "祖辛之弟",
          "parent": null,
          "relation": "兄终弟及",
          "tone": "high",
          "epithet": "兄终弟及",
          "bio": "祖辛之弟。继兄而立，二十五年间商政平稳。",
          "events": [
            {
              "year": "",
              "text": "继兄即位，守成不改。"
            }
          ],
          "verdict": "兄终弟及，商制之常。"
        },
        {
          "idx": 15,
          "temple": "商王·祖丁",
          "name": "子新",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1339 — 约前1308",
          "from": -1339,
          "to": -1308,
          "reignYears": 31,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "祖辛之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "王位纷更",
          "bio": "祖辛之子。沃甲崩而立祖丁，王统在兄弟子侄间辗转，九世之乱未已。",
          "events": [
            {
              "year": "",
              "text": "继沃甲而立，统绪纷更。"
            }
          ],
          "verdict": "统绪纷更，王室多难。"
        },
        {
          "idx": 16,
          "temple": "商王·南庚",
          "name": "子更",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1308 — 约前1279",
          "from": -1308,
          "to": -1279,
          "reignYears": 29,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "沃甲之子",
          "parent": null,
          "relation": "堂弟继位",
          "tone": "high",
          "epithet": "迁都于奄",
          "bio": "沃甲之子。迁都于奄以避水患，然国势日蹙。",
          "events": [
            {
              "year": "",
              "text": "迁都于奄。"
            }
          ],
          "verdict": "迁都以图存，商道益衰。"
        },
        {
          "idx": 17,
          "temple": "商王·阳甲",
          "name": "子和",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1279 — 约前1275",
          "from": -1279,
          "to": -1275,
          "reignYears": 4,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "祖丁之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "九世乱终",
          "bio": "祖丁之子。自仲丁以来废嫡立庶，诸弟子争立，史称「九世之乱」，至阳甲而乱极，诸侯莫朝。",
          "events": [
            {
              "year": "",
              "text": "九世之乱极，诸侯莫朝。"
            }
          ],
          "verdict": "乱极思治，盘庚之迁由此而起。"
        },
        {
          "idx": 18,
          "temple": "商王·盘庚",
          "name": "子旬",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1275 — 约前1255",
          "from": -1275,
          "to": -1255,
          "reignYears": 20,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "阳甲之弟",
          "parent": null,
          "relation": "兄终弟及",
          "tone": "high",
          "epithet": "迁殷中兴",
          "bio": "阳甲之弟。率众迁都于殷，行汤之政，去奢即俭，百姓由宁，殷道复兴。自是商亦称殷，不复迁都。",
          "events": [
            {
              "year": "约前1305",
              "text": "迁都于殷，作《盘庚》三篇以告民。"
            },
            {
              "year": "",
              "text": "行汤之政，殷道复兴。"
            }
          ],
          "verdict": "一迁定三百年之基，中兴之功，商世第一。"
        },
        {
          "idx": 19,
          "temple": "商王·小辛",
          "name": "子颂",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1255 — 约前1234",
          "from": -1255,
          "to": -1234,
          "reignYears": 21,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "盘庚之弟",
          "parent": null,
          "relation": "兄终弟及",
          "tone": "high",
          "epithet": "殷道复衰",
          "bio": "盘庚之弟。不能遵行盘庚之政，殷民怨之，商势复衰。",
          "events": [
            {
              "year": "",
              "text": "不遵盘庚之政，民有怨言。"
            }
          ],
          "verdict": "弃前人之政，殷道再衰。"
        },
        {
          "idx": 20,
          "temple": "商王·小乙",
          "name": "子敛",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1234 — 约前1224",
          "from": -1234,
          "to": -1224,
          "reignYears": 10,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "小辛之弟",
          "parent": null,
          "relation": "兄终弟及",
          "tone": "high",
          "epithet": "教子武丁",
          "bio": "小辛之弟。身修政简，使太子武丁久居民间，知稼穑之艰，为武丁中兴蓄力。",
          "events": [
            {
              "year": "",
              "text": "使太子武丁耕于民间。"
            }
          ],
          "verdict": "为父能教，武丁之业实基于此。"
        },
        {
          "idx": 21,
          "temple": "商王·武丁",
          "name": "子昭",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1224 — 约前1176",
          "from": -1224,
          "to": -1176,
          "reignYears": 48,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "小乙之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "武丁中兴 · 高宗",
          "bio": "小乙之子。梦得傅说，举于版筑之间；任甘盘、傅说，修政行德，伐鬼方、羌方，疆宇大启，诸侯来朝，商道极盛，号高宗。",
          "events": [
            {
              "year": "约前1184",
              "text": "举傅说为相，修政行德。"
            },
            {
              "year": "",
              "text": "伐鬼方、羌方，殷道极盛。"
            }
          ],
          "verdict": "殷室中兴之极，高宗之烈，与成汤并称。"
        },
        {
          "idx": 22,
          "temple": "商王·祖庚",
          "name": "子跃",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1176 — 约前1169",
          "from": -1176,
          "to": -1169,
          "reignYears": 7,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "武丁之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "守成之主",
          "bio": "武丁之子。承中兴之后，守成无失，国祚安宁。",
          "events": [
            {
              "year": "",
              "text": "继武丁之政。"
            }
          ],
          "verdict": "守成之贤，能继其父。"
        },
        {
          "idx": 23,
          "temple": "商王·祖甲",
          "name": "子载",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1169 — 约前1137",
          "from": -1169,
          "to": -1137,
          "reignYears": 32,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "祖庚之弟",
          "parent": null,
          "relation": "兄终弟及",
          "tone": "high",
          "epithet": "改制行礼",
          "bio": "祖庚之弟。一度避位民间，继兄而立，重定礼制，然王室内争自此渐起。",
          "events": [
            {
              "year": "",
              "text": "重定祭祀之礼。"
            }
          ],
          "verdict": "改制有方，然王道自此渐微。"
        },
        {
          "idx": 24,
          "temple": "商王·廪辛",
          "name": "子先",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1137 — 约前1133",
          "from": -1137,
          "to": -1133,
          "reignYears": 4,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "祖甲之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "在位四年",
          "bio": "祖甲之子。在位四年而崩，商势渐衰。",
          "events": [
            {
              "year": "",
              "text": "在位四年。"
            }
          ],
          "verdict": "享国日浅，无补于世。"
        },
        {
          "idx": 25,
          "temple": "商王·庚丁",
          "name": "子嚣",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1133 — 约前1125",
          "from": -1133,
          "to": -1125,
          "reignYears": 8,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "廪辛之弟",
          "parent": null,
          "relation": "兄终弟及",
          "tone": "high",
          "epithet": "洹水为患",
          "bio": "廪辛之弟。即位后洹水溢，东夷为患，商益衰弱。",
          "events": [
            {
              "year": "",
              "text": "洹水溢，东夷叛服不常。"
            }
          ],
          "verdict": "内忧外患，殷道日下。"
        },
        {
          "idx": 26,
          "temple": "商王·武乙",
          "name": "子瞿",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1125 — 约前1099",
          "from": -1125,
          "to": -1099,
          "reignYears": 26,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "庚丁之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "射天无道",
          "bio": "庚丁之子。性傲无道，为木偶称天神而与之博，胜则辱之，又盛血为囊射之，谓之「射天」。后暴雷震死。",
          "events": [
            {
              "year": "约前1099",
              "text": "射天辱神，迁都于河北。"
            }
          ],
          "verdict": "慢神虐民，商亡之兆已成。"
        },
        {
          "idx": 27,
          "temple": "商王·文丁",
          "name": "子托",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1099 — 约前1087",
          "from": -1099,
          "to": -1087,
          "reignYears": 12,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "武乙之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "杀季历",
          "bio": "武乙之子。西伯季历修德有功，诸侯归之，文丁忌而杀之，周商之隙深矣。",
          "events": [
            {
              "year": "",
              "text": "杀周季历，周人怀怨。"
            }
          ],
          "verdict": "忌贤杀之，结怨于周，自贻其祸。"
        },
        {
          "idx": 28,
          "temple": "商王·帝乙",
          "name": "子羡",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1087 — 约前1076",
          "from": -1087,
          "to": -1076,
          "reignYears": 11,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "文丁之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "东夷频叛",
          "bio": "文丁之子。东夷、淮夷屡叛，帝乙征之，国用益匮；命姬昌为西伯，周势日强。",
          "events": [
            {
              "year": "",
              "text": "征东夷、淮夷。"
            },
            {
              "year": "",
              "text": "命姬昌为西伯。"
            }
          ],
          "verdict": "征伐不休而国本已伤。"
        },
        {
          "idx": 29,
          "temple": "商王·帝辛",
          "name": "子受",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1076 — 约前1046",
          "from": -1076,
          "to": -1046,
          "reignYears": 30,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "帝乙之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "帝辛 · 世称纣",
          "bio": "帝乙之子，世称纣。才力过人而拒谏饰非，宠妲己，作酒池肉林、炮烙之刑，杀比干，囚箕子。武王会诸侯伐之，商军倒戈于牧野，纣登鹿台自焚。",
          "events": [
            {
              "year": "约前1076",
              "text": "杀比干、囚箕子，太师疵、少师强奔周。"
            },
            {
              "year": "约前1046",
              "text": "牧野之战，兵败，登鹿台自焚，商亡。"
            }
          ],
          "verdict": "才足以拒谏，辨足以饰非；商之亡非一日之故。"
        }
      ]
    },
  'xizhou': {
      "id": "xizhou",
      "name": "西周",
      "fullName": "西周",
      "shortName": "周",
      "volume": "卷四",
      "brandTitle": "卷四 · 西周 · 玉牒序",
      "verticalTitle": "两周玉牒",
      "seal": [
        "西周",
        "玉牒"
      ],
      "sealChar": "王",
      "stamp": "周",
      "rulerWord": "王",
      "titleLabel": "称号 / 姓名",
      "eraLabel": "纪年",
      "span": [
        -1046,
        -771
      ],
      "subtitle": "前一千零四十六年 — 前七百七十一年 · 十二王 · 国祚二百七十五年",
      "source": "纪年参酌《史记·周本纪》与夏商周断代工程，共和以前年代多属约数",
      "genealogy": false,
      "intro": "武王牧野一役，代商而有天下，都镐京，封建诸侯，制礼作乐，宗法分封之制成一代典章。成康之际刑措不用，昭穆以降王纲渐弛；厉王专利，共和行政；至幽王失信于诸侯，犬戎破镐，西周遂终。",
      "periods": [
        {
          "name": "西周初",
          "from": -1046,
          "to": -922,
          "note": "成康之治 · 昭穆拓土",
          "tone": "early"
        },
        {
          "name": "西周中",
          "from": -922,
          "to": -828,
          "note": "共懿孝夷 · 王室渐衰",
          "tone": "mid"
        },
        {
          "name": "西周末",
          "from": -828,
          "to": -771,
          "note": "宣王中兴 · 幽王亡国",
          "tone": "late"
        }
      ],
      "milestones": [
        {
          "year": -1046,
          "title": "牧野克商",
          "desc": "武王誓师牧野，商军倒戈，纣自焚，周室代商而有天下。",
          "idx": 0
        },
        {
          "year": -1042,
          "title": "周公摄政",
          "desc": "成王幼，周公摄政，东征平三监，制礼作乐。",
          "idx": 1
        },
        {
          "year": -841,
          "title": "共和行政",
          "desc": "国人暴动，厉王奔彘，周召共和，十四年而宣王立。",
          "idx": 9
        },
        {
          "year": -771,
          "title": "犬戎破镐",
          "desc": "申侯与犬戎攻镐京，杀幽王于骊山，西周亡，平王东迁。",
          "idx": 11
        }
      ],
      "emperors": [
        {
          "idx": 0,
          "temple": "周武王",
          "name": "姬发",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1046 — 约前1042",
          "from": -1046,
          "to": -1042,
          "reignYears": 4,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "周文王之子",
          "parent": null,
          "relation": "牧野克商",
          "tone": "early",
          "epithet": "牧野克商 · 封建天下",
          "bio": "文王之子。承父绪，会诸侯于孟津，誓师牧野，商军倒戈，纣死国亡。都镐京，封诸侯、班宗彝，作《牧誓》以告天下。",
          "events": [
            {
              "year": "前1046",
              "text": "牧野之战灭商，都镐京。"
            },
            {
              "year": "前1046",
              "text": "封功臣昆弟，封建之制始。"
            }
          ],
          "verdict": "以吊伐定天下，开八百年周祚之局。"
        },
        {
          "idx": 1,
          "temple": "周成王",
          "name": "姬诵",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1042 — 约前1020",
          "from": -1042,
          "to": -1020,
          "reignYears": 22,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "武王之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "周公辅政 · 成王践阼",
          "bio": "武王之子。即位年幼，周公旦摄政，平三监、东征武庚，制礼作乐，营成周洛邑。七年后归政于王，天下大治。",
          "events": [
            {
              "year": "前1042",
              "text": "周公摄政，东征平三监之乱。"
            },
            {
              "year": "",
              "text": "制礼作乐，营建洛邑。"
            }
          ],
          "verdict": "孱年践阼，赖周公之贤而成至治。"
        },
        {
          "idx": 2,
          "temple": "周康王",
          "name": "姬钊",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前1020 — 约前995",
          "from": -1020,
          "to": -995,
          "reignYears": 25,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "成王之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "成康之治",
          "bio": "成王之子。继成王之治，海内晏然，刑措四十余年不用，史称「成康之治」。",
          "events": [
            {
              "year": "",
              "text": "与成王并称「成康之际」，刑措四十余年不用。"
            }
          ],
          "verdict": "守成之极，周之盛世止于此。"
        },
        {
          "idx": 3,
          "temple": "周昭王",
          "name": "姬瑕",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前995 — 约前976",
          "from": -995,
          "to": -976,
          "reignYears": 19,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "康王之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "南征不返",
          "bio": "康王之子。南征荆楚，涉汉水，舟人以胶舟进，至中流胶解，王溺于汉，周室由是小衰，史称「昭王南征而不复」。",
          "events": [
            {
              "year": "",
              "text": "南征荆楚，王溺于汉水。"
            }
          ],
          "verdict": "远国外征而丧其身，周道始衰。"
        },
        {
          "idx": 4,
          "temple": "周穆王",
          "name": "姬满",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前976 — 约前922",
          "from": -976,
          "to": -922,
          "reignYears": 54,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "昭王之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "穆天子 · 西巡",
          "bio": "昭王之子。好游远略，西巡狩至昆仑，见西王母，后世《穆天子传》纪之。又命吕侯作《吕刑》，以范天下。",
          "events": [
            {
              "year": "",
              "text": "西巡狩，作《穆天子传》纪其游。"
            },
            {
              "year": "",
              "text": "命吕侯作《吕刑》。"
            }
          ],
          "verdict": "志广而政烦，周室由盛渐转。"
        },
        {
          "idx": 5,
          "temple": "周共王",
          "name": "姬繄扈",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前922 — 约前900",
          "from": -922,
          "to": -900,
          "reignYears": 22,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "穆王之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "mid",
          "epithet": "灭密康公",
          "bio": "穆王之子。灭密康公，因三女之故；在位时王室益衰，诸侯渐强。",
          "events": [
            {
              "year": "",
              "text": "灭密康公，失诸侯之心。"
            }
          ],
          "verdict": "以小故灭国，失诸侯之心。"
        },
        {
          "idx": 6,
          "temple": "周懿王",
          "name": "姬囏",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前900 — 约前892",
          "from": -900,
          "to": -892,
          "reignYears": 8,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "共王之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "mid",
          "epithet": "王室始微",
          "bio": "共王之子。时戎狄侵扰，国势日蹙，诗人作《采薇》《出车》以刺之。",
          "events": [
            {
              "year": "",
              "text": "戎狄交侵，王师屡出。"
            }
          ],
          "verdict": "内忧外患，王纲解纽。"
        },
        {
          "idx": 7,
          "temple": "周孝王",
          "name": "姬辟方",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前892 — 约前886",
          "from": -892,
          "to": -886,
          "reignYears": 6,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "共王之弟",
          "parent": null,
          "relation": "兄终弟及",
          "tone": "mid",
          "epithet": "封非子于秦",
          "bio": "共王之弟，懿王崩而自立。封非子于秦谷，为附庸之邑，秦人始大自此。",
          "events": [
            {
              "year": "",
              "text": "封非子于秦，秦之始基。"
            }
          ],
          "verdict": "一封而启秦，周之祸根亦自此植。"
        },
        {
          "idx": 8,
          "temple": "周夷王",
          "name": "姬燮",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前886 — 约前878",
          "from": -886,
          "to": -878,
          "reignYears": 8,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "懿王之子",
          "parent": null,
          "relation": "侄归叔位",
          "tone": "mid",
          "epithet": "烹齐哀公",
          "bio": "懿王之子。孝王崩，诸侯复立夷王。王室衰微，诸侯或不朝，夷王烹齐哀公于鼎，威服诸侯而不能自强。",
          "events": [
            {
              "year": "",
              "text": "烹齐哀公于鼎，齐人怀怨。"
            }
          ],
          "verdict": "以刑立威，愈见王室之弱。"
        },
        {
          "idx": 9,
          "temple": "周厉王",
          "name": "姬胡",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前878 — 约前828",
          "from": -878,
          "to": -828,
          "reignYears": 50,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "夷王之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "mid",
          "epithet": "专利弭谤 · 共和行政",
          "bio": "夷王之子。好利，任荣夷公专利，民怨沸腾，又使卫巫监谤，道路以目。国人暴动，王出奔于彘；周公、召公共同行政，号「共和」，凡十四年，王崩于彘。",
          "events": [
            {
              "year": "前878",
              "text": "专利弭谤，国人道路以目。"
            },
            {
              "year": "前841",
              "text": "国人暴动，王奔于彘，共和行政。"
            }
          ],
          "verdict": "防民之口甚于防川，周室自此大坏。"
        },
        {
          "idx": 10,
          "temple": "周宣王",
          "name": "姬静",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前828 — 约前782",
          "from": -828,
          "to": -782,
          "reignYears": 46,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "厉王之子",
          "parent": null,
          "relation": "太子复辟",
          "tone": "late",
          "epithet": "宣王中兴",
          "bio": "厉王太子，共和之末复立。任方叔、召虎、尹吉甫，北伐猃狁，南征荆蛮，周道粲然复兴，号为中兴。然晚年不籍千亩，战于千亩而败。",
          "events": [
            {
              "year": "前828",
              "text": "继位修政，号为中兴。"
            },
            {
              "year": "前789",
              "text": "战于千亩，王师败绩。"
            }
          ],
          "verdict": "中兴之主，然礼崩之兆已伏于盛时。"
        },
        {
          "idx": 11,
          "temple": "周幽王",
          "name": "姬宫湦",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "约前782 — 约前771",
          "from": -782,
          "to": -771,
          "reignYears": 11,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "宣王之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "烽火戏诸侯",
          "bio": "宣王之子。昏淫无道，宠褒姒，废申后及太子宜臼，数举烽火以戏诸侯。申侯怒，与缯、西夷犬戎攻幽王，杀之骊山下，西周亡。",
          "events": [
            {
              "year": "前771",
              "text": "犬戎与申侯攻镐京，杀幽王于骊山，西周亡。"
            }
          ],
          "verdict": "一笑而倾国；西周之亡，非天亡之也。"
        }
      ]
    },
  };
})();
