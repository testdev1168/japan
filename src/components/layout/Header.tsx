import { Flame } from 'lucide-react';
import { TabType } from '@/types';

interface HeaderProps {
  currentTab: TabType;
  streakDays?: number;
}

const TAB_TITLES: Record<TabType, string> = {
  curriculum: 'N5 정규 마스터 코스',
  words: '통합 단어 카드장',
  appendix: '별도 부록: 치트키 & 50음도',
  dialogue: 'N3 실전 롤플레잉 회화',
  quiz: '퀴즈 & 테스트',
  stats: '학습 통계',
};

export default function Header({ currentTab, streakDays = 1 }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-5 h-14 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="flex items-center space-x-2">
        <h1 className="text-base font-bold text-slate-800 tracking-tight">
          {TAB_TITLES[currentTab]}
        </h1>
      </div>

      <div className="flex items-center space-x-1.5 px-2.5 py-1 bg-amber-50 rounded-full border border-amber-200/60">
        <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
        <span className="text-xs font-semibold text-amber-700">{streakDays}일 연속</span>
      </div>
    </header>
  );
}
