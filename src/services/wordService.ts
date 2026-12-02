import { WordCard, StudyCategory } from '@/types';
import { STARTER_WORDS } from '@/data/starterWords';
import { N5_CURRICULUM_UNITS } from '@/data/n5Curriculum';

/**
 * 단어 데이터 조회 및 필터링 서비스
 */
export const wordService = {
  /**
   * 통합 단어장: 여행 생존 단어 + N5 정규 코스 전 단원 단어를 하나로 합친 목록
   */
  getCombinedWords(): WordCard[] {
    return [...STARTER_WORDS, ...N5_CURRICULUM_UNITS.flatMap((u) => u.words)];
  },

  /**
   * 통합 목록에서 카테고리별 단어 조회
   */
  getCombinedByCategory(category: StudyCategory): WordCard[] {
    return this.getCombinedWords().filter((word) => word.category === category);
  },

  /**
   * 통합 목록 검색 (한자, 후리가나, 한국어 뜻, 로마자)
   */
  searchCombined(query: string): WordCard[] {
    const q = query.trim().toLowerCase();
    const all = this.getCombinedWords();
    if (!q) return all;

    return all.filter(
      (w) =>
        w.kanji.toLowerCase().includes(q) ||
        w.furigana.toLowerCase().includes(q) ||
        w.meaning.toLowerCase().includes(q) ||
        (w.romaji ? w.romaji.toLowerCase().includes(q) : false)
    );
  },

  /**
   * 전체 단어 목록 반환
   */
  getAllWords(): WordCard[] {
    return STARTER_WORDS;
  },

  /**
   * 카테고리별 단어 목록 반환
   */
  getWordsByCategory(category: StudyCategory): WordCard[] {
    return STARTER_WORDS.filter((word) => word.category === category);
  },

  /**
   * 단어 검색 (한자, 발음, 한국어 뜻)
   */
  searchWords(query: string): WordCard[] {
    const q = query.trim().toLowerCase();
    if (!q) return STARTER_WORDS;

    return STARTER_WORDS.filter(
      (w) =>
        w.kanji.toLowerCase().includes(q) ||
        w.furigana.toLowerCase().includes(q) ||
        w.meaning.toLowerCase().includes(q) ||
        (w.romaji && w.romaji.toLowerCase().includes(q))
    );
  },

  /**
   * ID로 단일 단어 조회
   */
  getWordById(id: string): WordCard | undefined {
    return STARTER_WORDS.find((w) => w.id === id);
  },
};
