import { useEffect, useState } from 'react';
import { TabType } from '@/types';
import AppLayout from '@/components/layout/AppLayout';
import CurriculumView from '@/components/curriculum/CurriculumView';
import WordBankView from '@/components/words/WordBankView';
import StatsView from '@/components/stats/StatsView';
import AppendixView from '@/components/curriculum/AppendixView';
import DialogueView from '@/components/conversation/DialogueView';
import QuizView from '@/components/quiz/QuizView';
import { N5_CURRICULUM_UNITS } from '@/data/n5Curriculum';
import { DIALOGUE_SESSIONS } from '@/data/dialogueLessons';
import { STUDY_ACTIVITY_EVENT, studyStorage } from '@/services/studyStorage';
import { MessageSquare } from 'lucide-react';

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
      {/* 탭 1: N5 정규 마스터 코스 */}
      {currentTab === 'curriculum' && (
        <section className="space-y-4 pt-1 animate-fadeIn">
          <CurriculumView units={N5_CURRICULUM_UNITS} />
        </section>
      )}

      {/* 탭 2: 통합 단어 카드장 (N5 전 단원 + 여행 생존 단어 이미지 카드/플래시카드) */}
      {currentTab === 'words' && (
        <section className="space-y-4 pt-1 animate-fadeIn">
          <WordBankView />
        </section>
      )}

      {/* 탭 3: 별도 부록 (N5 맞춤 숫자, 조수사, 동사 3그룹 활용, 50음도) */}
      {currentTab === 'appendix' && (
        <section className="space-y-4 pt-1 animate-fadeIn">
          <AppendixView />
        </section>
      )}

      {/* 탭 4: N3 실전 롤플레잉 회화 */}
      {currentTab === 'dialogue' && (
        <section className="space-y-4 pt-1 animate-fadeIn">
          <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700 text-white p-4 rounded-2xl shadow-sm">
            <div className="flex items-center gap-2 mb-1">
              <MessageSquare className="w-4 h-4 text-amber-300" />
              <span className="text-[11px] font-bold text-indigo-100 uppercase tracking-wider">
                N3 회화 스텝업 롤플레잉
              </span>
            </div>
            <h2 className="text-base font-bold">자유여행 스몰토크 & 드라마 대화</h2>
            <p className="text-xs text-indigo-100/90 mt-1 leading-relaxed">
              교과서식 일본어가 아닌, 현지인과 자연스럽게 주고받는 리얼 회화와 맞장구를 연습해 보세요.
            </p>
          </div>

          <DialogueView sessions={DIALOGUE_SESSIONS} />
        </section>
      )}

      {/* 탭 5: N5 실전 퀴즈 & 테스트 */}
      {currentTab === 'quiz' && (
        <section className="space-y-4 pt-1 animate-fadeIn">
          <QuizView />
        </section>
      )}

      {/* 탭 6: 진행도 & 통계 대시보드 */}
      {currentTab === 'stats' && (
        <section className="space-y-4 pt-1 animate-fadeIn">
          <StatsView />
        </section>
      )}
    </AppLayout>
  );
}
