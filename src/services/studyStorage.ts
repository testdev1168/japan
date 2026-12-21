import type { QuizQuestion } from '@/types';

/**
 * 로컬 스토리지 기반 학습 이력 저장 서비스
 * - 암기(외운) 단어 ID 목록
 * - 일별 학습 날짜 기록 및 연속 학습(Streak) 계산
 */

const MEMORIZED_KEY = 'ja_memorized_word_ids';
const STUDY_DATES_KEY = 'ja_study_dates';
const REVIEW_KEY = 'ja_review_map';
const WRONG_ANSWERS_KEY = 'ja_wrong_answers';
const UNIT_MASTERY_KEY = 'ja_unit_mastery';
export const STUDY_ACTIVITY_EVENT = 'ja:study-activity';

/** 간격 반복(SRS 라이트) 복습 간격 (일 단위): 1일 → 2일 → 4일 → 7일 → 14일 */
const REVIEW_INTERVALS_DAYS = [1, 2, 4, 7, 14];

function readJson<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* 저장 실패는 무시 */
  }
}

export function toDateString(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addDays(dateStr: string, days: number): string {
  const d = new Date(`${dateStr}T00:00:00`);
  d.setDate(d.getDate() + days);
  return toDateString(d);
}

export interface ReviewEntry {
  level: number;
  nextDue: string; // 다음 복습 예정일 (YYYY-MM-DD)
}

export interface WrongAnswerEntry {
  questionId: string;
  unitNumber?: number;
  selectedIndex: number;
  correctIndex: number;
  wrongCount: number;
  lastAnsweredAt: string;
}

export interface UnitMasteryEntry {
  results: Record<string, boolean>;
  updatedAt: string;
}

export const studyStorage = {
  /** 외운 단어 ID 목록 조회 */
  getMemorizedIds(): string[] {
    return readJson<string[]>(MEMORIZED_KEY, []);
  },

  isMemorized(id: string): boolean {
    return this.getMemorizedIds().includes(id);
  },

  /** 외움 상태 토글 후 갱신된 목록 반환 */
  toggleMemorized(id: string): string[] {
    const current = this.getMemorizedIds();
    const updated = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
    writeJson(MEMORIZED_KEY, updated);
    return updated;
  },

  /** 오늘 날짜를 학습 기록에 추가 후 전체 날짜 목록 반환 */
  recordToday(): string[] {
    const dates = new Set(this.getStudyDates());
    dates.add(toDateString(new Date()));
    const updated = [...dates].sort();
    writeJson(STUDY_DATES_KEY, updated);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event(STUDY_ACTIVITY_EVENT));
    }
    return updated;
  },

  getStudyDates(): string[] {
    return readJson<string[]>(STUDY_DATES_KEY, []);
  },

  /** 연속 학습 일수 (오늘 기록이 없으면 어제부터 거슬러 계산) */
  getStreak(): number {
    const dates = new Set(this.getStudyDates());
    if (dates.size === 0) return 0;
    const cursor = new Date();
    if (!dates.has(toDateString(cursor))) cursor.setDate(cursor.getDate() - 1);
    let streak = 0;
    while (dates.has(toDateString(cursor))) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  },

  /** 복습 기록 전체 조회 */
  getReviewMap(): Record<string, ReviewEntry> {
    return readJson<Record<string, ReviewEntry>>(REVIEW_KEY, {});
  },

  /** 복습 기록 추가 (암기 표시 시 호출, 간격을 단계적으로 늘림) */
  recordReview(id: string): void {
    const map = this.getReviewMap();
    const current = map[id];
    const level = Math.min((current?.level ?? -1) + 1, REVIEW_INTERVALS_DAYS.length - 1);
    map[id] = {
      level,
      nextDue: addDays(toDateString(new Date()), REVIEW_INTERVALS_DAYS[level]),
    };
    writeJson(REVIEW_KEY, map);
    this.recordToday();
  },

  /**
   * 오늘 기준으로 복습 기한이 된 단어 ID 목록 반환
   * (후보 단어 중 복습 기록이 없거나 nextDue가 오늘 이하인 것)
   */
  getDueWordIds(candidateIds: string[]): string[] {
    const map = this.getReviewMap();
    const today = toDateString(new Date());
    return candidateIds.filter((id) => {
      const entry = map[id];
      return !entry || entry.nextDue <= today;
    });
  },

  getWrongAnswers(): WrongAnswerEntry[] {
    return readJson<WrongAnswerEntry[]>(WRONG_ANSWERS_KEY, []);
  },

  getUnitMasteryMap(): Record<string, UnitMasteryEntry> {
    return readJson<Record<string, UnitMasteryEntry>>(UNIT_MASTERY_KEY, {});
  },

  recordQuizAnswer(question: QuizQuestion, selectedIndex: number): void {
    const isCorrect = selectedIndex === question.correctIndex;
    const answeredAt = new Date().toISOString();
    const wrongAnswers = this.getWrongAnswers();
    const previous = wrongAnswers.find((entry) => entry.questionId === question.id);
    const updatedWrongAnswers = wrongAnswers.filter((entry) => entry.questionId !== question.id);

    if (!isCorrect) {
      updatedWrongAnswers.push({
        questionId: question.id,
        unitNumber: question.unitNumber,
        selectedIndex,
        correctIndex: question.correctIndex,
        wrongCount: (previous?.wrongCount ?? 0) + 1,
        lastAnsweredAt: answeredAt,
      });
    }
    writeJson(WRONG_ANSWERS_KEY, updatedWrongAnswers);

    if (question.unitNumber !== undefined) {
      const masteryMap = this.getUnitMasteryMap();
      const key = String(question.unitNumber);
      const current = masteryMap[key] ?? { results: {}, updatedAt: answeredAt };
      masteryMap[key] = {
        results: { ...current.results, [question.id]: isCorrect },
        updatedAt: answeredAt,
      };
      writeJson(UNIT_MASTERY_KEY, masteryMap);
    }

    this.recordToday();
  },
};
