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
  'qin': {
      "id": "qin",
      "name": "秦",
      "fullName": "大秦",
      "shortName": "秦",
      "volume": "卷五",
      "brandTitle": "卷五 · 大秦 · 玉牒序",
      "verticalTitle": "大秦玉牒",
      "seal": [
        "大秦",
        "玉牒"
      ],
      "sealChar": "帝",
      "stamp": "秦",
      "rulerWord": "帝",
      "titleLabel": "称号 / 姓名",
      "eraLabel": "年号",
      "span": [
        -221,
        -207
      ],
      "subtitle": "前二百二十一年 — 前二百零七年 · 三主 · 国祚十四年",
      "source": "纪年参酌《史记·秦始皇本纪》《资治通鉴》",
      "genealogy": false,
      "intro": "六世余烈，至始皇而并吞八荒，废封建、立郡县，书同文、车同轨，开百代帝制之基。然役民无度、严刑峻法，沙丘一变，赵高擅权，陈胜吴广揭竿而天下瓦解。三主十四年，短如朝露，却为此后两千年之政制立下骨架。",
      "periods": [
        {
          "name": "统一之世",
          "from": -221,
          "to": -210,
          "note": "并六国 · 定帝制 · 书同文",
          "tone": "early"
        },
        {
          "name": "二世而亡",
          "from": -210,
          "to": -207,
          "note": "沙丘之变 · 赵高专权 · 天下云扰",
          "tone": "late"
        }
      ],
      "milestones": [
        {
          "year": -221,
          "title": "并六国称帝",
          "desc": "秦王政灭齐，一统天下，自称始皇帝，废分封、立郡县。",
          "idx": 0
        },
        {
          "year": -214,
          "title": "北筑长城",
          "desc": "蒙恬率三十万众北击匈奴，收河南地，连缀燕赵秦故城为万里长城。",
          "idx": 0
        },
        {
          "year": -210,
          "title": "沙丘之变",
          "desc": "始皇崩于沙丘，赵高、李斯矫诏立胡亥，赐死扶苏。",
          "idx": 1
        },
        {
          "year": -209,
          "title": "大泽乡起义",
          "desc": "陈胜、吴广揭竿而起，天下响应，秦室遂乱。",
          "idx": 1
        },
        {
          "year": -207,
          "title": "子婴降汉",
          "desc": "刘邦入咸阳，子婴出降，秦亡；旋有楚汉之争。",
          "idx": 2
        }
      ],
      "emperors": [
        {
          "idx": 0,
          "temple": "秦始皇",
          "name": "嬴政",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前221 — 前210",
          "from": -221,
          "to": -210,
          "reignYears": 11,
          "posthumous": "始皇帝",
          "mausoleum": "骊山陵",
          "parentLabel": "秦庄襄王之子",
          "parent": null,
          "relation": "并六国受命",
          "tone": "early",
          "epithet": "并吞八荒 · 始称皇帝",
          "bio": "秦孝公以来六世余烈，至政而并灭韩、赵、魏、楚、燕、齐，建都咸阳。废分封、置郡县，书同文、车同轨、统一度量衡，自称「始皇帝」，为百代帝制之祖。然严刑峻法、徭役繁重，天下怨之。",
          "events": [
            {
              "year": "前221",
              "text": "灭齐一统，称始皇帝，分天下为三十六郡。"
            },
            {
              "year": "前214",
              "text": "蒙恬北击匈奴，修万里长城；南平百越。"
            },
            {
              "year": "前213",
              "text": "从李斯议，焚诗书、禁私学，以愚黔首。"
            }
          ],
          "verdict": "功在混一寰宇、立万世之制；过在役民无度、以法为教。秦之速亡，亡于苛政，非亡于制度。"
        },
        {
          "idx": 1,
          "temple": "秦二世",
          "name": "胡亥",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前210 — 前208",
          "from": -210,
          "to": -208,
          "reignYears": 2,
          "posthumous": "二世皇帝",
          "mausoleum": "—",
          "parentLabel": "秦始皇少子",
          "parent": null,
          "relation": "沙丘矫诏",
          "tone": "late",
          "epithet": "昏庸失国",
          "bio": "始皇少子。沙丘之变中，赵高与李斯矫遗诏立之，赐死长兄扶苏。即位后昏庸残暴，赵高指鹿为马、专擅朝政，陈胜吴广起于大泽乡，天下瓦解，后被赵高逼自杀。",
          "events": [
            {
              "year": "前209",
              "text": "陈胜、吴广起兵大泽乡，山东诸郡纷纷响应。"
            },
            {
              "year": "前207",
              "text": "赵高指鹿为马，独揽大权，二世势孤。"
            }
          ],
          "verdict": "以诈立，以昏亡；二世之过，半在赵高，半在己之甘受蒙蔽。"
        },
        {
          "idx": 2,
          "temple": "秦王子婴",
          "name": "嬴子婴",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前208 — 前207",
          "from": -208,
          "to": -207,
          "reignYears": 1,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "秦二世兄子（一说始皇长孙）",
          "parent": null,
          "relation": "受命于危",
          "tone": "late",
          "epithet": "系颈以组 · 秦祚终",
          "bio": "二世既死，赵高立子婴为秦王，去帝号。子婴素知赵高之诈，即位五日即诱杀之。然大势已去，刘邦军至霸上，子婴素车白马、系颈以组，奉玺符降，秦遂亡。",
          "events": [
            {
              "year": "前207",
              "text": "诱杀赵高，夷其三族。"
            },
            {
              "year": "前207",
              "text": "刘邦入咸阳，子婴出降，秦亡。"
            }
          ],
          "verdict": "以孤弱之身诛巨奸，可惜时已不我与；降而不屈，犹存秦人最后之体面。"
        }
      ]
    },
  'xihan': {
      "id": "xihan",
      "name": "西汉",
      "fullName": "西汉",
      "shortName": "汉",
      "volume": "卷六",
      "brandTitle": "卷六 · 西汉 · 玉牒序",
      "verticalTitle": "西汉玉牒",
      "seal": [
        "西汉",
        "玉牒"
      ],
      "sealChar": "汉",
      "stamp": "汉",
      "rulerWord": "主",
      "titleLabel": "庙号 / 姓名",
      "eraLabel": "年号",
      "span": [
        -202,
        8
      ],
      "subtitle": "前二百零二年 — 公元八年 · 十三主 · 国祚二百一十年",
      "source": "纪年参酌《汉书》《资治通鉴》",
      "genealogy": false,
      "intro": "布衣刘邦提三尺剑定鼎长安，文景以俭养民，武帝开疆拓土、独尊儒术、凿空丝路，昭宣继之而臻极盛。元成以降，外戚坐大，王氏遂代汉祚。十三主二百一十年，奠定「汉」作为华夏共同名号之根基。",
      "periods": [
        {
          "name": "开国肇基",
          "from": -202,
          "to": -141,
          "note": "高祖定鼎 · 文景之治",
          "tone": "early"
        },
        {
          "name": "极盛拓疆",
          "from": -141,
          "to": -49,
          "note": "武帝开边 · 昭宣中兴",
          "tone": "high"
        },
        {
          "name": "元成以后",
          "from": -49,
          "to": 8,
          "note": "外戚专权 · 王莽代汉",
          "tone": "late"
        }
      ],
      "milestones": [
        {
          "year": -202,
          "title": "垓下定鼎",
          "desc": "刘邦破项羽于垓下，项羽自刎乌江，汉立，都长安。",
          "idx": 0
        },
        {
          "year": -180,
          "title": "文景之治",
          "desc": "文帝、景帝轻徭薄赋、劝农桑、除肉刑，海内殷富。",
          "idx": 3
        },
        {
          "year": -138,
          "title": "张骞凿空",
          "desc": "张骞出使西域，开辟丝绸之路，中西交通自此始。",
          "idx": 5
        },
        {
          "year": -134,
          "title": "独尊儒术",
          "desc": "武帝从董仲舒议，罢黜百家、表章六经，儒学定为官学。",
          "idx": 5
        },
        {
          "year": -119,
          "title": "漠北之战",
          "desc": "卫青、霍去病大破匈奴，封狼居胥，匈奴远遁。",
          "idx": 5
        },
        {
          "year": -60,
          "title": "设西域都护",
          "desc": "宣帝时置西域都护府，西域正式纳入汉之版图。",
          "idx": 7
        },
        {
          "year": 8,
          "title": "王莽受禅",
          "desc": "王莽代汉建新，西汉亡，凡十三主、二百一十年。",
          "idx": 12
        }
      ],
      "emperors": [
        {
          "idx": 0,
          "temple": "汉高祖",
          "name": "刘邦",
          "courtesy": "季",
          "era": "—",
          "eraSpan": "前202 — 前195",
          "from": -202,
          "to": -195,
          "reignYears": 7,
          "posthumous": "高皇帝",
          "mausoleum": "长陵",
          "parentLabel": "沛县亭长，太公之子",
          "parent": null,
          "relation": "起兵定鼎",
          "tone": "early",
          "epithet": "布衣提三尺剑 · 开四百年基",
          "bio": "字季，沛县人。秦末以亭长起兵，入关中约法三章，鸿门宴后封汉王。楚汉相争四年，卒破项羽于垓下，即皇帝位，都长安。承秦制而稍更其苛，休养生息，开两汉四百年之基。",
          "events": [
            {
              "year": "前202",
              "text": "垓下破项羽，即帝位，定都长安。"
            },
            {
              "year": "前200",
              "text": "白登之围后与匈奴和亲，休养生息。"
            },
            {
              "year": "前196",
              "text": "诛韩信、彭越、英布，大封同姓诸侯王。"
            }
          ],
          "verdict": "以布衣取天下，知人善任、豁达大度；郡国并行之制，亦为后来七国之乱伏笔。"
        },
        {
          "idx": 1,
          "temple": "汉惠帝",
          "name": "刘盈",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前195 — 前188",
          "from": -195,
          "to": -188,
          "reignYears": 7,
          "posthumous": "孝惠皇帝",
          "mausoleum": "安陵",
          "parentLabel": "高祖之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "仁弱守成 · 吕后临朝",
          "bio": "高祖嫡子，性仁弱。即位后萧规曹随，行宽简之政，废挟书律。然吕后专权，鸩杀赵王如意、残戚夫人，惠帝因之抑郁，在位七年而崩，政柄遂尽归吕氏。",
          "events": [
            {
              "year": "前191",
              "text": "除挟书律，民间藏书渐出。"
            },
            {
              "year": "前188",
              "text": "惠帝崩，吕后临朝称制。"
            }
          ],
          "verdict": "心善而无力制母后之专，守成之君，其哀在于不能庇所爱。"
        },
        {
          "idx": 2,
          "temple": "吕后",
          "name": "吕雉",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前188 — 前180",
          "from": -188,
          "to": -180,
          "reignYears": 8,
          "posthumous": "高皇后",
          "mausoleum": "长陵（合葬）",
          "parentLabel": "高祖皇后",
          "parent": null,
          "relation": "临朝称制",
          "tone": "early",
          "epithet": "女主临朝 · 刑赏自专",
          "bio": "高祖皇后，惠帝之母。惠帝崩后临朝称制，大封吕氏宗族，先后立前少帝、后少帝，虽多诛功臣、手段酷烈，然政策承萧曹之旧，刑罚渐宽、与民休息，天下未乱。临终遗诏以吕氏为王，旋为周勃、陈平所诛。",
          "events": [
            {
              "year": "前188",
              "text": "临朝称制，封吕氏子女为王侯。"
            },
            {
              "year": "前180",
              "text": "吕后崩，周勃、陈平诛诸吕，迎立代王恒。"
            }
          ],
          "verdict": "史称「政出吕后」而天下晏然：其才足以镇一时，其猜足以祸身后。"
        },
        {
          "idx": 3,
          "temple": "汉文帝",
          "name": "刘恒",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前180 — 前157",
          "from": -180,
          "to": -157,
          "reignYears": 23,
          "posthumous": "孝文皇帝",
          "mausoleum": "霸陵",
          "parentLabel": "高祖之子（代王）",
          "parent": null,
          "relation": "迎立继统",
          "tone": "early",
          "epithet": "以俭化民 · 文景之治",
          "bio": "高祖第四子，初封代王。诸吕既诛，大臣迎立之。在位二十三年，轻徭薄赋，尝行三十税一，除肉刑、废诽谤妖言之罪，躬行节俭，尝欲筑露台，闻百金之费而罢。匈奴入寇则和亲备边，不轻兴大役，百姓殷富。",
          "events": [
            {
              "year": "前167",
              "text": "除肉刑，改为笞、徒等刑。"
            },
            {
              "year": "前156",
              "text": "定田租为三十税一，后世多以为常。"
            }
          ],
          "verdict": "以仁俭开文景之治，汉室之富实自此始；然于诸侯王之坐大，未能早图。"
        },
        {
          "idx": 4,
          "temple": "汉景帝",
          "name": "刘启",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前157 — 前141",
          "from": -157,
          "to": -141,
          "reignYears": 16,
          "posthumous": "孝景皇帝",
          "mausoleum": "阳陵",
          "parentLabel": "文帝之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "平七国之乱 · 文景之治",
          "bio": "文帝之子。遵父俭政，重农桑、省徭役，与文帝并称「文景之治」。用晁错削藩之策，吴楚七国起兵，乃任周亚夫三月而平之，诸侯王势遂衰，中央集权大固。",
          "events": [
            {
              "year": "前154",
              "text": "吴楚七国之乱，周亚夫率军三月平定。"
            },
            {
              "year": "前150",
              "text": "废栗太子，立胶东王彻为太子。"
            }
          ],
          "verdict": "承文之仁而济以断，七国一平，汉室始得真正一统。"
        },
        {
          "idx": 5,
          "temple": "汉武帝",
          "name": "刘彻",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前141 — 前87",
          "from": -141,
          "to": -87,
          "reignYears": 54,
          "posthumous": "孝武皇帝",
          "mausoleum": "茂陵",
          "parentLabel": "景帝之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "开疆拓土 · 独尊儒术",
          "bio": "景帝之子。在位五十四年，内行推恩令以削诸侯，设刺史以察郡国，从董仲舒议「罢黜百家，独尊儒术」，立太学、行察举；外命卫青、霍去病北击匈奴，遣张骞通西域，平南越、置河西四郡，凿空丝路，汉之声威臻于极盛。然连年征伐、巫蛊之祸，晚年民力凋敝，下轮台罪己诏而稍休息。",
          "events": [
            {
              "year": "前134",
              "text": "董仲舒对策，独尊儒术，立五经博士。"
            },
            {
              "year": "前127",
              "text": "行推恩令，诸侯王封国自是日分。"
            },
            {
              "year": "前138",
              "text": "张骞首次出使西域，开丝绸之路。"
            },
            {
              "year": "前119",
              "text": "漠北之战，霍去病封狼居胥，匈奴远遁。"
            },
            {
              "year": "前89",
              "text": "下轮台诏，悔征伐之过，与民休息。"
            }
          ],
          "verdict": "一名而兼开疆、定制、崇儒三事，汉之宏大格局由是而立；亦以好用兵、任酷吏，盛极而几危。"
        },
        {
          "idx": 6,
          "temple": "汉昭帝",
          "name": "刘弗陵",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前87 — 前74",
          "from": -87,
          "to": -74,
          "reignYears": 13,
          "posthumous": "孝昭皇帝",
          "mausoleum": "平陵",
          "parentLabel": "武帝少子",
          "parent": null,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "霍光辅政 · 与民休息",
          "bio": "武帝少子，即位年仅八岁，霍光受遗诏辅政。遵武帝末年轮台之诏，减免赋税、罢不急之役，与匈奴和亲，燕王旦等谋反皆被诛，国以安定。在位十三年崩，年仅二十一。",
          "events": [
            {
              "year": "前87",
              "text": "霍光辅政，行宽缓之政，补武帝之弊。"
            },
            {
              "year": "前81",
              "text": "盐铁会议，贤良文学与大夫辩论盐铁官营。"
            }
          ],
          "verdict": "以幼主而能安天下，霍光之持重、昭帝之从容，俱不可没。"
        },
        {
          "idx": 7,
          "temple": "汉宣帝",
          "name": "刘询",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前74 — 前49",
          "from": -74,
          "to": -49,
          "reignYears": 25,
          "posthumous": "孝宣皇帝",
          "mausoleum": "杜陵",
          "parentLabel": "戾太子之孙（武帝曾孙）",
          "parent": null,
          "relation": "权臣迎立",
          "tone": "high",
          "epithet": "孝宣中兴 · 西域归汉",
          "bio": "原名病已，戾太子之孙。巫蛊之祸后流落民间，霍光废昌邑王而迎立之。亲政后励精图治，任用贤能、核名实、平冤狱，设西域都护，呼韩邪单于来朝，匈奴称臣，史称「孝宣中兴」，为西汉极盛之世。",
          "events": [
            {
              "year": "前74",
              "text": "霍光废昌邑王刘贺，迎立宣帝。"
            },
            {
              "year": "前60",
              "text": "置西域都护府，西域诸国尽隶于汉。"
            },
            {
              "year": "前51",
              "text": "甘露三年，呼韩邪单于朝贡，匈奴内附。"
            }
          ],
          "verdict": "起于闾阎而深知民隐，能驾驭霍氏、专任贤吏，西汉之治，宣帝为最。"
        },
        {
          "idx": 8,
          "temple": "汉元帝",
          "name": "刘奭",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前49 — 前33",
          "from": -49,
          "to": -33,
          "reignYears": 16,
          "posthumous": "孝元皇帝",
          "mausoleum": "渭陵",
          "parentLabel": "宣帝之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "柔仁好儒 · 汉室始衰",
          "bio": "宣帝之子。性柔仁好儒，即位后多任儒生，罢边备、弃珠崖，宽弛刑政。然优柔寡断，宦官弘恭、石显专权，外戚史、许氏并起，西汉由是转衰。呼韩邪来朝、王昭君出塞，为其一朝之盛事。",
          "events": [
            {
              "year": "前48",
              "text": "任石显等宦官，中书权柄渐归近侍。"
            },
            {
              "year": "前33",
              "text": "呼韩邪单于求亲，王嫱（昭君）出塞和亲。"
            }
          ],
          "verdict": "好儒近仁而乏断制，宣帝「乱我家者太子也」之叹，竟成谶语。"
        },
        {
          "idx": 9,
          "temple": "汉成帝",
          "name": "刘骜",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前33 — 前7",
          "from": -33,
          "to": -7,
          "reignYears": 26,
          "posthumous": "孝成皇帝",
          "mausoleum": "延陵",
          "parentLabel": "元帝之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "沉湎酒色 · 外戚坐大",
          "bio": "元帝之子。在位二十六年，宽和少断，政事多委外家。宠赵飞燕、赵合德，废许后，立飞燕为后。母后王政君之兄王凤等王氏五侯相继秉政，外戚专权之局自此根深，王莽因之得势。",
          "events": [
            {
              "year": "前27",
              "text": "王凤为大司马大将军，王氏外戚始专朝政。"
            },
            {
              "year": "前16",
              "text": "立赵飞燕为皇后，宠幸无度。"
            }
          ],
          "verdict": "以温雅之资而纵于声色，王氏之祸，实养成于成帝之世。"
        },
        {
          "idx": 10,
          "temple": "汉哀帝",
          "name": "刘欣",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前7 — 前1",
          "from": -7,
          "to": -1,
          "reignYears": 6,
          "posthumous": "孝哀皇帝",
          "mausoleum": "义陵",
          "parentLabel": "元帝之孙（定陶王）",
          "parent": null,
          "relation": "过继入继",
          "tone": "late",
          "epithet": "断袖之癖 · 限田失败",
          "bio": "元帝之孙，成帝无子，立为太子。即位后欲革外戚王氏之专，然宠幸董贤，至有「断袖」之语，授以大司马，朝政益乱。师丹等建议限田、限奴婢，以贵族反对而罢。在位六年崩，无子。",
          "events": [
            {
              "year": "前7",
              "text": "即位，王莽一度免官归里，王氏势稍抑。"
            },
            {
              "year": "前3",
              "text": "董贤为大司马，宠冠后宫，时人称其嬖幸。"
            }
          ],
          "verdict": "有志裁抑外戚而制于私情，一传而国柄复归王氏。"
        },
        {
          "idx": 11,
          "temple": "汉平帝",
          "name": "刘衎",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前1 — 公元5",
          "from": -1,
          "to": 5,
          "reignYears": 6,
          "posthumous": "孝平皇帝",
          "mausoleum": "康陵",
          "parentLabel": "元帝之孙（中山王）",
          "parent": null,
          "relation": "外戚迎立",
          "tone": "late",
          "epithet": "王莽秉政 · 汉祚将移",
          "bio": "元帝之孙，哀帝崩，王莽迎立之，年仅九岁。政事一决于王莽，莽加九锡、称「安汉公」，诛异己、树党羽，埋葬后渐露代汉之志。平帝十四岁暴崩（或谓莽所鸩），立孺子婴。",
          "events": [
            {
              "year": "公元1",
              "text": "王莽为安汉公，总揽朝政。"
            },
            {
              "year": "公元5",
              "text": "平帝暴崩，王莽立年仅二岁的孺子婴。"
            }
          ],
          "verdict": "冲龄践阼，政出权门，名存实亡之汉，至此已仅剩一席。"
        },
        {
          "idx": 12,
          "temple": "孺子婴",
          "name": "刘婴",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元5 — 公元8",
          "from": 5,
          "to": 8,
          "reignYears": 3,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "宣帝玄孙（广戚侯子）",
          "parent": null,
          "relation": "权臣所立",
          "tone": "late",
          "epithet": "禅让之际 · 西汉终",
          "bio": "宣帝玄孙，王莽所立，年仅二岁，未即真皇帝位，号「孺子婴」。王莽自为「摄皇帝」，改元居摄、初始。公元八年，莽废孺子，受禅建「新」，西汉亡，凡十三主、二百一十年。",
          "events": [
            {
              "year": "公元8",
              "text": "王莽废孺子婴，即皇帝位，改国号新，西汉亡。"
            }
          ],
          "verdict": "襁褓之中被推上王座，复被轻轻放下；两汉之间这一段，最见权臣禅代之从容。"
        }
      ]
    },
  'xin': {
      "id": "xin",
      "name": "新",
      "fullName": "新莽",
      "shortName": "新",
      "volume": "卷七",
      "brandTitle": "卷七 · 新莽 · 玉牒序",
      "verticalTitle": "新莽玉牒",
      "seal": [
        "新莽",
        "玉牒"
      ],
      "sealChar": "帝",
      "stamp": "新",
      "rulerWord": "主",
      "titleLabel": "称号 / 姓名",
      "eraLabel": "年号",
      "span": [
        9,
        23
      ],
      "subtitle": "公元九年 — 公元二十三年 · 一主 · 国祚十四年",
      "source": "纪年参酌《汉书·王莽传》《资治通鉴》",
      "genealogy": false,
      "intro": "王莽以外戚受禅，托《周礼》而行王田、五均、六筦，欲以复古救时弊。然法密令繁、朝令夕改，农商俱困，四夷衅起，绿林赤眉并作。昆阳一败，渐台身死，新祚十五年而终，为两汉之间一段剧烈的实验与插曲。",
      "periods": [
        {
          "name": "新莽一朝",
          "from": 9,
          "to": 23,
          "note": "托古改制 · 绿林赤眉",
          "tone": "late"
        }
      ],
      "milestones": [
        {
          "year": 9,
          "title": "王莽代汉",
          "desc": "王莽受禅称帝，改国号新，改元始建国，行王田、五均、六筦等新政。",
          "idx": 0
        },
        {
          "year": 17,
          "title": "绿林赤眉起",
          "desc": "王匡、王凤起绿林，樊崇起赤眉，天下大乱。",
          "idx": 0
        },
        {
          "year": 23,
          "title": "昆阳之战",
          "desc": "刘秀以少破莽军百万，莽军主力尽丧；旋绿林攻入长安，莽被杀。",
          "idx": 0
        }
      ],
      "emperors": [
        {
          "idx": 0,
          "temple": "新始祖",
          "name": "王莽",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元9 — 公元23",
          "from": 9,
          "to": 23,
          "reignYears": 14,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "元后王政君之侄",
          "parent": null,
          "relation": "受禅代汉",
          "tone": "late",
          "epithet": "托古改制 · 十五载而亡",
          "bio": "字巨君，元后王政君之侄，以外戚专汉政多年，公元八年受禅建新。依《周礼》托古改制：更名天下田曰「王田」、奴婢曰「私属」，行五均六筦、屡改币制，又改郡县、复封建。法密令烦、朝令夕改，农商俱困，加以挑衅四夷，绿林、赤眉并起。地皇四年，绿林军破长安，莽被杀于渐台，新亡。",
          "events": [
            {
              "year": "公元9",
              "text": "即皇帝位，改元始建国，行王田制、禁买卖奴婢。"
            },
            {
              "year": "公元10—14",
              "text": "屡改币制，发行「宝货」等，民皆愁苦。"
            },
            {
              "year": "公元23",
              "text": "昆阳之战大败，绿林入长安，王莽死于渐台，新亡。"
            }
          ],
          "verdict": "以《周礼》为蓝本而脱离现实，复古近乎儿戏；其改革之志可悯，其致乱之由可鉴。"
        }
      ]
    },
  'donghan': {
      "id": "donghan",
      "name": "东汉",
      "fullName": "东汉",
      "shortName": "汉",
      "volume": "卷八",
      "brandTitle": "卷八 · 东汉 · 玉牒序",
      "verticalTitle": "东汉玉牒",
      "seal": [
        "东汉",
        "玉牒"
      ],
      "sealChar": "帝",
      "stamp": "汉",
      "rulerWord": "帝",
      "titleLabel": "庙号 / 姓名",
      "eraLabel": "年号",
      "span": [
        25,
        220
      ],
      "subtitle": "公元二十五年 — 公元二百二十年 · 十二帝 · 国祚一百九十六年",
      "source": "纪年参酌《后汉书》《资治通鉴》",
      "genealogy": false,
      "intro": "光武起于南阳，昆阳破莽，复汉室而都洛阳，度田释奴、与民休息，明章继之，班超通西域、蔡伦改良造纸，声教远被。自和帝以降，外戚与宦官更迭擅权，党锢迭兴、黄巾蜂起，终至群雄割据，曹丕受禅而汉祚再终。",
      "periods": [
        {
          "name": "光武明章",
          "from": 25,
          "to": 88,
          "note": "光武中兴 · 明章之治",
          "tone": "early"
        },
        {
          "name": "和顺之间",
          "from": 88,
          "to": 146,
          "note": "外戚宦官交替 · 羌乱渐起",
          "tone": "mid"
        },
        {
          "name": "桓灵以后",
          "from": 146,
          "to": 220,
          "note": "党锢 · 黄巾 · 群雄割据",
          "tone": "late"
        }
      ],
      "milestones": [
        {
          "year": 25,
          "title": "光武中兴",
          "desc": "刘秀称帝，定都洛阳，度田释奴、精简郡县，汉室复振。",
          "idx": 0
        },
        {
          "year": 73,
          "title": "班超通西域",
          "desc": "班超投笔从戎，经营西域三十一年，五十余国归汉。",
          "idx": 1
        },
        {
          "year": 105,
          "title": "蔡伦造纸",
          "desc": "蔡伦改进造纸术，天下称「蔡侯纸」，文明传播赖之。",
          "idx": 3
        },
        {
          "year": 166,
          "title": "党锢之祸",
          "desc": "桓帝诛李膺等清流，禁锢党人，士气大伤。",
          "idx": 9
        },
        {
          "year": 184,
          "title": "黄巾起义",
          "desc": "张角兄弟以太平道起兵，州郡响应，汉室瓦解之始。",
          "idx": 10
        },
        {
          "year": 220,
          "title": "曹丕代汉",
          "desc": "曹丕受禅称帝，东汉亡，凡十二帝一百九十六年。",
          "idx": 11
        }
      ],
      "emperors": [
        {
          "idx": 0,
          "temple": "汉光武帝",
          "name": "刘秀",
          "courtesy": "文叔",
          "era": "—",
          "eraSpan": "公元25 — 公元57",
          "from": 25,
          "to": 57,
          "reignYears": 32,
          "posthumous": "光武皇帝",
          "mausoleum": "原陵",
          "parentLabel": "高祖九世孙（长沙定王后）",
          "parent": null,
          "relation": "中兴复汉",
          "tone": "early",
          "epithet": "柔道治国 · 光武中兴",
          "bio": "字文叔，南阳蔡阳人，高祖之后。新末与兄刘縯起兵舂陵，昆阳一战以少破莽军百万。更始帝立，秀为萧王，后即帝位，定都洛阳。度田、释放奴婢、并省郡县、裁撤冗官，礼贤下士、不任功臣以政，天下安定，史称「光武中兴」。",
          "events": [
            {
              "year": "公元25",
              "text": "即皇帝位，改元建武，定都洛阳。"
            },
            {
              "year": "公元39",
              "text": "下诏度田，清查垦田与户口，豪强隐田遂露。"
            },
            {
              "year": "公元57",
              "text": "倭奴国王遣使朝贡，赐「汉委奴国王」金印。"
            }
          ],
          "verdict": "以柔克刚、以静制动，起于布衣而复汉室，中兴之主，后世罕俪。"
        },
        {
          "idx": 1,
          "temple": "汉明帝",
          "name": "刘庄",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元57 — 公元75",
          "from": 57,
          "to": 75,
          "reignYears": 18,
          "posthumous": "孝明皇帝",
          "mausoleum": "显节陵",
          "parentLabel": "光武帝之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "衅行礼乐 · 佛教东来",
          "bio": "光武帝第四子。遵父政而不失其严，任用贤能、整饬吏治，派班超经营西域，遣使天竺求法，建洛阳白马寺，佛教自此正式传入。治水修渠，百姓安乐，与章帝并称「明章之治」。",
          "events": [
            {
              "year": "公元68",
              "text": "建白马寺，摄摩腾、竺法兰译经，佛教始传。"
            },
            {
              "year": "公元73",
              "text": "班超出使西域，窦固北击匈奴，复通丝路。"
            }
          ],
          "verdict": "承光武之绪而益以文治，明章之治，两汉之小康也。"
        },
        {
          "idx": 2,
          "temple": "汉章帝",
          "name": "刘炟",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元75 — 公元88",
          "from": 75,
          "to": 88,
          "reignYears": 13,
          "posthumous": "孝章皇帝",
          "mausoleum": "敬陵",
          "parentLabel": "明帝之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "宽厚长者 · 明章之治",
          "bio": "明帝之子。性宽厚，事从宽简，除苛法、轻徭赋，与明帝并称「明章之治」。建初中召集诸儒于白虎观，讲论五经异同，班固撰《白虎通义》，经学至此定于一尊。然宽纵外戚，窦氏渐盛，为后世宦官外戚之争开路。",
          "events": [
            {
              "year": "公元79",
              "text": "白虎观会议，班固集为《白虎通义》。"
            },
            {
              "year": "公元89",
              "text": "章帝崩，和帝立，窦太后临朝，外戚专权始。"
            }
          ],
          "verdict": "宽仁得民而稍失于制，东汉由盛转衰之机，隐伏于此。"
        },
        {
          "idx": 3,
          "temple": "汉和帝",
          "name": "刘肇",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元88 — 公元105",
          "from": 88,
          "to": 105,
          "reignYears": 17,
          "posthumous": "孝和皇帝",
          "mausoleum": "慎陵",
          "parentLabel": "章帝之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "mid",
          "epithet": "诛窦宪 · 宦官初盛",
          "bio": "章帝之子，即位年仅十岁，窦太后临朝，兄窦宪专权。永元四年，和帝与宦官郑众合谋诛窦宪，夺回政权。亲政后减赋、赈灾、劝农，西域五十余国归附，班超封定远侯，国力尚盛。然以宦官诛外戚，宦官由此预政，开东汉百年之患。",
          "events": [
            {
              "year": "公元92",
              "text": "与宦官郑众诛窦宪，窦氏败，宦官始用事。"
            },
            {
              "year": "公元105",
              "text": "蔡伦奏上改进造纸术；和帝崩，殇帝立。"
            }
          ],
          "verdict": "除窦氏之专而引宦官之祸，一念之权宜，遗患百年。"
        },
        {
          "idx": 4,
          "temple": "汉殇帝",
          "name": "刘隆",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元105 — 公元106",
          "from": 105,
          "to": 106,
          "reignYears": 1,
          "posthumous": "孝殇皇帝",
          "mausoleum": "康陵",
          "parentLabel": "和帝少子",
          "parent": null,
          "relation": "父死子继",
          "tone": "mid",
          "epithet": "百日天子",
          "bio": "和帝少子，出生仅百余日即立为帝，邓太后临朝。在位八月而崩，年仅二岁，为两汉在位最短之君。",
          "events": [
            {
              "year": "公元106",
              "text": "生百日而即位，八月崩，安帝继立。"
            }
          ],
          "verdict": "未解襁褓即登大宝，其名虽存，其实无一政可述。"
        },
        {
          "idx": 5,
          "temple": "汉安帝",
          "name": "刘祜",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元106 — 公元125",
          "from": 106,
          "to": 125,
          "reignYears": 19,
          "posthumous": "孝安皇帝",
          "mausoleum": "恭陵",
          "parentLabel": "章帝之孙（清河王）",
          "parent": null,
          "relation": "过继入继",
          "tone": "mid",
          "epithet": "邓后临朝 · 羌乱烦兴",
          "bio": "章帝之孙，殇帝崩，邓太后迎立之，仍临朝称制十余年。邓后崩后亲政，宠信宦官与乳母，外戚阎氏复起，朝政日浊。西羌连年叛乱，耗资巨万，边患与内政交困。",
          "events": [
            {
              "year": "公元107",
              "text": "西羌大举反汉，羌乱自此连绵十余年。"
            },
            {
              "year": "公元125",
              "text": "阎后与宦官立北乡侯，安帝崩于南宫。"
            }
          ],
          "verdict": "母后称制之日尚称安辑，亲政之后中外俱扰，柔主而逢多事。"
        },
        {
          "idx": 6,
          "temple": "汉顺帝",
          "name": "刘保",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元125 — 公元144",
          "from": 125,
          "to": 144,
          "reignYears": 19,
          "posthumous": "孝顺皇帝",
          "mausoleum": "宪陵",
          "parentLabel": "安帝之子",
          "parent": null,
          "relation": "宦官拥立",
          "tone": "mid",
          "epithet": "梁氏外戚 · 张衡浑仪",
          "bio": "安帝之子，曾为太子被废，宦官孙程等十九人诛阎氏而迎立之，故宦官势益张。顺帝立梁妠为后，梁氏外戚渐专。期间张衡造浑天仪、候风地动仪，虞诩、张纲等尚称直言，国势勉强支撑。",
          "events": [
            {
              "year": "公元125",
              "text": "孙程等诛阎氏，迎立顺帝，宦官十九人皆封侯。"
            },
            {
              "year": "公元132",
              "text": "张衡造候风地动仪，测地震不爽。"
            }
          ],
          "verdict": "以宦官之力得国，遂不能制宦官；外戚继起，汉政遂入循环之弊。"
        },
        {
          "idx": 7,
          "temple": "汉冲帝",
          "name": "刘炳",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元144 — 公元145",
          "from": 144,
          "to": 145,
          "reignYears": 1,
          "posthumous": "孝冲皇帝",
          "mausoleum": "怀陵",
          "parentLabel": "顺帝之子",
          "parent": null,
          "relation": "父死子继",
          "tone": "mid",
          "epithet": "冲龄短祚",
          "bio": "顺帝之子，即位年仅二岁，梁太后临朝，兄梁冀专权。在位半年而崩。",
          "events": [
            {
              "year": "公元144",
              "text": "即位，梁太后临朝，梁冀秉政。"
            },
            {
              "year": "公元145",
              "text": "冲帝崩，梁冀立质帝。"
            }
          ],
          "verdict": "二岁而立、半载而殂，政出一门，与殇帝同其可怜。"
        },
        {
          "idx": 8,
          "temple": "汉质帝",
          "name": "刘缵",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元145 — 公元146",
          "from": 145,
          "to": 146,
          "reignYears": 1,
          "posthumous": "孝质皇帝",
          "mausoleum": "静陵",
          "parentLabel": "章帝玄孙（渤海王）",
          "parent": null,
          "relation": "外戚迎立",
          "tone": "mid",
          "epithet": "目梁冀为跋扈将军",
          "bio": "章帝玄孙，梁冀所立，年仅八岁。性聪慧，尝于朝会指梁冀曰「此跋扈将军也」，冀惧而毒杀之，年仅九岁。",
          "events": [
            {
              "year": "公元146",
              "text": "指斥梁冀为「跋扈将军」，旋被冀鸩杀。"
            }
          ],
          "verdict": "一语直而丧其生，童言最真，最见权臣之可畏。"
        },
        {
          "idx": 9,
          "temple": "汉桓帝",
          "name": "刘志",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元146 — 公元168",
          "from": 146,
          "to": 168,
          "reignYears": 22,
          "posthumous": "孝桓皇帝",
          "mausoleum": "宣陵",
          "parentLabel": "章帝曾孙（蠡吾侯）",
          "parent": null,
          "relation": "外戚迎立",
          "tone": "late",
          "epithet": "诛梁冀 · 党锢之祸",
          "bio": "章帝曾孙，梁冀所立。初政悉委梁冀，延熹二年与宦官单超等合谋诛冀，籍没其家，然政柄复归宦官，五侯并封。自是宦官专横，清流李膺、陈蕃等起而抗争，桓帝兴起「党锢之祸」，禁锢善类，士气大摧。",
          "events": [
            {
              "year": "公元159",
              "text": "与宦官单超等诛梁冀，外戚梁氏尽灭。"
            },
            {
              "year": "公元166",
              "text": "兴起第一次党锢之祸，李膺等二百余人被禁锢。"
            }
          ],
          "verdict": "借宦官以去外戚，复纵宦官以锢清流，东汉之祸，至此已成痼疾。"
        },
        {
          "idx": 10,
          "temple": "汉灵帝",
          "name": "刘宏",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元168 — 公元189",
          "from": 168,
          "to": 189,
          "reignYears": 21,
          "posthumous": "孝灵皇帝",
          "mausoleum": "文陵",
          "parentLabel": "章帝玄孙（解渎亭侯）",
          "parent": null,
          "relation": "外戚迎立",
          "tone": "late",
          "epithet": "卖官鬻爵 · 黄巾蜂起",
          "bio": "章帝玄孙，窦太后与外戚窦武迎立。窦武谋诛宦官失败，宦官曹节、张让等益专。灵帝耽于游乐，公开卖官鬻爵，西园置八校尉，天下吏治大坏。中平元年，张角以太平道起黄巾军，八州并起，州牧割据之局由此开端；又设鸿都门学、刊熹平石经，于文教亦有可述。",
          "events": [
            {
              "year": "公元168",
              "text": "窦武、陈蕃谋诛宦官，事败被杀，宦官尽掌朝政。"
            },
            {
              "year": "公元175",
              "text": "蔡邕等校定六经，刻「熹平石经」立于太学。"
            },
            {
              "year": "公元184",
              "text": "黄巾起义爆发，改元中平，天下大乱。"
            }
          ],
          "verdict": "以卖官敛财、以宦官为腹心，黄巾一炬，四百年汉室遂不可复收。"
        },
        {
          "idx": 11,
          "temple": "汉献帝",
          "name": "刘协",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元189 — 公元220",
          "from": 189,
          "to": 220,
          "reignYears": 31,
          "posthumous": "孝献皇帝",
          "mausoleum": "禅陵",
          "parentLabel": "灵帝之子",
          "parent": null,
          "relation": "权臣拥立",
          "tone": "late",
          "epithet": "挟天子以令诸侯 · 汉祚终",
          "bio": "灵帝之子，董卓废少帝而立之，年仅九岁。此后颠沛于董卓、李傕、郭汜之间，兴平二年东归洛阳，建安元年曹操迎都许昌，「挟天子以令诸侯」，政出一曹。虽尝密诏董承、衣带讨曹，终无力回天。延康元年，曹丕受禅，东汉亡，献帝废为山阳公，善终于家。",
          "events": [
            {
              "year": "公元196",
              "text": "曹操迎献帝都许，汉室名存实亡。"
            },
            {
              "year": "公元200",
              "text": "衣带诏事泄，董承等被诛，献帝益受制。"
            },
            {
              "year": "公元220",
              "text": "曹丕代汉建魏，献帝禅位，封山阳公，东汉亡。"
            }
          ],
          "verdict": "一生为强臣之傀儡，然能保全首领、以禅让终，较之亡国之君，已属幸事；汉之亡，非献帝之过，积弊至极而然。"
        }
      ]
    },
  };
})();
