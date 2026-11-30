import { useState } from 'react';
import { HIRAGANA_GROUPS, KATAKANA_GROUPS } from '@/data/basicLessons';
import { KanaCharacter } from '@/types';
import { Volume2 } from 'lucide-react';

export default function KanaChart() {
  const [activeType, setActiveType] = useState<'hiragana' | 'katakana'>('hiragana');
  const [selectedKana, setSelectedKana] = useState<KanaCharacter | null>(null);

  const currentGroups = activeType === 'hiragana' ? HIRAGANA_GROUPS : KATAKANA_GROUPS;

  const playKanaSound = (char: KanaCharacter) => {
    setSelectedKana(char);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(char.kana);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm space-y-4">
      {/* 상단: 히라가나 ↔ 가타카나 토글 탭 */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-800">
            {activeType === 'hiragana' ? '히라가나 50음도 (기초)' : '가타카나 50음도 (메뉴/외래어)'}
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            {activeType === 'hiragana'
              ? '일본어의 뼈대가 되는 기본 문자입니다'
              : '라멘집 메뉴, 편의점 상품명, 외래어에 쓰입니다'}
          </p>
        </div>

        <div className="bg-slate-100 p-0.5 rounded-xl flex items-center border border-slate-200/60">
          <button
            type="button"
            onClick={() => {
              setActiveType('hiragana');
              setSelectedKana(null);
            }}
            className={`px-2.5 py-1 text-xs font-bold rounded-lg transition ${
              activeType === 'hiragana'
                ? 'bg-white text-indigo-600 shadow-xs'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            히라가나
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveType('katakana');
              setSelectedKana(null);
            }}
            className={`px-2.5 py-1 text-xs font-bold rounded-lg transition ${
              activeType === 'katakana'
                ? 'bg-white text-indigo-600 shadow-xs'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            가타카나
          </button>
        </div>
      </div>

      {/* 50음도 그리드 */}
      <div className="space-y-3">
        {currentGroups.map((group) => (
          <div key={group.rowName} className="space-y-1.5">
            <span className="text-[11px] font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
              {group.rowName}
            </span>
            <div className="grid grid-cols-5 gap-1.5">
              {group.items.map((char) => {
                const isSelected = selectedKana?.kana === char.kana;
                return (
                  <button
                    key={char.kana}
                    type="button"
                    onClick={() => playKanaSound(char)}
                    className={`flex flex-col items-center justify-center py-2.5 rounded-xl border transition-all active:scale-95 ${
                      isSelected
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                        : 'bg-slate-50/80 hover:bg-slate-100 text-slate-800 border-slate-200/70'
                    }`}
                  >
                    <span className="text-xl font-bold font-japanese leading-none mb-1">
                      {char.kana}
                    </span>
                    <span
                      className={`text-[10px] leading-tight ${
                        isSelected ? 'text-indigo-100' : 'text-slate-400'
                      }`}
                    >
                      {char.korean} ({char.romaji})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* 선택된 글자 상세 배너 */}
      {selectedKana && (
        <div className="p-3 bg-indigo-50/80 rounded-xl flex items-center justify-between text-xs text-indigo-950 border border-indigo-100 animate-fadeIn">
          <div>
            <span className="font-bold text-base mr-2 text-indigo-600">{selectedKana.kana}</span>
            <span>한국어 발음: <b>[{selectedKana.korean}]</b> / 로마자: <b>{selectedKana.romaji}</b></span>
          </div>
          <button
            type="button"
            onClick={() => playKanaSound(selectedKana)}
            className="p-1.5 bg-white text-indigo-600 rounded-full shadow-sm hover:bg-indigo-50"
            title="다시 듣기"
          >
            <Volume2 className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
