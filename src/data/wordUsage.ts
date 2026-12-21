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
};
