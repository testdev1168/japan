import { WordCard } from '@/types';
import FuriganaText from '@/components/common/FuriganaText';
import { Volume2, ArrowRight } from 'lucide-react';

interface WordListViewProps {
  words: WordCard[];
  onGoToCards: () => void;
}

export default function WordListView({ words, onGoToCards }: WordListViewProps) {
  const playWord = (word: WordCard) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word.kanji);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <div>
          <h3 className="text-sm font-bold text-slate-800">단어 사전 예습 ({words.length}개)</h3>
          <p className="text-xs text-slate-400">플래시카드로 넘어가기 전 먼저 읽고 소리를 익혀보세요</p>
        </div>
        <button
          type="button"
          onClick={onGoToCards}
          className="inline-flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-sm transition"
        >
          <span>카드 복습</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="space-y-2">
        {words.map((w, idx) => (
          <div
            key={w.id}
            className="p-3.5 bg-white border border-slate-200/90 rounded-2xl shadow-sm flex items-center justify-between gap-3 hover:border-indigo-200 transition"
          >
            <div className="flex items-center gap-3">
              <span className="w-5 text-center text-xs font-bold text-slate-300">
                {idx + 1}
              </span>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-base font-bold text-slate-900 font-japanese">
                    {w.kanji}
                  </span>
                  {w.kanji !== w.furigana && (
                    <span className="text-xs font-semibold text-indigo-600">
                      [{w.furigana}]
                    </span>
                  )}
                  {w.romaji && (
                    <span className="text-[11px] text-slate-400 font-mono">
                      {w.romaji}
                    </span>
                  )}
                </div>
                <div className="text-xs font-medium text-slate-600 mt-0.5">
                  {w.meaning}
                </div>
                {w.example && (
                  <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                    <span className="font-japanese font-medium text-slate-600">
                      <FuriganaText segments={w.example.segments} />
                    </span>
                    <span>: {w.example.translation}</span>
                  </div>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => playWord(w)}
              className="p-2 bg-slate-50 hover:bg-indigo-50 text-slate-500 hover:text-indigo-600 rounded-xl transition border border-slate-100 shrink-0"
              title="발음 듣기"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
