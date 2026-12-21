import type { WordUsageForm, WordUsageInfo, WordUsageItem } from '@/types';
import { N5_WORD_EXAMPLES } from '@/data/n5WordExamples';

const form = (label: string, text: string, reading: string): WordUsageForm => ({
  label,
  text,
  reading,
});

const item = (text: string, reading?: string, note?: string): WordUsageItem => ({
  text,
  reading,
  note,
});

const verbForms = (
  basic: string,
  basicReading: string,
  masu: string,
  masuReading: string,
  te: string,
  teReading: string,
  nai: string,
  naiReading: string,
  ta: string,
  taReading: string,
): WordUsageForm[] => [
  form('기본형', basic, basicReading),
  form('ます형', masu, masuReading),
  form('て형', te, teReading),
  form('ない형', nai, naiReading),
  form('た형', ta, taReading),
];

export const WORD_USAGE: Record<string, WordUsageInfo> = {
  u1_10: {
    particles: [
      item('は', 'は', '주제'),
      item('が', 'が', '주어'),
      item('の', 'の', '소속'),
    ],
    expressions: [
      item('学生です', 'がくせいです'),
      item('大学の学生', 'だいがくのがくせい'),
    ],
  },
  u1_11: {
    particles: [
      item('は', 'は', '주제'),
      item('が', 'が', '주어'),
      item('の', 'の', '소속'),
    ],
    expressions: [
      item('会社員です', 'かいしゃいんです'),
      item('会社の社員', 'かいしゃのしゃいん'),
    ],
  },
  u1_17: {
    particles: [
      item('に', 'に', '장소·도착점'),
      item('の', 'の', '소속'),
    ],
    expressions: [
      item('大学に行く', 'だいがくにいく'),
      item('大学の学生', 'だいがくのがくせい'),
    ],
  },
  u1_22: {
    expressions: [
      item('二十歳', 'はたち', '나이를 나타낼 때'),
      item('何歳', 'なんさい', '나이를 물을 때'),
    ],
  },
  u1_27: {
    situations: [
      {
        label: '처음 만날 때',
        example: N5_WORD_EXAMPLES.u1_27,
      },
    ],
  },
  u1_28: {
    situations: [
      {
        label: '자기소개를 마칠 때',
        example: N5_WORD_EXAMPLES.u1_28,
      },
    ],
  },
  u1_34: {
    expressions: [
      item('日本人', 'にほんじん', '국적 뒤에 붙는 경우'),
      item('韓国人', 'かんこくじん', '국적 뒤에 붙는 경우'),
    ],
  },
  u1_35: {
    expressions: [
      item('日本語', 'にほんご'),
      item('英語', 'えいご'),
    ],
  },
  u4_1: {
    conjugations: verbForms('起きる', 'おきる', '起きます', 'おきます', '起きて', 'おきて', '起きない', 'おきない', '起きた', 'おきた'),
    particles: [item('に', 'に', '시간')],
    expressions: [
      item('朝に起きる', 'あさにおきる'),
      item('七時に起きる', 'しちじにおきる'),
    ],
  },
  u4_2: {
    conjugations: verbForms('寝る', 'ねる', '寝ます', 'ねます', '寝て', 'ねて', '寝ない', 'ねない', '寝た', 'ねた'),
    particles: [
      item('で', 'で', '장소'),
      item('に', 'に', '시간'),
    ],
    expressions: [
      item('早く寝る', 'はやくねる'),
      item('布団で寝る', 'ふとんでねる'),
    ],
  },
  u4_3: {
    conjugations: verbForms('働く', 'はたらく', '働きます', 'はたらきます', '働いて', 'はたらいて', '働かない', 'はたらかない', '働いた', 'はたらいた'),
    particles: [item('で', 'で', '장소')],
    expressions: [
      item('会社で働く', 'かいしゃではたらく'),
      item('東京で働く', 'とうきょうではたらく'),
    ],
  },
  u4_4: {
    conjugations: verbForms('休む', 'やすむ', '休みます', 'やすみます', '休んで', 'やすんで', '休まない', 'やすまない', '休んだ', 'やすんだ'),
    particles: [
      item('を', 'を', '대상'),
      item('に', 'に', '시간'),
    ],
    expressions: [
      item('会社を休む', 'かいしゃをやすむ'),
      item('日曜日に休む', 'にちようびにやすむ'),
    ],
  },
  u4_5: {
    conjugations: verbForms('勉強する', 'べんきょうする', '勉強します', 'べんきょうします', '勉強して', 'べんきょうして', '勉強しない', 'べんきょうしない', '勉強した', 'べんきょうした'),
    particles: [
      item('を', 'を', '대상'),
      item('で', 'で', '장소'),
    ],
    expressions: [
      item('日本語を勉強する', 'にほんごをべんきょうする'),
      item('図書館で勉強する', 'としょかんでべんきょうする'),
    ],
  },
  u4_6: {
    conjugations: verbForms('終わる', 'おわる', '終わります', 'おわります', '終わって', 'おわって', '終わらない', 'おわらない', '終わった', 'おわった'),
    particles: [item('が', 'が', '주어')],
    expressions: [
      item('授業が終わる', 'じゅぎょうがおわる'),
      item('仕事が終わる', 'しごとがおわる'),
    ],
  },
  u5_4: {
    conjugations: verbForms('行く', 'いく', '行きます', 'いきます', '行って', 'いって', '行かない', 'いかない', '行った', 'いった'),
    particles: [
      item('に', 'に', '도착점'),
      item('へ', 'へ', '방향'),
    ],
    expressions: [
      item('学校に行く', 'がっこうにいく'),
      item('日本へ行く', 'にほんへいく'),
    ],
  },
  u5_5: {
    conjugations: verbForms('来る', 'くる', '来ます', 'きます', '来て', 'きて', '来ない', 'こない', '来た', 'きた'),
    particles: [
      item('に', 'に', '도착점'),
      item('へ', 'へ', '방향'),
    ],
    expressions: [
      item('学校に来る', 'がっこうにくる'),
      item('日本へ来る', 'にほんへくる'),
    ],
  },
  u5_6: {
    conjugations: verbForms('帰る', 'かえる', '帰ります', 'かえります', '帰って', 'かえって', '帰らない', 'かえらない', '帰った', 'かえった'),
    particles: [
      item('に', 'に', '도착점'),
      item('へ', 'へ', '방향'),
    ],
    expressions: [
      item('家に帰る', 'いえにかえる'),
      item('国へ帰る', 'くにへかえる'),
    ],
  },
  u2_1: {
    particles: [item('は', 'は', '주제'), item('が', 'が', '주어')],
    expressions: [item('これは本です', 'これはほんです'), item('これが私のです', 'これがわたしのです')],
  },
  u2_4: {
    expressions: [item('どれがいいですか', 'どれがいいですか'), item('どれを買いますか', 'どれをかいますか')],
  },
  u2_5: {
    expressions: [item('この本', 'このほん'), item('この辞書', 'このじしょ')],
  },
  u2_6: {
    expressions: [item('その雑誌', 'そのざっし'), item('その車', 'そのくるま')],
  },
  u2_7: {
    expressions: [item('あの人', 'あのひと'), item('あの建物', 'あのたてもの')],
  },
  u2_8: {
    expressions: [item('どのノート', 'どのノート'), item('どの方法', 'どのほうほう')],
  },
  u2_9: {
    particles: [item('を', 'を', '대상'), item('の', 'の', '소속')],
    expressions: [item('本を読む', 'ほんをよむ'), item('日本の本', 'にほんのほん')],
  },
  u2_10: {
    particles: [item('で', 'で', '수단'), item('を', 'を', '대상')],
    expressions: [item('辞書で調べる', 'じしょでしらべる'), item('日本語の辞書', 'にほんごのじしょ')],
  },
  u2_20: {
    particles: [item('を', 'を', '대상'), item('の', 'の', '소속')],
    expressions: [item('鍵をかける', 'かぎをかける'), item('部屋の鍵', 'へやのかぎ')],
  },
  u2_22: {
    particles: [item('を', 'を', '대상'), item('の', 'の', '소속')],
    expressions: [item('傘を差す', 'かさをさす'), item('傘を持つ', 'かさをもつ')],
  },
  u2_23: {
    particles: [item('を', 'を', '대상'), item('の', 'の', '소속')],
    expressions: [item('鞄を持つ', 'かばんをもつ'), item('鞄の中', 'かばんのなか')],
  },
  u2_33: {
    particles: [item('を', 'を', '대상'), item('で', 'で', '장소')],
    expressions: [item('お土産を買う', 'おみやげをかう'), item('京都でお土産を買う', 'きょうとでおみやげをかう')],
  },
  u2_34: {
    particles: [item('を', 'を', '대상'), item('で', 'で', '언어·수단')],
    expressions: [item('英語を勉強する', 'えいごをべんきょうする'), item('英語で話す', 'えいごではなす')],
  },
  u2_35: {
    particles: [item('を', 'を', '대상'), item('が', 'が', '주어')],
    expressions: [item('何をしますか', 'なにをしますか'), item('何がいいですか', 'なにがいいですか')],
  },
  u3_1: {
    particles: [item('は', 'は', '주제'), item('に', 'に', '존재 장소'), item('で', 'で', '동작 장소')],
    expressions: [item('ここは学校です', 'ここはがっこうです'), item('ここにあります', 'ここにあります'), item('ここで待ちます', 'ここでまちます')],
  },
  u3_4: {
    expressions: [item('どこですか', 'どこですか'), item('どこへ行きますか', 'どこへいきますか')],
  },
  u3_8: {
    expressions: [item('どちらですか', 'どちらですか'), item('どちらがいいですか', 'どちらがいいですか')],
  },
  u3_16: {
    particles: [item('は', 'は', '주제'), item('に', 'に', '이동 목적지')],
    expressions: [item('トイレはどこですか', 'トイレはどこですか'), item('トイレに行く', 'トイレにいく')],
  },
  u3_20: {
    particles: [item('の', 'の', '소속'), item('から', 'から', '출발점'), item('へ', 'へ', '방향')],
    expressions: [item('どちらの国ですか', 'どちらのくにですか'), item('日本へ行く', 'にほんへいく'), item('韓国から来る', 'かんこくからくる')],
  },
  u3_22: {
    particles: [item('へ', 'へ', '방향'), item('に', 'に', '존재 장소'), item('で', 'で', '동작 장소')],
    expressions: [item('家へ帰る', 'いえへかえる'), item('家にいる', 'いえにいる'), item('家で休む', 'いえでやすむ')],
  },
  u3_27: {
    particles: [item('の', 'の', '소속'), item('に', 'に', '도착점')],
    expressions: [item('靴の売り場', 'くつのうりば'), item('売り場に行く', 'うりばにいく')],
  },
  u3_29: {
    expressions: [item('何階ですか', 'なんがいですか'), item('三階です', 'さんがいです')],
  },
  u3_31: {
    particles: [item('は', 'は', '주제'), item('で', 'で', '지불 수단')],
    expressions: [item('千円です', 'せんえんです'), item('カードで払う', 'カードではらう')],
  },
  u3_32: {
    expressions: [item('いくらですか', 'いくらですか'), item('これはいくらですか', 'これはいくらですか')],
  },
  u4_12: {
    expressions: [item('今は何時ですか', 'いまはなんじですか'), item('今から', 'いまから')],
  },
  u4_13: {
    expressions: [item('七時です', 'しちじです'), item('何時ですか', 'なんじですか')],
  },
  u4_14: {
    expressions: [item('五分です', 'ごふんです'), item('十分です', 'じゅっぷんです'), item('何分ですか', 'なんぷんですか')],
  },
  u4_25: {
    expressions: [item('昨日は休みでした', 'きのうはやすみでした'), item('昨日から', 'きのうから')],
  },
  u4_26: {
    expressions: [item('今日は金曜日です', 'きょうはきんようびです'), item('今日から', 'きょうから')],
  },
  u4_27: {
    expressions: [item('明日は土曜日です', 'あしたはどようびです'), item('明日から', 'あしたから')],
  },
  u4_35: {
    expressions: [item('毎日勉強する', 'まいにちべんきょうする'), item('毎日同じ時間', 'まいにちおなじじかん')],
  },
  u5_9: {
    particles: [item('の', 'の', '소속'), item('に', 'に', '도착점'), item('へ', 'へ', '방향')],
    expressions: [item('駅の近く', 'えきのちかく'), item('駅に着く', 'えきにつく'), item('駅へ行く', 'えきへいく')],
  },
  u5_12: {
    particles: [item('で', 'で', '수단'), item('に', 'に', '탑승 대상')],
    expressions: [item('電車で行く', 'でんしゃでいく'), item('電車に乗る', 'でんしゃにのる')],
  },
  u5_18: {
    expressions: [item('歩いて行く', 'あるいていく'), item('駅まで歩いて十分です', 'えきまであるいてじゅっぷんです')],
  },
  u5_24: {
    expressions: [item('一人で行く', 'ひとりでいく'), item('一人で住む', 'ひとりですむ')],
  },
  u5_39: {
    expressions: [item('いつですか', 'いつですか'), item('いつからですか', 'いつからですか')],
  },
  u5_40: {
    particles: [item('に', 'に', '시기'), item('を', 'を', '대상')],
    expressions: [item('誕生日に', 'たんじょうびに'), item('プレゼントをもらう', 'プレゼントをもらう')],
  },
  u6_1: {
    conjugations: verbForms('食べる', 'たべる', '食べます', 'たべます', '食べて', 'たべて', '食べない', 'たべない', '食べた', 'たべた'),
    particles: [item('を', 'を', '대상'), item('で', 'で', '장소')],
    expressions: [item('ご飯を食べる', 'ごはんをたべる'), item('レストランで食べる', 'レストランでたべる')],
  },
  u6_2: {
    conjugations: verbForms('飲む', 'のむ', '飲みます', 'のみます', '飲んで', 'のんで', '飲まない', 'のまない', '飲んだ', 'のんだ'),
    particles: [item('を', 'を', '대상'), item('で', 'で', '장소')],
    expressions: [item('水を飲む', 'みずをのむ'), item('喫茶店で飲む', 'きっさてんでのむ')],
  },
  u6_3: {
    conjugations: verbForms('吸う', 'すう', '吸います', 'すいます', '吸って', 'すって', '吸わない', 'すわない', '吸った', 'すった'),
    particles: [item('を', 'を', '대상'), item('で', 'で', '장소')],
    expressions: [item('タバコを吸う', 'たばこをすう'), item('外で吸う', 'そとですう')],
  },
  u6_4: {
    conjugations: verbForms('見る', 'みる', '見ます', 'みます', '見て', 'みて', '見ない', 'みない', '見た', 'みた'),
    particles: [item('を', 'を', '대상'), item('で', 'で', '장소')],
    expressions: [item('映画を見る', 'えいがをみる'), item('テレビで見る', 'テレビでみる')],
  },
  u6_5: {
    conjugations: verbForms('聞く', 'きく', '聞きます', 'ききます', '聞いて', 'きいて', '聞かない', 'きかない', '聞いた', 'きいた'),
    particles: [item('を', 'を', '대상'), item('に', 'に', '질문 상대')],
    expressions: [item('音楽を聞く', 'おんがくをきく'), item('先生に聞く', 'せんせいにきく')],
  },
  u6_6: {
    conjugations: verbForms('読む', 'よむ', '読みます', 'よみます', '読んで', 'よんで', '読まない', 'よまない', '読んだ', 'よんだ'),
    particles: [item('を', 'を', '대상'), item('で', 'で', '장소')],
    expressions: [item('本を読む', 'ほんをよむ'), item('図書館で読む', 'としょかんでよむ')],
  },
  u6_7: {
    conjugations: verbForms('書く', 'かく', '書きます', 'かきます', '書いて', 'かいて', '書かない', 'かかない', '書いた', 'かいた'),
    particles: [item('を', 'を', '대상'), item('に', 'に', '기재 위치')],
    expressions: [item('手紙を書く', 'てがみをかく'), item('名前を書く', 'なまえをかく')],
  },
  u6_8: {
    conjugations: verbForms('買う', 'かう', '買います', 'かいます', '買って', 'かって', '買わない', 'かわない', '買った', 'かった'),
    particles: [item('を', 'を', '대상'), item('で', 'で', '장소')],
    expressions: [item('本を買う', 'ほんをかう'), item('店で買う', 'みせでかう')],
  },
  u6_9: {
    conjugations: verbForms('撮る', 'とる', '撮ります', 'とります', '撮って', 'とって', '撮らない', 'とらない', '撮った', 'とった'),
    particles: [item('を', 'を', '대상'), item('で', 'で', '수단·장소')],
    expressions: [item('写真を撮る', 'しゃしんをとる'), item('カメラで撮る', 'カメラでとる')],
  },
  u6_10: {
    conjugations: verbForms('する', 'する', 'します', 'します', 'して', 'して', 'しない', 'しない', 'した', 'した'),
    particles: [item('を', 'を', '대상'), item('で', 'で', '장소')],
    expressions: [item('勉強をする', 'べんきょうをする'), item('スポーツをする', 'スポーツをする')],
  },
  u6_11: {
    conjugations: verbForms('会う', 'あう', '会います', 'あいます', '会って', 'あって', '会わない', 'あわない', '会った', 'あった'),
    particles: [item('に', 'に', '만나는 상대'), item('と', 'と', '함께하는 상대')],
    expressions: [item('友達に会う', 'ともだちにあう'), item('友達と会う', 'ともだちとあう')],
  },
  u7_1: {
    conjugations: verbForms('切る', 'きる', '切ります', 'きります', '切って', 'きって', '切らない', 'きらない', '切った', 'きった'),
    particles: [item('を', 'を', '대상'), item('で', 'で', '도구')],
    expressions: [item('紙を切る', 'かみをきる'), item('はさみで切る', 'はさみできる')],
  },
  u7_2: {
    conjugations: verbForms('送る', 'おくる', '送ります', 'おくります', '送って', 'おくって', '送らない', 'おくらない', '送った', 'おくった'),
    particles: [item('を', 'を', '대상'), item('に', 'に', '받는 사람')],
    expressions: [item('荷物を送る', 'にもつをおくる'), item('友達に送る', 'ともだちにおくる')],
  },
  u7_3: {
    conjugations: verbForms('あげる', 'あげる', 'あげます', 'あげます', 'あげて', 'あげて', 'あげない', 'あげない', 'あげた', 'あげた'),
    particles: [item('を', 'を', '주는 것'), item('に', 'に', '받는 사람')],
    expressions: [item('プレゼントをあげる', 'プレゼントをあげる'), item('友達にあげる', 'ともだちにあげる')],
  },
  u7_4: {
    conjugations: verbForms('もらう', 'もらう', 'もらいます', 'もらいます', 'もらって', 'もらって', 'もらわない', 'もらわない', 'もらった', 'もらった'),
    particles: [item('を', 'を', '받는 것'), item('から', 'から', '주는 사람')],
    expressions: [item('プレゼントをもらう', 'プレゼントをもらう'), item('友達からもらう', 'ともだちからもらう')],
  },
  u7_5: {
    conjugations: verbForms('貸す', 'かす', '貸します', 'かします', '貸して', 'かして', '貸さない', 'かさない', '貸した', 'かした'),
    particles: [item('を', 'を', '빌려주는 것'), item('に', 'に', '빌리는 사람')],
    expressions: [item('本を貸す', 'ほんをかす'), item('友達に貸す', 'ともだちにかす')],
  },
  u7_6: {
    conjugations: verbForms('借りる', 'かりる', '借ります', 'かります', '借りて', 'かりて', '借りない', 'かりない', '借りた', 'かりた'),
    particles: [item('を', 'を', '빌리는 것'), item('から', 'から', '빌려주는 사람')],
    expressions: [item('本を借りる', 'ほんをかりる'), item('友達から借りる', 'ともだちからかりる')],
  },
  u7_7: {
    conjugations: verbForms('教える', 'おしえる', '教えます', 'おしえます', '教えて', 'おしえて', '教えない', 'おしえない', '教えた', 'おしえた'),
    particles: [item('を', 'を', '가르치는 내용'), item('に', 'に', '배우는 사람')],
    expressions: [item('日本語を教える', 'にほんごをおしえる'), item('子供に教える', 'こどもにおしえる')],
  },
  u7_8: {
    conjugations: verbForms('習う', 'ならう', '習います', 'ならいます', '習って', 'ならって', '習わない', 'ならわない', '習った', 'ならった'),
    particles: [item('を', 'を', '배우는 내용'), item('に', 'に', '가르치는 사람')],
    expressions: [item('日本語を習う', 'にほんごをならう'), item('先生に習う', 'せんせいにならう')],
  },
  u7_9: {
    conjugations: verbForms('かける', 'かける', 'かけます', 'かけます', 'かけて', 'かけて', 'かけない', 'かけない', 'かけた', 'かけた'),
    particles: [item('を', 'を', '대상'), item('に', 'に', '통화 상대·장소')],
    expressions: [item('電話をかける', 'でんわをかける'), item('友達にかける', 'ともだちにかける')],
  },
  u8_2: { expressions: [item('きれいな公園', 'きれいなこうえん'), item('部屋をきれいにする', 'へやをきれいにする')] },
  u8_3: { expressions: [item('静かな図書館', 'しずかなとしょかん'), item('静かにしてください', 'しずかにしてください')] },
  u8_11: { expressions: [item('大きい部屋', 'おおきいへや'), item('大きくなりました', 'おおきくなりました')] },
  u8_17: { expressions: [item('暑いです', 'あついです'), item('暑かったです', 'あつかったです')] },
  u8_18: { expressions: [item('熱いスープ', 'あついスープ'), item('熱くないです', 'あつくないです')] },
  u8_21: { expressions: [item('難しい問題', 'むずかしいもんだい'), item('難しかったです', 'むずかしかったです')] },
  u8_27: { expressions: [item('おいしい料理', 'おいしいりょうり'), item('おいしかったです', 'おいしかったです')] },
  u8_35: { expressions: [item('とてもおいしい', 'とてもおいしい'), item('とても忙しい', 'とてもいそがしい')] },
  u8_36: { expressions: [item('あまり好きではありません', 'あまりすきではありません'), item('あまり高くないです', 'あまりたかくないです')] },
  u9_1: {
    conjugations: verbForms('わかる', 'わかる', 'わかります', 'わかります', 'わかって', 'わかって', 'わからない', 'わからない', 'わかった', 'わかった'),
    particles: [item('が', 'が', '이해하는 대상')],
    expressions: [item('日本語がわかる', 'にほんごがわかる'), item('意味がわかる', 'いみがわかる')],
  },
  u9_2: {
    conjugations: verbForms('ある', 'ある', 'あります', 'あります', 'あって', 'あって', 'ない', 'ない', 'あった', 'あった'),
    particles: [item('が', 'が', '있는 것'), item('に', 'に', '존재 장소')],
    expressions: [item('時間がある', 'じかんがある'), item('ここにある', 'ここにある')],
  },
  u9_3: {
    particles: [item('が', 'が', '좋아하는 대상')],
    expressions: [item('音楽が好き', 'おんがくがすき'), item('旅行が好き', 'りょこうがすき')],
  },
  u9_4: {
    particles: [item('が', 'が', '싫어하는 대상')],
    expressions: [item('納豆が嫌い', 'なっとうがきらい'), item('辛い物が嫌い', 'からいものがきらい')],
  },
  u9_5: { expressions: [item('歌が上手', 'うたがじょうず'), item('料理が上手', 'りょうりがじょうず')] },
  u9_6: { expressions: [item('ダンスが下手', 'ダンスがへた'), item('字が下手', 'じがへた')] },
  u9_28: {
    particles: [item('が', 'が', '있는 것')],
    expressions: [item('時間がある', 'じかんがある'), item('時間がない', 'じかんがない')],
  },
  u9_29: { expressions: [item('用事がある', 'ようじがある'), item('用事があります', 'ようじがあります')] },
  u9_37: { expressions: [item('よく来ます', 'よくきます'), item('よく勉強します', 'よくべんきょうします')] },
  u9_38: { expressions: [item('だいたい七時', 'だいたいしちじ'), item('だいたい分かりました', 'だいたいわかりました')] },
  u9_39: { expressions: [item('たくさんある', 'たくさんある'), item('たくさん買う', 'たくさんかう')] },
  u9_40: { expressions: [item('少し待つ', 'すこしまつ'), item('少しわかる', 'すこしわかる')] },
  u10_1: {
    conjugations: verbForms('いる', 'いる', 'います', 'います', 'いて', 'いて', 'いない', 'いない', 'いた', 'いた'),
    particles: [item('が', 'が', '있는 사람·동물'), item('に', 'に', '존재 장소')],
    expressions: [item('ここにいる', 'ここにいる'), item('家族がいる', 'かぞくがいる')],
  },
  u10_6: { particles: [item('が', 'が', '주어'), item('に', 'に', '존재 장소')], expressions: [item('公園に犬がいます', 'こうえんにいぬがいます'), item('犬がいる', 'いぬがいる')] },
  u10_7: { particles: [item('が', 'が', '주어'), item('に', 'に', '존재 장소')], expressions: [item('箱の中に猫がいます', 'はこのなかにねこがいます'), item('猫がいる', 'ねこがいる')] },
  u10_30: { particles: [item('の', 'の', '기준'), item('に', 'に', '존재 장소')], expressions: [item('机の上', 'つくえのうえ'), item('上にあります', 'うえにあります')] },
  u10_31: { particles: [item('の', 'の', '기준'), item('に', 'に', '존재 장소')], expressions: [item('ベッドの下', 'ベッドのした'), item('下にあります', 'したにあります')] },
  u10_32: { particles: [item('の', 'の', '기준'), item('に', 'に', '존재 장소')], expressions: [item('駅の前', 'えきのまえ'), item('前にあります', 'まえにあります')] },
  u10_33: { particles: [item('の', 'の', '기준'), item('に', 'に', '존재 장소')], expressions: [item('私の後ろ', 'わたしのうしろ'), item('後ろにいます', 'うしろにいます')] },
  u10_34: { particles: [item('の', 'の', '기준'), item('に', 'に', '존재 장소')], expressions: [item('ドアの右', 'ドアのみぎ'), item('右にあります', 'みぎにあります')] },
  u10_35: { particles: [item('の', 'の', '기준'), item('に', 'に', '존재 장소')], expressions: [item('窓の左', 'まどのひだり'), item('左にあります', 'ひだりにあります')] },
  u10_36: { particles: [item('の', 'の', '기준'), item('に', 'に', '존재 장소')], expressions: [item('箱の中', 'はこのなか'), item('中にあります', 'なかにあります')] },
  u10_37: { particles: [item('に', 'に', '존재 장소')], expressions: [item('外にいる', 'そとにいる'), item('外に出る', 'そとにでる')] },
  u10_38: { particles: [item('の', 'の', '기준'), item('に', 'に', '존재 장소')], expressions: [item('私の隣', 'わたしのとなり'), item('隣にいます', 'となりにいます')] },
  u10_39: { particles: [item('の', 'の', '기준'), item('に', 'に', '존재 장소')], expressions: [item('駅の近く', 'えきのちかく'), item('近くにあります', 'ちかくにあります')] },
  u10_40: { particles: [item('の', 'の', '기준'), item('に', 'に', '존재 장소')], expressions: [item('二人の間', 'ふたりのあいだ'), item('間にあります', 'あいだにあります')] },
  u11_1: { expressions: [item('一つください', 'ひとつください'), item('りんごを一つ', 'りんごをひとつ')] },
  u11_11: { expressions: [item('いくつですか', 'いくつですか'), item('りんごはいくつですか', 'りんごはいくつですか')] },
  u11_12: { expressions: [item('一人で行く', 'ひとりでいく'), item('一人暮らし', 'ひとりぐらし')] },
  u11_15: { expressions: [item('何人ですか', 'なんにんですか'), item('何人で来ますか', 'なんにんできますか')] },
  u11_16: { expressions: [item('車が二台', 'くるまがにだい'), item('パソコン一台', 'パソコンいちだい')] },
  u11_17: { expressions: [item('切手を三枚', 'きってをさんまい'), item('紙を一枚', 'かみをいちまい')] },
  u11_18: { expressions: [item('一週間に二回', 'いっしゅうかんにかい'), item('もう一回', 'もういっかい')] },
  u11_24: { particles: [item('を', 'を', '대상')], expressions: [item('切手を買う', 'きってをかう'), item('切手を貼る', 'きってをはる')] },
  u11_27: { expressions: [item('速達で出す', 'そくたつでだす'), item('速達で送る', 'そくたつでおくる')] },
  u11_28: { expressions: [item('書留で送る', 'かきとめでおくる'), item('書留にする', 'かきとめにする')] },
  u11_31: { expressions: [item('両親と住む', 'りょうしんとすむ'), item('両親に会う', 'りょうしんにあう')] },
  u11_39: { expressions: [item('二週間', 'にしゅうかん'), item('一週間に二回', 'いっしゅうかんにかい')] },
  u11_40: { expressions: [item('三か月', 'さんかげつ'), item('六か月間', 'ろっかげつかん')] },
  u12_1: { expressions: [item('簡単な問題', 'かんたんもんだい'), item('簡単でした', 'かんたんでした')] },
  u12_2: { expressions: [item('駅が近い', 'えきがちかい'), item('家から近い', 'いえからちかい')] },
  u12_3: { expressions: [item('駅から遠い', 'えきからとおい'), item('少し遠い', 'すこしとおい')] },
  u12_7: { expressions: [item('人が多い', 'ひとがおおい'), item('東京は人が多い', 'とうきょうはひとがおおい')] },
  u12_8: { expressions: [item('時間が少ない', 'じかんがすくない'), item('学生が少ない', 'がくせいがすくない')] },
  u12_16: { expressions: [item('四つの季節', 'よっつのきせつ'), item('季節によって', 'きせつによって')] },
  u12_31: { expressions: [item('どちらがいいですか', 'どちらがいいですか'), item('どちらが高いですか', 'どちらがたかいですか')] },
  u12_32: { expressions: [item('どちらもおいしいです', 'どちらもおいしいです'), item('どちらもいいです', 'どちらもいいです')] },
  u12_33: { expressions: [item('ずっと前', 'ずっとまえ'), item('この方がずっといい', 'このほうがずっといい')] },
  u12_34: { expressions: [item('初めてです', 'はじめてです'), item('初めて日本へ来る', 'はじめてにほんへくる')] },
  u12_35: { situations: [{ label: '집에 돌아왔을 때', example: N5_WORD_EXAMPLES.u12_35 }] },
  u12_36: { situations: [{ label: '돌아온 사람을 맞이할 때', example: N5_WORD_EXAMPLES.u12_36 }] },
  u13_1: { particles: [item('で', 'で', '장소'), item('と', 'と', '함께하는 상대')], expressions: [item('公園で遊ぶ', 'こうえんであそぶ'), item('友達と遊ぶ', 'ともだちとあそぶ')] },
  u13_2: { particles: [item('で', 'で', '장소')], expressions: [item('プールで泳ぐ', 'プールでおよぐ'), item('海で泳ぐ', 'うみでおよぐ')] },
  u13_3: { particles: [item('を', 'を', '대상'), item('で', 'で', '마중 장소')], expressions: [item('友達を迎える', 'ともだちをむかえる'), item('駅で迎える', 'えきでむかえる')] },
  u13_4: { particles: [item('で', 'で', '원인')], expressions: [item('仕事で疲れる', 'しごとでつかれる'), item('最近疲れる', 'さいきんつかれる')] },
  u13_5: { particles: [item('を', 'を', '대상'), item('に', 'に', '제출 상대')], expressions: [item('レポートを出す', 'レポートをだす'), item('先生に出す', 'せんせいにだす')] },
  u13_6: { particles: [item('に', 'に', '들어가는 곳')], expressions: [item('教室に入る', 'きょうしつにはいる'), item('大学に入る', 'だいがくにはいる')] },
  u13_7: { particles: [item('を', 'を', '나가는 곳')], expressions: [item('家を出る', 'いえをでる'), item('部屋を出る', 'へやをでる')] },
  u13_8: { particles: [item('と', 'と', '결혼 상대')], expressions: [item('来年結婚する', 'らいねんけっこんする'), item('友達と結婚する', 'ともだちとけっこんする')] },
  u13_9: { particles: [item('で', 'で', '장소'), item('に', 'に', '시기')], expressions: [item('デパートで買い物する', 'デパートでかいものする'), item('週末に買い物する', 'しゅうまつにかいものする')] },
  u13_10: { particles: [item('を', 'を', '대상'), item('に', 'に', '시기')], expressions: [item('食事をする', 'しょくじをする'), item('七時に食事する', 'しちじにしょくじする')] },
  u13_11: { particles: [item('を', 'を', '산책 경로'), item('で', 'で', '장소')], expressions: [item('公園を散歩する', 'こうえんをさんぽする'), item('川の近くを散歩する', 'かわのちかくをさんぽする')] },
  u13_13: { particles: [item('が', 'が', '원하는 것')], expressions: [item('新しい鞄が欲しい', 'あたらしいかばんがほしい'), item('時間が欲しい', 'じかんがほしい')] },
  u13_27: { expressions: [item('七時ごろ', 'しちじごろ'), item('十二時ごろに', 'じゅうにじごろに')] },
  u13_28: { expressions: [item('何か飲む', 'なにかのむ'), item('何か食べる', 'なにかたべる')] },
  u13_29: { expressions: [item('どこかへ行く', 'どこかへいく'), item('どこかにある', 'どこかにある')] },
  u13_30: { situations: [{ label: '식사하고 싶을 때', example: N5_WORD_EXAMPLES.u13_30 }] },
  u13_31: { situations: [{ label: '식사를 마쳤을 때', example: N5_WORD_EXAMPLES.u13_31 }] },
  u13_32: { situations: [{ label: '물을 마시고 싶을 때', example: N5_WORD_EXAMPLES.u13_32 }] },
  u13_33: { situations: [{ label: '상대의 제안에 동의할 때', example: N5_WORD_EXAMPLES.u13_33 }] },
  u14_1: { particles: [item('を', 'を', '대상')], expressions: [item('エアコンをつける', 'エアコンをつける'), item('電気をつける', 'でんきをつける')] },
  u14_2: { particles: [item('を', 'を', '대상')], expressions: [item('電気を消す', 'でんきをけす'), item('黒板を消す', 'こくばんをけす')] },
  u14_3: { particles: [item('を', 'を', '대상')], expressions: [item('窓を開ける', 'まどをあける'), item('ドアを開ける', 'ドアをあける')] },
  u14_4: { particles: [item('を', 'を', '대상')], expressions: [item('ドアを閉める', 'ドアをしめる'), item('窓を閉める', 'まどをしめる')] },
  u14_5: { expressions: [item('時間がないので急ぐ', 'じかんがないのでいそぐ'), item('会議に急ぐ', 'かいぎにいそぐ')] },
  u14_6: { particles: [item('を', 'を', '대상')], expressions: [item('バスを待つ', 'バスをまつ'), item('友達を待つ', 'ともだちをまつ')] },
  u14_7: { particles: [item('を', 'を', '대상'), item('に', 'に', '장소')], expressions: [item('車を止める', 'くるまをとめる'), item('ここに止める', 'ここにとめる')] },
  u14_8: { particles: [item('を', 'を', '통과 지점'), item('へ', 'へ', '방향')], expressions: [item('角を曲がる', 'かどをまがる'), item('右へ曲がる', 'みぎへまがる')] },
  u14_9: { particles: [item('を', 'を', '대상')], expressions: [item('傘を持つ', 'かさをもつ'), item('荷物を持つ', 'にもつをもつ')] },
  u14_10: { particles: [item('を', 'を', '대상')], expressions: [item('塩を取る', 'しおをとる'), item('荷物を取る', 'にもつをとる')] },
  u14_11: { particles: [item('を', 'を', '돕는 일')], expressions: [item('仕事を手伝う', 'しごとをてつだう'), item('友達を手伝う', 'ともだちをてつだう')] },
  u14_12: { particles: [item('を', 'を', '대상')], expressions: [item('名前を呼ぶ', 'なまえをよぶ'), item('タクシーを呼ぶ', 'タクシーをよぶ')] },
  u14_13: { particles: [item('を', 'を', '사용 언어'), item('と', 'と', '대화 상대')], expressions: [item('日本語を話す', 'にほんごをはなす'), item('友達と話す', 'ともだちとはなす')] },
  u14_14: { particles: [item('を', 'を', '보여주는 것'), item('に', 'に', '보는 사람')], expressions: [item('写真を見せる', 'しゃしんをみせる'), item('友達に見せる', 'ともだちにみせる')] },
  u14_15: { particles: [item('を', 'を', '알려주는 것'), item('に', 'に', '듣는 사람')], expressions: [item('道を教える', 'みちをおしえる'), item('友達に教える', 'ともだちにおしえる')] },
  u14_16: { particles: [item('を', 'を', '대상'), item('に', 'に', '시기')], expressions: [item('授業を始める', 'じゅぎょうをはじめる'), item('九時に始める', 'くじにはじめる')] },
  u14_17: { particles: [item('が', 'が', '내리는 것')], expressions: [item('雨が降る', 'あめがふる'), item('雪が降る', 'ゆきがふる')] },
  u14_18: { particles: [item('を', 'を', '대상')], expressions: [item('資料をコピーする', 'しりょうをコピーする')] },
  u14_27: { expressions: [item('ゆっくり話す', 'ゆっくりはなす'), item('ゆっくり食べる', 'ゆっくりたべる')] },
  u14_28: { expressions: [item('すぐ来る', 'すぐくる'), item('すぐ分かる', 'すぐわかる')] },
  u14_29: { expressions: [item('また来る', 'またくる'), item('また会う', 'またあう')] },
  u14_30: { expressions: [item('あとで電話する', 'あとででんわする'), item('あとで確認する', 'あとでかくにんする')] },
  u14_31: { expressions: [item('もう少し待つ', 'もうすこしまつ'), item('もう少し考える', 'もうすこしかんがえる')] },
  u14_33: { expressions: [item('まっすぐ行く', 'まっすぐいく'), item('まっすぐ帰る', 'まっすぐかえる')] },
  u15_1: { particles: [item('を', 'を', '대상'), item('に', 'に', '놓는 곳')], expressions: [item('荷物を置く', 'にもつをおく'), item('ここに置く', 'ここにおく')] },
  u15_2: { particles: [item('を', 'を', '대상')], expressions: [item('夕食を作る', 'ゆうしょくをつくる'), item('料理を作る', 'りょうりをつくる')] },
  u15_3: { particles: [item('を', 'を', '대상'), item('で', 'で', '장소')], expressions: [item('花を売る', 'はなをうる'), item('店で売る', 'みせでうる')] },
  u15_4: { particles: [item('を', 'を', '대상')], expressions: [item('その話を知る', 'そのはなしをしる'), item('名前を知る', 'なまえをしる')] },
  u15_5: { particles: [item('に', 'に', '거주지')], expressions: [item('東京に住む', 'とうきょうにすむ'), item('日本に住む', 'にほんにすむ')] },
  u15_6: { particles: [item('を', 'を', '연구 대상'), item('で', 'で', '장소')], expressions: [item('経済を研究する', 'けいざいをけんきゅうする'), item('大学で研究する', 'だいがくでけんきゅうする')] },
  u15_21: { particles: [item('を', 'を', '대상')], expressions: [item('名前を思い出す', 'なまえをおもいだす'), item('顔を思い出す', 'かおをおもいだす')] },
  u15_22: { expressions: [item('先生がいらっしゃいます', 'せんせいがいらっしゃいます'), item('どちら様がいらっしゃいますか', 'どちらさまがいらっしゃいますか')] },
  u15_7: { expressions: [item('資料をコピーする', 'しりょうをコピーする'), item('資料をもらう', 'しりょうをもらう')] },
  u15_9: { expressions: [item('時刻表で確認する', 'じこくひょうでかくにんする'), item('時刻表を見る', 'じこくひょうをみる')] },
  u15_13: { expressions: [item('電子辞書で調べる', 'でんしじしょでしらべる'), item('言葉を調べる', 'ことばをしらべる')] },
  u15_18: { expressions: [item('独身です', 'どくしんです'), item('独身の男の人', 'どくしんのおとこのひと')] },
  u15_19: { situations: [{ label: '사과하거나 말을 걸 때', example: N5_WORD_EXAMPLES.u15_19 }] },
  u15_20: { expressions: [item('皆さん、こんにちは', 'みなさん、こんにちは'), item('皆さんへ', 'みなさんへ')] },
};
