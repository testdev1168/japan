import { BookOpen, Layers, BookmarkCheck, MessageSquare, CheckSquare, BarChart3 } from 'lucide-react';
import { TabType } from '@/types';

interface BottomNavProps {
  currentTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export default function BottomNav({ currentTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: 'curriculum' as TabType, label: 'N5 정규코스', icon: BookOpen },
    { id: 'words' as TabType, label: '단어장', icon: Layers },
    { id: 'appendix' as TabType, label: '별도 부록', icon: BookmarkCheck },
    { id: 'dialogue' as TabType, label: 'N3 실전회화', icon: MessageSquare },
    { id: 'quiz' as TabType, label: '퀴즈', icon: CheckSquare },
    { id: 'stats' as TabType, label: '진행도', icon: BarChart3 },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 max-w-md mx-auto bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-2 py-2">
      <ul className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;

          return (
            <li key={tab.id} className="flex-1">
              <button
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`w-full flex flex-col items-center justify-center py-1 transition-colors duration-150 ${
                  isActive
                    ? 'text-indigo-600 font-semibold'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <Icon className={`w-4 h-4 mb-1 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
                <span className="text-[10px] tracking-tight">{tab.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
