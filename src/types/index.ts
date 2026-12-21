export type TabType = 'curriculum' | 'words' | 'appendix' | 'dialogue' | 'quiz' | 'stats';

export type StudySubMode = 'learn' | 'card';

export interface NavItem {
  id: TabType;
  label: string;
  iconName: string;
}

export interface RubySegment {
  kanji: string;
  furigana?: string;
}

export type StudyCategory = 'n5_curriculum' | 'n5_words' | 'hiragana' | 'katakana' | 'n3_words' | 'phrases';

export interface ExampleSentence {
  segments: RubySegment[];
  translation: string;
}

export interface WordUsageItem {
  text: string;
  reading?: string;
  note?: string;
}

export interface WordUsageForm extends WordUsageItem {
  label: string;
}

export interface WordUsageSituation {
  label: string;
  example: ExampleSentence;
}

export interface WordUsageInfo {
  conjugations?: WordUsageForm[];
  particles?: WordUsageItem[];
  expressions?: WordUsageItem[];
  situations?: WordUsageSituation[];
}

export interface WordCard {
  id: string;
  category: StudyCategory;
  unitNumber?: number;
  kanji: string;
  furigana: string;
  romaji?: string;
  meaning: string;
  partOfSpeech?: string;
  level?: 'N5' | 'N4' | 'N3' | 'Basic';
  tags?: string[];
  usage?: WordUsageInfo;
  example?: ExampleSentence;
  appliedSentence?: {
    segments: RubySegment[];
    rawText: string;
    translation: string;
    pointExpl?: string;
  };
}

export interface KanaCharacter {
  kana: string;
  romaji: string;
  korean: string;
}

export interface GrammarLesson {
  id: string;
  unitNumber?: number;
  title: string;
  pattern: string;
  description: string;
  examples: {
    sentence: RubySegment[];
    translation: string;
  }[];
}

export interface UnitStudyGuide {
  unitGoal: string;
  howToStudy: string[];
  cautionPoint: string;
  substitutionPattern: {
    basePattern: string;
    slots: string[];
    meaning: string;
  };
}

export interface CurriculumUnit {
  unitNumber: number;
  title: string;
  description: string;
  keyGrammar: string;
  guide?: UnitStudyGuide;
  grammarLesson: GrammarLesson;
  words: WordCard[];
}

export interface DialogueLine {
  id: string;
  speaker: string;
  speakerRole: 'user' | 'partner';
  sentence: RubySegment[];
  rawText: string;
  translation: string;
  nuanceTip?: string;
}

export interface DialogueSession {
  id: string;
  theme: 'travel_smalltalk' | 'drama_daily';
  title: string;
  situation: string;
  level: 'N3' | 'N4';
  lines: DialogueLine[];
  keyGrammar?: {
    pattern: string;
    explanation: string;
  };
}

/**
 * 퀴즈 문항 모델
 */
export interface QuizQuestion {
  id: string;
  unitNumber?: number;       // 소속 정규 단원 (전체 모드일 경우 undefined 가능)
  type: 'word_meaning' | 'word_reading' | 'sentence_blank'; // 단어 뜻, 읽는 법(후리가나), 문장 빈칸 채우기
  question: string;          // 질문 텍스트
  japaneseText?: string;     // 일본어 제시문
  options: string[];         // 4지선다 보기
  correctIndex: number;      // 정답 인덱스 (0~3)
  explanation: string;       // 정답 해설 및 문법 포인트
}
