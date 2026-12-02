import { KanaCharacter, GrammarLesson } from '@/types';

// 1. 히라가나 50음도 전체 행 (あ, か, さ, た, な, は, ま, や, ら, わ)
export const HIRAGANA_GROUPS: { rowName: string; items: KanaCharacter[] }[] = [
  {
    rowName: 'あ행 (기본 모음)',
    items: [
      { kana: 'あ', romaji: 'a', korean: '아' },
      { kana: 'い', romaji: 'i', korean: '이' },
      { kana: 'う', romaji: 'u', korean: '우' },
      { kana: 'え', romaji: 'e', korean: '에' },
      { kana: 'お', romaji: 'o', korean: '오' },
    ],
  },
  {
    rowName: 'か행 (k 발음)',
    items: [
      { kana: 'か', romaji: 'ka', korean: '카' },
      { kana: 'き', romaji: 'ki', korean: '키' },
      { kana: 'く', romaji: 'ku', korean: '쿠' },
      { kana: 'け', romaji: 'ke', korean: '케' },
      { kana: 'こ', romaji: 'ko', korean: '코' },
    ],
  },
  {
    rowName: 'さ행 (s 발음)',
    items: [
      { kana: 'さ', romaji: 'sa', korean: '사' },
      { kana: 'し', romaji: 'shi', korean: '시' },
      { kana: 'す', romaji: 'su', korean: '스' },
      { kana: 'せ', romaji: 'se', korean: '세' },
      { kana: 'そ', romaji: 'so', korean: '소' },
    ],
  },
  {
    rowName: 'た행 (t 발음)',
    items: [
      { kana: 'た', romaji: 'ta', korean: '타' },
      { kana: 'ち', romaji: 'chi', korean: '치' },
      { kana: 'つ', romaji: 'tsu', korean: '츠' },
      { kana: 'て', romaji: 'te', korean: '테' },
      { kana: 'と', romaji: 'to', korean: '토' },
    ],
  },
  {
    rowName: 'な행 (n 발음)',
    items: [
      { kana: 'な', romaji: 'na', korean: '나' },
      { kana: 'に', romaji: 'ni', korean: '니' },
      { kana: 'ぬ', romaji: 'nu', korean: '누' },
      { kana: 'ね', romaji: 'ne', korean: '네' },
      { kana: 'の', romaji: 'no', korean: '노' },
    ],
  },
  {
    rowName: 'は행 (h 발음)',
    items: [
      { kana: 'は', romaji: 'ha', korean: '하' },
      { kana: 'ひ', romaji: 'hi', korean: '히' },
      { kana: 'ふ', romaji: 'fu', korean: '후' },
      { kana: 'へ', romaji: 'he', korean: '헤' },
      { kana: 'ほ', romaji: 'ho', korean: '호' },
    ],
  },
  {
    rowName: 'ま행 (m 발음)',
    items: [
      { kana: 'ま', romaji: 'ma', korean: '마' },
      { kana: 'み', romaji: 'mi', korean: '미' },
      { kana: 'む', romaji: 'mu', korean: '무' },
      { kana: 'め', romaji: 'me', korean: '메' },
      { kana: 'も', romaji: 'mo', korean: '모' },
    ],
  },
  {
    rowName: 'ら행 (r 발음)',
    items: [
      { kana: 'ら', romaji: 'ra', korean: '라' },
      { kana: 'り', romaji: 'ri', korean: '리' },
      { kana: 'る', romaji: 'ru', korean: '루' },
      { kana: 'れ', romaji: 're', korean: '레' },
      { kana: 'ろ', romaji: 'ro', korean: '로' },
    ],
  },
  {
    rowName: 'や/わ행 & ん (특수음)',
    items: [
      { kana: 'や', romaji: 'ya', korean: '야' },
      { kana: 'ゆ', romaji: 'yu', korean: '유' },
      { kana: 'よ', romaji: 'yo', korean: '요' },
      { kana: 'わ', romaji: 'wa', korean: '와' },
      { kana: 'ん', romaji: 'n', korean: '응 (받침)' },
    ],
  },
];

// 2. 가타카나 50음도 전체 행 (외래어, 메뉴판, 간판 읽기 전용)
export const KATAKANA_GROUPS: { rowName: string; items: KanaCharacter[] }[] = [
  {
    rowName: 'ア행 (기본 모음)',
    items: [
      { kana: 'ア', romaji: 'a', korean: '아' },
      { kana: 'イ', romaji: 'i', korean: '이' },
      { kana: 'ウ', romaji: 'u', korean: '우' },
      { kana: 'エ', romaji: 'e', korean: '에' },
      { kana: 'オ', romaji: 'o', korean: '오' },
    ],
  },
  {
    rowName: 'カ행 (k 발음)',
    items: [
      { kana: 'カ', romaji: 'ka', korean: '카' },
      { kana: 'キ', romaji: 'ki', korean: '키' },
      { kana: 'ク', romaji: 'ku', korean: '쿠' },
      { kana: 'ケ', romaji: 'ke', korean: '케' },
      { kana: 'コ', romaji: 'ko', korean: '코' },
    ],
  },
  {
    rowName: 'サ행 (s 발음)',
    items: [
      { kana: 'サ', romaji: 'sa', korean: '사' },
      { kana: 'シ', romaji: 'shi', korean: '시' },
      { kana: 'ス', romaji: 'su', korean: '스' },
      { kana: 'セ', romaji: 'se', korean: '세' },
      { kana: 'ソ', romaji: 'so', korean: '소' },
    ],
  },
  {
    rowName: 'タ행 (t 발음)',
    items: [
      { kana: 'タ', romaji: 'ta', korean: '타' },
      { kana: 'チ', romaji: 'chi', korean: '치' },
      { kana: 'ツ', romaji: 'tsu', korean: '츠' },
      { kana: 'テ', romaji: 'te', korean: '테' },
      { kana: 'ト', romaji: 'to', korean: '토' },
    ],
  },
  {
    rowName: 'ナ행 (n 발음)',
    items: [
      { kana: 'ナ', romaji: 'na', korean: '나' },
      { kana: 'ニ', romaji: 'ni', korean: '니' },
      { kana: 'ヌ', romaji: 'nu', korean: '누' },
      { kana: 'ネ', romaji: 'ne', korean: '네' },
      { kana: 'ノ', romaji: 'no', korean: '노' },
    ],
  },
  {
    rowName: 'ハ행 (h 발음)',
    items: [
      { kana: 'ハ', romaji: 'ha', korean: '하' },
      { kana: 'ヒ', romaji: 'hi', korean: '히' },
      { kana: 'フ', romaji: 'fu', korean: '후' },
      { kana: 'ヘ', romaji: 'he', korean: '헤' },
      { kana: 'ホ', romaji: 'ho', korean: '호' },
    ],
  },
  {
    rowName: 'マ행 (m 발음)',
    items: [
      { kana: 'マ', romaji: 'ma', korean: '마' },
      { kana: 'ミ', romaji: 'mi', korean: '미' },
      { kana: 'ム', romaji: 'mu', korean: '무' },
      { kana: 'メ', romaji: 'me', korean: '메' },
      { kana: 'モ', romaji: 'mo', korean: '모' },
    ],
  },
  {
    rowName: 'ラ행 (r 발음)',
    items: [
      { kana: 'ラ', romaji: 'ra', korean: '라' },
      { kana: 'リ', romaji: 'ri', korean: '리' },
      { kana: 'ル', romaji: 'ru', korean: '루' },
      { kana: 'レ', romaji: 're', korean: '레' },
      { kana: 'ロ', romaji: 'ro', korean: '로' },
    ],
  },
  {
    rowName: 'ヤ/ワ행 & ン (특수음)',
    items: [
      { kana: 'ヤ', romaji: 'ya', korean: '야' },
      { kana: 'ユ', romaji: 'yu', korean: '유' },
      { kana: 'ヨ', romaji: 'yo', korean: '요' },
      { kana: 'ワ', romaji: 'wa', korean: '와' },
      { kana: 'ン', romaji: 'n', korean: '응 (받침)' },
    ],
  },
];

// 3. 일본 여행 실전 회화 레슨 (식당, 길 찾기, 쇼핑, 계산)
export const GRAMMAR_LESSONS: GrammarLesson[] = [
  {
    id: 'lesson_travel_1',
    title: '여행 1: 식당/이자카야 주문 & 추천 요청',
    pattern: '[메뉴/손가락 가리키며] + これ、ください / おすすめは？',
    description:
      '일본 식당에 들어가면 직원을 부를 때 "すみません(스미마센)!"을 외치고, 메뉴판을 가리키며 "これ、ください(코레, 쿠다사이 - 이거 주세요)"만 말해도 모든 주문이 끝납니다.',
    examples: [
      {
        sentence: [
          { kanji: 'すみません' },
          { kanji: '、' },
          { kanji: 'おすすめ', furigana: 'おすすめ' },
          { kanji: 'は' },
          { kanji: '何', furigana: 'なん' },
          { kanji: 'ですか' },
        ],
        translation: '저기요, 추천 메뉴는 무엇인가요?',
      },
      {
        sentence: [
          { kanji: '生ビール', furigana: 'なまビール' },
          { kanji: 'を' },
          { kanji: '一', furigana: 'ひと' },
          { kanji: 'つ' },
          { kanji: 'ください' },
        ],
        translation: '생맥주 하나 주세요.',
      },
    ],
  },
  {
    id: 'lesson_travel_2',
    title: '여행 2: 길 찾기 & 장소 묻기',
    pattern: '[장소] + はどこですか？ (~는 어디인가요?)',
    description:
      '길을 잃었거나 지하철역, 화장실, 편의점을 찾을 때 장소 이름 뒤에 "〜はどこですか(와 도코데스카)?"만 붙이면 현지인이 친절하게 방향을 알려줍니다.',
    examples: [
      {
        sentence: [
          { kanji: '駅', furigana: 'えき' },
          { kanji: 'は' },
          { kanji: 'どこ' },
          { kanji: 'ですか' },
        ],
        translation: '지하철역은 어디인가요?',
      },
      {
        sentence: [
          { kanji: 'トイレ' },
          { kanji: 'は' },
          { kanji: 'どこ' },
          { kanji: 'ですか' },
        ],
        translation: '화장실은 어디인가요?',
      },
    ],
  },
  {
    id: 'lesson_travel_3',
    title: '여행 3: 계산할 때 & 편의점 응대',
    pattern: 'お会計、お願いします (계산 부탁드립니다)',
    description:
      '식사를 마치고 나갈 때는 "お会計、お願いします(오카이케이, 오네가이시마스)"라고 하세요. 편의점에서 봉투가 필요 없을 땐 "袋は大丈夫です(후쿠로와 다이죠-부데스)"라고 하면 됩니다.',
    examples: [
      {
        sentence: [
          { kanji: 'お会計', furigana: 'おかいけい' },
          { kanji: '、' },
          { kanji: 'お願', furigana: 'ねが' },
          { kanji: 'いします' },
        ],
        translation: '계산 부탁드립니다.',
      },
      {
        sentence: [
          { kanji: 'カード' },
          { kanji: 'は' },
          { kanji: '使', furigana: 'つか' },
          { kanji: 'えますか' },
        ],
        translation: '카드 결제 가능한가요?',
      },
    ],
  },
];
