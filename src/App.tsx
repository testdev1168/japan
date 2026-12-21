import { lazy, Suspense, useEffect, useState } from 'react';
import type { TabType } from '@/types';
import AppLayout from '@/components/layout/AppLayout';
import { STUDY_ACTIVITY_EVENT, studyStorage } from '@/services/studyStorage';

const CurriculumPage = lazy(() => import('@/pages/CurriculumPage'));
const WordBankView = lazy(() => import('@/components/words/WordBankView'));
const AppendixView = lazy(() => import('@/components/curriculum/AppendixView'));
const DialoguePage = lazy(() => import('@/pages/DialoguePage'));
const QuizView = lazy(() => import('@/components/quiz/QuizView'));
const StatsView = lazy(() => import('@/components/stats/StatsView'));

function TabFallback() {
  return (
    <div
      className="flex min-h-40 items-center justify-center rounded-2xl border border-slate-200 bg-white text-sm font-medium text-slate-500"
      role="status"
      aria-live="polite"
    >
      학습 화면을 불러오는 중입니다…
    </div>
  );
}

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('curriculum');
  const [streakDays, setStreakDays] = useState<number>(() => studyStorage.getStreak());

  useEffect(() => {
    const handleStudyActivity = () => setStreakDays(studyStorage.getStreak());
    window.addEventListener(STUDY_ACTIVITY_EVENT, handleStudyActivity);
    return () => window.removeEventListener(STUDY_ACTIVITY_EVENT, handleStudyActivity);
  }, []);

  return (
    <AppLayout currentTab={currentTab} onTabChange={setCurrentTab} streakDays={streakDays}>
      <Suspense fallback={<TabFallback />}>
        {currentTab === 'curriculum' && <CurriculumPage />}
        {currentTab === 'words' && (
          <section className="space-y-4 pt-1 animate-fadeIn">
            <WordBankView />
          </section>
        )}
        {currentTab === 'appendix' && (
          <section className="space-y-4 pt-1 animate-fadeIn">
            <AppendixView />
          </section>
        )}
        {currentTab === 'dialogue' && <DialoguePage />}
        {currentTab === 'quiz' && (
          <section className="space-y-4 pt-1 animate-fadeIn">
            <QuizView />
          </section>
        )}
        {currentTab === 'stats' && (
          <section className="space-y-4 pt-1 animate-fadeIn">
            <StatsView />
          </section>
        )}
      </Suspense>
    </AppLayout>
  );
}
