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
      "genealogy": true,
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
          "parent": 0,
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
          "parent": 1,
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
          "parent": 1,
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
          "parent": 3,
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
          "parent": 4,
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
          "parent": 5,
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
          "parent": 6,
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
          "parent": 7,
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
          "parent": 8,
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
          "parent": 9,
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
          "parent": 9,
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
          "parent": 11,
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
          "parent": 10,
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
          "parent": 13,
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
          "parent": 14,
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
          "parent": 15,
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
      ],
      "extraEdges": []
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
      "genealogy": true,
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
          "parent": 0,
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
          "parent": 0,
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
          "parent": 0,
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
          "parent": 3,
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
          "parent": 3,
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
          "parent": 5,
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
          "parent": 5,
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
          "parent": 5,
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
          "parent": 8,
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
          "parent": 8,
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
          "parent": 8,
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
          "parent": 11,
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
          "parent": 12,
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
          "parent": 12,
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
          "parent": 13,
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
          "parent": 14,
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
          "parent": 15,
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
          "parent": 15,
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
          "parent": 15,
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
          "parent": 15,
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
          "parent": 20,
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
          "parent": 21,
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
          "parent": 21,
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
          "parent": 23,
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
          "parent": 23,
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
          "parent": 25,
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
          "parent": 26,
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
          "parent": 27,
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
          "parent": 28,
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
      ],
      "extraEdges": []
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
      "genealogy": true,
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
          "parent": 0,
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
          "parent": 1,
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
          "parent": 2,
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
          "parent": 3,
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
          "parent": 4,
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
          "parent": 5,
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
          "parent": 4,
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
          "parent": 6,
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
          "parent": 8,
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
          "parent": 9,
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
          "parent": 10,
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
      ],
      "extraEdges": []
    },
  'dongzhou': {
      "id": "dongzhou",
      "name": "东周",
      "fullName": "东周 · 春秋战国",
      "shortName": "周",
      "volume": "卷五",
      "brandTitle": "卷五 · 东周 · 春秋战国玉牒序",
      "verticalTitle": "東周玉牒",
      "seal": [
        "東周",
        "玉牒"
      ],
      "sealChar": "王",
      "stamp": "周",
      "rulerWord": "王",
      "titleLabel": "谥号 / 姓名",
      "eraLabel": "纪年",
      "span": [
        -770,
        -256
      ],
      "subtitle": "前七百七十年 — 前二百五十六年 · 二十王 · 五百一十五年",
      "source": "纪年参酌《史记·周本纪》《左传》《战国策》《资治通鉴》",
      "intro": "平王东迁，王室式微，春秋五霸迭兴，战国七雄兼并。二十王五百一十五年之间，齐桓晋文葵丘践土、楚庄问鼎、三家分晋、田氏代齐、商鞅变法、长平决战接踵而至，百家争鸣光耀千古。至赧王降秦，八百年周祀遂绝，三十五年后秦始皇一统天下。",
      "genTitle": "姬氏（东周）世系",
      "periods": [
        {
          "name": "春秋",
          "from": -770,
          "to": -476,
          "note": "王室东迁 · 五霸迭兴",
          "tone": "early"
        },
        {
          "name": "战国",
          "from": -475,
          "to": -256,
          "note": "七雄兼并 · 百家争鸣",
          "tone": "late"
        }
      ],
      "milestones": [
        {
          "year": -770,
          "title": "平王东迁",
          "desc": "平王东迁洛邑，东周始，王室衰微，诸侯坐大。",
          "idx": 0
        },
        {
          "year": -651,
          "title": "葵丘之盟",
          "desc": "齐桓公九合诸侯，一匡天下，首称霸主。",
          "idx": 4
        },
        {
          "year": -632,
          "title": "城濮之战",
          "desc": "晋文公败楚，践土会盟，继为霸主。",
          "idx": 5
        },
        {
          "year": -506,
          "title": "吴楚柏举",
          "desc": "吴军入楚都郢，楚庄、吴越相继称雄。",
          "idx": 10
        },
        {
          "year": -475,
          "title": "三家分晋之势",
          "desc": "韩赵魏瓜分晋国，战国七雄格局渐成。",
          "idx": 13
        },
        {
          "year": -356,
          "title": "商鞅变法",
          "desc": "秦孝公用商鞅变法，耕战强国，东出之基立。",
          "idx": 18
        },
        {
          "year": -260,
          "title": "长平之战",
          "desc": "秦破赵，坑降卒四十万，六国再无抗秦之力。",
          "idx": 20
        },
        {
          "year": -256,
          "title": "秦灭东周",
          "desc": "秦昭襄王灭东周，周室八百年宗祀遂绝；前221年秦始皇并六国。",
          "idx": 21
        }
      ],
      "emperors": [
        {
          "idx": 0,
          "temple": "周平王",
          "name": "姬宜臼",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前770 — 前718",
          "from": -770,
          "to": -718,
          "reignYears": 52,
          "posthumous": "平王",
          "mausoleum": "—",
          "parentLabel": "幽王之子",
          "parent": null,
          "relation": "东迁继统",
          "tone": "early",
          "epithet": "平王东迁 · 东周始",
          "bio": "幽王之子，犬戎破镐京后即位于洛邑，东周由此始。王室衰微，委政于郑、晋、秦、卫诸国，周天子仅存名义，诸侯争霸之端启。",
          "events": [
            {
              "year": "前770",
              "text": "东迁洛邑，改元，东周始。"
            },
            {
              "year": "前720",
              "text": "平王崩，桓王立。"
            }
          ],
          "verdict": "一迁而王纲解纽，东周五百年之积弱，自平王始。"
        },
        {
          "idx": 1,
          "temple": "周桓王",
          "name": "姬林",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前718 — 前694",
          "from": -718,
          "to": -694,
          "reignYears": 24,
          "posthumous": "桓王",
          "mausoleum": "—",
          "parentLabel": "平王之孙（桓王子）",
          "parent": 0,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "繻葛败绩 · 王威扫地",
          "bio": "平王之孙。即位后欲振王室，屡与郑庄公争政，前707年繻葛之战，王师败绩，桓王中箭，天子之威自此不复。",
          "events": [
            {
              "year": "前707",
              "text": "繻葛之战，郑败王师，桓王伤肩。"
            }
          ],
          "verdict": "欲以王师压诸侯而反受辱，周郑易位，霸政之时代至矣。"
        },
        {
          "idx": 2,
          "temple": "周庄王",
          "name": "姬佗",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前694 — 前678",
          "from": -694,
          "to": -678,
          "reignYears": 16,
          "posthumous": "庄王",
          "mausoleum": "—",
          "parentLabel": "桓王之子",
          "parent": 1,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "诸侯渐强",
          "bio": "桓王之子。在位间齐鲁宋卫交兵，王室不复干预，唯遣使册命而已。",
          "events": [
            {
              "year": "前696",
              "text": "即位，改元。"
            }
          ],
          "verdict": "承积弱之余，已无复振之力。"
        },
        {
          "idx": 3,
          "temple": "周僖王",
          "name": "姬胡齐",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前678 — 前673",
          "from": -678,
          "to": -673,
          "reignYears": 5,
          "posthumous": "僖王",
          "mausoleum": "—",
          "parentLabel": "庄王之子",
          "parent": 2,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "始命霸主",
          "bio": "庄王之子。齐桓公尊王攘夷，僖王遣使赐命，正式承认齐桓霸主之位。",
          "events": [
            {
              "year": "前681",
              "text": "命齐桓公为诸侯伯。"
            }
          ],
          "verdict": "以册命假霸者之名，王室遂为霸政之附庸。"
        },
        {
          "idx": 4,
          "temple": "周惠王",
          "name": "姬阆",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前673 — 前647",
          "from": -673,
          "to": -647,
          "reignYears": 26,
          "posthumous": "惠王",
          "mausoleum": "—",
          "parentLabel": "僖王之子",
          "parent": 3,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "子颓之乱",
          "bio": "僖王之子。初年王子颓作乱，惠王出奔温，赖郑、虢纳之复位。后宠惠后，欲废太子郑，埋下襄王之乱。",
          "events": [
            {
              "year": "前675",
              "text": "子颓之乱，王出奔。"
            },
            {
              "year": "前673",
              "text": "郑、虢纳王复位。"
            }
          ],
          "verdict": "内乱频仍，王室之尊愈薄。"
        },
        {
          "idx": 5,
          "temple": "周襄王",
          "name": "姬郑",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前647 — 前613",
          "from": -647,
          "to": -613,
          "reignYears": 34,
          "posthumous": "襄王",
          "mausoleum": "—",
          "parentLabel": "惠王之子",
          "parent": 4,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "城濮之盟 · 葵丘赐胙",
          "bio": "惠王之子。太子时得齐桓公、管仲拥立。即位后叔带（王子带）引狄人作乱，王出奔郑，赖晋文公纳之，城濮战后策命文公为霸主。",
          "events": [
            {
              "year": "前651",
              "text": "葵丘之盟，赐齐桓公胙。"
            },
            {
              "year": "前636",
              "text": "王子带之乱，王奔郑，晋文公勤王。"
            },
            {
              "year": "前632",
              "text": "策命晋文公为侯伯。"
            }
          ],
          "verdict": "两赖霸者而定其位，天子之命，遂成霸业之荣饰。"
        },
        {
          "idx": 6,
          "temple": "周顷王",
          "name": "姬壬臣",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前613 — 前607",
          "from": -613,
          "to": -607,
          "reignYears": 6,
          "posthumous": "顷王",
          "mausoleum": "—",
          "parentLabel": "襄王之子",
          "parent": 5,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "求赙葬父",
          "bio": "襄王之子。即位时贫不能葬父，遣使向鲁求赙（助葬之财），王室之窘迫可见。",
          "events": [
            {
              "year": "前618",
              "text": "使毛伯卫如鲁求赙。"
            }
          ],
          "verdict": "天子葬父而假贷于诸侯，周室之卑，至此极矣。"
        },
        {
          "idx": 7,
          "temple": "周匡王",
          "name": "姬班",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前607 — 前601",
          "from": -607,
          "to": -601,
          "reignYears": 6,
          "posthumous": "匡王",
          "mausoleum": "—",
          "parentLabel": "顷王之子",
          "parent": 6,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "短祚",
          "bio": "顷王之子，在位六年而崩，政无足纪。",
          "events": [
            {
              "year": "前612",
              "text": "即位。"
            }
          ],
          "verdict": "承贫弱之绪，无所作为。"
        },
        {
          "idx": 8,
          "temple": "周定王",
          "name": "姬瑜",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前601 — 前579",
          "from": -601,
          "to": -579,
          "reignYears": 22,
          "posthumous": "定王",
          "mausoleum": "—",
          "parentLabel": "顷王之子（匡王弟）",
          "parent": 6,
          "relation": "兄终弟及",
          "tone": "early",
          "epithet": "楚庄问鼎",
          "bio": "匡王之弟。在位时楚庄王北伐至洛，问九鼎之轻重，王使王孙满对以「在德不在鼎」，霸者觊觎王室之心已露。",
          "events": [
            {
              "year": "前606",
              "text": "楚庄王伐陆浑之戎，观兵周疆，问鼎轻重。"
            }
          ],
          "verdict": "「在德不在鼎」一语，延周祚数百年之名义。"
        },
        {
          "idx": 9,
          "temple": "周简王",
          "name": "姬夷",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前579 — 前564",
          "from": -579,
          "to": -564,
          "reignYears": 15,
          "posthumous": "简王",
          "mausoleum": "—",
          "parentLabel": "定王之子",
          "parent": 8,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "鄢陵之战",
          "bio": "定王之子。晋楚鄢陵之战，晋胜楚，中原霸业归晋；吴始通于晋，楚势稍抑。",
          "events": [
            {
              "year": "前575",
              "text": "晋楚鄢陵之战，晋败楚。"
            }
          ],
          "verdict": "霸者相争，王室坐观，唯余册命之职。"
        },
        {
          "idx": 10,
          "temple": "周灵王",
          "name": "姬泄心",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前564 — 前536",
          "from": -564,
          "to": -536,
          "reignYears": 28,
          "posthumous": "灵王",
          "mausoleum": "—",
          "parentLabel": "简王之子",
          "parent": 9,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "弭兵之会",
          "bio": "简王之子。在位间宋向戌倡「弭兵之会」，晋楚平分霸权，诸侯稍得休息；然王子晋（太子晋）早夭，王室后继乏人。",
          "events": [
            {
              "year": "前546",
              "text": "宋弭兵之会，晋楚盟于宋。"
            }
          ],
          "verdict": "弭兵息民，赖诸侯自谋，与王室无与。"
        },
        {
          "idx": 11,
          "temple": "周景王",
          "name": "姬贵",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前536 — 前510",
          "from": -536,
          "to": -510,
          "reignYears": 26,
          "posthumous": "景王",
          "mausoleum": "—",
          "parentLabel": "灵王之子",
          "parent": 10,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "铸大钱 · 王室内乱",
          "bio": "灵王之子。铸大钱、作无射钟，财用困竭。欲废长子猛而立宠子朝，未及而崩，遂启王子朝之乱，王室益衰。",
          "events": [
            {
              "year": "前524",
              "text": "铸大钱，民困。"
            },
            {
              "year": "前520",
              "text": "景王崩，诸子争立。"
            }
          ],
          "verdict": "一念废立，乱及数年，东周之政再不可收拾。"
        },
        {
          "idx": 12,
          "temple": "周敬王",
          "name": "姬匄",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前510 — 前464",
          "from": -510,
          "to": -464,
          "reignYears": 46,
          "posthumous": "敬王",
          "mausoleum": "—",
          "parentLabel": "景王之子（景王次子）",
          "parent": 11,
          "relation": "兄终弟及",
          "tone": "early",
          "epithet": "子朝之乱 · 吴入楚",
          "bio": "景王次子。王子朝之乱中，得晋、郑、卫诸侯助，逐子朝而即位，迁都于成周。其时吴伐楚入郢、越吴相争，春秋将尽，战国将兴。",
          "events": [
            {
              "year": "前516",
              "text": "诸侯助王逐王子朝，王入成周。"
            },
            {
              "year": "前506",
              "text": "吴军入楚都郢。"
            },
            {
              "year": "前476",
              "text": "敬王崩，春秋之世终。"
            }
          ],
          "verdict": "借晋力定内乱，守成周以延周祀，春秋之终主也。"
        },
        {
          "idx": 13,
          "temple": "周元王",
          "name": "姬仁",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前464 — 前457",
          "from": -464,
          "to": -457,
          "reignYears": 7,
          "posthumous": "元王",
          "mausoleum": "—",
          "parentLabel": "敬王之子",
          "parent": 12,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "战国肇端",
          "bio": "敬王之子。即位之岁（前475）史家多以为战国之始。越王勾践灭吴称霸，赐命于王，然天下大势已归七雄。",
          "events": [
            {
              "year": "前475",
              "text": "即位，史称战国始。"
            },
            {
              "year": "前473",
              "text": "越灭吴。"
            }
          ],
          "verdict": "承春秋之末、启战国之端，周室徒存名号。"
        },
        {
          "idx": 14,
          "temple": "周贞定王",
          "name": "姬介",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前457 — 前428",
          "from": -457,
          "to": -428,
          "reignYears": 29,
          "posthumous": "贞定王",
          "mausoleum": "—",
          "parentLabel": "元王之子",
          "parent": 13,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "三家分晋",
          "bio": "元王之子。在位间韩、赵、魏灭智伯，三分晋国，秦、齐、楚、燕并强，战国七雄之局成，王室已不能预闻天下事。",
          "events": [
            {
              "year": "前453",
              "text": "韩赵魏灭智伯，三分晋地。"
            }
          ],
          "verdict": "三家分晋，旧秩序尽裂，周天子之名益轻。"
        },
        {
          "idx": 15,
          "temple": "周威烈王",
          "name": "姬午",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前428 — 前403",
          "from": -428,
          "to": -403,
          "reignYears": 25,
          "posthumous": "威烈王",
          "mausoleum": "—",
          "parentLabel": "贞定王之子",
          "parent": 14,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "命三家为诸侯",
          "bio": "贞定王之子。前403年正式册命韩、赵、魏为诸侯，三家分晋始获周室承认，《资治通鉴》以此年为战国之始。",
          "events": [
            {
              "year": "前403",
              "text": "册命韩、赵、魏为诸侯，战国格局定。"
            }
          ],
          "verdict": "一纸册命，承认既成之实，司马光叹为「礼之失自此始」。"
        },
        {
          "idx": 16,
          "temple": "周安王",
          "name": "姬骄",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前403 — 前376",
          "from": -403,
          "to": -376,
          "reignYears": 27,
          "posthumous": "安王",
          "mausoleum": "—",
          "parentLabel": "威烈王之子",
          "parent": 15,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "田氏代齐",
          "bio": "威烈王之子。前386年册命田和为齐侯，姜姓齐国变为田氏，诸侯篡夺皆借周命以为重。",
          "events": [
            {
              "year": "前386",
              "text": "册命田和为齐侯，田氏代齐。"
            }
          ],
          "verdict": "周命不过为篡夺者饰词，然亦见周名义之尚存。"
        },
        {
          "idx": 17,
          "temple": "周显王",
          "name": "姬扁",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前376 — 前326",
          "from": -376,
          "to": -326,
          "reignYears": 50,
          "posthumous": "显王",
          "mausoleum": "—",
          "parentLabel": "安王之子",
          "parent": 16,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "商鞅变法 · 秦东出",
          "bio": "安王之子。在位最久，秦孝公用商鞅变法，夺回河西，迁都咸阳；齐威、宣与楚宣、威相继称雄，合纵连横之说起。",
          "events": [
            {
              "year": "前356",
              "text": "秦孝公用商鞅变法。"
            },
            {
              "year": "前350",
              "text": "秦迁都咸阳。"
            }
          ],
          "verdict": "秦之强自此基，周之亡亦自此迫。"
        },
        {
          "idx": 18,
          "temple": "周慎靓王",
          "name": "姬定",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前326 — 前320",
          "from": -326,
          "to": -320,
          "reignYears": 6,
          "posthumous": "慎靓王",
          "mausoleum": "—",
          "parentLabel": "显王之子",
          "parent": 17,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "秦并巴蜀",
          "bio": "显王之子。秦惠文王并巴蜀、败魏韩，苏秦合纵、张仪连横，天下争于秦。",
          "events": [
            {
              "year": "前316",
              "text": "秦灭巴蜀，益富强。"
            }
          ],
          "verdict": "短祚而秦势日逼，周室已悬于一线。"
        },
        {
          "idx": 19,
          "temple": "周赧王",
          "name": "姬延",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "前320 — 前256",
          "from": -320,
          "to": -256,
          "reignYears": 64,
          "posthumous": "赧王",
          "mausoleum": "—",
          "parentLabel": "慎靓王之子",
          "parent": 18,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "债台高筑 · 周亡",
          "bio": "慎靓王之子，东周末王。都王城（洛邑），周室已分裂为东周、西周两小邑，赧王徒拥虚号，尝欠债于民，避居「逃责台」。前256年秦昭襄王灭西周，赧王降，旋崩，周八百年宗祀遂绝；前221年秦始皇并六国。",
          "events": [
            {
              "year": "前256",
              "text": "秦灭西周，赧王出降，周亡。"
            },
            {
              "year": "前221",
              "text": "秦并六国，天下一统（后此三十五年）。"
            }
          ],
          "verdict": "以「债台」之窘终八百年之祀，天子之末，可慨也夫。"
        }
      ],
      "genealogy": true,
      "extraEdges": []
    },
  'qin': {
      "id": "qin",
      "name": "秦",
      "fullName": "大秦",
      "shortName": "秦",
      "volume": "卷六",
      "brandTitle": "卷六 · 大秦 · 玉牒序",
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
      "genealogy": true,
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
          "parent": 0,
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
          "parent": 0,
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
      ],
      "extraEdges": []
    },
  'xihan': {
      "id": "xihan",
      "name": "西汉",
      "fullName": "西汉",
      "shortName": "汉",
      "volume": "卷七",
      "brandTitle": "卷七 · 西汉 · 玉牒序",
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
      "genealogy": true,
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
          "parent": 0,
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
          "parent": 0,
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
          "parent": 3,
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
          "parent": 4,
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
          "parent": 5,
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
          "parent": 5,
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
          "parent": 7,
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
          "parent": 8,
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
          "parent": 8,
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
          "parent": 8,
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
          "parent": 7,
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
      ],
      "extraEdges": [
        {
          "from": 0,
          "to": 2,
          "kind": "side"
        }
      ]
    },
  'xin': {
      "id": "xin",
      "name": "新",
      "fullName": "新莽",
      "shortName": "新",
      "volume": "卷八",
      "brandTitle": "卷八 · 新莽 · 玉牒序",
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
      "volume": "卷九",
      "brandTitle": "卷九 · 东汉 · 玉牒序",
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
      "genealogy": true,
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
          "parent": 0,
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
          "parent": 1,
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
          "parent": 2,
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
          "parent": 3,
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
          "parent": 2,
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
          "parent": 5,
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
          "parent": 6,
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
          "parent": 2,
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
          "parent": 2,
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
          "parent": 2,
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
          "parent": 10,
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
      ],
      "extraEdges": []
    },
  'sanguo': {
      "id": "sanguo",
      "name": "三国",
      "fullName": "魏蜀吴",
      "shortName": "三国",
      "volume": "卷十",
      "brandTitle": "卷十 · 三国 · 玉牒序",
      "verticalTitle": "三國玉牒",
      "seal": [
        "三國",
        "玉牒"
      ],
      "sealChar": "帝",
      "stamp": "魏",
      "rulerWord": "主",
      "titleLabel": "庙号 / 姓名",
      "eraLabel": "年号",
      "span": [
        220,
        280
      ],
      "subtitle": "公元二百二十年 — 公元二百八十年 · 九主 · 六十一年",
      "source": "纪年参酌《三国志》《资治通鉴》",
      "intro": "赤壁一炬，天下三分：曹魏据中原，蜀汉守巴蜀，孙吴据江东。九主之间，有受禅、有托孤、有称帝、有出降；诸葛亮之忠、关羽之义、周瑜之才，皆在此六十年里光耀史册。终由司马氏灭蜀代魏、王濬楼船下益州，三国归晋。",
      "genTitle": "三國世系",
      "laneNames": [
        "魏",
        "蜀",
        "吴"
      ],
      "periods": [
        {
          "name": "魏",
          "from": 220,
          "to": 266,
          "note": "曹丕代汉 · 司马氏夺政",
          "tone": "early"
        },
        {
          "name": "蜀吴并立",
          "from": 221,
          "to": 280,
          "note": "昭烈兴蜀 · 孙吴据江东",
          "tone": "mid"
        }
      ],
      "milestones": [
        {
          "year": 220,
          "title": "曹丕代汉",
          "desc": "曹丕受禅称帝，国号魏，都洛阳，东汉亡。",
          "idx": 0
        },
        {
          "year": 221,
          "title": "昭烈称帝",
          "desc": "刘备即帝位于成都，国号汉，史称蜀汉。",
          "idx": 3
        },
        {
          "year": 222,
          "title": "孙吴建国",
          "desc": "孙权称吴王，后于229年称帝，都建业。",
          "idx": 6
        },
        {
          "year": 263,
          "title": "魏灭蜀",
          "desc": "钟会、邓艾伐蜀，后主出降，蜀汉亡。",
          "idx": 5
        },
        {
          "year": 266,
          "title": "司马炎代魏",
          "desc": "司马炎受禅建晋，魏亡。",
          "idx": 2
        },
        {
          "year": 280,
          "title": "晋灭吴",
          "desc": "王濬楼船下益州，孙皓出降，三国归晋。",
          "idx": 8
        }
      ],
      "emperors": [
        {
          "idx": 0,
          "temple": "魏文帝",
          "name": "曹丕",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元220 — 公元226",
          "from": 220,
          "to": 226,
          "reignYears": 6,
          "posthumous": "文皇帝",
          "mausoleum": "首阳陵",
          "parentLabel": "曹操之子",
          "parent": null,
          "relation": "受禅代汉",
          "tone": "early",
          "epithet": "受禅开魏 · 典论论文",
          "bio": "曹操次子。代汉称帝，都洛阳，行九品中正制以收士心，拒孙权、刘备，国势称强。雅好文学，《典论·论文》开文学批评之先。",
          "events": [
            {
              "year": "220",
              "text": "受汉禅，即皇帝位，改元黄初。"
            },
            {
              "year": "222",
              "text": "三路伐吴，为孙权所拒。"
            }
          ],
          "verdict": "以文章之笔运帝王之略，篡汉而能守成；然立嗣能制、待弟刻薄，魏祚亦由此浅。",
          "lane": 0
        },
        {
          "idx": 1,
          "temple": "魏明帝",
          "name": "曹叡",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元226 — 公元239",
          "from": 226,
          "to": 239,
          "reignYears": 13,
          "posthumous": "明皇帝",
          "mausoleum": "高平陵",
          "parentLabel": "曹丕之子",
          "parent": 0,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "整军经武 · 托孤失人",
          "bio": "曹丕之子。在位期间破蜀汉北伐、平辽东公孙渊、拒吴师，魏势最盛。然大兴土木、耽于享乐，临终托孤于司马懿、曹爽，遂启高平陵之变。",
          "events": [
            {
              "year": "228",
              "text": "诸葛亮第一次北伐，明帝亲征，街亭之败后蜀退。"
            },
            {
              "year": "238",
              "text": "司马懿平辽东，斩公孙渊。"
            },
            {
              "year": "239",
              "text": "托孤司马懿、曹爽，旋崩。"
            }
          ],
          "verdict": "才足守成而乏远虑，一念托孤，魏室遂入司马氏之手。",
          "lane": 0
        },
        {
          "idx": 2,
          "temple": "魏齐王",
          "name": "曹芳",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元239 — 公元254",
          "from": 239,
          "to": 254,
          "reignYears": 15,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "明帝养子",
          "parent": 1,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "高平陵之变 · 被废",
          "bio": "明帝养子，即位后曹爽、司马懿辅政。正始十年高平陵之变，司马懿诛曹爽，独揽大权，芳后为司马师所废。",
          "events": [
            {
              "year": "249",
              "text": "高平陵之变，司马懿诛曹爽，魏政归司马氏。"
            },
            {
              "year": "254",
              "text": "司马师废曹芳。"
            }
          ],
          "verdict": "魏室实权自此尽入司马氏，三国鼎立之局亦由是转。",
          "lane": 0
        },
        {
          "idx": 3,
          "temple": "魏高贵乡公",
          "name": "曹髦",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元254 — 公元260",
          "from": 254,
          "to": 260,
          "reignYears": 6,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "曹丕之孙（东海王霖子）",
          "parent": 0,
          "relation": "宗室入继",
          "tone": "early",
          "epithet": "讨司马昭 · 阙下殉难",
          "bio": "曹丕之孙，司马师废曹芳后立。甘露五年，愤司马昭专权，亲率宫人讨之，为贾充部下成济所弑于阙下，年仅二十。",
          "events": [
            {
              "year": "260",
              "text": "甘露五年，讨司马昭，被弑于阙下。"
            }
          ],
          "verdict": "「司马昭之心，路人所知也」，以少年之血争帝位之尊严，慷慨可敬。",
          "lane": 0
        },
        {
          "idx": 4,
          "temple": "魏元帝",
          "name": "曹奂",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元260 — 公元266",
          "from": 260,
          "to": 266,
          "reignYears": 6,
          "posthumous": "元皇帝",
          "mausoleum": "—",
          "parentLabel": "曹操之孙（燕王宇子）",
          "parent": 0,
          "relation": "权臣拥立",
          "tone": "early",
          "epithet": "傀儡末主 · 禅位于晋",
          "bio": "司马师、司马昭所立，政出一司马氏。甘露五年曹髦讨昭被弑，奂立而益无所预。咸熙二年，司马炎受禅，魏亡，封陈留王。",
          "events": [
            {
              "year": "260",
              "text": "曹髦讨司马昭，被弑于阙下，奂被立。"
            },
            {
              "year": "266",
              "text": "司马炎受禅，魏亡。"
            }
          ],
          "verdict": "名号仅存，禅代之际，与前代汉献帝同其无奈。",
          "lane": 0
        },
        {
          "idx": 5,
          "temple": "汉昭烈帝",
          "name": "刘备",
          "courtesy": "玄德",
          "era": "—",
          "eraSpan": "公元221 — 公元223",
          "from": 221,
          "to": 223,
          "reignYears": 2,
          "posthumous": "昭烈皇帝",
          "mausoleum": "惠陵",
          "parentLabel": "汉景帝后裔",
          "parent": null,
          "relation": "割据称帝",
          "tone": "early",
          "epithet": "仁德布于四海 · 兴复汉室",
          "bio": "字玄德，涿郡人，汉室宗亲。与关羽、张飞桃园结义，屡遭丧败而志不改。赤壁后取益州、汉中，221年即帝位于成都，国号汉。夷陵一战败于陆逊，次年崩于白帝城，托孤诸葛亮。",
          "events": [
            {
              "year": "221",
              "text": "即帝位于成都，改元章武。"
            },
            {
              "year": "222",
              "text": "夷陵之战大败于吴，退守白帝。"
            },
            {
              "year": "223",
              "text": "白帝城托孤于诸葛亮，崩。"
            }
          ],
          "verdict": "以仁信收人心，以坚韧立偏安；虽未能复汉，而君臣之义照耀千古。",
          "lane": 1
        },
        {
          "idx": 6,
          "temple": "汉后主",
          "name": "刘禅",
          "courtesy": "公嗣",
          "era": "—",
          "eraSpan": "公元223 — 公元263",
          "from": 223,
          "to": 263,
          "reignYears": 40,
          "posthumous": "安乐思公",
          "mausoleum": "—",
          "parentLabel": "刘备之子",
          "parent": 5,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "乐不思蜀 · 蜀汉终",
          "bio": "刘备之子，即位后委政诸葛亮，诸葛亮五次北伐，姜维继之。内政有费祎、董允辅佐，后宠黄皓，国政渐弛。263年魏军入蜀，出降，蜀汉亡，迁洛阳，有「乐不思蜀」之对。",
          "events": [
            {
              "year": "223",
              "text": "即位，诸葛亮辅政，开府治事。"
            },
            {
              "year": "234",
              "text": "诸葛亮卒于五丈原，北伐止。"
            },
            {
              "year": "263",
              "text": "邓艾偷渡阴平，后主出降，蜀亡。"
            }
          ],
          "verdict": "生于深宫、长于权臣之手，庸主而能全身，蜀汉之亡，势使之然。",
          "lane": 1
        },
        {
          "idx": 7,
          "temple": "吴大帝",
          "name": "孙权",
          "courtesy": "仲谋",
          "era": "—",
          "eraSpan": "公元222 — 公元252",
          "from": 222,
          "to": 252,
          "reignYears": 30,
          "posthumous": "大皇帝",
          "mausoleum": "蒋陵",
          "parentLabel": "孙坚之子（孙策之弟）",
          "parent": null,
          "relation": "承父兄之业",
          "tone": "early",
          "epithet": "据有江东 · 开发江南",
          "bio": "字仲谋，吴郡富春人。承父孙坚、兄孙策之基，据江东。赤壁联刘破曹，取荆州、夷陵胜蜀，229年称帝，都建业。设屯田、通南海、遣卫温至夷洲，江南开发自此大进。然晚年二宫之争、滥杀大臣，吴政渐衰。",
          "events": [
            {
              "year": "208",
              "text": "赤壁之战，联刘备破曹操。"
            },
            {
              "year": "229",
              "text": "称帝，国号吴，改元黄龙。"
            },
            {
              "year": "230",
              "text": "遣卫温、诸葛直率船队至夷洲（今台湾）。"
            }
          ],
          "verdict": "守江东而能开海疆，用人不拘一格；晚岁猜忌，遗祸身后。",
          "lane": 2
        },
        {
          "idx": 8,
          "temple": "吴会稽王",
          "name": "孙亮",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元252 — 公元258",
          "from": 252,
          "to": 258,
          "reignYears": 6,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "孙权少子",
          "parent": 7,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "幼主被废",
          "bio": "孙权少子，即位年仅十岁，诸葛恪辅政。恪专擅被诛，孙綝继掌大权，亮谋诛綝，事泄被废为会稽王。",
          "events": [
            {
              "year": "252",
              "text": "即位，诸葛恪辅政。"
            },
            {
              "year": "258",
              "text": "谋诛孙綝失败，被废。"
            }
          ],
          "verdict": "幼而欲自振，卒困于权臣，吴室之乱已深。",
          "lane": 2
        },
        {
          "idx": 9,
          "temple": "吴景帝",
          "name": "孙休",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元258 — 公元264",
          "from": 258,
          "to": 264,
          "reignYears": 6,
          "posthumous": "景皇帝",
          "mausoleum": "定陵",
          "parentLabel": "孙权之子",
          "parent": 7,
          "relation": "权臣拥立",
          "tone": "early",
          "epithet": "诛綝稍振",
          "bio": "孙权第六子，孙綝废孙亮而立之。即位后设计与大将军丁奉诛孙綝，稍收权柄，兴学立郡，未及大有作为而崩。",
          "events": [
            {
              "year": "258",
              "text": "与丁奉谋诛孙綝，夺回政权。"
            },
            {
              "year": "261",
              "text": "立国学，设新都等郡。"
            }
          ],
          "verdict": "能除权臣而不能固国本，吴之衰，非一人可挽。",
          "lane": 2
        },
        {
          "idx": 10,
          "temple": "吴末帝",
          "name": "孙皓",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元264 — 公元280",
          "from": 264,
          "to": 280,
          "reignYears": 16,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "孙权之孙（孙和子）",
          "parent": 7,
          "relation": "兄终弟及",
          "tone": "early",
          "epithet": "残暴亡吴",
          "bio": "孙权之孙，孙休崩，群臣迎立之。初尚宽仁，既而猜忌暴虐，剥皮凿眼、大兴宫室，役使万民，晋师压境而犹自若。天纪四年，王濬楼船入石头，皓肉袒面缚出降，吴亡，三国归晋。",
          "events": [
            {
              "year": "266",
              "text": "迁都武昌，苛役繁重，民怨沸腾。"
            },
            {
              "year": "280",
              "text": "晋军破建业，孙皓出降，吴亡。"
            }
          ],
          "verdict": "以昏暴失江东百年之业，吴之亡，亡于皓之虐。",
          "lane": 2
        }
      ],
      "genealogy": true,
      "extraEdges": []
    },
  'xijin': {
      "id": "xijin",
      "name": "西晋",
      "fullName": "西晋",
      "shortName": "晋",
      "volume": "卷十一",
      "brandTitle": "卷十一 · 西晋 · 玉牒序",
      "verticalTitle": "西晉玉牒",
      "seal": [
        "西晉",
        "玉牒"
      ],
      "sealChar": "帝",
      "stamp": "晋",
      "rulerWord": "帝",
      "titleLabel": "庙号 / 姓名",
      "eraLabel": "年号",
      "span": [
        266,
        316
      ],
      "subtitle": "公元二百六十六年 — 公元三百一十六年 · 四帝 · 国祚五十年",
      "source": "纪年参酌《晋书》《资治通鉴》",
      "intro": "司马炎代魏平吴，一统天下，太康之治号称富庶。然分封宗王、立储失人，惠帝一朝八王构兵十六年，五胡乘衅，永嘉之乱破洛阳，长安继陷。四帝五十年，由极盛骤坠，开启近三百年南北分裂之局。",
      "genTitle": "司馬氏世系",
      "periods": [
        {
          "name": "太康一统",
          "from": 266,
          "to": 290,
          "note": "代魏灭吴 · 太康之治",
          "tone": "early"
        },
        {
          "name": "八王之乱",
          "from": 290,
          "to": 316,
          "note": "宗王相攻 · 永嘉南渡",
          "tone": "late"
        }
      ],
      "milestones": [
        {
          "year": 266,
          "title": "司马炎代魏",
          "desc": "司马炎受禅建晋，都洛阳。",
          "idx": 0
        },
        {
          "year": 280,
          "title": "平吴一统",
          "desc": "灭吴，天下复归一统，改元太康。",
          "idx": 0
        },
        {
          "year": 291,
          "title": "八王之乱",
          "desc": "惠帝即位，宗王争权，兵祸连绵十六年。",
          "idx": 1
        },
        {
          "year": 311,
          "title": "永嘉之乱",
          "desc": "刘曜、王弥破洛阳，怀帝被俘，中原板荡。",
          "idx": 2
        },
        {
          "year": 316,
          "title": "长安失守",
          "desc": "刘曜陷长安，愍帝出降，西晋亡。",
          "idx": 3
        }
      ],
      "emperors": [
        {
          "idx": 0,
          "temple": "晋武帝",
          "name": "司马炎",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元266 — 公元290",
          "from": 266,
          "to": 290,
          "reignYears": 24,
          "posthumous": "武皇帝",
          "mausoleum": "峻阳陵",
          "parentLabel": "司马昭之子",
          "parent": null,
          "relation": "受禅代魏",
          "tone": "early",
          "epithet": "平吴一统 · 太康之治",
          "bio": "司马懿之孙、司马昭之子。代魏建晋，280年灭吴，结束三国分裂。行占田制、课田制，劝农桑、轻徭赋，太康年间户口殷富。然大封宗室诸王、奢侈怠政，又立痴儿惠帝，乱源已伏。",
          "events": [
            {
              "year": "266",
              "text": "受禅即帝位，国号晋，都洛阳。"
            },
            {
              "year": "280",
              "text": "灭吴，一统天下，改元太康。"
            }
          ],
          "verdict": "结束六十年分裂，功在混一；而分封诸王、传位非人，遂酿永嘉之祸。"
        },
        {
          "idx": 1,
          "temple": "晋惠帝",
          "name": "司马衷",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元290 — 公元307",
          "from": 290,
          "to": 307,
          "reignYears": 17,
          "posthumous": "惠皇帝",
          "mausoleum": "太阳陵",
          "parentLabel": "武帝之子",
          "parent": 0,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "何不食肉糜 · 八王之乱",
          "bio": "武帝次子，性痴愚，闻民饥无饭，曰「何不食肉糜」。即位后贾后专权，宗王赵王伦、齐王冏、成都王颖等相继举兵，八王之乱首尾十六年，中原糜烂，匈奴刘渊乘势起兵。",
          "events": [
            {
              "year": "291",
              "text": "贾后诛杨骏，八王之乱起。"
            },
            {
              "year": "304",
              "text": "刘渊称汉王，五胡乱华始。"
            },
            {
              "year": "307",
              "text": "惠帝崩（或谓被毒），怀帝立。"
            }
          ],
          "verdict": "帝之愚不足责，可责者，武帝之立储与诸王之拥兵。"
        },
        {
          "idx": 2,
          "temple": "晋怀帝",
          "name": "司马炽",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元307 — 公元312",
          "from": 307,
          "to": 312,
          "reignYears": 5,
          "posthumous": "怀皇帝",
          "mausoleum": "—",
          "parentLabel": "武帝之子（惠帝弟）",
          "parent": 0,
          "relation": "兄终弟及",
          "tone": "late",
          "epithet": "永嘉之祸",
          "bio": "武帝第二十五子，惠帝崩后立。时八王之余波未平，汉赵刘渊、石勒并起。永嘉五年，刘曜攻破洛阳，怀帝被俘，百姓死者三万余人，史称「永嘉之乱」。后为刘聪所鸩。",
          "events": [
            {
              "year": "311",
              "text": "永嘉五年，洛阳陷，怀帝被俘。"
            },
            {
              "year": "313",
              "text": "遇害于平阳。"
            }
          ],
          "verdict": "逢百六之会，以孱弱承崩解之局，身罹国破之痛。"
        },
        {
          "idx": 3,
          "temple": "晋愍帝",
          "name": "司马邺",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元312 — 公元316",
          "from": 312,
          "to": 316,
          "reignYears": 4,
          "posthumous": "愍皇帝",
          "mausoleum": "—",
          "parentLabel": "武帝之孙（秦王柬子）",
          "parent": 0,
          "relation": "侄辈继立",
          "tone": "late",
          "epithet": "长安孤守 · 西晋亡",
          "bio": "武帝之孙，怀帝被俘后于长安即位。时中原尽失，长安残破，苟延残喘。建兴四年，刘曜围长安，愍帝肉袒舆榇出降，西晋亡，次年遇害。",
          "events": [
            {
              "year": "313",
              "text": "即位于长安，改元建兴。"
            },
            {
              "year": "316",
              "text": "刘曜陷长安，出降，西晋亡。"
            }
          ],
          "verdict": "以孤城系一线之祀，降而不屈，西晋之终，最是凄凉。"
        }
      ],
      "genealogy": true,
      "extraEdges": []
    },
  'dongjin': {
      "id": "dongjin",
      "name": "东晋十六国",
      "fullName": "东晋 · 十六国",
      "shortName": "东晋",
      "volume": "卷十二",
      "brandTitle": "卷十二 · 东晋十六国 · 玉牒序",
      "verticalTitle": "東晉玉牒",
      "seal": [
        "東晉",
        "玉牒"
      ],
      "sealChar": "帝",
      "stamp": "晋",
      "rulerWord": "帝",
      "titleLabel": "庙号 / 姓名",
      "eraLabel": "年号",
      "span": [
        317,
        420
      ],
      "subtitle": "公元三百一十七年 — 公元四百二十年 · 十一帝 · 一百零四年",
      "source": "纪年参酌《晋书》《十六国春秋》《资治通鉴》",
      "intro": "衣冠南渡，司马睿立国建康，王导、谢安相继柄政，淝水一役却苻坚百万之众，保江南衣冠文物。北方则五胡迭兴、十六国更替，与东晋南北对峙百余年。此卷以东晋十一帝为序，北方诸国并见纪年大事与统绪图。",
      "genTitle": "東晉世系",
      "periods": [
        {
          "name": "衣冠南渡",
          "from": 317,
          "to": 383,
          "note": "元帝立国 · 王导辅政",
          "tone": "early"
        },
        {
          "name": "淝水之后",
          "from": 383,
          "to": 420,
          "note": "谢安却秦 · 桓玄篡立",
          "tone": "late"
        }
      ],
      "milestones": [
        {
          "year": 317,
          "title": "元帝南渡",
          "desc": "司马睿即晋王位于建康，次年称帝，东晋始。",
          "idx": 0
        },
        {
          "year": 353,
          "title": "兰亭修禊",
          "desc": "王羲之书《兰亭集序》，书法绝唱。",
          "idx": 1
        },
        {
          "year": 383,
          "title": "淝水之战",
          "desc": "谢玄以八万破苻坚八十余万，前秦瓦解，南北遂定。",
          "idx": 4
        },
        {
          "year": 403,
          "title": "桓玄篡晋",
          "desc": "桓玄废安帝自立，旋为刘裕所灭，安帝复位。",
          "idx": 7
        },
        {
          "year": 420,
          "title": "刘裕代晋",
          "desc": "刘裕受禅建宋，东晋亡。",
          "idx": 9
        }
      ],
      "emperors": [
        {
          "idx": 0,
          "temple": "晋元帝",
          "name": "司马睿",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元317 — 公元323",
          "from": 317,
          "to": 323,
          "reignYears": 6,
          "posthumous": "元皇帝",
          "mausoleum": "建平陵",
          "parentLabel": "司马懿曾孙（琅邪王伷子）",
          "parent": null,
          "relation": "南渡立国",
          "tone": "early",
          "epithet": "衣冠南渡 · 王与马共天下",
          "bio": "司马懿曾孙，初封琅邪王，镇建康。永嘉之乱后南渡，得王导、王敦兄弟拥立，317年称晋王，次年即帝位，都建康。倚仗琅邪王氏，时称「王与马，共天下」，东晋之基由此立。",
          "events": [
            {
              "year": "317",
              "text": "即晋王位于建康，改元建武。"
            },
            {
              "year": "318",
              "text": "称帝，改元太兴。"
            }
          ],
          "verdict": "以宗室疏属南渡而能立国，赖王导之调和；然门阀势成，皇权终不振。"
        },
        {
          "idx": 1,
          "temple": "晋明帝",
          "name": "司马绍",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元323 — 公元326",
          "from": 323,
          "to": 326,
          "reignYears": 3,
          "posthumous": "明皇帝",
          "mausoleum": "武平陵",
          "parentLabel": "元帝之子",
          "parent": 0,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "平王敦之乱",
          "bio": "元帝长子，性聪察。即位后王敦举兵逼建康，明帝亲率禁军讨平之，稍振皇权。在位三年而崩。",
          "events": [
            {
              "year": "324",
              "text": "王敦之乱平，东晋粗安。"
            }
          ],
          "verdict": "以短祚而能平跋扈之臣，明断可称。"
        },
        {
          "idx": 2,
          "temple": "晋成帝",
          "name": "司马衍",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元326 — 公元343",
          "from": 326,
          "to": 343,
          "reignYears": 17,
          "posthumous": "成皇帝",
          "mausoleum": "沙阳陵",
          "parentLabel": "明帝之子",
          "parent": 1,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "庾亮辅政 · 苏峻之乱",
          "bio": "明帝之子，即位年仅五岁，庾太后临朝，庾亮辅政。亮征苏峻入朝，激成苏峻之乱，建康被攻破，赖温峤、陶侃讨平。成帝亲政后庞信王导，国势粗安。",
          "events": [
            {
              "year": "327",
              "text": "苏峻、祖约起兵，建康陷。"
            },
            {
              "year": "329",
              "text": "温峤、陶侃平苏峻之乱。"
            }
          ],
          "verdict": "幼主值多难，赖贤臣戡乱，东晋得不坠。"
        },
        {
          "idx": 3,
          "temple": "晋康帝",
          "name": "司马岳",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元343 — 公元345",
          "from": 343,
          "to": 345,
          "reignYears": 2,
          "posthumous": "康皇帝",
          "mausoleum": "崇平陵",
          "parentLabel": "明帝之子（成帝弟）",
          "parent": 1,
          "relation": "兄终弟及",
          "tone": "early",
          "epithet": "短祚",
          "bio": "明帝之子，成帝之弟，兄终弟及。在位二年而崩，政无大更。",
          "events": [
            {
              "year": "343",
              "text": "即位，改元建元。"
            }
          ],
          "verdict": "承平短祚，无可述者。"
        },
        {
          "idx": 4,
          "temple": "晋穆帝",
          "name": "司马聃",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元345 — 公元362",
          "from": 345,
          "to": 362,
          "reignYears": 17,
          "posthumous": "穆皇帝",
          "mausoleum": "永平陵",
          "parentLabel": "康帝之子",
          "parent": 3,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "桓温北伐 · 兰亭雅集",
          "bio": "康帝之子，即位年仅二岁，褚太后临朝。会稽王司马昱辅政，桓温都督荆梁，三次北伐，灭成汉、复洛阳、败前秦，然志在邀名，终未竟功。永和九年王羲之等修禊兰亭，为一代文事之盛。",
          "events": [
            {
              "year": "347",
              "text": "桓温灭成汉，复益州。"
            },
            {
              "year": "353",
              "text": "王羲之书《兰亭集序》。"
            },
            {
              "year": "356",
              "text": "桓温收复洛阳。"
            }
          ],
          "verdict": "永和之世，文物风流最盛；而桓温坐大，亦伏篡夺之渐。"
        },
        {
          "idx": 5,
          "temple": "晋哀帝",
          "name": "司马丕",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元362 — 公元366",
          "from": 362,
          "to": 366,
          "reignYears": 4,
          "posthumous": "哀皇帝",
          "mausoleum": "安平陵",
          "parentLabel": "成帝之子",
          "parent": 2,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "服丹早夭",
          "bio": "成帝之子，穆帝无子而立。好服食丹药，中毒病笃，在位四年而崩。",
          "events": [
            {
              "year": "361",
              "text": "即位，改元隆和。"
            },
            {
              "year": "365",
              "text": "服丹药中毒崩。"
            }
          ],
          "verdict": "以方术戕身，无政可纪。"
        },
        {
          "idx": 6,
          "temple": "晋海西公",
          "name": "司马奕",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元366 — 公元372",
          "from": 366,
          "to": 372,
          "reignYears": 6,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "成帝之子（哀帝弟）",
          "parent": 2,
          "relation": "兄终弟及",
          "tone": "early",
          "epithet": "被废于桓温",
          "bio": "成帝之子，哀帝之弟。桓温欲立威，诬其有疾无子、私通嬖妾，废为东海王，后降海西公，幽居吴县而终。",
          "events": [
            {
              "year": "371",
              "text": "桓温废帝，改立会稽王昱。"
            }
          ],
          "verdict": "无过而被废，权臣之世，帝位如置棋。"
        },
        {
          "idx": 7,
          "temple": "晋简文帝",
          "name": "司马昱",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元372 — 公元373",
          "from": 372,
          "to": 373,
          "reignYears": 1,
          "posthumous": "简文皇帝",
          "mausoleum": "高平陵",
          "parentLabel": "元帝之子（会稽王）",
          "parent": 0,
          "relation": "权臣拥立",
          "tone": "early",
          "epithet": "清谈诸葛亮 · 傀儡二年",
          "bio": "元帝幼子，封会稽王，雅好清谈，为桓温所立。在位仅八月，政事一决于温，忧惧而崩。",
          "events": [
            {
              "year": "371",
              "text": "桓温立为帝，改元咸安。"
            }
          ],
          "verdict": "以清谈名士践阼，不能制权臣，亦其时势使然。"
        },
        {
          "idx": 8,
          "temple": "晋孝武帝",
          "name": "司马曜",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元373 — 公元396",
          "from": 373,
          "to": 396,
          "reignYears": 23,
          "posthumous": "孝武皇帝",
          "mausoleum": "隆平陵",
          "parentLabel": "简文帝之子",
          "parent": 7,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "淝水之战 · 酒色亡身",
          "bio": "简文帝之子，即位年仅十岁，谢安辅政。太元八年，前秦苻坚大举南下，谢玄、谢石以八万破之于淝水，保江南半壁。帝亲政后委政司马道子，耽于酒色，晚年因戏言为张贵人弑于内殿。",
          "events": [
            {
              "year": "383",
              "text": "淝水之战，大破前秦，天下遂分南北。"
            },
            {
              "year": "396",
              "text": "为张贵人所弑。"
            }
          ],
          "verdict": "淝水一捷，功在社稷；晚节荒淫，祸起萧墙。"
        },
        {
          "idx": 9,
          "temple": "晋安帝",
          "name": "司马德宗",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元396 — 公元418",
          "from": 396,
          "to": 418,
          "reignYears": 22,
          "posthumous": "安皇帝",
          "mausoleum": "休平陵",
          "parentLabel": "孝武帝之子",
          "parent": 8,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "桓玄之乱 · 刘裕兴",
          "bio": "孝武帝长子，性愚痴，不辨寒暑。桓玄举兵入建康，废而自立，旋为刘裕所诛，帝复位。刘裕平孙恩、卢循，北伐灭南燕、后秦，权势日隆。义熙十四年，刘裕使人弑帝于江陵。",
          "events": [
            {
              "year": "403",
              "text": "桓玄篡位，帝被废。"
            },
            {
              "year": "404",
              "text": "刘裕诛桓玄，帝复位。"
            },
            {
              "year": "418",
              "text": "刘裕弑帝于江陵。"
            }
          ],
          "verdict": "愚暗之主，历桓玄、孙恩、刘裕之变，东晋之亡已在掌握。"
        },
        {
          "idx": 10,
          "temple": "晋恭帝",
          "name": "司马德文",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元418 — 公元420",
          "from": 418,
          "to": 420,
          "reignYears": 2,
          "posthumous": "恭皇帝",
          "mausoleum": "冲平陵",
          "parentLabel": "孝武帝之子（安帝弟）",
          "parent": 8,
          "relation": "兄终弟及",
          "tone": "late",
          "epithet": "禅位于宋",
          "bio": "孝武帝次子，安帝之弟。刘裕弑安帝后立之，实为傀儡。元熙二年，刘裕受禅建宋，帝出降，旋被弑。东晋亡，凡十一帝一百零四年。",
          "events": [
            {
              "year": "420",
              "text": "禅位于刘裕，东晋亡。"
            }
          ],
          "verdict": "以禅让终，而仍不免于弑，南北朝之世，禅代每带血腥。"
        }
      ],
      "genealogy": true,
      "extraEdges": []
    },
  'nanbeichao': {
      "id": "nanbeichao",
      "name": "南北朝",
      "fullName": "南朝 · 北朝",
      "shortName": "南北朝",
      "volume": "卷十三",
      "brandTitle": "卷十三 · 南北朝 · 玉牒序",
      "verticalTitle": "南北朝玉牒",
      "seal": [
        "南北",
        "玉牒"
      ],
      "sealChar": "帝",
      "stamp": "南北",
      "rulerWord": "帝",
      "titleLabel": "庙号 / 姓名",
      "eraLabel": "年号",
      "span": [
        386,
        589
      ],
      "subtitle": "公元三百八十六年 — 公元五百八十九年 · 十六主 · 南北对峙二百余年",
      "source": "纪年参酌《宋书》《南齐书》《梁书》《陈书》《魏书》《北齐书》《周书》",
      "intro": "自刘裕代晋，至隋军平陈，南北对峙一百七十年。南朝宋、齐、梁、陈递嬗，元嘉之治、梁武文物辉映江左；北朝北魏统一北方，孝文帝迁洛汉化，民族交融，复分东西魏、北齐北周，终由北周外戚杨氏一统。此卷择两朝关键之主十六位，按年代为序，以见南北兴替之大势。",
      "genTitle": "南北朝世系",
      "laneNames": [
        "南朝",
        "北朝"
      ],
      "periods": [
        {
          "name": "南朝宋齐",
          "from": 420,
          "to": 502,
          "note": "刘宋元嘉 · 萧齐短祚",
          "tone": "early"
        },
        {
          "name": "梁陈与北朝",
          "from": 502,
          "to": 589,
          "note": "梁武佞佛 · 北魏汉化 · 隋平陈",
          "tone": "late"
        }
      ],
      "milestones": [
        {
          "year": 420,
          "title": "刘裕代晋",
          "desc": "刘裕受禅建宋，南朝始。",
          "idx": 0
        },
        {
          "year": 439,
          "title": "北魏统一北方",
          "desc": "太武帝拓跋焘灭北凉，北朝始，南北对峙成形。",
          "idx": 11
        },
        {
          "year": 450,
          "title": "元嘉北伐",
          "desc": "宋文帝北伐失利，北魏饮马长江，南北强弱逆转。",
          "idx": 1
        },
        {
          "year": 494,
          "title": "孝文帝迁洛",
          "desc": "北魏孝文帝迁都洛阳，改汉姓、穿汉服、通婚姻，民族大融。",
          "idx": 12
        },
        {
          "year": 548,
          "title": "侯景之乱",
          "desc": "侯景叛梁，破建康，梁武帝饿死，江南残破。",
          "idx": 5
        },
        {
          "year": 577,
          "title": "北周灭北齐",
          "desc": "周武帝宇文邕灭北齐，北方复归一。",
          "idx": 14
        },
        {
          "year": 589,
          "title": "隋灭陈",
          "desc": "隋军渡江破建康，陈后主被俘，南北朝终。",
          "idx": 9
        }
      ],
      "emperors": [
        {
          "idx": 0,
          "temple": "宋武帝",
          "name": "刘裕",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元420 — 公元422",
          "from": 420,
          "to": 422,
          "reignYears": 2,
          "posthumous": "武皇帝",
          "mausoleum": "初宁陵",
          "parentLabel": "刘翘之子",
          "parent": null,
          "relation": "受禅代晋",
          "tone": "early",
          "epithet": "金戈铁马 · 气吞万里",
          "bio": "字德舆，彭城人。起于寒微，平孙恩、桓玄，北伐灭南燕、后秦，420年代晋建宋，都建康。在位三年，节俭勤政，为南朝开国之雄。",
          "events": [
            {
              "year": "420",
              "text": "受禅称帝，国号宋，改元永初。"
            }
          ],
          "verdict": "以武功定鼎，南朝诸帝之雄，无出其右。",
          "lane": 0
        },
        {
          "idx": 1,
          "temple": "宋文帝",
          "name": "刘义隆",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元424 — 公元453",
          "from": 424,
          "to": 453,
          "reignYears": 29,
          "posthumous": "文皇帝",
          "mausoleum": "长宁陵",
          "parentLabel": "武帝之子",
          "parent": 0,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "元嘉之治 · 北伐失机",
          "bio": "武帝第三子。承父基业，劝农兴学、轻徭薄赋，元嘉年间江南殷富，史称「元嘉之治」。然三次北伐皆败，魏师南至瓜步，国力大损，终为太子刘劭所弑。",
          "events": [
            {
              "year": "424",
              "text": "即位，改元元嘉，修文德。"
            },
            {
              "year": "450",
              "text": "北伐失利，北魏饮马长江。"
            },
            {
              "year": "453",
              "text": "为太子刘劭所弑。"
            }
          ],
          "verdict": "文治足称，武略不济；元嘉之盛与北伐之败，皆在一朝。",
          "lane": 0
        },
        {
          "idx": 2,
          "temple": "宋孝武帝",
          "name": "刘骏",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元453 — 公元464",
          "from": 453,
          "to": 464,
          "reignYears": 11,
          "posthumous": "孝武皇帝",
          "mausoleum": "景宁陵",
          "parentLabel": "文帝之子",
          "parent": 1,
          "relation": "弑兄自立",
          "tone": "early",
          "epithet": "大明更制 · 荒纵",
          "bio": "文帝第三子，讨弑父之兄刘劭而立。在位初整饬吏治、裁并州郡，后渐荒淫猜忌，滥杀宗室，宋室自此多内乱。",
          "events": [
            {
              "year": "453",
              "text": "讨刘劭，即帝位。"
            },
            {
              "year": "456",
              "text": "改元大明，裁并州郡。"
            }
          ],
          "verdict": "以讨逆得国，卒以猜忌启祸，宋政由是日乖。",
          "lane": 0
        },
        {
          "idx": 3,
          "temple": "宋顺帝",
          "name": "刘準",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元477 — 公元479",
          "from": 477,
          "to": 479,
          "reignYears": 2,
          "posthumous": "顺皇帝",
          "mausoleum": "—",
          "parentLabel": "孝武帝之子",
          "parent": 2,
          "relation": "权臣拥立",
          "tone": "early",
          "epithet": "禅位于齐",
          "bio": "宋末帝，萧道成所立，政出一萧。升明三年，萧道成受禅建齐，宋亡，顺帝被弑。",
          "events": [
            {
              "year": "479",
              "text": "禅位于萧道成，宋亡。"
            }
          ],
          "verdict": "刘宋六十年，终于权臣之手，与前代同辙。",
          "lane": 0
        },
        {
          "idx": 4,
          "temple": "齐高帝",
          "name": "萧道成",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元479 — 公元482",
          "from": 479,
          "to": 482,
          "reignYears": 3,
          "posthumous": "高皇帝",
          "mausoleum": "泰安陵",
          "parentLabel": "萧承之之子",
          "parent": null,
          "relation": "受禅代宋",
          "tone": "early",
          "epithet": "清俭立齐",
          "bio": "字绍伯，兰陵人。以军功掌禁旅，代宋建齐，都建康。性清俭，罢苛敛、修礼乐，惜在位仅四年。",
          "events": [
            {
              "year": "479",
              "text": "受禅称帝，国号齐，改元建元。"
            }
          ],
          "verdict": "以武臣革命而能尚俭，惜国祚最短，仅二十三年。",
          "lane": 0
        },
        {
          "idx": 5,
          "temple": "梁武帝",
          "name": "萧衍",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元502 — 公元549",
          "from": 502,
          "to": 549,
          "reignYears": 47,
          "posthumous": "武皇帝",
          "mausoleum": "修陵",
          "parentLabel": "萧顺之之子",
          "parent": null,
          "relation": "受禅代齐",
          "tone": "late",
          "epithet": "佞佛舍身 · 侯景之乱",
          "bio": "字叔达，兰陵人，齐之宗室。代齐建梁，在位四十八年，兴学校、定礼乐、劝农桑，江南文物极盛。晚年笃信佛法，四次舍身同泰寺，怠于政事。太清二年侯景叛，破建康，帝被围饿死，梁室遂残。",
          "events": [
            {
              "year": "502",
              "text": "受禅称帝，国号梁，改元天监。"
            },
            {
              "year": "527",
              "text": "首次舍身同泰寺，群臣以钱赎还。"
            },
            {
              "year": "548",
              "text": "侯景之乱起，建康陷，次年饿死。"
            }
          ],
          "verdict": "文治之盛冠于南朝，而晚岁佞佛召祸，身死国残，可为永鉴。",
          "lane": 0
        },
        {
          "idx": 6,
          "temple": "梁元帝",
          "name": "萧绎",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元552 — 公元554",
          "from": 552,
          "to": 554,
          "reignYears": 2,
          "posthumous": "元皇帝",
          "mausoleum": "—",
          "parentLabel": "梁武帝之子",
          "parent": 5,
          "relation": "承父之绪",
          "tone": "late",
          "epithet": "江陵称帝 · 焚书",
          "bio": "梁武帝第七子，湘东王。侯景之乱后于江陵即位，讨平侯景。承圣三年西魏攻破江陵，帝被俘杀，尝焚古今图书十四万卷，叹「读书万卷，犹有今日」。",
          "events": [
            {
              "year": "552",
              "text": "即帝位于江陵，改元承圣。"
            },
            {
              "year": "554",
              "text": "西魏破江陵，帝被杀。"
            }
          ],
          "verdict": "才学渊博而器量褊狭，一炬焚书，文武之道俱伤。",
          "lane": 0
        },
        {
          "idx": 7,
          "temple": "梁敬帝",
          "name": "萧方智",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元555 — 公元557",
          "from": 555,
          "to": 557,
          "reignYears": 2,
          "posthumous": "敬皇帝",
          "mausoleum": "—",
          "parentLabel": "梁元帝之子",
          "parent": 6,
          "relation": "权臣拥立",
          "tone": "late",
          "epithet": "禅位于陈",
          "bio": "梁元帝少子，陈霸先所立，政归陈氏。太平二年禅位于陈霸先，梁亡。",
          "events": [
            {
              "year": "557",
              "text": "禅位于陈霸先，梁亡。"
            }
          ],
          "verdict": "江陵既破，梁祚已悬，禅代不过形式。",
          "lane": 0
        },
        {
          "idx": 8,
          "temple": "陈武帝",
          "name": "陈霸先",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元557 — 公元559",
          "from": 557,
          "to": 559,
          "reignYears": 2,
          "posthumous": "武皇帝",
          "mausoleum": "万安陵",
          "parentLabel": "陈文赞之子",
          "parent": null,
          "relation": "受禅代梁",
          "tone": "late",
          "epithet": "寒门开陈",
          "bio": "字兴国，吴兴长城人。起于寒微，平侯景、抗北齐，557年代梁建陈，都建康。在位三年，安抚江南，惜旋崩。",
          "events": [
            {
              "year": "557",
              "text": "受禅称帝，国号陈，改元永定。"
            }
          ],
          "verdict": "于江南残破之际起而立国，陈祚三十三年，赖其开基。",
          "lane": 0
        },
        {
          "idx": 9,
          "temple": "陈后主",
          "name": "陈叔宝",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元582 — 公元589",
          "from": 582,
          "to": 589,
          "reignYears": 7,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "陈宣帝之子",
          "parent": 8,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "玉树后庭花 · 亡陈",
          "bio": "陈宣帝长子，耽于声色，宠张丽华、孔贵嫔，作《玉树后庭花》，不恤国政。祯明三年，隋军渡江破建康，帝与二妃匿于井中被俘，陈亡，南北朝终。",
          "events": [
            {
              "year": "589",
              "text": "隋军入建康，后主被俘，陈亡，南北朝结束。"
            }
          ],
          "verdict": "以词采风流丧社稷，「商女不知亡国恨」，后世咏之。",
          "lane": 0
        },
        {
          "idx": 10,
          "temple": "魏道武帝",
          "name": "拓跋珪",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元386 — 公元409",
          "from": 386,
          "to": 409,
          "reignYears": 23,
          "posthumous": "道武皇帝",
          "mausoleum": "盛乐金陵",
          "parentLabel": "拓跋什翼犍之孙",
          "parent": null,
          "relation": "复国建魏",
          "tone": "early",
          "epithet": "重建代魏 · 定都平城",
          "bio": "鲜卑拓跋氏，什翼犍之孙。淝水后乘前秦瓦解复国，386年建魏，定都平城，改国号魏，劝农桑、制官爵，奠定北魏之基。晚年好杀，为子所弑。",
          "events": [
            {
              "year": "386",
              "text": "即代王位，旋改国号魏。"
            },
            {
              "year": "398",
              "text": "定都平城，改元天兴。"
            }
          ],
          "verdict": "以塞北雄图入主中原，北朝之基，自珪而立。",
          "lane": 1
        },
        {
          "idx": 11,
          "temple": "魏太武帝",
          "name": "拓跋焘",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元423 — 公元452",
          "from": 423,
          "to": 452,
          "reignYears": 29,
          "posthumous": "太武皇帝",
          "mausoleum": "云中金陵",
          "parentLabel": "明元帝之子",
          "parent": 10,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "统一北方 · 灭佛",
          "bio": "北魏明元帝之子。在位间灭夏、北燕、北凉，439年统一北方，与南朝宋对峙。又南征至瓜步，威震江左；然崇道灭佛，寺塔尽毁。晚年暴虐，为宦官所弑。",
          "events": [
            {
              "year": "439",
              "text": "灭北凉，统一北方，北朝始。"
            },
            {
              "year": "446",
              "text": "下诏灭佛，中国佛教一大厄。"
            }
          ],
          "verdict": "武功之盛，北朝第一；统一北方，为孝文帝汉化铺路。",
          "lane": 1
        },
        {
          "idx": 12,
          "temple": "魏孝文帝",
          "name": "拓跋宏",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元471 — 公元499",
          "from": 471,
          "to": 499,
          "reignYears": 28,
          "posthumous": "孝文皇帝",
          "mausoleum": "长陵",
          "parentLabel": "献文帝之子",
          "parent": 11,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "迁洛汉化 · 民族大融",
          "bio": "北魏献文帝之子，冯太后抚养。亲政后厉行汉化：494年迁都洛阳，改皇姓为元、禁胡服胡语、改汉姓、通婚姻、行均田与三长制。性仁孝，然南征未竟，崩于军中。",
          "events": [
            {
              "year": "494",
              "text": "迁都洛阳，改姓元氏。"
            },
            {
              "year": "495",
              "text": "禁胡服、断北语，改汉姓。"
            }
          ],
          "verdict": "以帝王之力推动民族融合，其识见气魄，中古罕有。",
          "lane": 1
        },
        {
          "idx": 13,
          "temple": "齐文宣帝",
          "name": "高洋",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元550 — 公元559",
          "from": 550,
          "to": 559,
          "reignYears": 9,
          "posthumous": "文宣皇帝",
          "mausoleum": "武宁陵",
          "parentLabel": "高欢之子",
          "parent": null,
          "relation": "受禅代东魏",
          "tone": "late",
          "epithet": "开创北齐 · 昏暴",
          "bio": "高欢次子，550年代东魏建齐，都邺。初年励精图治、击柔然、平契丹，后渐昏酗暴虐，年轻而崩，北齐由是日衰。",
          "events": [
            {
              "year": "550",
              "text": "受禅称帝，国号齐，改元天保。"
            }
          ],
          "verdict": "文武初振而晚节昏狂，北齐之盛衰，系于一人。",
          "lane": 1
        },
        {
          "idx": 14,
          "temple": "周武帝",
          "name": "宇文邕",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元560 — 公元578",
          "from": 560,
          "to": 578,
          "reignYears": 18,
          "posthumous": "武皇帝",
          "mausoleum": "孝陵",
          "parentLabel": "宇文泰之子",
          "parent": null,
          "relation": "兄终弟及",
          "tone": "late",
          "epithet": "灭齐统一北方 · 灭佛",
          "bio": "宇文泰第四子，权臣宇文护所立，隐忍十余年卒诛护亲政。整军经武、行府兵制，577年灭北齐，统一北方；又下令灭佛以充国用。未及平南而崩。",
          "events": [
            {
              "year": "572",
              "text": "诛宇文护，亲政。"
            },
            {
              "year": "577",
              "text": "灭北齐，北方复归一。"
            },
            {
              "year": "574",
              "text": "下诏灭佛，括僧尼还俗。"
            }
          ],
          "verdict": "沉毅有为，统一北方，为隋之混一天下奠定根本。",
          "lane": 1
        },
        {
          "idx": 15,
          "temple": "周宣帝",
          "name": "宇文赟",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元578 — 公元579",
          "from": 578,
          "to": 579,
          "reignYears": 1,
          "posthumous": "宣皇帝",
          "mausoleum": "定陵",
          "parentLabel": "武帝之子",
          "parent": 14,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "荒淫传位",
          "bio": "武帝长子，即位后荒淫无度，自称「天元皇帝」，传位于静帝而仍专权，未几崩，杨坚遂受托辅政，篡夺之形成。",
          "events": [
            {
              "year": "579",
              "text": "传位静帝，自称天元皇帝。"
            },
            {
              "year": "580",
              "text": "崩，杨坚辅政。"
            }
          ],
          "verdict": "以昏纵自速其亡，北周之祚，遂移于外戚杨氏。",
          "lane": 1
        }
      ],
      "genealogy": true,
      "extraEdges": []
    },
  'sui': {
      "id": "sui",
      "name": "隋",
      "fullName": "大隋",
      "shortName": "隋",
      "volume": "卷十四",
      "brandTitle": "卷十四 · 大隋 · 玉牒序",
      "verticalTitle": "大隋玉牒",
      "seal": [
        "大隋",
        "玉牒"
      ],
      "sealChar": "帝",
      "stamp": "隋",
      "rulerWord": "帝",
      "titleLabel": "庙号 / 姓名",
      "eraLabel": "年号",
      "span": [
        581,
        618
      ],
      "subtitle": "公元五百八十一年 — 公元六百一十八年 · 三主 · 国祚三十七年",
      "source": "纪年参酌《隋书》《资治通鉴》",
      "intro": "杨坚代周平陈，三百年分裂一朝混一，创三省六部、开科举、修运河，制度之立，泽及唐宋。然炀帝亟役穷兵，三征高丽，江都一变而社稷倾覆。三十七年，与秦相似：二世而亡，而制度长存。",
      "genTitle": "楊氏世系",
      "periods": [
        {
          "name": "开皇之治",
          "from": 581,
          "to": 604,
          "note": "平陈一统 · 创科举",
          "tone": "early"
        },
        {
          "name": "炀帝之世",
          "from": 604,
          "to": 618,
          "note": "开运河 · 征高丽 · 速亡",
          "tone": "late"
        }
      ],
      "milestones": [
        {
          "year": 581,
          "title": "杨坚代周",
          "desc": "杨坚受禅建隋，都大兴城。",
          "idx": 0
        },
        {
          "year": 589,
          "title": "平陈统一",
          "desc": "灭陈，结束近三百年分裂，天下复归一统。",
          "idx": 0
        },
        {
          "year": 605,
          "title": "开大运河",
          "desc": "炀帝营东都、开永济渠与通济渠，贯通南北。",
          "idx": 1
        },
        {
          "year": 612,
          "title": "三征高丽",
          "desc": "大举征高丽，民力耗竭，天下蜂起。",
          "idx": 1
        },
        {
          "year": 618,
          "title": "江都之变",
          "desc": "宇文化及弑炀帝于江都，隋亡。",
          "idx": 1
        }
      ],
      "emperors": [
        {
          "idx": 0,
          "temple": "隋文帝",
          "name": "杨坚",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元581 — 公元604",
          "from": 581,
          "to": 604,
          "reignYears": 23,
          "posthumous": "文皇帝",
          "mausoleum": "泰陵",
          "parentLabel": "杨忠之子",
          "parent": null,
          "relation": "受禅代周",
          "tone": "early",
          "epithet": "平陈一统 · 开皇之治",
          "bio": "字元坚，弘农华阴人，北周外戚。受禅建隋，589年灭陈，结束三百年分裂。创三省六部、开科举、修《开皇律》、行均田、置义仓，节俭勤政，户口大增，史称「开皇之治」。然猜忌功臣、废长立幼，为隋祚埋忧。",
          "events": [
            {
              "year": "581",
              "text": "受禅即帝位，国号隋，都大兴。"
            },
            {
              "year": "589",
              "text": "灭陈，一统天下。"
            },
            {
              "year": "587",
              "text": "始行科举取士之制。"
            }
          ],
          "verdict": "以制度定后世千余年之格局，混一南北、节约兴隆，功在社稷。"
        },
        {
          "idx": 1,
          "temple": "隋炀帝",
          "name": "杨广",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元604 — 公元617",
          "from": 604,
          "to": 617,
          "reignYears": 13,
          "posthumous": "炀皇帝",
          "mausoleum": "雷塘",
          "parentLabel": "文帝之子",
          "parent": 0,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "开运河 · 役民亡国",
          "bio": "文帝次子，弑父夺位。营东都洛阳、开大运河、筑长城、置进士科，经营西域，功业亦巨；然亟役繁兴、三征高丽、巡游无度，民不堪命，天下大乱。大业十四年，宇文化及弑之于江都，隋亡。",
          "events": [
            {
              "year": "605",
              "text": "营东都，开凿大运河，贯通南北。"
            },
            {
              "year": "605",
              "text": "始置进士科，科举制度成型。"
            },
            {
              "year": "612—614",
              "text": "三征高丽，丧师耗财，民变蜂起。"
            },
            {
              "year": "618",
              "text": "江都兵变，被弑，隋亡。"
            }
          ],
          "verdict": "功在千秋、罪在当代；大运河利赖后世，而役民之酷，遂倾社稷。"
        },
        {
          "idx": 2,
          "temple": "隋恭帝",
          "name": "杨侑",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元617 — 公元618",
          "from": 617,
          "to": 618,
          "reignYears": 1,
          "posthumous": "恭皇帝",
          "mausoleum": "—",
          "parentLabel": "炀帝之孙（代王）",
          "parent": 1,
          "relation": "权臣拥立",
          "tone": "late",
          "epithet": "李渊所立 · 禅唐",
          "bio": "炀帝之孙，李渊入长安后所立，遥尊炀帝为太上皇，实为傀儡。义宁二年，李渊受禅建唐，帝降为酅国公，隋亡。",
          "events": [
            {
              "year": "617",
              "text": "李渊立为帝，改元义宁。"
            },
            {
              "year": "618",
              "text": "禅位于李渊，唐立，隋亡。"
            }
          ],
          "verdict": "与汉献帝、魏元帝同其命运，禅让之际，天下已改。"
        }
      ],
      "genealogy": true,
      "extraEdges": []
    },
  'wudai': {
      "id": "wudai",
      "name": "五代十国",
      "fullName": "五代 · 十国",
      "shortName": "五代",
      "volume": "卷十五",
      "brandTitle": "卷十五 · 五代十国 · 玉牒序",
      "verticalTitle": "五代玉牒",
      "seal": [
        "五代",
        "玉牒"
      ],
      "sealChar": "帝",
      "stamp": "五代",
      "rulerWord": "帝",
      "titleLabel": "庙号 / 姓名",
      "eraLabel": "年号",
      "span": [
        907,
        960
      ],
      "subtitle": "公元九百零七年 — 公元九百六十年 · 九主 · 五十三年",
      "source": "纪年参酌《旧五代史》《新五代史》《资治通鉴》",
      "intro": "唐亡之后，中原梁、唐、晋、汉、周五代更迭，五十三年间八姓十四君，多以兵变得国；南方吴、南唐、吴越、前后蜀、闽、楚、南汉、南平与北汉十国并立。石敬瑭割燕云十六州，周世宗励精图治，至赵匡胤陈桥兵变，分裂之局始收。",
      "genTitle": "五代世系",
      "periods": [
        {
          "name": "五代",
          "from": 907,
          "to": 960,
          "note": "梁唐晋汉周 · 武人擅政",
          "tone": "early"
        },
        {
          "name": "十国并峙",
          "from": 902,
          "to": 979,
          "note": "吴越南唐前后蜀 · 割据江南",
          "tone": "mid"
        }
      ],
      "milestones": [
        {
          "year": 907,
          "title": "朱温代唐",
          "desc": "朱温废哀帝建后梁，五代始。",
          "idx": 0
        },
        {
          "year": 936,
          "title": "割燕云十六州",
          "desc": "石敬瑭借契丹兵灭后唐，割燕云十六州，遗患三百年。",
          "idx": 3
        },
        {
          "year": 954,
          "title": "周世宗改革",
          "desc": "柴荣整军经武、均田省刑，为宋统一奠基。",
          "idx": 6
        },
        {
          "year": 960,
          "title": "陈桥兵变",
          "desc": "赵匡胤黄袍加身，代周建宋，五代终。",
          "idx": 7
        },
        {
          "year": 979,
          "title": "宋灭北汉",
          "desc": "北汉降，十国尽平，五代十国之乱遂终。",
          "idx": 7
        }
      ],
      "emperors": [
        {
          "idx": 0,
          "temple": "梁太祖",
          "name": "朱温",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元907 — 公元914",
          "from": 907,
          "to": 914,
          "reignYears": 7,
          "posthumous": "神武元圣孝皇帝",
          "mausoleum": "宣陵",
          "parentLabel": "朱诚之子",
          "parent": null,
          "relation": "受禅代唐",
          "tone": "early",
          "epithet": "代唐建梁",
          "bio": "宋州砀山人，黄巢降将，渐据汴州，907年废唐哀帝自立，建后梁，都开封。与晋王李克用、岐王李茂贞连年争雄，晚年荒淫，为子朱友珪所弑。",
          "events": [
            {
              "year": "907",
              "text": "废哀帝，即帝位，国号梁，改元开平。"
            }
          ],
          "verdict": "以藩镇篡唐，开五代武人革命之端，梁祚亦旋踵而亡。"
        },
        {
          "idx": 1,
          "temple": "梁末帝",
          "name": "朱友贞",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元914 — 公元925",
          "from": 914,
          "to": 925,
          "reignYears": 11,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "朱温之子",
          "parent": 0,
          "relation": "弑兄自立",
          "tone": "early",
          "epithet": "拒晋亡梁",
          "bio": "朱温第四子，诛兄友珪而立。与晋王李存勖相持十余年，后唐军攻破开封，帝自杀，后梁亡。",
          "events": [
            {
              "year": "923",
              "text": "李存勖灭梁，末帝自杀。"
            }
          ],
          "verdict": "守残局而无力回天，梁之亡，势也。"
        },
        {
          "idx": 2,
          "temple": "唐庄宗",
          "name": "李存勖",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元925 — 公元930",
          "from": 925,
          "to": 930,
          "reignYears": 5,
          "posthumous": "昭武皇帝",
          "mausoleum": "雍陵",
          "parentLabel": "李克用之子",
          "parent": null,
          "relation": "灭梁称帝",
          "tone": "early",
          "epithet": "沙陀中兴 · 伶人亡国",
          "bio": "沙陀人，李克用之子，承父志灭后梁，923年称帝，国号唐，都洛阳，史称后唐。用兵神速，然宠信伶人、苛敛军士，兴教门之变中流矢而崩。",
          "events": [
            {
              "year": "923",
              "text": "灭后梁，即帝位于洛阳，改元同光。"
            },
            {
              "year": "926",
              "text": "兴教门之变，被弑。"
            }
          ],
          "verdict": "「生子当如李亚子」，武功盖世而治术全疏，得之马上，失之马上。"
        },
        {
          "idx": 3,
          "temple": "唐明宗",
          "name": "李嗣源",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元930 — 公元939",
          "from": 930,
          "to": 939,
          "reignYears": 9,
          "posthumous": "圣德和武钦孝皇帝",
          "mausoleum": "徽陵",
          "parentLabel": "李克用养子",
          "parent": null,
          "relation": "兵变即位",
          "tone": "early",
          "epithet": "宽仁小康",
          "bio": "李克用养子，庄宗崩后为军士拥立。性宽厚，减苛敛、罢伶人、劝农桑，连年丰稔，五代中称小康。然储位不定，身后内乱。",
          "events": [
            {
              "year": "926",
              "text": "即位，改元天成，革庄宗弊政。"
            }
          ],
          "verdict": "五代诸帝中难得之仁君，惜享国不久。"
        },
        {
          "idx": 4,
          "temple": "晋高祖",
          "name": "石敬瑭",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元939 — 公元946",
          "from": 939,
          "to": 946,
          "reignYears": 7,
          "posthumous": "圣文章武明德孝皇帝",
          "mausoleum": "显陵",
          "parentLabel": "沙陀人（明宗女婿）",
          "parent": null,
          "relation": "借契丹自立",
          "tone": "early",
          "epithet": "割燕云 · 儿皇帝",
          "bio": "后唐明宗女婿，镇河东。反后唐，借契丹耶律德光兵灭之，936年称帝，国号晋，割燕云十六州与契丹，并称「儿皇帝」。此举使中原失北方屏障，遗患三百年。",
          "events": [
            {
              "year": "936",
              "text": "借契丹兵灭后唐，即帝位，割燕云十六州。"
            }
          ],
          "verdict": "以十六州换取帝位，后世论其罪，不在篡夺而在弃险。"
        },
        {
          "idx": 5,
          "temple": "晋出帝",
          "name": "石重贵",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元946 — 公元951",
          "from": 946,
          "to": 951,
          "reignYears": 5,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "石敬瑭侄子",
          "parent": 4,
          "relation": "侄承叔位",
          "tone": "early",
          "epithet": "抗契丹亡国",
          "bio": "石敬瑭侄子，即位后渐不臣于契丹，耶律德光南下，汴京陷，帝被俘北迁，后晋亡。",
          "events": [
            {
              "year": "947",
              "text": "契丹破汴京，出帝被俘，后晋亡。"
            }
          ],
          "verdict": "欲雪父辈之耻而力不逮，遂致国破。"
        },
        {
          "idx": 6,
          "temple": "汉高祖",
          "name": "刘知远",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元951 — 公元952",
          "from": 951,
          "to": 952,
          "reignYears": 1,
          "posthumous": "睿文圣武昭肃孝皇帝",
          "mausoleum": "睿陵",
          "parentLabel": "沙陀人",
          "parent": null,
          "relation": "乘乱建汉",
          "tone": "early",
          "epithet": "据河东称帝",
          "bio": "沙陀人，后晋河东节度使。契丹灭晋后，刘知远于太原称帝，建后汉，入主汴京，未几崩。",
          "events": [
            {
              "year": "947",
              "text": "称帝，国号汉，改元天福十二年。"
            }
          ],
          "verdict": "乘契丹北撤而收中原，惜在位仅一年。"
        },
        {
          "idx": 7,
          "temple": "周世宗",
          "name": "柴荣",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元952 — 公元959",
          "from": 952,
          "to": 959,
          "reignYears": 7,
          "posthumous": "睿武孝文皇帝",
          "mausoleum": "庆陵",
          "parentLabel": "郭威养子（内侄）",
          "parent": null,
          "relation": "养子继位",
          "tone": "early",
          "epithet": "五代第一明君",
          "bio": "郭威养子，继位后整军纪、均田赋、省刑狱、兴水利，亲征北汉、南唐，取淮南十四州，北伐契丹收三关，声威大震。惜中年病逝，未竟统一，赵匡胤承其基业。",
          "events": [
            {
              "year": "955",
              "text": "亲征南唐，取寿州等淮南之地。"
            },
            {
              "year": "959",
              "text": "北伐契丹，收瀛、莫、易三关，旋班师崩。"
            }
          ],
          "verdict": "以六年之治，扫五代积弊，宋之统一，实世宗开其先路。"
        },
        {
          "idx": 8,
          "temple": "周恭帝",
          "name": "柴宗训",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元959 — 公元960",
          "from": 959,
          "to": 960,
          "reignYears": 1,
          "posthumous": "恭皇帝",
          "mausoleum": "顺陵",
          "parentLabel": "周世宗之子",
          "parent": 7,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "陈桥禅宋",
          "bio": "世宗幼子，即位年仅七岁，符太后临朝。显德七年，赵匡胤陈桥兵变，黄袍加身，帝禅位，后周亡，宋立。",
          "events": [
            {
              "year": "960",
              "text": "赵匡胤陈桥兵变，恭帝禅位，后周亡。"
            }
          ],
          "verdict": "孤儿寡母，与后汉隐帝、后周之终同其例，武人政治之极也。"
        }
      ],
      "genealogy": true,
      "extraEdges": []
    },
  'beisong': {
      "id": "beisong",
      "name": "北宋",
      "fullName": "北宋",
      "shortName": "宋",
      "volume": "卷十六",
      "brandTitle": "卷十六 · 北宋 · 玉牒序",
      "verticalTitle": "北宋玉牒",
      "seal": [
        "北宋",
        "玉牒"
      ],
      "sealChar": "帝",
      "stamp": "宋",
      "rulerWord": "帝",
      "titleLabel": "庙号 / 姓名",
      "eraLabel": "年号",
      "span": [
        960,
        1127
      ],
      "subtitle": "公元九百六十年 — 公元一千一百二十七年 · 九帝 · 一百六十八年",
      "source": "纪年参酌《宋史》《续资治通鉴长编》",
      "intro": "赵匡胤陈桥定鼎，杯酒释兵权，立重文抑武之制。仁宗之世名臣辈出、文物蔚然，神宗任王安石变法图强，然新旧党争缠绵不休。至徽宗荒政、联金灭辽，靖康一役二帝北狩，北宋一百六十八年而终。",
      "genTitle": "趙氏世系",
      "periods": [
        {
          "name": "开国定制",
          "from": 960,
          "to": 1022,
          "note": "杯酒释兵权 · 澶渊之盟",
          "tone": "early"
        },
        {
          "name": "变法党争",
          "from": 1022,
          "to": 1085,
          "note": "庆历新政 · 熙宁变法",
          "tone": "high"
        },
        {
          "name": "积弱南迁",
          "from": 1085,
          "to": 1127,
          "note": "蔡京乱政 · 靖康之变",
          "tone": "late"
        }
      ],
      "milestones": [
        {
          "year": 961,
          "title": "杯酒释兵权",
          "desc": "太祖收禁军兵权，立重文抑武之制。",
          "idx": 0
        },
        {
          "year": 979,
          "title": "灭北汉",
          "desc": "平北汉，五代十国之分裂遂终。",
          "idx": 0
        },
        {
          "year": 1005,
          "title": "澶渊之盟",
          "desc": "与辽约为兄弟之国，岁币，宋辽罢兵百余年。",
          "idx": 2
        },
        {
          "year": 1069,
          "title": "熙宁变法",
          "desc": "王安石行青苗、募役、方田均税诸法，新旧党争起。",
          "idx": 5
        },
        {
          "year": 1127,
          "title": "靖康之变",
          "desc": "金军破汴京，掳徽钦二帝，北宋亡。",
          "idx": 8
        }
      ],
      "emperors": [
        {
          "idx": 0,
          "temple": "宋太祖",
          "name": "赵匡胤",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元960 — 公元977",
          "from": 960,
          "to": 977,
          "reignYears": 17,
          "posthumous": "启运立极英武睿文神德圣功至明大孝皇帝",
          "mausoleum": "永昌陵",
          "parentLabel": "赵弘殷之子",
          "parent": null,
          "relation": "陈桥兵变",
          "tone": "early",
          "epithet": "杯酒释兵权 · 重文抑武",
          "bio": "字元朗，涿郡人。后周殿前都点检，陈桥兵变黄袍加身，960年建宋，都开封。以杯酒释兵权收诸将兵柄，立更戍法、设通判、收财权，崇文抑武，奠定了宋代三百年之制。先后平荆南、后蜀、南汉、南唐，惜未及燕云而崩，有「烛影斧声」之疑。",
          "events": [
            {
              "year": "960",
              "text": "陈桥兵变，即帝位，国号宋，改元建隆。"
            },
            {
              "year": "961",
              "text": "杯酒释兵权，收禁军大将兵权。"
            },
            {
              "year": "964",
              "text": "平后蜀，继平荆南、南汉、南唐。"
            }
          ],
          "verdict": "以和平手段收兵权、定文治，制度之密冠于历代；抑武太甚，亦伏积弱之根。"
        },
        {
          "idx": 1,
          "temple": "宋太宗",
          "name": "赵光义",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元977 — 公元999",
          "from": 977,
          "to": 999,
          "reignYears": 22,
          "posthumous": "至仁应道神功圣德文武睿烈大明广孝皇帝",
          "mausoleum": "永熙陵",
          "parentLabel": "赵弘殷之子（太祖弟）",
          "parent": 0,
          "relation": "兄终弟及",
          "tone": "early",
          "epithet": "灭北汉 · 雍熙北伐",
          "bio": "太祖之弟，「烛影斧声」后即位。979年灭北汉，结束五代十国。两次北伐收复燕云皆败，转向守内虚外。大兴文教，扩科举，编辑《太平御览》《太平广记》，宋之文治由此而盛。",
          "events": [
            {
              "year": "979",
              "text": "灭北汉，天下一统。"
            },
            {
              "year": "986",
              "text": "雍熙北伐败于契丹，燕云终未复。"
            }
          ],
          "verdict": "完成统一、昌明文教，而两伐燕云挫衄，遂开守势之局。"
        },
        {
          "idx": 2,
          "temple": "宋真宗",
          "name": "赵恒",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元999 — 公元1024",
          "from": 999,
          "to": 1024,
          "reignYears": 25,
          "posthumous": "膺符稽古神功让德文明武定章圣元孝皇帝",
          "mausoleum": "永定陵",
          "parentLabel": "太宗之子",
          "parent": 1,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "澶渊之盟 · 天书封禅",
          "bio": "太宗第三子。辽军南下，寇准力主亲征，帝幸澶州，与辽订「澶渊之盟」，岁币而罢兵，宋辽和平百余年。后迷信天书、东封西祀，耗费甚巨，国用渐绌。",
          "events": [
            {
              "year": "1005",
              "text": "澶渊之盟成，宋辽罢兵。"
            },
            {
              "year": "1008",
              "text": "天书降，东封泰山，崇道奢费。"
            }
          ],
          "verdict": "澶渊一盟，以财换安，得百年生息；封禅之惑，则耗国脉矣。"
        },
        {
          "idx": 3,
          "temple": "宋仁宗",
          "name": "赵祯",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1024 — 公元1063",
          "from": 1024,
          "to": 1063,
          "reignYears": 39,
          "posthumous": "体天法道极功全德神文圣武睿哲明孝皇帝",
          "mausoleum": "永昭陵",
          "parentLabel": "真宗之子",
          "parent": 2,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "庆历新政 · 仁宗盛治",
          "bio": "真宗第六子，在位四十二年，宽厚仁恕，知人善任。范仲淹、欧阳修、包拯、韩琦、富弼等名臣辈出，庆历间行新政，虽旋罢而士气大振。与西夏和议，边患暂纾。史称「仁宗之治」，为宋之全盛。",
          "events": [
            {
              "year": "1043",
              "text": "范仲淹上《答手诏条陈十事》，行庆历新政。"
            },
            {
              "year": "1044",
              "text": "与西夏议和，赐岁币。"
            }
          ],
          "verdict": "以宽仁容众、不杀士大夫，养成有宋一代士风之盛，仁宗之治，足称小康。"
        },
        {
          "idx": 4,
          "temple": "宋英宗",
          "name": "赵曙",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1063 — 公元1067",
          "from": 1063,
          "to": 1067,
          "reignYears": 4,
          "posthumous": "体乾应历隆功盛德宪文肃武睿圣宣孝皇帝",
          "mausoleum": "永厚陵",
          "parentLabel": "真宗之孙（濮王允让子）",
          "parent": 1,
          "relation": "过继入继",
          "tone": "high",
          "epithet": "濮议之争",
          "bio": "真宗之孙，仁宗无子，过继为嗣。在位四年，病中多赖曹太后及韩琦调停，因追尊生父濮王引发「濮议」之争。",
          "events": [
            {
              "year": "1063",
              "text": "即位，改元治平。"
            },
            {
              "year": "1067",
              "text": "崩，神宗立。"
            }
          ],
          "verdict": "短祚而值礼议纷纭，新政之机，待其子而发。"
        },
        {
          "idx": 5,
          "temple": "宋神宗",
          "name": "赵顼",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1067 — 公元1085",
          "from": 1067,
          "to": 1085,
          "reignYears": 18,
          "posthumous": "体元显道法古立宪帝德王功英文烈武钦仁圣孝皇帝",
          "mausoleum": "永裕陵",
          "parentLabel": "英宗之子",
          "parent": 4,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "熙宁变法 · 富国强兵",
          "bio": "英宗长子，锐意图治。任王安石行青苗、募役、保甲、方田均税、市易诸法，又改军制，欲复燕云、平西夏。变法虽增国用，然执行操切、新旧党争激烈，永乐城之败后渐悔，未竟而崩。",
          "events": [
            {
              "year": "1069",
              "text": "任王安石参知政事，始行熙宁新法。"
            },
            {
              "year": "1082",
              "text": "永乐城之败，军民损失惨重。"
            }
          ],
          "verdict": "有富强之志而乏持重之谋，变法之得失，至今论者纷纭。"
        },
        {
          "idx": 6,
          "temple": "宋哲宗",
          "name": "赵煦",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1085 — 公元1100",
          "from": 1085,
          "to": 1100,
          "reignYears": 15,
          "posthumous": "宪元继道显德定功钦文睿武齐圣昭孝皇帝",
          "mausoleum": "永泰陵",
          "parentLabel": "神宗之子",
          "parent": 5,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "元祐更化 · 绍圣复法",
          "bio": "神宗第九子，即位年仅十岁，高太后临朝，尽废新法，旧党执政，史称「元祐更化」。太后崩后亲政，改元绍圣，复行新法、贬谪元祐诸臣，党争愈烈。",
          "events": [
            {
              "year": "1086",
              "text": "高太后临朝，司马光尽废新法。"
            },
            {
              "year": "1094",
              "text": "亲政，改元绍圣，复行新法。"
            }
          ],
          "verdict": "以少年而两易朝局，党争之祸，遂不可复解。"
        },
        {
          "idx": 7,
          "temple": "宋徽宗",
          "name": "赵佶",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1100 — 公元1125",
          "from": 1100,
          "to": 1125,
          "reignYears": 25,
          "posthumous": "体仁合道骏烈逊功圣文仁德宪慈显孝皇帝",
          "mausoleum": "永佑陵",
          "parentLabel": "神宗之子（哲宗弟）",
          "parent": 5,
          "relation": "兄终弟及",
          "tone": "late",
          "epithet": "书画绝代 · 靖康之耻",
          "bio": "神宗第十一子，哲宗无子而立。荒于政事，宠蔡京、童贯等「六贼」，大兴花石纲、建艮岳，书画工艺则冠绝古今（创「瘦金体」）。联金灭辽，反招金兵南下，禅位钦宗，靖康间与钦宗同被掳北去，崩于五国城。",
          "events": [
            {
              "year": "1105",
              "text": "蔡京为相，立元祐党人碑，党禁大作。"
            },
            {
              "year": "1120",
              "text": "联金灭辽，宋金启衅。"
            },
            {
              "year": "1127",
              "text": "靖康之变，与钦宗被掳北去。"
            }
          ],
          "verdict": "以绝世之才居至尊之位而荒国政，靖康之辱，自古罕比。"
        },
        {
          "idx": 8,
          "temple": "宋钦宗",
          "name": "赵桓",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1125 — 公元1127",
          "from": 1125,
          "to": 1127,
          "reignYears": 2,
          "posthumous": "恭文顺德仁孝皇帝",
          "mausoleum": "永献陵",
          "parentLabel": "徽宗之子",
          "parent": 7,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "靖康蒙尘",
          "bio": "徽宗长子，金兵压境时受禅即位。改元靖康，诛蔡京等，然战守无策，和与战屡反复。靖康二年汴京陷，与徽宗同被金人掳去，北宋亡。",
          "events": [
            {
              "year": "1127",
              "text": "金破汴京，掳二帝北上，北宋亡。"
            }
          ],
          "verdict": "受命于倾覆之际，虽有善念而无救时之略，二帝北狩，千古之痛。"
        }
      ],
      "genealogy": true,
      "extraEdges": []
    },
  'nansong': {
      "id": "nansong",
      "name": "南宋",
      "fullName": "南宋",
      "shortName": "宋",
      "volume": "卷十七",
      "brandTitle": "卷十七 · 南宋 · 玉牒序",
      "verticalTitle": "南宋玉牒",
      "seal": [
        "南宋",
        "玉牒"
      ],
      "sealChar": "帝",
      "stamp": "宋",
      "rulerWord": "帝",
      "titleLabel": "庙号 / 姓名",
      "eraLabel": "年号",
      "span": [
        1127,
        1279
      ],
      "subtitle": "公元一千一百二十七年 — 公元一千二百七十九年 · 九帝 · 一百五十三年",
      "source": "纪年参酌《宋史》《建炎以来系年要录》",
      "intro": "靖康之后，赵构南渡，定都临安，南宋偏安百五十余年。孝宗之治、理学之兴、市井海贸之盛，皆在东南一隅蔚为大观；然和战不定、权臣迭专，终不敌崛起之蒙古。崖山一役，陆秀夫负幼帝投海，赵宋三百年社稷遂终。",
      "genTitle": "趙氏世系",
      "periods": [
        {
          "name": "南渡立国",
          "from": 1127,
          "to": 1162,
          "note": "高宗南渡 · 绍兴和议",
          "tone": "early"
        },
        {
          "name": "偏安终局",
          "from": 1162,
          "to": 1279,
          "note": "隆兴和议 · 崖山终局",
          "tone": "late"
        }
      ],
      "milestones": [
        {
          "year": 1127,
          "title": "高宗南渡",
          "desc": "赵构即位于应天，后定都临安，南宋始。",
          "idx": 0
        },
        {
          "year": 1141,
          "title": "绍兴和议",
          "desc": "与金划淮而治，称臣纳贡，岳飞遇害。",
          "idx": 0
        },
        {
          "year": 1161,
          "title": "采石之战",
          "desc": "虞允文以少破完颜亮渡江之师，保全江南。",
          "idx": 0
        },
        {
          "year": 1234,
          "title": "联蒙灭金",
          "desc": "与蒙古合灭金，然唇亡齿寒，宋蒙遂接壤。",
          "idx": 6
        },
        {
          "year": 1279,
          "title": "崖山海战",
          "desc": "陆秀夫负幼帝投海，南宋亡。",
          "idx": 8
        }
      ],
      "emperors": [
        {
          "idx": 0,
          "temple": "宋高宗",
          "name": "赵构",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1127 — 公元1162",
          "from": 1127,
          "to": 1162,
          "reignYears": 35,
          "posthumous": "受命中兴全功至德圣神武文昭仁宪孝皇帝",
          "mausoleum": "永思陵",
          "parentLabel": "徽宗之子（钦宗弟）",
          "parent": null,
          "relation": "南渡继统",
          "tone": "early",
          "epithet": "南渡立国 · 绍兴和议",
          "bio": "徽宗第九子，靖康间以亲王出使金营，得免北掳。二帝北去后即位于应天，辗转南渡，定都临安。用岳飞、韩世忠等抗金，然主和，以「莫须有」杀岳飞，与金订绍兴和议，划淮而治。在位三十六年，后禅位孝宗。",
          "events": [
            {
              "year": "1127",
              "text": "即帝位于应天，改元建炎，南宋始。"
            },
            {
              "year": "1141",
              "text": "绍兴和议成，岳飞遇害。"
            },
            {
              "year": "1162",
              "text": "禅位于孝宗，退居太上皇。"
            }
          ],
          "verdict": "于倾覆中保半壁江山，功在存祀；杀岳飞、屈事金，则终身之玷。"
        },
        {
          "idx": 1,
          "temple": "宋孝宗",
          "name": "赵昚",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1162 — 公元1188",
          "from": 1162,
          "to": 1188,
          "reignYears": 26,
          "posthumous": "绍统同道冠德昭功哲文神武明圣成孝皇帝",
          "mausoleum": "永阜陵",
          "parentLabel": "太祖七世孙（秀王偁子）",
          "parent": null,
          "relation": "太祖后裔入继",
          "tone": "late",
          "epithet": "隆兴北伐 · 孝宗之治",
          "bio": "太祖后裔，高宗无子而立之。锐意恢复，即位即为岳飞平反，任张浚北伐，隆兴和议后改称侄皇帝，岁币减半。内政勤勉、重视农桑、汰冗官，史称「孝宗之治」，为南宋最盛。",
          "events": [
            {
              "year": "1162",
              "text": "即位，为岳飞昭雪。"
            },
            {
              "year": "1163",
              "text": "隆兴北伐，符离之败，旋议和。"
            }
          ],
          "verdict": "有恢复之志而限于时势，内治之勤，南宋诸帝之首。"
        },
        {
          "idx": 2,
          "temple": "宋光宗",
          "name": "赵惇",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1188 — 公元1193",
          "from": 1188,
          "to": 1193,
          "reignYears": 5,
          "posthumous": "循道宪仁明功茂德温文顺武圣哲慈孝皇帝",
          "mausoleum": "永崇陵",
          "parentLabel": "孝宗之子",
          "parent": 1,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "病废内禅",
          "bio": "孝宗第三子，受禅后与父孝宗不和，又嫉皇后李氏专恣，精神恍惚，不能视朝。绍熙五年，太皇太后吴氏命其禅位宁宗。",
          "events": [
            {
              "year": "1194",
              "text": "内禅于宁宗。"
            }
          ],
          "verdict": "以家事妨国政，因病早退，南宋之转衰自此。"
        },
        {
          "idx": 3,
          "temple": "宋宁宗",
          "name": "赵扩",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1193 — 公元1222",
          "from": 1193,
          "to": 1222,
          "reignYears": 29,
          "posthumous": "法天备道纯德茂功仁文哲武圣睿恭孝皇帝",
          "mausoleum": "永茂陵",
          "parentLabel": "光宗之子",
          "parent": 2,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "庆元党禁 · 开禧北伐",
          "bio": "光宗次子。初年韩侂胄专权，兴「庆元党禁」贬朱熹等道学诸臣；后任侂胄北伐，开禧二年败于金，侂胄被诛，史弥远继专国政。在位三十年，权臣更迭，国势日衰。",
          "events": [
            {
              "year": "1195",
              "text": "庆元党禁，禁道学。"
            },
            {
              "year": "1206",
              "text": "开禧北伐，败于金，韩侂胄被杀。"
            }
          ],
          "verdict": "性宽而乏断，权臣相仍，南宋之政，渐不可为。"
        },
        {
          "idx": 4,
          "temple": "宋理宗",
          "name": "赵昀",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1222 — 公元1262",
          "from": 1222,
          "to": 1262,
          "reignYears": 40,
          "posthumous": "建道备德大功复兴烈文仁武圣明安孝皇帝",
          "mausoleum": "永穆陵",
          "parentLabel": "太祖后裔（沂王后）",
          "parent": null,
          "relation": "权臣拥立",
          "tone": "late",
          "epithet": "端平更化 · 崇道佞佛",
          "bio": "太祖后裔，史弥远废济王而立之。前期罢弥远、行「端平更化」，斥权奸、崇程朱理学，被誉为贤君；后期宠阎贵妃、任贾似道，耽于享乐，蒙元南侵，襄阳失守，国势倾危。",
          "events": [
            {
              "year": "1233",
              "text": "史弥远卒，理宗亲政，端平更化。"
            },
            {
              "year": "1241",
              "text": "诏从祀朱熹、周敦颐等，理学定为官学。"
            },
            {
              "year": "1273",
              "text": "襄阳陷于元，南宋门户洞开。"
            }
          ],
          "verdict": "始勤终怠，崇理学而不能用其真，晚岁委政似道，遂致倾覆。"
        },
        {
          "idx": 5,
          "temple": "宋度宗",
          "name": "赵禥",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1262 — 公元1272",
          "from": 1262,
          "to": 1272,
          "reignYears": 10,
          "posthumous": "端文明武景孝皇帝",
          "mausoleum": "永绍陵",
          "parentLabel": "理宗之侄（福王与芮子）",
          "parent": 4,
          "relation": "侄承叔位",
          "tone": "late",
          "epithet": "贾似道专权",
          "bio": "理宗之侄，贾似道所立。荒淫怠政，军国大计一委似道，元军围攻襄阳六年而不救，樊城、襄阳相继失陷，南宋精锐尽丧。",
          "events": [
            {
              "year": "1273",
              "text": "襄阳、樊城陷于元。"
            }
          ],
          "verdict": "以昏庸承危局，贾似道欺君误国，南宋之亡已定。"
        },
        {
          "idx": 6,
          "temple": "宋恭帝",
          "name": "赵显",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1272 — 公元1274",
          "from": 1272,
          "to": 1274,
          "reignYears": 2,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "度宗之子",
          "parent": 5,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "临安出降",
          "bio": "度宗次子，即位年仅四岁，谢太后临朝，贾似道仍专权。德祐二年，元军伯颜至临安，谢太后奉表投降，帝与二后被掳北去，后出家为僧。",
          "events": [
            {
              "year": "1276",
              "text": "元军入临安，恭帝出降。"
            }
          ],
          "verdict": "四岁而立、六岁而降，社稷之重，非稚子所能任。"
        },
        {
          "idx": 7,
          "temple": "宋端宗",
          "name": "赵昰",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1274 — 公元1276",
          "from": 1274,
          "to": 1276,
          "reignYears": 2,
          "posthumous": "裕文昭武愍孝皇帝",
          "mausoleum": "永福陵",
          "parentLabel": "度宗之子（恭帝兄）",
          "parent": 5,
          "relation": "兄终弟及",
          "tone": "late",
          "epithet": "流亡海上",
          "bio": "度宗长子，临安陷后，陆秀夫、张世杰等拥立于福州，辗转海上抗元。遇风覆舟，惊悸而崩于碙洲。",
          "events": [
            {
              "year": "1276",
              "text": "即位于福州，改元景炎，流亡抗元。"
            }
          ],
          "verdict": "以童稚奔亡海上，君臣颠沛，犹存赵氏一线。"
        },
        {
          "idx": 8,
          "temple": "宋末帝",
          "name": "赵昺",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1276 — 公元1279",
          "from": 1276,
          "to": 1279,
          "reignYears": 3,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "度宗之子（端宗弟）",
          "parent": 5,
          "relation": "兄终弟及",
          "tone": "late",
          "epithet": "崖山投海 · 宋终",
          "bio": "度宗少子，端宗崩后陆秀夫等拥立于崖山。祥兴二年，张弘范率元军攻崖山，大败宋师，陆秀夫负帝投海殉国，十万军民蹈海，南宋亡。",
          "events": [
            {
              "year": "1279",
              "text": "崖山海战败，陆秀夫负帝投海，南宋亡。"
            }
          ],
          "verdict": "「人生自古谁无死，留取丹心照汗青」，崖山一役，士气与国祚同尽。"
        }
      ],
      "genealogy": true,
      "extraEdges": []
    },
  'liao': {
      "id": "liao",
      "name": "辽",
      "fullName": "大辽",
      "shortName": "辽",
      "volume": "卷十八",
      "brandTitle": "卷十八 · 大辽 · 玉牒序",
      "verticalTitle": "大遼玉牒",
      "seal": [
        "大遼",
        "玉牒"
      ],
      "sealChar": "帝",
      "stamp": "遼",
      "rulerWord": "帝",
      "titleLabel": "庙号 / 姓名",
      "eraLabel": "年号",
      "span": [
        916,
        1125
      ],
      "subtitle": "公元九百一十六年 — 公元一千一百二十五年 · 九帝 · 二百一十年",
      "source": "纪年参酌《辽史》《资治通鉴》",
      "intro": "契丹耶律阿保机统一八部建国，据燕云十六州，行南北面官制，与北宋澶渊结盟、和平百余年，农牧交融、五京并立。自景宗、圣宗而极盛，道宗以降宠佞崇佛、女真崛起，天祚帝游猎失国，二百一十年而终。",
      "genTitle": "耶律氏世系",
      "periods": [
        {
          "name": "契丹建国",
          "from": 916,
          "to": 947,
          "note": "阿保机开国 · 得燕云",
          "tone": "early"
        },
        {
          "name": "与宋并峙",
          "from": 947,
          "to": 1125,
          "note": "澶渊之盟 · 五京之制",
          "tone": "high"
        }
      ],
      "milestones": [
        {
          "year": 916,
          "title": "耶律阿保机称帝",
          "desc": "契丹迭剌部耶律阿保机称帝，建契丹国。",
          "idx": 0
        },
        {
          "year": 936,
          "title": "得燕云十六州",
          "desc": "石敬瑭割燕云十六州，辽据幽蓟，势力深入中原。",
          "idx": 1
        },
        {
          "year": 947,
          "title": "改国号辽",
          "desc": "耶律德光入汴，改契丹为辽（后复改大契丹、辽）。",
          "idx": 1
        },
        {
          "year": 1005,
          "title": "澶渊之盟",
          "desc": "与宋约为兄弟之国，岁币，南北和平百余年。",
          "idx": 4
        },
        {
          "year": 1125,
          "title": "金灭辽",
          "desc": "金军俘天祚帝，辽亡；耶律大石西迁建西辽。",
          "idx": 8
        }
      ],
      "emperors": [
        {
          "idx": 0,
          "temple": "辽太祖",
          "name": "耶律阿保机",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元916 — 公元935",
          "from": 916,
          "to": 935,
          "reignYears": 19,
          "posthumous": "大圣大明天皇帝",
          "mausoleum": "祖陵",
          "parentLabel": "迭剌部耶律氏",
          "parent": null,
          "relation": "建国称帝",
          "tone": "early",
          "epithet": "契丹开国 · 创文字",
          "bio": "契丹迭剌部首领，统一契丹八部，916年称帝，建都上京临潢府，创契丹大字、小字，定官制、兴农桑、征渤海，奠定辽二百年之基。",
          "events": [
            {
              "year": "916",
              "text": "称帝，建契丹国，改元神册。"
            },
            {
              "year": "926",
              "text": "灭渤海国，班师途中崩。"
            }
          ],
          "verdict": "以游牧之众建城郭、创文字、兼农桑，的开国之雄。"
        },
        {
          "idx": 1,
          "temple": "辽太宗",
          "name": "耶律德光",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元935 — 公元953",
          "from": 935,
          "to": 953,
          "reignYears": 18,
          "posthumous": "嗣圣皇帝",
          "mausoleum": "怀陵",
          "parentLabel": "太祖之子",
          "parent": 0,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "得燕云 · 入汴梁",
          "bio": "太祖次子。助石敬瑭灭后唐，得燕云十六州；947年亲率大军入汴，灭后晋，改国号辽，然中原抗拒，北撤途中病逝。",
          "events": [
            {
              "year": "936",
              "text": "册石敬瑭为帝，得燕云十六州。"
            },
            {
              "year": "947",
              "text": "灭后晋，入汴京，改国号辽。"
            }
          ],
          "verdict": "拓地至幽燕，辽之强盛自此；而遽欲兼治中原，终难久居。"
        },
        {
          "idx": 2,
          "temple": "辽世宗",
          "name": "耶律阮",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元953 — 公元958",
          "from": 953,
          "to": 958,
          "reignYears": 5,
          "posthumous": "天禄皇帝",
          "mausoleum": "显陵",
          "parentLabel": "太祖之孙（人皇王倍子）",
          "parent": 0,
          "relation": "兄终弟及（侄继）",
          "tone": "high",
          "epithet": "内禅即位",
          "bio": "太祖长孙，太宗北归途中诸将拥立，改元天禄。性宽厚，然在位仅五年，为宗室耶律察割所弑。",
          "events": [
            {
              "year": "947",
              "text": "即帝位，改元天禄。"
            }
          ],
          "verdict": "以宗室推戴得立，未能定内乱，旋罹弑祸。"
        },
        {
          "idx": 3,
          "temple": "辽穆宗",
          "name": "耶律璟",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元958 — 公元976",
          "from": 958,
          "to": 976,
          "reignYears": 18,
          "posthumous": "—",
          "mausoleum": "怀陵",
          "parentLabel": "太宗之子",
          "parent": 1,
          "relation": "兄终弟及",
          "tone": "high",
          "epithet": "睡王 · 嗜杀",
          "bio": "太宗之子，世宗遇弑后立。好酒嗜猎、不理朝政，时称「睡王」，滥杀近侍，终为侍从所弑，辽势中衰。",
          "events": [
            {
              "year": "951",
              "text": "即位，改元应历。"
            },
            {
              "year": "969",
              "text": "为近侍所弑。"
            }
          ],
          "verdict": "以荒怠失人心，辽之中衰，自穆宗始。"
        },
        {
          "idx": 4,
          "temple": "辽景宗",
          "name": "耶律贤",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元976 — 公元988",
          "from": 976,
          "to": 988,
          "reignYears": 12,
          "posthumous": "孝成康靖皇帝",
          "mausoleum": "乾陵",
          "parentLabel": "世宗之子",
          "parent": 2,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "萧后辅政 · 渐复",
          "bio": "世宗次子，穆宗遇弑后立。体弱，多赖皇后萧绰（萧燕燕）参决政事，整顿吏治、与宋议和，国势渐复。",
          "events": [
            {
              "year": "969",
              "text": "即位，改元保宁。"
            },
            {
              "year": "976",
              "text": "萧太后主政，宠信韩德让。"
            }
          ],
          "verdict": "以委任贤后而转衰为兴，萧氏之治，辽之中兴也。"
        },
        {
          "idx": 5,
          "temple": "辽圣宗",
          "name": "耶律隆绪",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元988 — 公元1034",
          "from": 988,
          "to": 1034,
          "reignYears": 46,
          "posthumous": "文武大孝宣皇帝",
          "mausoleum": "永庆陵",
          "parentLabel": "景宗之子",
          "parent": 4,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "澶渊之盟 · 辽之极盛",
          "bio": "景宗长子，即位年十二，萧太后临朝辅政。1004年南征至澶州，与宋订「澶渊之盟」，此后百余年和平。行科举、修律令、均田赋，辽之文物极盛，为契丹全盛之世。",
          "events": [
            {
              "year": "1005",
              "text": "澶渊之盟成，宋辽罢兵。"
            },
            {
              "year": "1018",
              "text": "始行科举，重用汉臣。"
            }
          ],
          "verdict": "承母后之规，文治武功并盛，辽之极盛，圣宗之世也。"
        },
        {
          "idx": 6,
          "temple": "辽兴宗",
          "name": "耶律宗真",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1034 — 公元1057",
          "from": 1034,
          "to": 1057,
          "reignYears": 23,
          "posthumous": "神圣孝章皇帝",
          "mausoleum": "永兴陵",
          "parentLabel": "圣宗之子",
          "parent": 5,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "法天崇圣",
          "bio": "圣宗长子，在位间与西夏交兵、增岁币于宋，承平之余渐生骄汰，然尚能守成。",
          "events": [
            {
              "year": "1031",
              "text": "即位，改元景福。"
            },
            {
              "year": "1042",
              "text": "与宋重议岁币，增银绢。"
            }
          ],
          "verdict": "守成之主，无功亦无大过，辽势由盛转平。"
        },
        {
          "idx": 7,
          "temple": "辽道宗",
          "name": "耶律洪基",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1057 — 公元1102",
          "from": 1057,
          "to": 1102,
          "reignYears": 45,
          "posthumous": "仁圣大孝文皇帝",
          "mausoleum": "永福陵",
          "parentLabel": "兴宗之子",
          "parent": 6,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "崇佛怠政 · 内乱渐起",
          "bio": "兴宗长子，在位四十七年，笃信佛教、大兴寺塔，然任奸臣耶律乙辛，诬杀皇后萧氏及太子耶律濬，朝政大坏，女真完颜部乘势崛起。",
          "events": [
            {
              "year": "1055",
              "text": "即位，改元清宁。"
            },
            {
              "year": "1079",
              "text": "耶律乙辛构陷太子，太子被杀。"
            }
          ],
          "verdict": "享国虽久，宠佞伤国本，辽之亡，实兆于道宗之世。"
        },
        {
          "idx": 8,
          "temple": "辽天祚帝",
          "name": "耶律延禧",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1102 — 公元1125",
          "from": 1102,
          "to": 1125,
          "reignYears": 23,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "道宗之孙（太子濬子）",
          "parent": 7,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "游猎亡辽",
          "bio": "道宗之孙，太子耶律濬之子。即位后荒于游猎、不恤国事，女真完颜阿骨打起兵反辽，屡败，金军陷上京、中京，1125年天祚帝被俘，辽亡。宗室耶律大石西迁，建西辽。",
          "events": [
            {
              "year": "1115",
              "text": "完颜阿骨打称帝建金，辽金开战。"
            },
            {
              "year": "1125",
              "text": "金俘天祚帝，辽亡。"
            }
          ],
          "verdict": "承积弊之极而复以荒怠济之，遂失二百余年之社稷。"
        }
      ],
      "genealogy": true,
      "extraEdges": []
    },
  'xixia': {
      "id": "xixia",
      "name": "西夏",
      "fullName": "大白高国",
      "shortName": "西夏",
      "volume": "卷十九",
      "brandTitle": "卷十九 · 西夏 · 玉牒序",
      "verticalTitle": "西夏玉牒",
      "seal": [
        "西夏",
        "玉牒"
      ],
      "sealChar": "帝",
      "stamp": "夏",
      "rulerWord": "帝",
      "titleLabel": "庙号 / 姓名",
      "eraLabel": "年号",
      "span": [
        1038,
        1227
      ],
      "subtitle": "公元一千零三十八年 — 公元一千二百二十七年 · 十帝 · 一百九十年",
      "source": "纪年参酌《宋史·夏国传》《西夏书事》",
      "intro": "党项拓跋氏据河西，李元昊称帝建国，创西夏文字，与宋、辽鼎足。崇宗、仁宗之世重文兴学、颁律立制，文化制度粲然可观。然周旋于宋金蒙之间，反复附倚，终为成吉思汗所灭，一百九十年而终。",
      "genTitle": "李氏（拓跋）世系",
      "periods": [
        {
          "name": "元昊建国",
          "from": 1038,
          "to": 1067,
          "note": "创西夏文 · 三川口好水川",
          "tone": "early"
        },
        {
          "name": "周旋宋金",
          "from": 1067,
          "to": 1227,
          "note": "附宋附金 · 蒙古灭夏",
          "tone": "late"
        }
      ],
      "milestones": [
        {
          "year": 1038,
          "title": "元昊称帝",
          "desc": "李元昊称帝，国号大夏（史称西夏），都兴庆府，创西夏文。",
          "idx": 0
        },
        {
          "year": 1044,
          "title": "宋夏庆历和议",
          "desc": "元昊与宋议和，宋赐岁币，夏称臣而实自立。",
          "idx": 0
        },
        {
          "year": 1227,
          "title": "蒙古灭夏",
          "desc": "成吉思汗攻破兴庆，夏末帝出降被杀，西夏亡。",
          "idx": 9
        }
      ],
      "emperors": [
        {
          "idx": 0,
          "temple": "夏景宗",
          "name": "李元昊",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1038 — 公元1054",
          "from": 1038,
          "to": 1054,
          "reignYears": 16,
          "posthumous": "武烈皇帝",
          "mausoleum": "泰陵",
          "parentLabel": "李德明之子",
          "parent": null,
          "relation": "建国称帝",
          "tone": "early",
          "epithet": "创西夏文 · 雄据河西",
          "bio": "党项拓跋氏，李继迁之孙、李德明之子。1038年称帝，国号大夏，都兴庆府，创西夏文字、定官制军制，三川口、好水川、定川寨三败宋军，与辽、宋鼎足而立。性猜忌暴戾，晚年荒淫，为太子宁令哥所弑。",
          "events": [
            {
              "year": "1038",
              "text": "称帝，改元天授礼法延祚，创西夏文。"
            },
            {
              "year": "1044",
              "text": "与宋订庆历和议。"
            }
          ],
          "verdict": "以一隅之众抗宋辽两大国，创文字、立制度，党项之雄主。"
        },
        {
          "idx": 1,
          "temple": "夏毅宗",
          "name": "李谅祚",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1054 — 公元1073",
          "from": 1054,
          "to": 1073,
          "reignYears": 19,
          "posthumous": "昭英皇帝",
          "mausoleum": "安陵",
          "parentLabel": "元昊之子",
          "parent": 0,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "幼立亲政",
          "bio": "元昊少子，即位年仅一岁，母没藏氏专权。亲政后任用汉臣、改行汉礼、废党项旧俗，攻宋，旋崩。",
          "events": [
            {
              "year": "1048",
              "text": "即位，改元延嗣宁国。"
            },
            {
              "year": "1061",
              "text": "亲政，渐用汉制。"
            }
          ],
          "verdict": "以幼冲承乱后，能渐革旧俗，惜享国不长。"
        },
        {
          "idx": 2,
          "temple": "夏惠宗",
          "name": "李秉常",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1073 — 公元1091",
          "from": 1073,
          "to": 1091,
          "reignYears": 18,
          "posthumous": "康靖皇帝",
          "mausoleum": "献陵",
          "parentLabel": "毅宗之子",
          "parent": 1,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "梁氏专权",
          "bio": "毅宗长子，即位年七岁，母梁太后及梁乙埋专权，亲政后欲与宋通好，为梁氏所囚，后复位，国政仍紊。",
          "events": [
            {
              "year": "1067",
              "text": "即位，改元乾道。"
            }
          ],
          "verdict": "母子权争，国政多阙，西夏由盛转平。"
        },
        {
          "idx": 3,
          "temple": "夏崇宗",
          "name": "李乾顺",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1091 — 公元1141",
          "from": 1091,
          "to": 1141,
          "reignYears": 50,
          "posthumous": "圣文皇帝",
          "mausoleum": "显陵",
          "parentLabel": "惠宗之子",
          "parent": 2,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "附金扩土 · 重文兴学",
          "bio": "惠宗长子，即位年三岁，梁氏仍专权。亲政后联金抗宋、乘辽金之战取辽西北之地，西夏疆域极盛；又建国学、行科举、崇儒学，文教大兴，在位五十三年。",
          "events": [
            {
              "year": "1086",
              "text": "亲政，改元天仪治平。"
            },
            {
              "year": "1103",
              "text": "建国学，设养贤务，兴儒学。"
            }
          ],
          "verdict": "以附金得地、以兴学化民，西夏之中兴，崇宗之世也。"
        },
        {
          "idx": 4,
          "temple": "夏仁宗",
          "name": "李仁孝",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1141 — 公元1191",
          "from": 1141,
          "to": 1191,
          "reignYears": 50,
          "posthumous": "圣德皇帝",
          "mausoleum": "寿陵",
          "parentLabel": "崇宗之子",
          "parent": 3,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "文化与制度极盛",
          "bio": "崇宗长子，在位五十四年，为西夏最久且最盛之君。颁《天盛改旧新定律令》，立科举、设太学、尊孔子为帝、修佛寺，文化灿然；然军备渐弛，为蒙古所乘。",
          "events": [
            {
              "year": "1149",
              "text": "颁行《天盛改旧新定律令》。"
            },
            {
              "year": "1153",
              "text": "尊孔子为文宣帝，立太学。"
            }
          ],
          "verdict": "文治之盛，西夏之极；承平既久，武备遂疏。"
        },
        {
          "idx": 5,
          "temple": "夏桓宗",
          "name": "李纯祐",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1191 — 公元1203",
          "from": 1191,
          "to": 1203,
          "reignYears": 12,
          "posthumous": "昭简皇帝",
          "mausoleum": "庄陵",
          "parentLabel": "仁宗之子",
          "parent": 4,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "承平守成",
          "bio": "仁宗第六子，谨守父政，与金、宋相安。然蒙古兴起，乃兄李安全废而自立，旋崩。",
          "events": [
            {
              "year": "1193",
              "text": "即位，改元天庆。"
            },
            {
              "year": "1206",
              "text": "李安全废之，自立为帝。"
            }
          ],
          "verdict": "守成无失，不能御外患与内变，遂被废。"
        },
        {
          "idx": 6,
          "temple": "夏襄宗",
          "name": "李安全",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1203 — 公元1209",
          "from": 1203,
          "to": 1209,
          "reignYears": 6,
          "posthumous": "敬慕皇帝",
          "mausoleum": "康陵",
          "parentLabel": "仁宗之侄（越王仁友子）",
          "parent": 4,
          "relation": "篡位自立",
          "tone": "late",
          "epithet": "附蒙攻金",
          "bio": "废桓宗自立，蒙古来侵，纳女求和，又乘金宋多事攻金，两败俱伤，国力大耗。",
          "events": [
            {
              "year": "1206",
              "text": "废桓宗自立，改元应天。"
            },
            {
              "year": "1209",
              "text": "蒙古围兴庆，纳女请和。"
            }
          ],
          "verdict": "以篡立而事强邻，西夏之敝，自此益甚。"
        },
        {
          "idx": 7,
          "temple": "夏神宗",
          "name": "李遵顼",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1209 — 公元1221",
          "from": 1209,
          "to": 1221,
          "reignYears": 12,
          "posthumous": "英文皇帝",
          "mausoleum": "—",
          "parentLabel": "仁宗之孙（齐王彦宗子）",
          "parent": 4,
          "relation": "权臣拥立",
          "tone": "late",
          "epithet": "附蒙抗金 · 颠沛",
          "bio": "西夏唯一状元出身之帝，襄宗被废后立。一味附蒙攻金，屡为蒙古所责，又遣使通宋，反复无常，国内扰攘，禅位献宗。",
          "events": [
            {
              "year": "1211",
              "text": "即位，改元光定，附蒙攻金。"
            }
          ],
          "verdict": "有文才而昧于大势，骑墙于蒙金之间，卒致疲敝。"
        },
        {
          "idx": 8,
          "temple": "夏献宗",
          "name": "李德旺",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1221 — 公元1225",
          "from": 1221,
          "to": 1225,
          "reignYears": 4,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "神宗之子",
          "parent": 7,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "联金抗蒙",
          "bio": "神宗次子，改策联金抗蒙，然金已自顾不暇。成吉思汗大举来攻，忧惧而崩。",
          "events": [
            {
              "year": "1223",
              "text": "即位，改元乾定，与金修好。"
            }
          ],
          "verdict": "欲挽狂澜于既倒，而势已不可为。"
        },
        {
          "idx": 9,
          "temple": "夏末帝",
          "name": "李睍",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1225 — 公元1227",
          "from": 1225,
          "to": 1227,
          "reignYears": 2,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "献宗之侄（清平郡王之子）",
          "parent": 8,
          "relation": "侄承叔位",
          "tone": "late",
          "epithet": "兴庆陷落 · 西夏亡",
          "bio": "献宗崩后立，蒙古军围兴庆，坚守半年，粮尽援绝，1227年出降，成吉思汗适卒，蒙军遵遗命杀之，西夏亡，党项一族渐散。",
          "events": [
            {
              "year": "1227",
              "text": "兴庆府陷，出降被杀，西夏亡。"
            }
          ],
          "verdict": "以孤城抗一代天骄，国破身殉，党项三百年之祀遂绝。"
        }
      ],
      "genealogy": true,
      "extraEdges": []
    },
  'jin': {
      "id": "jin",
      "name": "金",
      "fullName": "大金",
      "shortName": "金",
      "volume": "卷二十",
      "brandTitle": "卷二十 · 大金 · 玉牒序",
      "verticalTitle": "大金玉牒",
      "seal": [
        "大金",
        "玉牒"
      ],
      "sealChar": "帝",
      "stamp": "金",
      "rulerWord": "帝",
      "titleLabel": "庙号 / 姓名",
      "eraLabel": "年号",
      "span": [
        1115,
        1234
      ],
      "subtitle": "公元一千一百一十五年 — 公元一千二百三十四年 · 九帝 · 一百二十年",
      "source": "纪年参酌《金史》《资治通鉴》",
      "intro": "女真完颜阿骨打起于白山黑水，十年灭辽，继破汴京而亡北宋。海陵迁都燕京，世宗、章宗行汉制、兴文治，大定明昌称盛。然蒙古崛起于北，宣宗南迁失河北，哀宗困守蔡州，一百二十年而终。",
      "genTitle": "完颜氏世系",
      "periods": [
        {
          "name": "灭辽破宋",
          "from": 1115,
          "to": 1149,
          "note": "阿骨打建国 · 靖康之变",
          "tone": "early"
        },
        {
          "name": "迁都汉化",
          "from": 1149,
          "to": 1234,
          "note": "海陵迁燕 · 世宗大定",
          "tone": "high"
        }
      ],
      "milestones": [
        {
          "year": 1115,
          "title": "阿骨打称帝",
          "desc": "完颜阿骨打称帝，国号金，都会宁。",
          "idx": 0
        },
        {
          "year": 1125,
          "title": "灭辽",
          "desc": "金灭辽，俘天祚帝。",
          "idx": 1
        },
        {
          "year": 1127,
          "title": "靖康之变",
          "desc": "破汴京，掳徽钦二帝，北宋亡。",
          "idx": 1
        },
        {
          "year": 1153,
          "title": "迁都燕京",
          "desc": "海陵王迁都中都（今北京），金室益深汉化。",
          "idx": 3
        },
        {
          "year": 1234,
          "title": "蔡州之亡",
          "desc": "蒙宋联军破蔡州，金哀宗自焚，金亡。",
          "idx": 8
        }
      ],
      "emperors": [
        {
          "idx": 0,
          "temple": "金太祖",
          "name": "完颜阿骨打",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1115 — 公元1123",
          "from": 1115,
          "to": 1123,
          "reignYears": 8,
          "posthumous": "应乾兴运昭德定功仁明庄孝大圣武元皇帝",
          "mausoleum": "睿陵",
          "parentLabel": "完颜劾里钵之子",
          "parent": null,
          "relation": "起兵建国",
          "tone": "early",
          "epithet": "反辽建国 · 猛安谋克",
          "bio": "女真完颜部首领，以二千五百人起兵反辽，出河店、护步达冈连破辽军，1115年称帝，国号金，都会宁，创女真文字，定猛安谋克制。",
          "events": [
            {
              "year": "1115",
              "text": "称帝，国号金，改元收国。"
            },
            {
              "year": "1116",
              "text": "创女真大字。"
            }
          ],
          "verdict": "以劲旅起于白山黑水，十年而倾辽，开女真入主中原之基。"
        },
        {
          "idx": 1,
          "temple": "金太宗",
          "name": "完颜晟",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1123 — 公元1135",
          "from": 1123,
          "to": 1135,
          "reignYears": 12,
          "posthumous": "体元立德永昭圣烈明肃皇帝",
          "mausoleum": "恭陵",
          "parentLabel": "太祖之弟",
          "parent": 0,
          "relation": "兄终弟及",
          "tone": "early",
          "epithet": "灭辽破宋",
          "bio": "太祖之弟，继位后遣斜也、粘罕等灭辽，1125年俘天祚帝；1127年破汴京，掳徽钦二帝，北宋亡。金之疆域遂跨黄河、据中原。",
          "events": [
            {
              "year": "1125",
              "text": "灭辽，俘天祚帝。"
            },
            {
              "year": "1127",
              "text": "破汴京，北宋亡。"
            }
          ],
          "verdict": "承兄之烈而竟灭辽破宋之功，金室由是入主中原。"
        },
        {
          "idx": 2,
          "temple": "金熙宗",
          "name": "完颜亶",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1135 — 公元1149",
          "from": 1135,
          "to": 1149,
          "reignYears": 14,
          "posthumous": "弘基缵武康靖庄孝皇帝",
          "mausoleum": "思陵",
          "parentLabel": "太祖之孙（宗峻子）",
          "parent": 0,
          "relation": "侄承叔位",
          "tone": "early",
          "epithet": "汉制改革 · 酗酒被弑",
          "bio": "太祖长孙，宗翰等拥立。废勃极烈、行三省六部、定礼乐、兴科举，采汉制而渐柔。后酗酒嗜杀，诛宗室大臣，为完颜亮所弑。",
          "events": [
            {
              "year": "1135",
              "text": "即位，改元天会十三年，行汉官制。"
            },
            {
              "year": "1149",
              "text": "为完颜亮所弑。"
            }
          ],
          "verdict": "以汉制易旧俗，开女真封建化之端；晚节昏暴，禍起萧墙。"
        },
        {
          "idx": 3,
          "temple": "金海陵王",
          "name": "完颜亮",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1149 — 公元1160",
          "from": 1149,
          "to": 1160,
          "reignYears": 11,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "太祖之孙（宗干子）",
          "parent": 0,
          "relation": "弑君自立",
          "tone": "high",
          "epithet": "迁都燕京 · 南征败亡",
          "bio": "太祖之孙，弑熙宗自立。1153年迁都燕京，改称中都，锐意汉化、统一币制；然残暴好杀、广征民力，1161年大举南征宋，为虞允文败于采石，诸将叛于扬州，被弑于瓜洲。",
          "events": [
            {
              "year": "1153",
              "text": "迁都燕京，改称中都，金室重心南移。"
            },
            {
              "year": "1161",
              "text": "南征至采石，兵败，被弑于瓜洲。"
            }
          ],
          "verdict": "迁都燕京，奠定北京为都之始；以黩武致乱，身死国扰。"
        },
        {
          "idx": 4,
          "temple": "金世宗",
          "name": "完颜雍",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1160 — 公元1189",
          "from": 1160,
          "to": 1189,
          "reignYears": 29,
          "posthumous": "光天兴运文德武功圣明仁孝皇帝",
          "mausoleum": "兴陵",
          "parentLabel": "太祖之孙（宗尧子）",
          "parent": 0,
          "relation": "兵变即位",
          "tone": "high",
          "epithet": "大定之治 · 小尧舜",
          "bio": "太祖之孙，海陵南征时于辽阳即位，改元大定。性仁厚节俭，罢南征、与宋议和、劝农桑、整吏治、崇儒术，百姓殷富，史称「大定之治」，比之汉文景，号为「小尧舜」。",
          "events": [
            {
              "year": "1161",
              "text": "即位于辽阳，改元大定。"
            },
            {
              "year": "1164",
              "text": "与宋订隆兴和议，罢兵息民。"
            }
          ],
          "verdict": "以仁俭休养，挽海陵之弊，金之全盛，世宗之世也。"
        },
        {
          "idx": 5,
          "temple": "金章宗",
          "name": "完颜璟",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1189 — 公元1208",
          "from": 1189,
          "to": 1208,
          "reignYears": 19,
          "posthumous": "天光继统大义中肃昭融博达章武弘文皇帝",
          "mausoleum": "道陵",
          "parentLabel": "世宗之孙（显宗允恭子）",
          "parent": 4,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "明昌之治 · 崇文",
          "bio": "世宗之孙，太子允恭之子。性雅好文，大兴礼乐、修《金律》、定科举，文化极盛，史称「明昌之治」。然宠李师儿、任胥持国，又连年征宋、黄河屡决，国力渐衰。",
          "events": [
            {
              "year": "1189",
              "text": "即位，改元明昌。"
            },
            {
              "year": "1201",
              "text": "颁《泰和律义》，法制大备。"
            }
          ],
          "verdict": "文治之盛，金室之冠；而尚文轻武，蒙古之患已迫北陲。"
        },
        {
          "idx": 6,
          "temple": "金卫绍王",
          "name": "完颜永济",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1208 — 公元1214",
          "from": 1208,
          "to": 1214,
          "reignYears": 6,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "世宗之子",
          "parent": 4,
          "relation": "兄终弟及",
          "tone": "high",
          "epithet": "蒙古起兵 · 而被弑",
          "bio": "世宗第七子，章宗无子而立。时成吉思汗统一蒙古，屡犯北边，卫绍王处置失当，屡败，中都危急，后为胡沙虎所弑。",
          "events": [
            {
              "year": "1208",
              "text": "即位，改元大安。"
            },
            {
              "year": "1211",
              "text": "蒙古大举南侵，金军屡败。"
            }
          ],
          "verdict": "值强敌初兴而乏应变之才，金室之祸，自此不可制。"
        },
        {
          "idx": 7,
          "temple": "金宣宗",
          "name": "完颜珣",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1214 — 公元1224",
          "from": 1214,
          "to": 1224,
          "reignYears": 10,
          "posthumous": "继天兴统述道勤仁英武圣孝皇帝",
          "mausoleum": "德陵",
          "parentLabel": "世宗之孙（显宗长子）",
          "parent": 4,
          "relation": "兄终弟及",
          "tone": "high",
          "epithet": "迁都汴京 · 南迁河北",
          "bio": "卫绍王被弑后立。蒙古逼中都，1214年迁都汴京，河北、山东尽失，又南侵宋以补国用，三面受敌，国益蹙。",
          "events": [
            {
              "year": "1214",
              "text": "避蒙古，迁都汴京，中都旋陷。"
            }
          ],
          "verdict": "一迁而弃北方，再去南伐，金之速亡，宣宗之失为多。"
        },
        {
          "idx": 8,
          "temple": "金哀宗",
          "name": "完颜守绪",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1224 — 公元1234",
          "from": 1224,
          "to": 1234,
          "reignYears": 10,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "宣宗之子",
          "parent": 7,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "抗蒙图存 · 蔡州自焚",
          "bio": "宣宗第三子，即位后罢南伐、集中兵力抗蒙，任完颜陈和尚等屡挫蒙军，然大势已去。1233年弃汴奔蔡州，1234年蒙宋联军破城，哀宗传位完颜承麟后自焚，金亡。",
          "events": [
            {
              "year": "1233",
              "text": "弃汴京，奔蔡州。"
            },
            {
              "year": "1234",
              "text": "蒙宋联军破蔡州，哀宗自焚，金亡。"
            }
          ],
          "verdict": "知不可为而勉力为之，以死殉社稷，金之末主，较有风骨。"
        }
      ],
      "genealogy": true,
      "extraEdges": []
    },
  'yuan': {
      "id": "yuan",
      "name": "元",
      "fullName": "大元",
      "shortName": "元",
      "volume": "卷二十一",
      "brandTitle": "卷二十一 · 大元 · 玉牒序",
      "verticalTitle": "大元玉牒",
      "seal": [
        "大元",
        "玉牒"
      ],
      "sealChar": "帝",
      "stamp": "元",
      "rulerWord": "帝",
      "titleLabel": "庙号 / 姓名",
      "eraLabel": "年号",
      "span": [
        1271,
        1368
      ],
      "subtitle": "公元一千二百七十一年 — 公元一千三百六十八年 · 九帝 · 九十八年",
      "source": "纪年参酌《元史》《新元史》",
      "intro": "忽必烈取「大哉乾元」建国，崖山灭宋，混一南北，行省之制、宣政辖藏、驿道四通，疆域之广前古未有。中后期帝位屡争、权臣更迭，至正末造，黄河决、红巾起，明军入大都，顺帝北遁，九十八年而中原易主。",
      "genTitle": "孛兒只斤氏世系",
      "periods": [
        {
          "name": "建国一统",
          "from": 1271,
          "to": 1307,
          "note": "忽必烈建元 · 灭南宋",
          "tone": "early"
        },
        {
          "name": "中后期",
          "from": 1307,
          "to": 1368,
          "note": "帝位纷争 · 红巾起义",
          "tone": "late"
        }
      ],
      "milestones": [
        {
          "year": 1271,
          "title": "忽必烈建元",
          "desc": "取《易》「大哉乾元」，定国号大元，都大都。",
          "idx": 0
        },
        {
          "year": 1279,
          "title": "崖山灭宋",
          "desc": "灭南宋，混一南北，疆域之广前古未有。",
          "idx": 0
        },
        {
          "year": 1351,
          "title": "红巾军起义",
          "desc": "韩山童、刘福通以白莲教起兵，天下响应。",
          "idx": 8
        },
        {
          "year": 1368,
          "title": "明军入大都",
          "desc": "徐达克大都，顺帝北遁，元亡（北元续存漠北）。",
          "idx": 8
        }
      ],
      "emperors": [
        {
          "idx": 0,
          "temple": "元世祖",
          "name": "孛儿只斤·忽必烈",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1271 — 公元1301",
          "from": 1271,
          "to": 1301,
          "reignYears": 30,
          "posthumous": "圣德神功文武皇帝",
          "mausoleum": "—",
          "parentLabel": "拖雷之子（成吉思汗之孙）",
          "parent": null,
          "relation": "建国称帝",
          "tone": "early",
          "epithet": "建元一统 · 行省之制",
          "bio": "成吉思汗之孙、拖雷第四子。1271年定国号大元，1279年灭南宋，结束数百年分裂。行省制度、设宣政院辖吐蕃、置澎湖巡检司，修大运河、开海运，疆域横跨欧亚，中外交通极盛。",
          "events": [
            {
              "year": "1271",
              "text": "定国号大元，改元至元，都大都。"
            },
            {
              "year": "1279",
              "text": "灭南宋，天下一统。"
            },
            {
              "year": "1280",
              "text": "设宣政院，西藏正式入中央版图。"
            }
          ],
          "verdict": "以蒙古之雄才兼采汉制，一统寰宇、立行省之规，影响及于后世。"
        },
        {
          "idx": 1,
          "temple": "元成宗",
          "name": "孛儿只斤·铁穆耳",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1301 — 公元1313",
          "from": 1301,
          "to": 1313,
          "reignYears": 12,
          "posthumous": "钦明广孝皇帝",
          "mausoleum": "—",
          "parentLabel": "世祖之孙（真金之子）",
          "parent": 0,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "守成息兵",
          "bio": "世祖之孙，真金第三子。即位后罢征日本、安南，与诸汗国修好，减赋恤民，社会暂安，史称「大德之治」。",
          "events": [
            {
              "year": "1294",
              "text": "即位，改元元贞。"
            },
            {
              "year": "1302",
              "text": "与西北诸汗国议和，边境粗安。"
            }
          ],
          "verdict": "以休养生息承世祖之后，守成得宜，然元室之弊已深。"
        },
        {
          "idx": 2,
          "temple": "元武宗",
          "name": "孛儿只斤·海山",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1313 — 公元1317",
          "from": 1313,
          "to": 1317,
          "reignYears": 4,
          "posthumous": "仁惠宣孝皇帝",
          "mausoleum": "—",
          "parentLabel": "成宗之侄（答剌麻八剌子）",
          "parent": 1,
          "relation": "兄终弟及",
          "tone": "late",
          "epithet": "加封孔子 · 滥赏",
          "bio": "成宗无子，海山自漠北入继。加封孔子为「大成至圣文宣王」，然滥赏宗室、挥霍无度，国用大耗。",
          "events": [
            {
              "year": "1307",
              "text": "即位，改元至大。"
            },
            {
              "year": "1308",
              "text": "加封孔子大成至圣文宣王。"
            }
          ],
          "verdict": "崇儒有足称，而赏赐无节，开中后期财政之弊。"
        },
        {
          "idx": 3,
          "temple": "元仁宗",
          "name": "孛儿只斤·爱育黎拔力八达",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1317 — 公元1325",
          "from": 1317,
          "to": 1325,
          "reignYears": 8,
          "posthumous": "圣文钦孝皇帝",
          "mausoleum": "—",
          "parentLabel": "武宗之弟",
          "parent": 2,
          "relation": "兄终弟及",
          "tone": "late",
          "epithet": "恢复科举 · 延祐经理",
          "bio": "武宗之弟，兄终弟及。尊儒术、减冗官、行「延祐经理」清查田赋，1315年恢复科举取士，汉文化得以延绵。然奉养母后、储位之争，政多牵制。",
          "events": [
            {
              "year": "1315",
              "text": "恢复科举，以程朱理学取士。"
            }
          ],
          "verdict": "以复科举、崇理学，为元室文脉留一线，惜在位多制肘。"
        },
        {
          "idx": 4,
          "temple": "元英宗",
          "name": "孛儿只斤·硕德八剌",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1325 — 公元1329",
          "from": 1325,
          "to": 1329,
          "reignYears": 4,
          "posthumous": "睿圣文孝皇帝",
          "mausoleum": "—",
          "parentLabel": "仁宗之子",
          "parent": 3,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "至治新政 · 南坡之变",
          "bio": "仁宗长子，锐意图治，任拜住、张珪，颁《大元通制》、裁冗官、减赋役，号「至治新政」。然触动蒙古旧贵族利益，至治三年为铁失等弑于南坡。",
          "events": [
            {
              "year": "1323",
              "text": "颁《大元通制》，旋遇南坡之变被弑。"
            }
          ],
          "verdict": "欲以法治整饬国政，惜操之过急，身殉新政。"
        },
        {
          "idx": 5,
          "temple": "元泰定帝",
          "name": "孛儿只斤·也孙铁木儿",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1329 — 公元1334",
          "from": 1329,
          "to": 1334,
          "reignYears": 5,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "世祖曾孙（晋王甘麻剌子）",
          "parent": 1,
          "relation": "宗室入继",
          "tone": "late",
          "epithet": "守成无大更",
          "bio": "晋王甘麻剌之子，英宗被弑后入继。承平守成、宽恤民力，然朝政多仍旧弊，崩后两都争立，帝位遂乱。",
          "events": [
            {
              "year": "1324",
              "text": "即位，改元泰定。"
            }
          ],
          "verdict": "以宗室镇北而入主，能安一时，不能弭后来之争。"
        },
        {
          "idx": 6,
          "temple": "元文宗",
          "name": "孛儿只斤·图帖睦尔",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1334 — 公元1338",
          "from": 1334,
          "to": 1338,
          "reignYears": 4,
          "posthumous": "圣明元孝皇帝",
          "mausoleum": "—",
          "parentLabel": "武宗之子（明宗弟）",
          "parent": 2,
          "relation": "两都争立",
          "tone": "late",
          "epithet": "奎章阁 · 文治",
          "bio": "武宗次子，两都之战后即位，迎兄明宗，明宗暴崩后复立。建奎章阁、集儒臣修《经世大典》，雅好文艺，然权臣燕铁木儿专横，实权旁落。",
          "events": [
            {
              "year": "1329",
              "text": "建奎章阁学士院，修《经世大典》。"
            }
          ],
          "verdict": "以文雅称，而帝位得之于争，政出权臣。"
        },
        {
          "idx": 7,
          "temple": "元宁宗",
          "name": "孛儿只斤·懿璘质班",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1338 — 公元1339",
          "from": 1338,
          "to": 1339,
          "reignYears": 1,
          "posthumous": "冲圣嗣孝皇帝",
          "mausoleum": "—",
          "parentLabel": "明宗之子（文宗侄）",
          "parent": 2,
          "relation": "兄终弟及",
          "tone": "late",
          "epithet": "七岁短祚",
          "bio": "明宗次子，文宗崩后为燕铁木儿所立，年仅七岁，在位五十余日而崩。",
          "events": [
            {
              "year": "1332",
              "text": "即位，改元至顺三年，旋崩。"
            }
          ],
          "verdict": "冲龄践阼，未及施政，权臣抉择之棋子而已。"
        },
        {
          "idx": 8,
          "temple": "元顺帝",
          "name": "孛儿只斤·妥懽帖睦尔",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1339 — 公元1368",
          "from": 1339,
          "to": 1368,
          "reignYears": 29,
          "posthumous": "顺皇帝",
          "mausoleum": "—",
          "parentLabel": "明宗之子（宁宗兄）",
          "parent": 2,
          "relation": "兄终弟及",
          "tone": "late",
          "epithet": "至正之变 · 北遁",
          "bio": "明宗长子，宁宗崩后立。前期伯颜专权，后亲政行「至正新政」、修《辽史》《金史》《宋史》，一度中兴。然黄河屡决、赋役繁重，红巾军起，1368年明军入大都，顺帝北遁漠北，史称北元，元之中原统治终。",
          "events": [
            {
              "year": "1340",
              "text": "罢伯颜，亲政，行至正新政。"
            },
            {
              "year": "1351",
              "text": "红巾军起义，天下大乱。"
            },
            {
              "year": "1368",
              "text": "明军入大都，顺帝北遁，元亡。"
            }
          ],
          "verdict": "享国最久，始欲有为而终失天下；北遁存祀，元祚遂分北元与明。"
        }
      ],
      "genealogy": true,
      "extraEdges": []
    },
  'ming': {
      "id": "ming",
      "name": "明",
      "fullName": "大明",
      "shortName": "明",
      "volume": "卷二十二",
      "brandTitle": "卷二十二 · 大明 · 玉牒序",
      "verticalTitle": "大明玉牒",
      "seal": [
        "大明",
        "玉牒"
      ],
      "sealChar": "帝",
      "stamp": "明",
      "rulerWord": "帝",
      "titleLabel": "庙号 / 姓名",
      "eraLabel": "年号",
      "span": [
        1368,
        1644
      ],
      "subtitle": "公元一千三百六十八年 — 公元一千六百四十四年 · 十六帝 · 国祚二百七十七年",
      "source": "纪年参酌《明史》《明实录》",
      "intro": "朱元璋起于布衣，驱元复汉，废丞相、定里甲，立三百年之制；成祖迁都北京、郑和七下西洋，国威远被。仁宣之后，土木、嘉靖、万历诸朝和战交织，张居正一条鞭法一度中兴；终以党争、阉祸、民变与辽东之患，甲申一役，崇祯殉国煤山，十六帝二百七十七年而终。",
      "genTitle": "朱氏世系",
      "periods": [
        {
          "name": "开国与永乐",
          "from": 1368,
          "to": 1435,
          "note": "洪武定制 · 郑和下西洋",
          "tone": "early"
        },
        {
          "name": "中期",
          "from": 1435,
          "to": 1573,
          "note": "土木之变 · 嘉靖隆庆",
          "tone": "high"
        },
        {
          "name": "晚明",
          "from": 1573,
          "to": 1644,
          "note": "万历怠政 · 甲申国变",
          "tone": "late"
        }
      ],
      "milestones": [
        {
          "year": 1368,
          "title": "朱元璋称帝",
          "desc": "朱元璋即位于应天，国号明，改元洪武，徐达克大都。",
          "idx": 0
        },
        {
          "year": 1405,
          "title": "郑和首下西洋",
          "desc": "郑和奉永乐帝命率船队七下西洋，远至东非。",
          "idx": 2
        },
        {
          "year": 1449,
          "title": "土木之变",
          "desc": "英宗亲征瓦剌被俘，于谦拥立景帝，京师保卫战。",
          "idx": 4
        },
        {
          "year": 1572,
          "title": "张居正改革",
          "desc": "行一条鞭法、考成法，太仓积粟充盈。",
          "idx": 10
        },
        {
          "year": 1644,
          "title": "甲申国变",
          "desc": "李自成入北京，崇祯自缢煤山，明亡。",
          "idx": 15
        }
      ],
      "emperors": [
        {
          "idx": 0,
          "temple": "明太祖",
          "name": "朱元璋",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1368 — 公元1399",
          "from": 1368,
          "to": 1399,
          "reignYears": 31,
          "posthumous": "高皇帝",
          "mausoleum": "孝陵",
          "parentLabel": "朱五四之子",
          "parent": null,
          "relation": "起兵开国",
          "tone": "early",
          "epithet": "布衣天子 · 洪武定制",
          "bio": "字国瑞，濠州钟离人，贫农出身。起于郭子兴部，渡江取集庆，1368年称帝，国号明，都应天，遣徐达北伐克大都。废丞相、设内阁雏形、立锦衣卫、行八股取士、定里甲黄册，严刑峻法、大杀功臣，奠三百年之基。",
          "events": [
            {
              "year": "1368",
              "text": "即帝位，国号明，改元洪武，克大都。"
            },
            {
              "year": "1380",
              "text": "废丞相，权分六部，强化皇权。"
            },
            {
              "year": "1398",
              "text": "崩，太孙建文帝立。"
            }
          ],
          "verdict": "以布衣得天下、以制度锁天下，勤政而多疑，明之强与明之弊，皆自洪武始。"
        },
        {
          "idx": 1,
          "temple": "明惠帝",
          "name": "朱允炆",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1399 — 公元1403",
          "from": 1399,
          "to": 1403,
          "reignYears": 4,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "太子朱标之子（太祖孙）",
          "parent": 0,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "建文削藩 · 靖难之役",
          "bio": "太祖长孙，太子朱标之子。即位后宽刑省赋、锐意削藩，燕王朱棣起「靖难」兵，攻破南京，宫中起火，建文帝下落成谜。",
          "events": [
            {
              "year": "1399",
              "text": "削藩，燕王朱棣起兵靖难。"
            },
            {
              "year": "1402",
              "text": "燕军入南京，建文帝失踪。"
            }
          ],
          "verdict": "仁厚而急于削藩，谋事不密，遂失其位，千古疑案。"
        },
        {
          "idx": 2,
          "temple": "明成祖",
          "name": "朱棣",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1403 — 公元1425",
          "from": 1403,
          "to": 1425,
          "reignYears": 22,
          "posthumous": "文皇帝",
          "mausoleum": "长陵",
          "parentLabel": "太祖第四子（燕王）",
          "parent": 0,
          "relation": "靖难夺位",
          "tone": "early",
          "epithet": "永乐盛世 · 郑和下西洋",
          "bio": "太祖第四子，封燕王，以「靖难」夺位，改元永乐。迁都北京、修紫禁城、编《永乐大典》、设东厂，遣郑和七下西洋、五次亲征漠北，武功文治并盛，明室臻于极盛。",
          "events": [
            {
              "year": "1405",
              "text": "遣郑和首下西洋。"
            },
            {
              "year": "1408",
              "text": "《永乐大典》成。"
            },
            {
              "year": "1421",
              "text": "正式迁都北京。"
            }
          ],
          "verdict": "以篡得国而能开创永乐之盛，气魄宏阔；设东厂、任宦官，亦遗后患。"
        },
        {
          "idx": 3,
          "temple": "明仁宗",
          "name": "朱高炽",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1425 — 公元1426",
          "from": 1425,
          "to": 1426,
          "reignYears": 1,
          "posthumous": "昭皇帝",
          "mausoleum": "献陵",
          "parentLabel": "成祖长子",
          "parent": 2,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "洪熙之治",
          "bio": "成祖长子，监国多年，即位后宽刑薄赋、停止下西洋与采办，与民休息，惜在位十月而崩。",
          "events": [
            {
              "year": "1424",
              "text": "即位，改元洪熙，罢不急之役。"
            }
          ],
          "verdict": "以宽仁纠正永乐之繁费，惜天不假年。"
        },
        {
          "idx": 4,
          "temple": "明宣宗",
          "name": "朱瞻基",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1426 — 公元1436",
          "from": 1426,
          "to": 1436,
          "reignYears": 10,
          "posthumous": "章皇帝",
          "mausoleum": "景陵",
          "parentLabel": "仁宗之子",
          "parent": 3,
          "relation": "父死子继",
          "tone": "early",
          "epithet": "仁宣之治 · 促织天子",
          "bio": "仁宗长子，宽仁勤政，任「三杨」辅政，减赋省刑、整饬吏治，与仁宗并称「仁宣之治」。然好促织、斗蟋蟀，设内书堂教宦官读书，为后世宦官干政开方便之门。",
          "events": [
            {
              "year": "1425",
              "text": "即位，改元宣德，三杨辅政。"
            },
            {
              "year": "1435",
              "text": "崩，英宗立，宦官王振渐用事。"
            }
          ],
          "verdict": "守成之治足称小康，而宠宦官、好细娱，遗患正统以后。"
        },
        {
          "idx": 5,
          "temple": "明英宗",
          "name": "朱祁镇",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1436 — 公元1458",
          "from": 1436,
          "to": 1458,
          "reignYears": 22,
          "posthumous": "睿皇帝",
          "mausoleum": "裕陵",
          "parentLabel": "宣宗之子",
          "parent": 4,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "土木之变 · 夺门复辟",
          "bio": "宣宗长子，宠宦官王振。正统十四年亲征瓦剌，土木堡大败被俘，弟景帝即位；次年被释，幽居南宫七年，景泰八年「夺门之变」复辟，改元天顺，冤杀于谦。临终废宫妃殉葬之制，为明代一善政。",
          "events": [
            {
              "year": "1449",
              "text": "土木之变，被瓦剌俘虏。"
            },
            {
              "year": "1457",
              "text": "夺门之变复辟，改元天顺，杀于谦。"
            },
            {
              "year": "1464",
              "text": "遗诏罢宫妃殉葬。"
            }
          ],
          "verdict": "一俘一复，两度改元，宠信与猜忌皆极，独罢殉葬一诏，差强人意。"
        },
        {
          "idx": 6,
          "temple": "明代宗",
          "name": "朱祁钰",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1458 — 公元1466",
          "from": 1458,
          "to": 1466,
          "reignYears": 8,
          "posthumous": "景皇帝",
          "mausoleum": "景泰陵",
          "parentLabel": "宣宗之子（英宗弟）",
          "parent": 4,
          "relation": "兄终弟及（危难受命）",
          "tone": "high",
          "epithet": "京师保卫战",
          "bio": "宣宗次子，英宗被俘后于危难中即位，改元景泰。任于谦坚守北京，击退瓦剌，保住社稷；后英宗归，兄弟猜忌，景泰八年被夺门废黜。",
          "events": [
            {
              "year": "1449",
              "text": "即帝位，任于谦，京师保卫战获胜。"
            },
            {
              "year": "1457",
              "text": "英宗复辟，被废。"
            }
          ],
          "verdict": "受命于败军之际，一战存国，功在社稷；终困于权位之争。"
        },
        {
          "idx": 7,
          "temple": "明宪宗",
          "name": "朱见深",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1466 — 公元1489",
          "from": 1466,
          "to": 1489,
          "reignYears": 23,
          "posthumous": "纯皇帝",
          "mausoleum": "茂陵",
          "parentLabel": "英宗之子",
          "parent": 5,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "成化之治 · 宠万贵妃",
          "bio": "英宗长子，即位后为于谦平反，平荆襄流民、征女真，设西厂，宠万贵妃、任汪直，传奉官滥授，朝政渐弛。",
          "events": [
            {
              "year": "1465",
              "text": "即位，改元成化，为于谦昭雪。"
            },
            {
              "year": "1477",
              "text": "设西厂，汪直用事。"
            }
          ],
          "verdict": "能雪前朝之冤而溺于私宠，成化之政，瑕瑜互见。"
        },
        {
          "idx": 8,
          "temple": "明孝宗",
          "name": "朱祐樘",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1489 — 公元1507",
          "from": 1489,
          "to": 1507,
          "reignYears": 18,
          "posthumous": "敬皇帝",
          "mausoleum": "泰陵",
          "parentLabel": "宪宗之子",
          "parent": 7,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "弘治中兴",
          "bio": "宪宗第三子，幼历艰险。即位后勤政宽仁、罢传奉官、斥佞幸、重纳谏，侍奉张皇后如匹敌，不纳妃嫔，史称「弘治中兴」，为明中后期最称治世。",
          "events": [
            {
              "year": "1487",
              "text": "即位，改元弘治，刷新吏治。"
            },
            {
              "year": "1505",
              "text": "崩，武宗立。"
            }
          ],
          "verdict": "以仁厚勤谨挽成化之弊，明室之中兴，孝宗一人而已。"
        },
        {
          "idx": 9,
          "temple": "明武宗",
          "name": "朱厚照",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1507 — 公元1524",
          "from": 1507,
          "to": 1524,
          "reignYears": 17,
          "posthumous": "毅皇帝",
          "mausoleum": "康陵",
          "parentLabel": "孝宗之子",
          "parent": 8,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "正德嬉游 · 无嗣而终",
          "bio": "孝宗长子，自号「大将军」，建豹房、纵游乐、亲征应州，宠宦官刘瑾、江彬，朝政荒诞。无子，崩后由兴献王之子入继。",
          "events": [
            {
              "year": "1510",
              "text": "诛宦官刘瑾。"
            },
            {
              "year": "1519",
              "text": "宁王之乱，亲征平之。"
            }
          ],
          "verdict": "以天子而好武戏，虽无大恶于民，而国政久荒。"
        },
        {
          "idx": 10,
          "temple": "明世宗",
          "name": "朱厚熜",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1524 — 公元1568",
          "from": 1524,
          "to": 1568,
          "reignYears": 44,
          "posthumous": "肃皇帝",
          "mausoleum": "永陵",
          "parentLabel": "兴献王朱祐杬之子",
          "parent": 7,
          "relation": "旁支入继",
          "tone": "high",
          "epithet": "大礼议 · 嘉靖修道",
          "bio": "宪宗之孙、兴献王之子，武宗无嗣入继。初以「大礼议」争生父尊号，杖罚群臣、巩固皇权；中年以后笃信道教，二十余年不视朝，严嵩专权，庚戌之变、倭寇猖獗，然亦修复边防、汰冗费。",
          "events": [
            {
              "year": "1521",
              "text": "入继大统，改元嘉靖。"
            },
            {
              "year": "1524",
              "text": "大礼议定，左顺门杖百官。"
            },
            {
              "year": "1550",
              "text": "庚戌之变，俺答兵逼北京。"
            }
          ],
          "verdict": "以议礼立威、以修道废政，猜忌而能制权臣，功过参半。"
        },
        {
          "idx": 11,
          "temple": "明穆宗",
          "name": "朱载坖",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1568 — 公元1574",
          "from": 1568,
          "to": 1574,
          "reignYears": 6,
          "posthumous": "庄皇帝",
          "mausoleum": "昭陵",
          "parentLabel": "世宗之子",
          "parent": 10,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "隆庆开关 · 俺答封贡",
          "bio": "世宗第三子，即位后革嘉靖弊政、平反海瑞诸臣，隆庆元年开放海禁（隆庆开关），与蒙古俺答议和封贡，互市不绝，边患大纾，为万历富庶奠基。",
          "events": [
            {
              "year": "1567",
              "text": "隆庆开关，弛海禁。"
            },
            {
              "year": "1571",
              "text": "俺答封贡，与蒙古互市。"
            }
          ],
          "verdict": "以宽政开关、以和议安边，六年之间，为明延数十年之祚。"
        },
        {
          "idx": 12,
          "temple": "明神宗",
          "name": "朱翊钧",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1574 — 公元1619",
          "from": 1574,
          "to": 1619,
          "reignYears": 45,
          "posthumous": "显皇帝",
          "mausoleum": "定陵",
          "parentLabel": "穆宗之子",
          "parent": 11,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "万历新政 · 长期怠政",
          "bio": "穆宗第三子，即位年十岁，张居正辅政，行考成法、一条鞭法，太仓积粟充盈，边疆镇抚有方。张居正死后亲政，因国本之争与群臣相持，二十余年不朝、不补官，党争渐起，辽东女真乘势崛起。",
          "events": [
            {
              "year": "1572",
              "text": "即位，改元万历，张居正辅政。"
            },
            {
              "year": "1581",
              "text": "推行一条鞭法。"
            },
            {
              "year": "1616",
              "text": "努尔哈赤建后金，辽东告急。"
            }
          ],
          "verdict": "前十年富庶冠于明世，后三十余年怠政，明之由盛转亡，神宗实当其冲。"
        },
        {
          "idx": 13,
          "temple": "明光宗",
          "name": "朱常洛",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1619 — 公元1620",
          "from": 1619,
          "to": 1620,
          "reignYears": 1,
          "posthumous": "贞皇帝",
          "mausoleum": "庆陵",
          "parentLabel": "神宗之子",
          "parent": 12,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "红丸案 · 一月天子",
          "bio": "神宗长子，国本之争多年始得立。即位后罢矿税、发内帑犒边，锐欲有为，然纵欲体虚，服「红丸」后暴崩，在位仅一月，引发「红丸案」。",
          "events": [
            {
              "year": "1620",
              "text": "即位，改元泰昌，旋服红丸崩。"
            }
          ],
          "verdict": "多难而立，欲革积弊而忽焉殂落，明事至此益不可为。"
        },
        {
          "idx": 14,
          "temple": "明熹宗",
          "name": "朱由校",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1620 — 公元1627",
          "from": 1620,
          "to": 1627,
          "reignYears": 7,
          "posthumous": "哲皇帝",
          "mausoleum": "德陵",
          "parentLabel": "光宗之子",
          "parent": 13,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "木匠天子 · 魏阉乱政",
          "bio": "光宗长子，酷爱木工，以斧凿自娱，大权尽委宦官魏忠贤，厂卫横行、东林党人遭屠戮，辽东失守、奢安之乱并起，明室溃烂已极。",
          "events": [
            {
              "year": "1621",
              "text": "即位，改元天启，魏忠贤渐专权。"
            },
            {
              "year": "1626",
              "text": "宁远之战，袁崇焕挫后金。"
            }
          ],
          "verdict": "以巧手而疏于国政，阉祸之烈，有明一代之最。"
        },
        {
          "idx": 15,
          "temple": "明思宗",
          "name": "朱由检",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1627 — 公元1644",
          "from": 1627,
          "to": 1644,
          "reignYears": 17,
          "posthumous": "烈皇帝",
          "mausoleum": "思陵",
          "parentLabel": "光宗之子（熹宗弟）",
          "parent": 13,
          "relation": "兄终弟及",
          "tone": "late",
          "epithet": "铲除魏阉 · 甲申殉国",
          "bio": "光宗第五子，熹宗无子而立。即位即诛魏忠贤、起用东林，然性多疑果急，十七年易五十相、督师换将频仍，加剿饷练饷，民变愈炽。崇祯十七年，李自成入北京，帝自缢于煤山，明亡。",
          "events": [
            {
              "year": "1627",
              "text": "即位，改元崇祯，诛魏忠贤。"
            },
            {
              "year": "1644",
              "text": "李自成破北京，帝自缢煤山，明亡。"
            }
          ],
          "verdict": "非亡国之君，而当亡国之运；勤政而不能用人，终以身殉社稷，后世多为之扼腕。"
        }
      ],
      "genealogy": true,
      "extraEdges": []
    },
  'qing': {
      "id": "qing",
      "name": "清",
      "fullName": "大清",
      "shortName": "清",
      "volume": "卷二十三",
      "brandTitle": "卷二十三 · 大清 · 玉牒序",
      "verticalTitle": "大清玉牒",
      "seal": [
        "大清",
        "玉牒"
      ],
      "sealChar": "帝",
      "stamp": "清",
      "rulerWord": "帝",
      "titleLabel": "庙号 / 姓名",
      "eraLabel": "年号",
      "span": [
        1636,
        1912
      ],
      "subtitle": "公元一千六百三十六年 — 公元一千九百一十二年 · 十一帝 · 二百七十七年",
      "source": "纪年参酌《清史稿》《清实录》",
      "intro": "女真努尔哈赤以八旗崛起辽东，皇太极改号大清，世祖入关定鼎燕京。康雍乾三朝平内乱、拓边疆、设军机、摊丁入亩，版图与文治臻于极盛；然闭关自守，至鸦片战争国门洞开，内忧外患交迫，戊戌变法不成，辛亥一役，宣统逊位，二千余年帝制遂终。",
      "genTitle": "愛新覺羅氏世系",
      "periods": [
        {
          "name": "入关定鼎",
          "from": 1636,
          "to": 1661,
          "note": "改号大清 · 定都北京",
          "tone": "early"
        },
        {
          "name": "康雍乾盛世",
          "from": 1661,
          "to": 1796,
          "note": "平三藩 · 拓疆设治",
          "tone": "high"
        },
        {
          "name": "晚清",
          "from": 1796,
          "to": 1912,
          "note": "鸦片战争 · 辛亥逊位",
          "tone": "late"
        }
      ],
      "milestones": [
        {
          "year": 1636,
          "title": "皇太极改号大清",
          "desc": "皇太极改国号大清，改元崇德。",
          "idx": 1
        },
        {
          "year": 1644,
          "title": "清军入关",
          "desc": "吴三桂引清军入关，定都北京，顺治帝即位。",
          "idx": 2
        },
        {
          "year": 1683,
          "title": "统一台湾",
          "desc": "施琅平台湾，设台湾府隶福建。",
          "idx": 3
        },
        {
          "year": 1840,
          "title": "鸦片战争",
          "desc": "英军来犯，订《南京条约》，近代史开端。",
          "idx": 6
        },
        {
          "year": 1912,
          "title": "宣统退位",
          "desc": "辛亥革命后宣统帝逊位，二千余年帝制终结。",
          "idx": 9
        }
      ],
      "emperors": [
        {
          "idx": 0,
          "temple": "清太祖",
          "name": "爱新觉罗·努尔哈赤",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1636 — 公元1646",
          "from": 1636,
          "to": 1646,
          "reignYears": 10,
          "posthumous": "承天广运圣德神功肇纪立极仁孝武皇帝",
          "mausoleum": "福陵",
          "parentLabel": "建州左卫觉昌安之孙",
          "parent": null,
          "relation": "起兵建国",
          "tone": "early",
          "epithet": "统一女真 · 建后金",
          "bio": "建州女真首领，以十三副遗甲起兵，统一建州及海西、野人女真，创八旗制度、制满文，1616年称汗，国号金（史称后金），萨尔浒之战大破明军。旋攻宁远，为袁崇焕所败，未几崩。",
          "events": [
            {
              "year": "1616",
              "text": "称汗，建后金，改元天命。"
            },
            {
              "year": "1619",
              "text": "萨尔浒之战，大破明军。"
            }
          ],
          "verdict": "以八旗之制崛起辽东，清室之基，自太祖而立。"
        },
        {
          "idx": 1,
          "temple": "清太宗",
          "name": "爱新觉罗·皇太极",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1646 — 公元1662",
          "from": 1646,
          "to": 1662,
          "reignYears": 16,
          "posthumous": "应天兴国弘德彰武宽温仁圣睿孝敬敏昭定隆道显功文皇帝",
          "mausoleum": "昭陵",
          "parentLabel": "努尔哈赤第八子",
          "parent": 0,
          "relation": "兄终弟及",
          "tone": "early",
          "epithet": "改号大清 · 松锦大捷",
          "bio": "努尔哈赤第八子，继汗位。改女真为满洲，1636年改国号大清、称帝，设六部、开科举、收降蒙古、征朝鲜，松锦之战破明军主力，为入关铺路。未及入关而崩。",
          "events": [
            {
              "year": "1636",
              "text": "改国号大清，改元崇德，称帝。"
            },
            {
              "year": "1642",
              "text": "松锦之战，破明蓟辽总督洪承畴。"
            }
          ],
          "verdict": "以制度与武功并重，完入关之势，清之开国，太宗功居其半。"
        },
        {
          "idx": 2,
          "temple": "清世祖",
          "name": "爱新觉罗·福临",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1662 — 公元1679",
          "from": 1662,
          "to": 1679,
          "reignYears": 17,
          "posthumous": "体天隆运定统建极英睿钦文显武大德弘功至仁纯孝章皇帝",
          "mausoleum": "孝陵",
          "parentLabel": "皇太极第九子",
          "parent": 1,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "入关定鼎",
          "bio": "皇太极幼子，即位年仅六岁，叔父多尔衮摄政。1644年吴三桂引清军入关，击败李自成，定都北京，是为清朝入主中原之始。亲政后罢多尔衮、整饬吏治、尊崇儒术，然英年早逝。",
          "events": [
            {
              "year": "1644",
              "text": "清军入关，定都北京，改元顺治。"
            },
            {
              "year": "1650",
              "text": "多尔衮卒，世祖亲政。"
            }
          ],
          "verdict": "以冲龄入主华夏，定鼎之力多出摄政，而亲政亦能修文。"
        },
        {
          "idx": 3,
          "temple": "清圣祖",
          "name": "爱新觉罗·玄烨",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1679 — 公元1735",
          "from": 1679,
          "to": 1735,
          "reignYears": 56,
          "posthumous": "合天弘运文武睿哲恭俭宽裕孝敬诚信中和功德大成仁皇帝",
          "mausoleum": "景陵",
          "parentLabel": "世祖之子",
          "parent": 2,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "康熙之治 · 拓疆平乱",
          "bio": "世祖第三子，即位年八岁，鳌拜专权，十六岁擒鳌拜亲政。平三藩、收台湾、败噶尔丹、击沙俄订《尼布楚条约》，行「滋生人丁永不加赋」，编《康熙字典》《全唐诗》，在位六十一年，为清代最久、盛世之基。然储位之争、文字狱亦起于此。",
          "events": [
            {
              "year": "1669",
              "text": "擒鳌拜，亲政。"
            },
            {
              "year": "1681",
              "text": "平定三藩之乱。"
            },
            {
              "year": "1683",
              "text": "统一台湾，设台湾府。"
            },
            {
              "year": "1689",
              "text": "与俄订《尼布楚条约》。"
            }
          ],
          "verdict": "擒权臣、平内乱、拓边疆、修文教，武功文治兼盛，堪比汉武唐宗；晚岁储争，遗祸雍正。"
        },
        {
          "idx": 4,
          "temple": "清世宗",
          "name": "爱新觉罗·胤禛",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1735 — 公元1747",
          "from": 1735,
          "to": 1747,
          "reignYears": 12,
          "posthumous": "敬天昌运建中表正文武英明宽仁信毅睿圣大孝至诚宪皇帝",
          "mausoleum": "泰陵",
          "parentLabel": "圣祖第四子（雍亲王）",
          "parent": 3,
          "relation": "夺嫡继位",
          "tone": "high",
          "epithet": "雍正新政 · 密折摊丁",
          "bio": "圣祖第四子，九子夺嫡中胜出。以铁腕整饬吏治、行「耗羡归公」与「养廉银」、推「摊丁入亩」、设军机处、改土归流、密建储位，勤政苛察，十三年间库帑大充，为乾隆全盛奠基。然文字狱甚烈、待兄弟刻薄。",
          "events": [
            {
              "year": "1723",
              "text": "即位，改元雍正。"
            },
            {
              "year": "1729",
              "text": "设军机处，强化皇权。"
            },
            {
              "year": "1723—1735",
              "text": "推行摊丁入亩、耗羡归公、改土归流。"
            }
          ],
          "verdict": "以严猛矫康熙之宽，财政吏治为之一清；刻薄寡恩，亦其短也。"
        },
        {
          "idx": 5,
          "temple": "清高宗",
          "name": "爱新觉罗·弘历",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1747 — 公元1803",
          "from": 1747,
          "to": 1803,
          "reignYears": 56,
          "posthumous": "法天隆运至诚先觉体元立极敷文奋武钦明孝慈神圣纯皇帝",
          "mausoleum": "裕陵",
          "parentLabel": "世宗第四子",
          "parent": 4,
          "relation": "父死子继",
          "tone": "high",
          "epithet": "乾隆盛世 · 十全武功",
          "bio": "世宗第四子，继位后承康熙、雍正之积，平准噶尔、定回部、大小金川，自诩「十全武功」，疆域极盛；编《四库全书》，文治亦盛。然晚年宠和珅、六下江南、闭关自守，吏治腐败，白莲教起，盛世转衰。",
          "events": [
            {
              "year": "1757",
              "text": "平准噶尔，统一天山北路。"
            },
            {
              "year": "1759",
              "text": "平大小和卓，统一新疆。"
            },
            {
              "year": "1782",
              "text": "《四库全书》告成。"
            }
          ],
          "verdict": "前半生极盛世之隆，后半生开衰落之渐；十全之武功难掩闭关之失。"
        },
        {
          "idx": 6,
          "temple": "清仁宗",
          "name": "爱新觉罗·颙琰",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1803 — 公元1826",
          "from": 1803,
          "to": 1826,
          "reignYears": 23,
          "posthumous": "受天兴运敷化绥猷崇文经武光裕孝恭勤俭端敏英哲睿皇帝",
          "mausoleum": "昌陵",
          "parentLabel": "高宗第十五子",
          "parent": 5,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "嘉庆铲和珅 · 渐衰",
          "bio": "高宗第十五子，太上皇乾隆崩后亲政，即诛和珅、整饬吏治，然积弊已深，川楚白莲教起义九年始平，天理教攻入紫禁城，国力日衰，鸦片战争前夜已至。",
          "events": [
            {
              "year": "1799",
              "text": "乾隆崩，亲政，诛和珅。"
            },
            {
              "year": "1796—1804",
              "text": "平川楚白莲教起义。"
            }
          ],
          "verdict": "能除巨蠹而不能振积弊，守成之主，正当盛衰之交。"
        },
        {
          "idx": 7,
          "temple": "清宣宗",
          "name": "爱新觉罗·旻宁",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1826 — 公元1854",
          "from": 1826,
          "to": 1854,
          "reignYears": 28,
          "posthumous": "效天符运立中体正至文圣武智勇仁慈俭勤孝敏宽定成皇帝",
          "mausoleum": "慕陵",
          "parentLabel": "仁宗次子",
          "parent": 6,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "鸦片战争 · 国门洞开",
          "bio": "仁宗次子，在位间平张格尔叛、行海运漕粮，然 1840 年鸦片战争败于英国，订《南京条约》，割香港岛、开五口通商，中国近代史自此开端；又遇太平天国起于广西，内外交困。",
          "events": [
            {
              "year": "1840",
              "text": "鸦片战争爆发，1842年订《南京条约》。"
            },
            {
              "year": "1851",
              "text": "太平天国起于金田（帝崩之年）。"
            }
          ],
          "verdict": "以俭朴著称而遭千古未有之变局，战守失策，开三千年之创痛。"
        },
        {
          "idx": 8,
          "temple": "清文宗",
          "name": "爱新觉罗·奕詝",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1854 — 公元1864",
          "from": 1854,
          "to": 1864,
          "reignYears": 10,
          "posthumous": "协天翊运执中垂谟懋德振武圣孝渊恭端仁宽敏显皇帝",
          "mausoleum": "定陵",
          "parentLabel": "宣宗第四子",
          "parent": 7,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "咸丰之世 · 内外交困",
          "bio": "宣宗第四子，即位后太平天国席卷江南，英法联军攻入北京、焚圆明园，订《天津条约》《北京条约》，割地赔款，帝避热河，纵情声色，英年崩于承德。",
          "events": [
            {
              "year": "1851",
              "text": "太平天国建都天京（南京）。"
            },
            {
              "year": "1860",
              "text": "英法联军焚圆明园，帝奔热河。"
            }
          ],
          "verdict": "值内忧外患并至之极，虽有勤政之志，而时势已非一人可挽。"
        },
        {
          "idx": 9,
          "temple": "清穆宗",
          "name": "爱新觉罗·载淳",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1864 — 公元1876",
          "from": 1864,
          "to": 1876,
          "reignYears": 12,
          "posthumous": "继天开运受中居正保大定功圣智诚孝信敏恭宽毅皇帝",
          "mausoleum": "惠陵",
          "parentLabel": "文宗之子",
          "parent": 8,
          "relation": "父死子继",
          "tone": "late",
          "epithet": "同治中兴",
          "bio": "文宗长子，即位年六岁，两宫太后（慈安、慈禧）垂帘听政，改元同治。曾国藩、左宗棠、李鸿章等平定太平天国、捻军，办洋务、设总理衙门，史称「同治中兴」。帝亲政后不久崩，慈禧再立幼帝。",
          "events": [
            {
              "year": "1864",
              "text": "曾国荃克天京，太平天国平。"
            },
            {
              "year": "1861",
              "text": "设总理各国事务衙门，洋务运动起。"
            }
          ],
          "verdict": "中兴之业成于臣下与太后，帝以冲龄终，实权始归慈禧。"
        },
        {
          "idx": 10,
          "temple": "清德宗",
          "name": "爱新觉罗·载湉",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1876 — 公元1908",
          "from": 1876,
          "to": 1908,
          "reignYears": 32,
          "posthumous": "同天崇运大中至正经文纬武仁孝睿智端俭宽勤景皇帝",
          "mausoleum": "崇陵",
          "parentLabel": "醇亲王奕譞之子（宣宗孙）",
          "parent": 7,
          "relation": "旁支入继",
          "tone": "late",
          "epithet": "戊戌变法 · 百日维新",
          "bio": "醇亲王之子，同治崩无子，慈禧立为帝，改元光绪。亲政后目睹国势阽危，1898年任康有为、梁启超行「戊戌变法」，百日而为慈禧发动政变所废，幽禁瀛台。甲午战败、庚子之乱，国步艰难，1908年崩。",
          "events": [
            {
              "year": "1894",
              "text": "甲午战争，败于日本，订《马关条约》。"
            },
            {
              "year": "1898",
              "text": "戊戌变法，百日而败，帝被幽禁。"
            }
          ],
          "verdict": "有变法图强之心而困于慈禧之制，壮志难伸，可叹可悯。"
        },
        {
          "idx": 11,
          "temple": "清宣统帝",
          "name": "爱新觉罗·溥仪",
          "courtesy": "—",
          "era": "—",
          "eraSpan": "公元1908 — 公元1912",
          "from": 1908,
          "to": 1912,
          "reignYears": 4,
          "posthumous": "—",
          "mausoleum": "—",
          "parentLabel": "醇亲王载沣之子（德宗侄）",
          "parent": 7,
          "relation": "旁支入继",
          "tone": "late",
          "epithet": "辛亥革命 · 帝制终结",
          "bio": "醇亲王载沣之子，光绪崩无子，三岁即位，改元宣统，父载沣摄政。1911年辛亥革命爆发，各省独立，1912年隆裕太后颁退位诏书，帝逊位，清朝亡，中国二千余年帝制自此终结。",
          "events": [
            {
              "year": "1911",
              "text": "武昌起义，辛亥革命爆发。"
            },
            {
              "year": "1912",
              "text": "宣统退位，清朝亡，帝制终。"
            }
          ],
          "verdict": "以三岁稚儿承二千年帝制之终，退位一诏，画断古今，为数千年王朝史之最后一页。"
        }
      ],
      "genealogy": true,
      "extraEdges": []
    },
  };
})();
