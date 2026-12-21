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
};
