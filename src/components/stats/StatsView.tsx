import { useEffect, useMemo, useState } from 'react';
import { N5_CURRICULUM_UNITS } from '@/data/n5Curriculum';
import { wordService } from '@/services/wordService';
import { STUDY_ACTIVITY_EVENT, studyStorage, toDateString } from '@/services/studyStorage';
import BackupRestoreCard from '@/components/stats/BackupRestoreCard';
import { Flame, CalendarDays, BarChart3, BookOpen, Layers, TrendingUp, RotateCcw } from 'lucide-react';

/**
 * 학습 진행도 & 통계 대시보드
 * - 연속 학습(Streak) 및 총 학습일
 * - 통합 단어장의 전체/카테고리별/N5 단원별 암기 진행률
 */
export default function StatsView() {
  const [storageRevision, setStorageRevision] = useState(0);
  const allWords = useMemo(() => wordService.getCombinedWords(), []);
  const memorizedIds = useMemo(() => studyStorage.getMemorizedIds(), [storageRevision]);
  const unitMasteryMap = useMemo(() => studyStorage.getUnitMasteryMap(), [storageRevision]);
  const wrongAnswerCount = useMemo(() => studyStorage.getWrongAnswers().length, [storageRevision]);
  const studyDates = useMemo(() => studyStorage.getStudyDates(), [storageRevision]);
  const streak = useMemo(() => studyStorage.getStreak(), [storageRevision]);

  useEffect(() => {
    const handleStorageChange = () => setStorageRevision((revision) => revision + 1);
    window.addEventListener(STUDY_ACTIVITY_EVENT, handleStorageChange);
    return () => window.removeEventListener(STUDY_ACTIVITY_EVENT, handleStorageChange);
  }, []);

  const today = toDateString(new Date());
  const studiedToday = studyDates.includes(today);

  const memorizedCount = allWords.filter((w) => memorizedIds.includes(w.id)).length;
  const overallPercent = allWords.length > 0 ? Math.round((memorizedCount / allWords.length) * 100) : 0;

  // 오늘 복습 기한인 단어 수 (SRS 라이트)
  const allWordIds = useMemo(() => allWords.map((w) => w.id), [allWords]);
  const dueReviewCount = useMemo(
    () => studyStorage.getDueWordIds(memorizedIds).filter((id) => allWordIds.includes(id)).length,
    [memorizedIds, allWordIds, storageRevision]
  );

  const categoryRows = useMemo(() => {
    const categories: { id: string; label: string }[] = [
      { id: 'n5_curriculum', label: 'N5 정규 단어' },
      { id: 'n5_words', label: '여행 필수 단어' },
      { id: 'phrases', label: '회화 표현' },
    ];
    return categories.map((c) => {
      const words = allWords.filter((w) => w.category === c.id);
      const done = words.filter((w) => memorizedIds.includes(w.id)).length;
      return { ...c, total: words.length, done, percent: words.length > 0 ? Math.round((done / words.length) * 100) : 0 };
    });
  }, [allWords, memorizedIds]);

  const unitRows = useMemo(() => {
    return N5_CURRICULUM_UNITS.map((u) => {
      const total = u.words.length;
      const done = u.words.filter((w) => memorizedIds.includes(w.id)).length;
      const masteryResults = unitMasteryMap[String(u.unitNumber)]?.results ?? {};
      const masteryAnswered = Object.keys(masteryResults).length;
      const masteryCorrect = Object.values(masteryResults).filter(Boolean).length;
      const masteryPercent = masteryAnswered > 0 ? Math.round((masteryCorrect / masteryAnswered) * 100) : 0;
      return {
        unitNumber: u.unitNumber,
        title: u.title,
        total,
        done,
        masteryAnswered,
        masteryPercent,
      };
    });
  }, [memorizedIds, unitMasteryMap]);

  return (
    <div className="space-y-4">
      {/* 1. 스트릭 히어로 카드 */}
      <div className="bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500 text-white p-5 rounded-3xl shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <Flame className="w-4 h-4 text-amber-200 fill-amber-200" />
              <span className="text-[11px] font-bold text-amber-100 uppercase tracking-wider">
                연속 학습 기록
              </span>
            </div>
            <div className="text-3xl font-black tracking-tight">
              {streak}일<span className="text-base font-bold ml-1">연속</span>
            </div>
            <p className="text-xs text-amber-100/90 mt-1">
              {studiedToday ? '오늘도 학습 기록이 남았어요!' : '오늘 아직 학습 기록이 없어요. 단어장을 펼쳐보세요!'} · 총 {studyDates.length}일 학습
            </p>
          </div>
          <div className="px-3 py-2 bg-white/20 rounded-2xl text-center backdrop-blur-sm">
            <CalendarDays className="w-4 h-4 mx-auto mb-0.5" />
            <span className="text-[10px] font-bold block">오늘</span>
            <span className="text-xs font-extrabold">{today.slice(5)}</span>
          </div>
        </div>
      </div>

      {/* 2. 전체 암기 현황 */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
              <BarChart3 className="w-4 h-4" />
            </span>
            <h3 className="text-sm font-bold text-slate-800">전체 단어 암기 현황</h3>
          </div>
          <span className="text-xs font-extrabold text-indigo-600">
            {memorizedCount} / {allWords.length}개 ({overallPercent}%)
          </span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
          <div
            className="bg-gradient-to-r from-indigo-500 to-violet-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${overallPercent}%` }}
          />
        </div>
      </div>

      {/* 2-1. 오늘 복습할 단어 (SRS) */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="p-2 bg-sky-50 text-sky-600 rounded-xl">
            <RotateCcw className="w-4 h-4" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-slate-800">오늘 복습할 단어</h3>
            <p className="text-[11px] text-slate-400">단어장 탭의 '복습' 필터에서 이어서 암기하세요</p>
          </div>
        </div>
        <span className="text-lg font-extrabold text-sky-600">{dueReviewCount}개</span>
      </div>

      <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="rounded-xl bg-rose-50 p-2 text-rose-600">
            <BookOpen className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-slate-800">오답 노트</h3>
            <p className="text-[11px] text-slate-400">퀴즈 탭에서 틀린 문제를 다시 풀 수 있습니다.</p>
          </div>
        </div>
        <span className="text-lg font-extrabold text-rose-500">{wrongAnswerCount}개</span>
      </div>

      <BackupRestoreCard />

      {/* 3. 카테고리별 진행률 */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-center gap-2">
          <span className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
            <Layers className="w-4 h-4" />
          </span>
          <h3 className="text-sm font-bold text-slate-800">카테고리별 진행률</h3>
        </div>
        {categoryRows.map((row) => (
          <div key={row.id} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700">{row.label}</span>
              <span className="font-semibold text-slate-500">
                {row.done} / {row.total} ({row.percent}%)
              </span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${row.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* 4. N5 단원별 진행률 */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-center gap-2">
          <span className="p-2 bg-sky-50 text-sky-600 rounded-xl">
            <BookOpen className="w-4 h-4" />
          </span>
          <h3 className="text-sm font-bold text-slate-800">N5 단원별 암기 & 퀴즈 이해도</h3>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {unitRows.map((u) => (
            <div
              key={u.unitNumber}
              className={`flex-shrink-0 w-24 p-2.5 rounded-xl border text-center transition ${
                u.done === u.total && u.total > 0
                  ? 'bg-emerald-50 border-emerald-200'
                  : u.done > 0
                    ? 'bg-indigo-50/50 border-indigo-100'
                    : 'bg-slate-50 border-slate-100'
              }`}
            >
              <div className="text-[10px] font-bold text-slate-500">제 {u.unitNumber}과</div>
              <div className="mt-0.5 text-xs font-extrabold text-slate-800">
                {u.done}/{u.total}<span className="ml-1 text-[9px] font-medium text-slate-400">암기</span>
              </div>
              <div className="w-full bg-slate-200/70 rounded-full h-1 mt-1.5 overflow-hidden">
                <div
                  className={`h-full rounded-full ${u.done === u.total && u.total > 0 ? 'bg-emerald-500' : 'bg-indigo-400'}`}
                  style={{ width: `${u.total > 0 ? Math.round((u.done / u.total) * 100) : 0}%` }}
                />
              </div>
              <div className="mt-1.5 text-[9px] font-semibold text-slate-400">
                이해도 {u.masteryAnswered > 0 ? `${u.masteryPercent}%` : '미측정'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. 안내 */}
      <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl flex items-start gap-2 text-xs text-slate-500 leading-relaxed">
        <TrendingUp className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
        <p>
          <b className="text-slate-700">단어장 탭</b>에서 외운 단어 표시를 하면 이곳의 진행률에 바로 반영됩니다.
          단어장 덱에서 '오늘 복습 완료'를 누르면 다음 복습일이 자동으로 잡히는 SRS(간격 반복) 복습이 적용됩니다.
        </p>
      </div>
    </div>
  );
}
