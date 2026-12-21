import type { ExampleSentence, RubySegment } from '@/types';
import { N5_WORD_EXAMPLES_UNITS_2_TO_5 } from '@/data/n5WordExamplesUnits2To5';
import { N5_WORD_EXAMPLES_UNITS_6_TO_10 } from '@/data/n5WordExamplesUnits6To10';
import { N5_WORD_EXAMPLES_UNITS_11_TO_15 } from '@/data/n5WordExamplesUnits11To15';
import { N5_WORD_EXAMPLES_UNITS_16_TO_20 } from '@/data/n5WordExamplesUnits16To20';

const example = (segments: RubySegment[], translation: string): ExampleSentence => ({
  segments,
  translation,
});

export const N5_WORD_EXAMPLES: Record<string, ExampleSentence> = {
  u1_1: example(
    [
      { kanji: '私', furigana: 'わたし' },
      { kanji: 'は' },
      { kanji: '田中', furigana: 'たなか' },
      { kanji: 'です。' },
    ],
    '저는 다나카입니다.',
  ),
  u1_2: example(
    [
      { kanji: 'あなた' },
      { kanji: 'は' },
      { kanji: '学生', furigana: 'がくせい' },
      { kanji: 'ですか。' },
    ],
    '당신은 학생이에요?',
  ),
  u1_3: example(
    [
      { kanji: 'あの' },
      { kanji: '人', furigana: 'ひと' },
      { kanji: 'は' },
      { kanji: '学生', furigana: 'がくせい' },
      { kanji: 'です。' },
    ],
    '저 사람은 학생입니다.',
  ),
  u1_4: example(
    [
      { kanji: 'あの' },
      { kanji: '方', furigana: 'かた' },
      { kanji: 'は' },
      { kanji: '先生', furigana: 'せんせい' },
      { kanji: 'です。' },
    ],
    '저 분은 선생님입니다.',
  ),
  u1_5: example(
    [
      { kanji: '田中', furigana: 'たなか' },
      { kanji: 'さん' },
      { kanji: 'は' },
      { kanji: '先生', furigana: 'せんせい' },
      { kanji: 'です。' },
    ],
    '다나카 씨는 선생님입니다.',
  ),
  u1_6: example(
    [
      { kanji: 'ゆうちゃん' },
      { kanji: 'は' },
      { kanji: '学生', furigana: 'がくせい' },
      { kanji: 'です。' },
    ],
    '유짱은 학생이에요.',
  ),
  u1_7: example(
    [
      { kanji: '田中', furigana: 'たなか' },
      { kanji: '君', furigana: 'くん' },
      { kanji: 'は' },
      { kanji: '学生', furigana: 'がくせい' },
      { kanji: 'です。' },
    ],
    '다나카 군은 학생입니다.',
  ),
  u1_8: example(
    [
      { kanji: '山田', furigana: 'やまだ' },
      { kanji: 'さん' },
      { kanji: 'は' },
      { kanji: '先生', furigana: 'せんせい' },
      { kanji: 'です。' },
    ],
    '야마다 씨는 선생님입니다.',
  ),
  u1_9: example(
    [
      { kanji: '私', furigana: 'わたし' },
      { kanji: 'は' },
      { kanji: '教師', furigana: 'きょうし' },
      { kanji: 'です。' },
    ],
    '저는 교사입니다.',
  ),
  u1_10: example(
    [
      { kanji: '彼', furigana: 'かれ' },
      { kanji: 'は' },
      { kanji: '学生', furigana: 'がくせい' },
      { kanji: 'です。' },
    ],
    '그는 학생입니다.',
  ),
  u1_11: example(
    [
      { kanji: '私', furigana: 'わたし' },
      { kanji: 'は' },
      { kanji: '会社員', furigana: 'かいしゃいん' },
      { kanji: 'です。' },
    ],
    '저는 회사원입니다.',
  ),
  u1_12: example(
    [
      { kanji: '田中', furigana: 'たなか' },
      { kanji: 'さん' },
      { kanji: 'は' },
      { kanji: 'その' },
      { kanji: '会社', furigana: 'かいしゃ' },
      { kanji: 'の' },
      { kanji: '社員', furigana: 'しゃいん' },
      { kanji: 'です。' },
    ],
    '다나카 씨는 그 회사 직원입니다.',
  ),
  u1_13: example(
    [
      { kanji: '彼', furigana: 'かれ' },
      { kanji: 'は' },
      { kanji: '銀行員', furigana: 'ぎんこういん' },
      { kanji: 'です。' },
    ],
    '그는 은행원입니다.',
  ),
  u1_14: example(
    [
      { kanji: 'あの' },
      { kanji: '人', furigana: 'ひと' },
      { kanji: 'は' },
      { kanji: '医者', furigana: 'いしゃ' },
      { kanji: 'です。' },
    ],
    '저 사람은 의사입니다.',
  ),
  u1_15: example(
    [
      { kanji: '田中', furigana: 'たなか' },
      { kanji: 'さん' },
      { kanji: 'は' },
      { kanji: '大学', furigana: 'だいがく' },
      { kanji: 'の' },
      { kanji: '研究者', furigana: 'けんきゅうしゃ' },
      { kanji: 'です。' },
    ],
    '다나카 씨는 대학 연구원입니다.',
  ),
  u1_16: example(
    [
      { kanji: '私', furigana: 'わたし' },
      { kanji: 'は' },
      { kanji: 'エンジニア' },
      { kanji: 'です。' },
    ],
    '저는 엔지니어입니다.',
  ),
  u1_17: example(
    [
      { kanji: '私', furigana: 'わたし' },
      { kanji: 'は' },
      { kanji: '大学', furigana: 'だいがく' },
      { kanji: 'の' },
      { kanji: '学生', furigana: 'がくせい' },
      { kanji: 'です。' },
    ],
    '저는 대학생입니다.',
  ),
  u1_18: example(
    [
      { kanji: 'ここ' },
      { kanji: 'は' },
      { kanji: '病院', furigana: 'びょういん' },
      { kanji: 'です。' },
    ],
    '여기는 병원입니다.',
  ),
  u1_19: example(
    [
      { kanji: '電気', furigana: 'でんき' },
      { kanji: 'を' },
      { kanji: 'つけてください。' },
    ],
    '전등을 켜 주세요.',
  ),
  u1_20: example(
    [
      { kanji: 'あの' },
      { kanji: '人', furigana: 'ひと' },
      { kanji: 'は' },
      { kanji: 'だれ' },
      { kanji: 'ですか。' },
    ],
    '저 사람은 누구예요?',
  ),
  u1_21: example(
    [
      { kanji: 'どなた' },
      { kanji: 'が' },
      { kanji: '先生', furigana: 'せんせい' },
      { kanji: 'ですか。' },
    ],
    '어느 분이 선생님이에요?',
  ),
  u1_22: example(
    [
      { kanji: '私', furigana: 'わたし' },
      { kanji: 'は' },
      { kanji: '二十歳', furigana: 'はたち' },
      { kanji: 'です。' },
    ],
    '저는 스무 살입니다.',
  ),
  u1_23: example(
    [
      { kanji: '田中', furigana: 'たなか' },
      { kanji: 'さん' },
      { kanji: 'は' },
      { kanji: '何歳', furigana: 'なんさい' },
      { kanji: 'ですか。' },
    ],
    '다나카 씨는 몇 살이에요?',
  ),
  u1_24: example(
    [
      { kanji: '山田', furigana: 'やまだ' },
      { kanji: 'さん' },
      { kanji: 'は' },
      { kanji: 'おいくつ' },
      { kanji: 'ですか。' },
    ],
    '야마다 씨는 몇 살이세요?',
  ),
  u1_25: example(
    [
      { kanji: 'はい、' },
      { kanji: '私', furigana: 'わたし' },
      { kanji: 'は' },
      { kanji: '学生', furigana: 'がくせい' },
      { kanji: 'です。' },
    ],
    '네, 저는 학생입니다.',
  ),
  u1_26: example(
    [
      { kanji: 'いいえ、' },
      { kanji: '私', furigana: 'わたし' },
      { kanji: 'は' },
      { kanji: '学生', furigana: 'がくせい' },
      { kanji: 'ではありません。' },
    ],
    '아니요, 저는 학생이 아닙니다.',
  ),
  u1_27: example(
    [
      { kanji: '初めまして。', furigana: 'はじめまして。' },
      { kanji: '私', furigana: 'わたし' },
      { kanji: 'は' },
      { kanji: '田中', furigana: 'たなか' },
      { kanji: 'です。' },
    ],
    '처음 뵙겠습니다. 저는 다나카입니다.',
  ),
  u1_28: example(
    [
      { kanji: 'どうぞよろしく' },
      { kanji: 'お願', furigana: 'ねが' },
      { kanji: 'いします。' },
    ],
    '잘 부탁드립니다.',
  ),
  u1_29: example(
    [
      { kanji: 'これ' },
      { kanji: 'は' },
      { kanji: '韓国', furigana: 'かんこく' },
      { kanji: 'の' },
      { kanji: '本', furigana: 'ほん' },
      { kanji: 'です。' },
    ],
    '이것은 한국 책입니다.',
  ),
  u1_30: example(
    [
      { kanji: 'これ' },
      { kanji: 'は' },
      { kanji: '日本', furigana: 'にほん' },
      { kanji: 'の' },
      { kanji: '本', furigana: 'ほん' },
      { kanji: 'です。' },
    ],
    '이것은 일본 책입니다.',
  ),
  u1_31: example(
    [
      { kanji: '私', furigana: 'わたし' },
      { kanji: 'は' },
      { kanji: 'アメリカ人', furigana: 'あめりかじん' },
      { kanji: 'です。' },
    ],
    '저는 미국인입니다.',
  ),
  u1_32: example(
    [
      { kanji: '中国', furigana: 'ちゅうごく' },
      { kanji: 'は' },
      { kanji: '広い', furigana: 'ひろい' },
      { kanji: '国', furigana: 'くに' },
      { kanji: 'です。' },
    ],
    '중국은 넓은 나라입니다.',
  ),
  u1_33: example(
    [
      { kanji: '彼', furigana: 'かれ' },
      { kanji: 'は' },
      { kanji: 'イギリス人', furigana: 'いぎりすじん' },
      { kanji: 'です。' },
    ],
    '그는 영국인입니다.',
  ),
  u1_34: example(
    [
      { kanji: '私', furigana: 'わたし' },
      { kanji: 'は' },
      { kanji: '韓国人', furigana: 'かんこくじん' },
      { kanji: 'です。' },
    ],
    '저는 한국인입니다.',
  ),
  u1_35: example(
    [
      { kanji: '私', furigana: 'わたし' },
      { kanji: 'は' },
      { kanji: '日本語', furigana: 'にほんご' },
      { kanji: 'を' },
      { kanji: '勉強', furigana: 'べんきょう' },
      { kanji: 'しています。' },
    ],
    '저는 일본어를 공부하고 있습니다.',
  ),
  ...N5_WORD_EXAMPLES_UNITS_2_TO_5,
  ...N5_WORD_EXAMPLES_UNITS_6_TO_10,
  ...N5_WORD_EXAMPLES_UNITS_11_TO_15,
  ...N5_WORD_EXAMPLES_UNITS_16_TO_20,
};
