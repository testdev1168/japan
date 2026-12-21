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

export interface StudyBackup {
  version: 1;
  exportedAt: string;
  data: {
    memorizedIds: string[];
    studyDates: string[];
    reviewMap: Record<string, ReviewEntry>;
    wrongAnswers: WrongAnswerEntry[];
    unitMastery: Record<string, UnitMasteryEntry>;
  };
}

export type BackupResult = { success: true } | { success: false; error: string };

const BACKUP_VERSION = 1;
const isRecord = (value: unknown): value is Record<string, unknown> => (
  typeof value === 'object' && value !== null && !Array.isArray(value)
);
const isNonEmptyString = (value: unknown): value is string => (
  typeof value === 'string' && value.length > 0 && value === value.trim()
);
const isDateString = (value: unknown): value is string => {
  if (!isNonEmptyString(value) || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00`);
  return !Number.isNaN(date.getTime()) && toDateString(date) === value;
};
const isDateTimeString = (value: unknown): value is string => (
  isNonEmptyString(value) && !Number.isNaN(Date.parse(value))
);
const isUniqueStringArray = (value: unknown): value is string[] => (
  Array.isArray(value) &&
  value.every(isNonEmptyString) &&
  new Set(value).size === value.length
);

export function validateStudyBackup(value: unknown): string | null {
  if (!isRecord(value) || value.version !== BACKUP_VERSION) return '지원하지 않는 백업 버전입니다.';
  if (!isDateTimeString(value.exportedAt)) return '백업 내보낸 시각이 올바르지 않습니다.';
  if (!isRecord(value.data)) return '백업 데이터가 없습니다.';
  const data = value.data;
  if (!isUniqueStringArray(data.memorizedIds)) return '암기 단어 목록이 올바르지 않습니다.';
  if (!isUniqueStringArray(data.studyDates) || !data.studyDates.every(isDateString)) {
    return '학습 날짜 목록이 올바르지 않습니다.';
  }
  if (!isRecord(data.reviewMap)) return '복습 기록이 올바르지 않습니다.';
  for (const [id, entry] of Object.entries(data.reviewMap)) {
    if (!isNonEmptyString(id) || !isRecord(entry)) return '복습 단어 ID가 올바르지 않습니다.';
    if (!Number.isInteger(entry.level) || (entry.level as number) < 0 || !isDateString(entry.nextDue)) {
      return `${id}의 복습 일정이 올바르지 않습니다.`;
    }
  }
  if (!Array.isArray(data.wrongAnswers)) return '오답 기록이 올바르지 않습니다.';
  for (const entry of data.wrongAnswers) {
    if (!isRecord(entry) || !isNonEmptyString(entry.questionId)) return '오답 문항 ID가 올바르지 않습니다.';
    if (entry.unitNumber !== undefined && (!Number.isInteger(entry.unitNumber) || (entry.unitNumber as number) < 1 || (entry.unitNumber as number) > 20)) {
      return `${entry.questionId}의 단원 정보가 올바르지 않습니다.`;
    }
    if (!Number.isInteger(entry.selectedIndex) || (entry.selectedIndex as number) < 0 ||
      !Number.isInteger(entry.correctIndex) || (entry.correctIndex as number) < 0 ||
      !Number.isInteger(entry.wrongCount) || (entry.wrongCount as number) < 1 ||
      !isDateTimeString(entry.lastAnsweredAt)) {
      return `${entry.questionId}의 오답 기록이 올바르지 않습니다.`;
    }
  }
  if (!isRecord(data.unitMastery)) return '단원 이해도 기록이 올바르지 않습니다.';
  for (const [unitNumber, entry] of Object.entries(data.unitMastery)) {
    const unit = Number(unitNumber);
    if (!Number.isInteger(unit) || unit < 1 || unit > 20 || !isRecord(entry) || !isRecord(entry.results) || !isDateTimeString(entry.updatedAt)) {
      return `제${unitNumber}과 이해도 기록이 올바르지 않습니다.`;
    }
    if (!Object.values(entry.results).every((result) => typeof result === 'boolean')) {
      return `제${unitNumber}과 이해도 결과가 올바르지 않습니다.`;
    }
  }
  return null;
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

  createBackup(): StudyBackup {
    return {
      version: BACKUP_VERSION,
      exportedAt: new Date().toISOString(),
      data: {
        memorizedIds: this.getMemorizedIds(),
        studyDates: this.getStudyDates(),
        reviewMap: this.getReviewMap(),
        wrongAnswers: this.getWrongAnswers(),
        unitMastery: this.getUnitMasteryMap(),
      },
    };
  },

  restoreBackup(value: unknown): BackupResult {
    const validationError = validateStudyBackup(value);
    if (validationError) return { success: false, error: validationError };
    const backup = value as StudyBackup;
    const entries: [string, unknown][] = [
      [MEMORIZED_KEY, backup.data.memorizedIds],
      [STUDY_DATES_KEY, backup.data.studyDates],
      [REVIEW_KEY, backup.data.reviewMap],
      [WRONG_ANSWERS_KEY, backup.data.wrongAnswers],
      [UNIT_MASTERY_KEY, backup.data.unitMastery],
    ];
    const previous = new Map<string, string | null>();
    try {
      for (const [key] of entries) previous.set(key, localStorage.getItem(key));
      for (const [key, entry] of entries) localStorage.setItem(key, JSON.stringify(entry));
    } catch {
      for (const [key, saved] of previous) {
        try {
          if (saved === null) localStorage.removeItem(key);
          else localStorage.setItem(key, saved);
        } catch {
          continue;
        }
      }
      return { success: false, error: '브라우저 저장소에 기록하지 못해 기존 기록을 유지했습니다.' };
    }
    if (typeof window !== 'undefined') window.dispatchEvent(new Event(STUDY_ACTIVITY_EVENT));
    return { success: true };
  },
};
