import { GrammarLesson } from '@/types';
import FuriganaText from '@/components/common/FuriganaText';
import { BookMarked, Volume2 } from 'lucide-react';

interface LessonCardProps {
  lesson: GrammarLesson;
}

export default function LessonCard({ lesson }: LessonCardProps) {
  const playSentence = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm space-y-3.5">
      <div className="flex items-center gap-2">
        <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
          <BookMarked className="w-4 h-4" />
        </div>
        <h4 className="text-sm font-bold text-slate-800">{lesson.title}</h4>
      </div>

      {/* 핵심 패턴 박스 */}
      <div className="px-3.5 py-2.5 bg-indigo-50/60 rounded-xl border border-indigo-100">
        <span className="text-[11px] font-semibold text-indigo-600 block mb-0.5">핵심 문형 공식</span>
        <div className="text-xs font-bold text-indigo-950 font-japanese">
          {lesson.pattern}
        </div>
      </div>

      {/* 쉬운 해설 */}
      <p className="text-xs text-slate-600 leading-relaxed">
        {lesson.description}
      </p>

      {/* 대표 예문 리스트 */}
      <div className="space-y-2 pt-1 border-t border-slate-100">
        <span className="text-[11px] font-semibold text-slate-400">학습 예문</span>
        {lesson.examples.map((ex, idx) => {
          const rawText = ex.sentence.map((s) => s.kanji).join('');
          return (
            <div
              key={idx}
              className="p-3 bg-slate-50 rounded-xl flex items-center justify-between gap-2"
            >
              <div>
                <div className="text-sm font-bold text-slate-800">
                  <FuriganaText segments={ex.sentence} />
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  {ex.translation}
                </div>
              </div>

              <button
                type="button"
                onClick={() => playSentence(rawText)}
                className="p-2 rounded-lg bg-white border border-slate-200/80 text-slate-500 hover:text-indigo-600 hover:border-indigo-200 transition shrink-0"
                title="예문 듣기"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
