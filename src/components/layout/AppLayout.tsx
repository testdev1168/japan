import React from 'react';
import { TabType } from '@/types';
import Header from './Header';
import BottomNav from './BottomNav';

interface AppLayoutProps {
  currentTab: TabType;
  onTabChange: (tab: TabType) => void;
  streakDays?: number;
  children: React.ReactNode;
}

export default function AppLayout({
  currentTab,
  onTabChange,
  streakDays,
  children,
}: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-100 flex justify-center">
      {/* 모바일 뷰 전용 최대 너비 컨테이너 (웹에서도 앱처럼 표시) */}
      <div className="w-full max-w-md min-h-screen bg-white shadow-xl flex flex-col relative pb-16">
        <Header currentTab={currentTab} streakDays={streakDays} />
        
        <main className="flex-1 p-4 overflow-y-auto">
          {children}
        </main>

        <BottomNav currentTab={currentTab} onTabChange={onTabChange} />
      </div>
    </div>
  );
}
