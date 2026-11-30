import { WordCard } from '@/types';

export const STARTER_WORDS: WordCard[] = [
  // 1. 일본 여행 음식/식당 필수 단어
  {
    id: 'food_ramen',
    category: 'n5_words',
    kanji: 'ラーメン',
    furigana: 'ラーメン',
    romaji: 'ramen',
    meaning: '라멘',
    level: 'Basic',
    example: {
      segments: [
        { kanji: 'ラーメン' },
        { kanji: 'を' },
        { kanji: '一', furigana: 'ひと' },
        { kanji: 'つ' },
        { kanji: 'ください' },
      ],
      translation: '라멘 하나 주세요.',
    },
  },
  {
    id: 'food_biiru',
    category: 'n5_words',
    kanji: 'ビール',
    furigana: 'ビール',
    romaji: 'biiru',
    meaning: '맥주',
    level: 'Basic',
    example: {
      segments: [
        { kanji: '冷たい', furigana: 'つめたい' },
        { kanji: 'ビール' },
      ],
      translation: '시원한 맥주',
    },
  },
  {
    id: 'food_mizu',
    category: 'n5_words',
    kanji: 'お水',
    furigana: 'おみず',
    romaji: 'omizu',
    meaning: '물 (정중한 표현)',
    level: 'N5',
    example: {
      segments: [
        { kanji: 'お水', furigana: 'おみず' },
        { kanji: '、' },
        { kanji: 'お願', furigana: 'ねが' },
        { kanji: 'いします' },
      ],
      translation: '물 좀 부탁드립니다.',
    },
  },

  // 2. 여행 길 찾기 & 편의점/교통 단어
  {
    id: 'travel_eki',
    category: 'n5_words',
    kanji: '駅',
    furigana: 'えき',
    romaji: 'eki',
    meaning: '역, 지하철역',
    level: 'N5',
    example: {
      segments: [
        { kanji: '新宿駅', furigana: 'しんじゅくえき' },
        { kanji: 'は' },
        { kanji: 'どこ' },
        { kanji: 'ですか' },
      ],
      translation: '신주쿠역은 어디인가요?',
    },
  },
  {
    id: 'travel_toire',
    category: 'n5_words',
    kanji: 'トイレ',
    furigana: 'トイレ',
    romaji: 'toire',
    meaning: '화장실',
    level: 'Basic',
    example: {
      segments: [
        { kanji: 'トイレ' },
        { kanji: 'は' },
        { kanji: 'どこ' },
        { kanji: 'ですか' },
      ],
      translation: '화장실은 어디예요?',
    },
  },
  {
    id: 'travel_konbini',
    category: 'n5_words',
    kanji: 'コンビニ',
    furigana: 'コンビニ',
    romaji: 'konbini',
    meaning: '편의점',
    level: 'Basic',
  },
  {
    id: 'travel_kaikei',
    category: 'n5_words',
    kanji: 'お会計',
    furigana: 'おかいけい',
    romaji: 'okaikei',
    meaning: '계산, 결제',
    level: 'N5',
    example: {
      segments: [
        { kanji: '別々', furigana: 'べつべつ' },
        { kanji: 'で' },
        { kanji: 'お会計', furigana: 'おかいけい' },
        { kanji: 'できますか' },
      ],
      translation: '따로따로 계산할 수 있나요?',
    },
  },

  // 3. 만능 필수 인사 & 리액션
  {
    id: 'phrase_sumimasen',
    category: 'phrases',
    kanji: 'すみません',
    furigana: 'すみません',
    romaji: 'sumimasen',
    meaning: '저기요 / 죄송합니다 / 고맙습니다 (만능 표현)',
    level: 'Basic',
  },
  {
    id: 'phrase_arigato',
    category: 'phrases',
    kanji: 'ありがとうございます',
    furigana: 'ありがとうございます',
    romaji: 'arigatou gozaimasu',
    meaning: '감사합니다 (정중한 표현)',
    level: 'Basic',
  },
  {
    id: 'phrase_daijoubu',
    category: 'phrases',
    kanji: '大丈夫です',
    furigana: 'だいじょうぶです',
    romaji: 'daijoubu desu',
    meaning: '괜찮습니다 (편의점 봉투 거절할 때 등)',
    level: 'Basic',
  },
];
