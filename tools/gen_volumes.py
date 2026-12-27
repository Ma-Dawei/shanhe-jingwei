# -*- coding: utf-8 -*-
"""生成 js/volumes.js：上古三代（夏、商、西周）"""
import json, os

OUT = r'D:/WorkBuddy/2026-12-22-20-54-44/shanhe-jingwei/js/volumes.js'


def fy(y):
    return ('前%d' % (-y)) if y < 0 else ('公元%d' % y)


def build(meta, periods, milestones, rulers, approx=True):
    """ruler 可用 dur 连续累加，或显式给 from/to（用于并立政权，国祚带自动分泳道）"""
    cur = meta['span'][0]
    emps = []
    pre = '约' if approx else ''
    explicit = any('yfrom' in r and 'to' in r for r in rulers)
    # 非并立卷：按朝代起讫等比校准各君主年数，使国祚带严密衔接、首尾等于 span
    if not explicit:
        total = meta['span'][1] - meta['span'][0]
        raw = [r['dur'] for r in rulers]
        s = sum(raw)
        if s != total:
            scaled = [max(1, round(d * total / s)) for d in raw]
            scaled[raw.index(max(raw))] += total - sum(scaled)
            rulers = [dict(r, dur=scaled[i]) for i, r in enumerate(rulers)]
    for i, r in enumerate(rulers):
        if 'yfrom' in r and 'to' in r:
            frm, to = r['yfrom'], r['to']
            dur = to - frm
        else:
            frm, to = cur, cur + r['dur']
            dur = r['dur']
            cur = to
        tone = 'early'
        for p in periods:
            if frm < p['to']:
                tone = p['tone']
                break
        e = {
            'idx': i,
            'temple': r['temple'],
            'name': r['name'],
            'courtesy': r.get('courtesy', '—'),
            'era': r.get('era', '—'),
            'eraSpan': r.get('eraSpan', pre + fy(frm) + ' — ' + pre + fy(to)),
            'from': frm,
            'to': to,
            'reignYears': dur,
            'posthumous': r.get('posthumous', '—'),
            'mausoleum': r.get('mausoleum', '—'),
            'parentLabel': r['parentLabel'],
            'parent': r.get('parent'),
            'relation': r['relation'],
            'tone': r.get('tone', tone),
            'epithet': r['epithet'],
            'bio': r['bio'],
            'events': [({'year': '', 'text': ev} if isinstance(ev, str) else {'year': ev[0], 'text': ev[1]}) for ev in r['events']],
            'verdict': r['verdict'],
        }
        if 'lane' in r:
            e['lane'] = r['lane']
        emps.append(e)
    if not explicit:
        if not explicit and cur != meta['span'][1]: print('MISMATCH', meta['id'], 'calc', cur, 'spanEnd', meta['span'][1])
    vol = dict(meta)
    vol['periods'] = periods
    vol['milestones'] = [{'year': y, 'title': t, 'desc': d, 'idx': i} for (y, t, d, i) in milestones]
    vol['emperors'] = emps
    return vol


V = {}

# ============================== 夏 ==============================
xia_rulers = [
    dict(temple='夏后·禹', name='姒禹', relation='受舜禅让', parentLabel='鲧之子', dur=58,
         epithet='平水土 · 定九州',
         bio='鲧之子，承父志治水，疏川导滞，十三年而水患平。舜禅位于禹，都阳城，会诸侯于涂山，铸九鼎以象九州。东巡狩，崩于会稽，天下归其子启。',
         events=[('约前2070', '会诸侯于涂山，铸九鼎以象九州。'), ('约前2070', '东巡狩，崩于会稽，天下归启。')],
         verdict='治水之功与尧舜并称；禅让终结于其身，实为家天下之枢纽。'),
    dict(temple='夏后·启', name='姒启', relation='父死子继', parentLabel='禹之子', dur=12,
         epithet='家天下之始',
         bio='禹之子。禹崩，诸侯不归益而归启，遂继王位，废禅让而立世袭。有扈氏不服，启伐之于甘，作《甘誓》，天下由此定于一姓。',
         events=[('约前2012', '诸侯朝于启，世袭之制立。'), ('约前2010', '战有扈氏于甘，作《甘誓》。')],
         verdict='一变禅让为世袭，功过皆自此始；家天下之局定于此。'),
    dict(temple='夏后·太康', name='姒太康', relation='父死子继', parentLabel='启之子', dur=32,
         epithet='畋游失国',
         bio='启之子。即位后盘游无度，畋于洛表，十旬不返。有穷氏后羿乘民怨拒之于河，遂失其国，史称「太康失国」。',
         events=[('约前1968', '畋于洛表，十旬不返。'), ('约前1968', '后羿拒之于河，不得归国。')],
         verdict='以娱游失其社稷，为历代荒君之始鉴。'),
    dict(temple='夏后·仲康', name='姒仲康', relation='兄终弟及', parentLabel='太康之弟', dur=15,
         epithet='寄居后羿之下',
         bio='太康之弟。太康失国后，后羿立仲康以号令诸侯，实居虚位。仲康欲收兵权，命胤侯征羲、和，终不能制羿。',
         events=[('约前1968', '后羿立仲康，以号令诸侯。'), ('命胤侯征羲、和，欲收兵权。')],
         verdict='徒守虚名，王权旁落，夏祚几绝。'),
    dict(temple='夏后·相', name='姒相', relation='父死子继', parentLabel='仲康之子', dur=30,
         epithet='流亡之君',
         bio='仲康之子。依同姓诸侯斟灌、斟鄩而居。后羿之臣寒浞杀羿自立，复攻相，相走帝丘，终为浞所灭。',
         events=[('约前1953', '迁于帝丘，依斟灌、斟鄩。'), ('约前1923', '寒浞攻杀相，夏统中绝。')],
         verdict='王室中绝，赖遗腹子少康而复续，可谓艰难。'),
    dict(temple='夏后·少康', name='姒少康', relation='复国中兴', parentLabel='相之遗腹子', dur=23,
         epithet='少康中兴',
         bio='相之遗腹子。母逃归有仍，生少康。长为有仍牧正，奔有虞，有田一成、有众一旅，布德收民，卒灭寒浞，复禹之绩，祀夏配天。',
         events=[('约前1923', '起于有虞，有田一成、有众一旅。'), ('约前1923', '灭寒浞，复禹旧绩，诸侯归之。')],
         verdict='以一成之田、一旅之众复四十年之业，中兴之烈，千古称之。'),
    dict(temple='夏后·杼', name='姒杼', relation='父死子继', parentLabel='少康之子', dur=20,
         epithet='作甲拓土',
         bio='少康之子。作甲与矛，军威始振，东征至海，拓土以封诸侯，夏道复盛。',
         events=[('作甲，东征至海，拓土封诸侯。')],
         verdict='承中兴之后而能拓土，夏室之强，至此而极。'),
    dict(temple='夏后·槐', name='姒槐', relation='父死子继', parentLabel='杼之子', dur=28,
         epithet='九夷来御',
         bio='杼之子。在位时九夷来御，四方宾服，夏之疆宇最广。',
         events=[('九夷来御，宾于王庭。')],
         verdict='夷狄宾服，见夏室极盛之象。'),
    dict(temple='夏后·芒', name='姒芒', relation='父死子继', parentLabel='槐之子', dur=20,
         epithet='沉祭于河',
         bio='槐之子。始以玄圭沉祭于河，祈岁稔民安，后世祭河之礼多祖于此。',
         events=[('沉玄圭以祭河，后世纪之。')],
         verdict='守成之主，礼制渐备。'),
    dict(temple='夏后·泄', name='姒泄', relation='父死子继', parentLabel='芒之子', dur=18,
         epithet='赐爵诸侯',
         bio='芒之子。始加封爵于畿外夷狄诸侯，以羁縻四裔，夏之制益备。',
         events=[('加畿外诸侯以爵位。')],
         verdict='以爵禄怀柔四夷，制礼之渐也。'),
    dict(temple='夏后·不降', name='姒不降', relation='父死子继', parentLabel='泄之子', dur=59,
         epithet='在位最久',
         bio='泄之子。在位五十九年，为夏世在位最久者。晚年以弟扃贤，让位于弟而自居于逸。',
         events=[('在位五十九年，为夏世最。'), ('约前1755', '让位于弟扃。')],
         verdict='久于其位而能传贤于弟，夏世之贤君也。'),
    dict(temple='夏后·扃', name='姒扃', relation='兄终弟及', parentLabel='不降之弟', dur=22,
         epithet='受兄之让',
         bio='不降之弟。受兄之让而即位，守成不改，国赖以宁。',
         events=[('受兄不降之让而立。')],
         verdict='兄让弟受，揖让之风犹存于家天下之际。'),
    dict(temple='夏后·廑', name='姒廑', relation='父死子继', parentLabel='扃之子', dur=22,
         epithet='迁都西河',
         bio='扃之子。即位后迁都于西河，国势渐衰，诸侯日懈。',
         events=[('迁都西河。')],
         verdict='迁都避祸，夏道始微。'),
    dict(temple='夏后·孔甲', name='姒孔甲', relation='父死子继', parentLabel='不降之子', dur=33,
         epithet='乱德好神',
         bio='不降之子。好方术鬼神，作《破斧》之歌，诸侯多叛，史称「孔甲乱夏」。',
         events=[('好鬼神之事，作《破斧》之歌。'), ('诸侯叛者渐众。')],
         verdict='好怪乱德，夏政自此衰。'),
    dict(temple='夏后·皋', name='姒皋', relation='父死子继', parentLabel='孔甲之子', dur=13,
         epithet='守成而已',
         bio='孔甲之子。承衰乱之后，无所改作，十一年而崩，夏祚益微。',
         events=[('承乱世而无大政。')],
         verdict='因循守成，无以振衰。'),
    dict(temple='夏后·发', name='姒发', relation='父死子继', parentLabel='皋之子', dur=13,
         epithet='四夷来宾',
         bio='皋之子。即位后夷来宾，然国势已倾，无力回天，传位于桀。',
         events=[('夷人来宾，而诸侯离心。')],
         verdict='外宾内离，夏祚将终之兆。'),
    dict(temple='夏后·桀', name='姒桀', relation='父死子继', parentLabel='发之子', dur=52,
         epithet='亡国之君',
         bio='发之子。智勇过人而暴虐无道，宠妹喜，作倾宫瑶台，酒池肉林。百姓怨怼，汤起而伐之，战于鸣条，桀败走南巢，夏亡。',
         events=[('约前1600', '汤伐桀，战于鸣条，桀败走南巢。'), ('约前1600', '夏亡，商汤代立。')],
         verdict='力足以抗天下而德不足以服人；桀之亡，非亡于汤，亡于己。'),
]

V['xia'] = build(dict(
    id='xia', name='夏', fullName='夏后氏', shortName='夏后', volume='卷二',
    brandTitle='卷二 · 夏后氏 · 玉牒序', verticalTitle='夏后玉牒', seal=['夏后', '玉牒'],
    sealChar='王', stamp='夏', rulerWord='王', titleLabel='称号 / 姓名', eraLabel='纪年',
    span=[-2070, -1600],
    subtitle='约前二千零七十年 — 约前一千六百年 · 十七王 · 国祚约四百七十年',
    source='纪年参酌《史记·夏本纪》与《竹书纪年》，上古年代多属约数',
    genealogy=False,
    intro='禹平水土，禅让终结，启继其位而「家天下」之局始成。自太康失国、少康中兴，至孔甲乱夏、桀走南巢，'
          '十七王四百七十年的兴替，是华夏由部落联盟迈入早期国家的第一段编年。',
), [
    dict(name='夏初', from_=-2070, to=-1950, note='禹启建国 · 太康失国', tone='early'),
    dict(name='夏中', from_=-1950, to=-1750, note='少康中兴 · 杼槐极盛', tone='high'),
    dict(name='夏末', from_=-1750, to=-1600, note='孔甲乱夏 · 桀亡南巢', tone='late'),
], [
    (-2070, '禹崩启立', '禹东巡崩于会稽，诸侯归启，世袭之制由此立。', 0),
    (-1968, '太康失国', '太康畋游不返，后羿拒之于河，遂失其国。', 2),
    (-1923, '少康中兴', '少康以一成之田、一旅之众灭寒浞，复禹之绩。', 5),
    (-1711, '孔甲乱夏', '孔甲好鬼神，诸侯多叛，夏道由是衰。', 13),
    (-1600, '鸣条之战', '商汤伐桀，战于鸣条，桀败走南巢，夏亡。', 16),
], xia_rulers)
V['xia']['periods'] = [dict(name=p['name'], **{'from': p['from_']}, to=p['to'], note=p['note'], tone=p['tone'])
                       for p in V['xia']['periods']]

# ============================== 商 ==============================
shang_rulers = [
    dict(temple='商王·成汤', name='子履', relation='鸣条克夏', parentLabel='主癸之子', dur=12,
         epithet='网开三面 · 顺天应人',
         bio='契之后，亳邑之君。任伊尹为相，十一征而无敌于天下，鸣条一战灭夏，建都于亳，作《汤誓》以告天下。',
         events=[('约前1600', '鸣条之战灭夏，诸侯毕服。'), ('任伊尹为相，行宽政，去桀之虐。')],
         verdict='以仁义革暴政，汤武革命之始，后世取天下之典范。'),
    dict(temple='商王·外丙', name='子胜', relation='弟承兄位', parentLabel='汤之次子', dur=2,
         epithet='即位二年',
         bio='汤之次子，因太子太丁早卒而立。在位二年而崩，国事仍决于伊尹。',
         events=[('伊尹摄政，商政粗定。')],
         verdict='享国日浅，无所表见。'),
    dict(temple='商王·仲壬', name='子庸', relation='兄终弟及', parentLabel='汤之三子', dur=4,
         epithet='伊尹辅政',
         bio='汤之幼子，兄外丙崩而立。在位四年，伊尹辅之，商政无失。',
         events=[('伊尹辅政四年。')],
         verdict='传位之初，国赖老臣。'),
    dict(temple='商王·太甲', name='子至', relation='嫡孙继统', parentLabel='太丁之子', dur=12,
         epithet='桐宫思过 · 太宗',
         bio='成汤嫡长孙。即位初暴虐乱德，伊尹放之于桐宫，使思先王之道。三年悔过自新，伊尹迎归授政，诸侯咸服，号曰太宗。',
         events=[('约前1582', '伊尹放太甲于桐宫。'), ('约前1579', '三年悔过，迎归复位，修德行政。')],
         verdict='一放一迎之间，君臣相得，成商初之治。'),
    dict(temple='商王·沃丁', name='子绚', relation='父死子继', parentLabel='太甲之子', dur=29,
         epithet='伊尹卒 · 任咎单',
         bio='太甲之子。伊尹卒，以咎单为相，行汤之政，商道不衰。',
         events=[('伊尹卒，咎单为相，行汤之政。')],
         verdict='守成不改，此商乃安。'),
    dict(temple='商王·太庚', name='子辨', relation='兄终弟及', parentLabel='沃丁之弟', dur=25,
         epithet='行汤之政',
         bio='沃丁之弟。在位二十五年，遵汤之典，百姓便安。',
         events=[('修汤之旧政，民以宁。')],
         verdict='世守典刑，商祚得延。'),
    dict(temple='商王·小甲', name='子高', relation='兄终弟及', parentLabel='太庚之子', dur=17,
         epithet='商道始衰',
         bio='太庚之子。时王道衰微，诸侯或不至，商政始弛。',
         events=[('诸侯渐不朝。')],
         verdict='守成而不振，衰象已露。'),
    dict(temple='商王·雍己', name='子伷', relation='兄终弟及', parentLabel='小甲之弟', dur=12,
         epithet='诸侯莫朝',
         bio='小甲之弟。即位后殷道益衰，诸侯莫朝，王室威信扫地。',
         events=[('诸侯莫朝，王室不振。')],
         verdict='王室不振，群侯离心。'),
    dict(temple='商王·太戊', name='子密', relation='兄终弟及', parentLabel='雍己之弟', dur=60,
         epithet='桑谷共生 · 中宗',
         bio='雍己之弟。初立时亳有桑谷共生于朝，一暮大拱，惧而修德，任伊陟、巫咸，商道复兴，诸侯归之，号中宗。',
         events=[('桑谷共生之异，修德以应。'), ('任伊陟、巫咸，殷道复兴。')],
         verdict='因灾修德，转衰为兴，中宗之称不虚。'),
    dict(temple='商王·仲丁', name='子庄', relation='父死子继', parentLabel='太戊之子', dur=11,
         epithet='迁都于隞',
         bio='太戊之子。迁都于隞以避河患，蓝夷为寇，仲丁征之，商势复弱。',
         events=[('迁都于隞，征蓝夷。')],
         verdict='迁都攘夷，然九世之乱自此始。'),
    dict(temple='商王·外壬', name='子发', relation='兄终弟及', parentLabel='仲丁之弟', dur=10,
         epithet='九世之乱',
         bio='仲丁之弟。在位时邳人、侁人叛，诸侯纷争，王室内乱不已。',
         events=[('邳人、侁人叛。')],
         verdict='内乱外叛，殷室多故。'),
    dict(temple='商王·河亶甲', name='子整', relation='兄终弟及', parentLabel='外壬之弟', dur=9,
         epithet='迁相征夷',
         bio='外壬之弟。迁都于相，征蓝夷、班方，国势稍振，然未复中宗之旧。',
         events=[('迁都于相，征蓝夷。')],
         verdict='艰难维持，商道未坠。'),
    dict(temple='商王·祖乙', name='子滕', relation='父死子继', parentLabel='河亶甲之子', dur=19,
         epithet='迁庇 · 殷道复兴',
         bio='河亶甲之子。迁都于庇，任巫贤为相，修德行政，诸侯归之，殷道复兴，号为贤王。',
         events=[('迁都于庇，任巫贤为相。'), ('殷道复兴，诸侯归之。')],
         verdict='中兴之主，与太戊并称。'),
    dict(temple='商王·祖辛', name='子旦', relation='父死子继', parentLabel='祖乙之子', dur=14,
         epithet='守成之主',
         bio='祖乙之子。承复兴之后，守成无失，商祚以宁。',
         events=[('守祖乙之政。')],
         verdict='守成之君，无大功亦无大过。'),
    dict(temple='商王·沃甲', name='子逾', relation='兄终弟及', parentLabel='祖辛之弟', dur=25,
         epithet='兄终弟及',
         bio='祖辛之弟。继兄而立，二十五年间商政平稳。',
         events=[('继兄即位，守成不改。')],
         verdict='兄终弟及，商制之常。'),
    dict(temple='商王·祖丁', name='子新', relation='父死子继', parentLabel='祖辛之子', dur=31,
         epithet='王位纷更',
         bio='祖辛之子。沃甲崩而立祖丁，王统在兄弟子侄间辗转，九世之乱未已。',
         events=[('继沃甲而立，统绪纷更。')],
         verdict='统绪纷更，王室多难。'),
    dict(temple='商王·南庚', name='子更', relation='堂弟继位', parentLabel='沃甲之子', dur=29,
         epithet='迁都于奄',
         bio='沃甲之子。迁都于奄以避水患，然国势日蹙。',
         events=[('迁都于奄。')],
         verdict='迁都以图存，商道益衰。'),
    dict(temple='商王·阳甲', name='子和', relation='父死子继', parentLabel='祖丁之子', dur=4,
         epithet='九世乱终',
         bio='祖丁之子。自仲丁以来废嫡立庶，诸弟子争立，史称「九世之乱」，至阳甲而乱极，诸侯莫朝。',
         events=[('九世之乱极，诸侯莫朝。')],
         verdict='乱极思治，盘庚之迁由此而起。'),
    dict(temple='商王·盘庚', name='子旬', relation='兄终弟及', parentLabel='阳甲之弟', dur=20,
         epithet='迁殷中兴',
         bio='阳甲之弟。率众迁都于殷，行汤之政，去奢即俭，百姓由宁，殷道复兴。自是商亦称殷，不复迁都。',
         events=[('约前1305', '迁都于殷，作《盘庚》三篇以告民。'), ('行汤之政，殷道复兴。')],
         verdict='一迁定三百年之基，中兴之功，商世第一。'),
    dict(temple='商王·小辛', name='子颂', relation='兄终弟及', parentLabel='盘庚之弟', dur=21,
         epithet='殷道复衰',
         bio='盘庚之弟。不能遵行盘庚之政，殷民怨之，商势复衰。',
         events=[('不遵盘庚之政，民有怨言。')],
         verdict='弃前人之政，殷道再衰。'),
    dict(temple='商王·小乙', name='子敛', relation='兄终弟及', parentLabel='小辛之弟', dur=10,
         epithet='教子武丁',
         bio='小辛之弟。身修政简，使太子武丁久居民间，知稼穑之艰，为武丁中兴蓄力。',
         events=[('使太子武丁耕于民间。')],
         verdict='为父能教，武丁之业实基于此。'),
    dict(temple='商王·武丁', name='子昭', relation='父死子继', parentLabel='小乙之子', dur=48,
         epithet='武丁中兴 · 高宗',
         bio='小乙之子。梦得傅说，举于版筑之间；任甘盘、傅说，修政行德，伐鬼方、羌方，疆宇大启，诸侯来朝，商道极盛，号高宗。',
         events=[('约前1184', '举傅说为相，修政行德。'), ('伐鬼方、羌方，殷道极盛。')],
         verdict='殷室中兴之极，高宗之烈，与成汤并称。'),
    dict(temple='商王·祖庚', name='子跃', relation='父死子继', parentLabel='武丁之子', dur=7,
         epithet='守成之主',
         bio='武丁之子。承中兴之后，守成无失，国祚安宁。',
         events=[('继武丁之政。')],
         verdict='守成之贤，能继其父。'),
    dict(temple='商王·祖甲', name='子载', relation='兄终弟及', parentLabel='祖庚之弟', dur=32,
         epithet='改制行礼',
         bio='祖庚之弟。一度避位民间，继兄而立，重定礼制，然王室内争自此渐起。',
         events=[('重定祭祀之礼。')],
         verdict='改制有方，然王道自此渐微。'),
    dict(temple='商王·廪辛', name='子先', relation='父死子继', parentLabel='祖甲之子', dur=4,
         epithet='在位四年',
         bio='祖甲之子。在位四年而崩，商势渐衰。',
         events=[('在位四年。')],
         verdict='享国日浅，无补于世。'),
    dict(temple='商王·庚丁', name='子嚣', relation='兄终弟及', parentLabel='廪辛之弟', dur=8,
         epithet='洹水为患',
         bio='廪辛之弟。即位后洹水溢，东夷为患，商益衰弱。',
         events=[('洹水溢，东夷叛服不常。')],
         verdict='内忧外患，殷道日下。'),
    dict(temple='商王·武乙', name='子瞿', relation='父死子继', parentLabel='庚丁之子', dur=26,
         epithet='射天无道',
         bio='庚丁之子。性傲无道，为木偶称天神而与之博，胜则辱之，又盛血为囊射之，谓之「射天」。后暴雷震死。',
         events=[('约前1099', '射天辱神，迁都于河北。')],
         verdict='慢神虐民，商亡之兆已成。'),
    dict(temple='商王·文丁', name='子托', relation='父死子继', parentLabel='武乙之子', dur=12,
         epithet='杀季历',
         bio='武乙之子。西伯季历修德有功，诸侯归之，文丁忌而杀之，周商之隙深矣。',
         events=[('杀周季历，周人怀怨。')],
         verdict='忌贤杀之，结怨于周，自贻其祸。'),
    dict(temple='商王·帝乙', name='子羡', relation='父死子继', parentLabel='文丁之子', dur=11,
         epithet='东夷频叛',
         bio='文丁之子。东夷、淮夷屡叛，帝乙征之，国用益匮；命姬昌为西伯，周势日强。',
         events=[('征东夷、淮夷。'), ('命姬昌为西伯。')],
         verdict='征伐不休而国本已伤。'),
    dict(temple='商王·帝辛', name='子受', relation='父死子继', parentLabel='帝乙之子', dur=30,
         epithet='帝辛 · 世称纣',
         bio='帝乙之子，世称纣。才力过人而拒谏饰非，宠妲己，作酒池肉林、炮烙之刑，杀比干，囚箕子。武王会诸侯伐之，商军倒戈于牧野，纣登鹿台自焚。',
         events=[('约前1076', '杀比干、囚箕子，太师疵、少师强奔周。'), ('约前1046', '牧野之战，兵败，登鹿台自焚，商亡。')],
         verdict='才足以拒谏，辨足以饰非；商之亡非一日之故。'),
]

V['shang'] = build(dict(
    id='shang', name='商', fullName='殷商', shortName='商', volume='卷三',
    brandTitle='卷三 · 殷商 · 玉牒序', verticalTitle='殷商玉牒', seal=['殷商', '玉牒'],
    sealChar='王', stamp='殷', rulerWord='王', titleLabel='称号 / 姓名', eraLabel='纪年',
    span=[-1600, -1046],
    subtitle='约前一千六百年 — 约前一千零四十六年 · 三十王 · 国祚约五百五十年',
    source='纪年参酌《史记·殷本纪》与甲骨卜辞，上古年代多属约数',
    genealogy=False,
    intro='成汤鸣条克夏而立国，屡迁其都，盘庚定殷而后三百年不复徙。甲骨占卜、青铜礼器冠绝上古，'
          '武丁中兴为极盛；至于帝辛，牧野一役，商祚遂终。三十王之序，即殷商盛衰之编年。',
), [
    dict(name='商初', from_=-1600, to=-1400, note='成汤立国 · 太甲桐宫 · 太戊中兴', tone='early'),
    dict(name='商中', from_=-1400, to=-1120, note='九世之乱 · 盘庚迁殷 · 武丁中兴', tone='high'),
    dict(name='商末', from_=-1120, to=-1046, note='祖甲改制 · 帝辛亡国', tone='late'),
], [
    (-1600, '鸣条克夏', '商汤伐桀，战于鸣条，夏亡，商立国于亳。', 0),
    (-1305, '盘庚迁殷', '盘庚率众迁都于殷，行汤之政，殷道复兴。', 18),
    (-1184, '武丁中兴', '武丁举傅说为相，修政行德，殷道极盛，号高宗。', 21),
    (-1046, '牧野之战', '武王伐纣，商军倒戈，纣自焚于鹿台，商亡。', 29),
], shang_rulers)
V['shang']['periods'] = [dict(name=p['name'], **{'from': p['from_']}, to=p['to'], note=p['note'], tone=p['tone'])
                         for p in V['shang']['periods']]

# ============================== 西周 ==============================
xizhou_rulers = [
    dict(temple='周武王', name='姬发', relation='牧野克商', parentLabel='周文王之子', dur=4,
         epithet='牧野克商 · 封建天下',
         bio='文王之子。承父绪，会诸侯于孟津，誓师牧野，商军倒戈，纣死国亡。都镐京，封诸侯、班宗彝，作《牧誓》以告天下。',
         events=[('前1046', '牧野之战灭商，都镐京。'), ('前1046', '封功臣昆弟，封建之制始。')],
         verdict='以吊伐定天下，开八百年周祚之局。'),
    dict(temple='周成王', name='姬诵', relation='父死子继', parentLabel='武王之子', dur=22,
         epithet='周公辅政 · 成王践阼',
         bio='武王之子。即位年幼，周公旦摄政，平三监、东征武庚，制礼作乐，营成周洛邑。七年后归政于王，天下大治。',
         events=[('前1042', '周公摄政，东征平三监之乱。'), ('制礼作乐，营建洛邑。')],
         verdict='孱年践阼，赖周公之贤而成至治。'),
    dict(temple='周康王', name='姬钊', relation='父死子继', parentLabel='成王之子', dur=25,
         epithet='成康之治',
         bio='成王之子。继成王之治，海内晏然，刑措四十余年不用，史称「成康之治」。',
         events=[('与成王并称「成康之际」，刑措四十余年不用。')],
         verdict='守成之极，周之盛世止于此。'),
    dict(temple='周昭王', name='姬瑕', relation='父死子继', parentLabel='康王之子', dur=19,
         epithet='南征不返',
         bio='康王之子。南征荆楚，涉汉水，舟人以胶舟进，至中流胶解，王溺于汉，周室由是小衰，史称「昭王南征而不复」。',
         events=[('南征荆楚，王溺于汉水。')],
         verdict='远国外征而丧其身，周道始衰。'),
    dict(temple='周穆王', name='姬满', relation='父死子继', parentLabel='昭王之子', dur=54,
         epithet='穆天子 · 西巡',
         bio='昭王之子。好游远略，西巡狩至昆仑，见西王母，后世《穆天子传》纪之。又命吕侯作《吕刑》，以范天下。',
         events=[('西巡狩，作《穆天子传》纪其游。'), ('命吕侯作《吕刑》。')],
         verdict='志广而政烦，周室由盛渐转。'),
    dict(temple='周共王', name='姬繄扈', relation='父死子继', parentLabel='穆王之子', dur=22,
         epithet='灭密康公',
         bio='穆王之子。灭密康公，因三女之故；在位时王室益衰，诸侯渐强。',
         events=[('灭密康公，失诸侯之心。')],
         verdict='以小故灭国，失诸侯之心。'),
    dict(temple='周懿王', name='姬囏', relation='父死子继', parentLabel='共王之子', dur=8,
         epithet='王室始微',
         bio='共王之子。时戎狄侵扰，国势日蹙，诗人作《采薇》《出车》以刺之。',
         events=[('戎狄交侵，王师屡出。')],
         verdict='内忧外患，王纲解纽。'),
    dict(temple='周孝王', name='姬辟方', relation='兄终弟及', parentLabel='共王之弟', dur=6,
         epithet='封非子于秦',
         bio='共王之弟，懿王崩而自立。封非子于秦谷，为附庸之邑，秦人始大自此。',
         events=[('封非子于秦，秦之始基。')],
         verdict='一封而启秦，周之祸根亦自此植。'),
    dict(temple='周夷王', name='姬燮', relation='侄归叔位', parentLabel='懿王之子', dur=8,
         epithet='烹齐哀公',
         bio='懿王之子。孝王崩，诸侯复立夷王。王室衰微，诸侯或不朝，夷王烹齐哀公于鼎，威服诸侯而不能自强。',
         events=[('烹齐哀公于鼎，齐人怀怨。')],
         verdict='以刑立威，愈见王室之弱。'),
    dict(temple='周厉王', name='姬胡', relation='父死子继', parentLabel='夷王之子', dur=50,
         epithet='专利弭谤 · 共和行政',
         bio='夷王之子。好利，任荣夷公专利，民怨沸腾，又使卫巫监谤，道路以目。国人暴动，王出奔于彘；周公、召公共同行政，号「共和」，凡十四年，王崩于彘。',
         events=[('前878', '专利弭谤，国人道路以目。'), ('前841', '国人暴动，王奔于彘，共和行政。')],
         verdict='防民之口甚于防川，周室自此大坏。'),
    dict(temple='周宣王', name='姬静', relation='太子复辟', parentLabel='厉王之子', dur=46,
         epithet='宣王中兴',
         bio='厉王太子，共和之末复立。任方叔、召虎、尹吉甫，北伐猃狁，南征荆蛮，周道粲然复兴，号为中兴。然晚年不籍千亩，战于千亩而败。',
         events=[('前828', '继位修政，号为中兴。'), ('前789', '战于千亩，王师败绩。')],
         verdict='中兴之主，然礼崩之兆已伏于盛时。'),
    dict(temple='周幽王', name='姬宫湦', relation='父死子继', parentLabel='宣王之子', dur=11,
         epithet='烽火戏诸侯',
         bio='宣王之子。昏淫无道，宠褒姒，废申后及太子宜臼，数举烽火以戏诸侯。申侯怒，与缯、西夷犬戎攻幽王，杀之骊山下，西周亡。',
         events=[('前771', '犬戎与申侯攻镐京，杀幽王于骊山，西周亡。')],
         verdict='一笑而倾国；西周之亡，非天亡之也。'),
]

V['xizhou'] = build(dict(
    id='xizhou', name='西周', fullName='西周', shortName='周', volume='卷四',
    brandTitle='卷四 · 西周 · 玉牒序', verticalTitle='两周玉牒', seal=['西周', '玉牒'],
    sealChar='王', stamp='周', rulerWord='王', titleLabel='称号 / 姓名', eraLabel='纪年',
    span=[-1046, -771],
    subtitle='前一千零四十六年 — 前七百七十一年 · 十二王 · 国祚二百七十五年',
    source='纪年参酌《史记·周本纪》与夏商周断代工程，共和以前年代多属约数',
    genealogy=False,
    intro='武王牧野一役，代商而有天下，都镐京，封建诸侯，制礼作乐，宗法分封之制成一代典章。'
          '成康之际刑措不用，昭穆以降王纲渐弛；厉王专利，共和行政；至幽王失信于诸侯，犬戎破镐，西周遂终。',
), [
    dict(name='西周初', from_=-1046, to=-922, note='成康之治 · 昭穆拓土', tone='early'),
    dict(name='西周中', from_=-922, to=-828, note='共懿孝夷 · 王室渐衰', tone='mid'),
    dict(name='西周末', from_=-828, to=-771, note='宣王中兴 · 幽王亡国', tone='late'),
], [
    (-1046, '牧野克商', '武王誓师牧野，商军倒戈，纣自焚，周室代商而有天下。', 0),
    (-1042, '周公摄政', '成王幼，周公摄政，东征平三监，制礼作乐。', 1),
    (-841, '共和行政', '国人暴动，厉王奔彘，周召共和，十四年而宣王立。', 9),
    (-771, '犬戎破镐', '申侯与犬戎攻镐京，杀幽王于骊山，西周亡，平王东迁。', 11),
], xizhou_rulers)
V['xizhou']['periods'] = [dict(name=p['name'], **{'from': p['from_']}, to=p['to'], note=p['note'], tone=p['tone'])
                          for p in V['xizhou']['periods']]

# 合并秦汉卷（卷五—卷八）
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import vol_qinhan
import vol_zhou, vol_weijin, vol_song, vol_yuan, vol_mingqing
V.update(vol_qinhan.build_all(build, fy))
for _mod in (vol_zhou, vol_weijin, vol_song, vol_yuan, vol_mingqing):
    V.update(_mod.build_all(build, fy))

# 注入世系父子关系
import lineage
for k, parents in lineage.PARENTS.items():
    if k in V:
        assert len(parents) == len(V[k]['emperors']), (k, len(parents), len(V[k]['emperors']))
        for i, par in enumerate(parents):
            assert par is None or 0 <= par < i, (k, i, par)
            V[k]['emperors'][i]['parent'] = par
        V[k]['genealogy'] = True
        V[k]['extraEdges'] = lineage.EXTRA.get(k, [])
for k in lineage.NO_GEN:
    if k in V:
        V[k]['genealogy'] = False

# 输出 JS
ORDER = ('xia', 'shang', 'xizhou', 'dongzhou', 'qin', 'xihan', 'xin', 'donghan',
         'sanguo', 'xijin', 'dongjin', 'nanbeichao', 'sui',
         'wudai', 'beisong', 'nansong', 'liao', 'xixia', 'jin', 'yuan', 'ming', 'qing')
lines = ['/* ============================================================',
         '   山河经纬 · 历史时空图谱 · 历代玉牒序 数据集',
         '   由 tools/gen_volumes.py 生成；字段说明见 README「数据格式与扩展指南」',
         '   ============================================================ */',
         'window.VOLUMES = (function () {',
         "  'use strict';",
         '  return {']
for k in ORDER:
    js = json.dumps(V[k], ensure_ascii=False, indent=2)
    js = '\n'.join('    ' + ln for ln in js.splitlines())
    lines.append("  '%s': %s," % (k, js.strip()))
lines.append('  };')
lines.append('})();')
os.makedirs(os.path.dirname(OUT), exist_ok=True)
open(OUT, 'w', encoding='utf-8', newline='\n').write('\n'.join(lines) + '\n')
print('volumes.js written:', os.path.getsize(OUT), 'bytes')
for k, v in V.items():
    print(k, len(v['emperors']), 'rulers', v['span'])
