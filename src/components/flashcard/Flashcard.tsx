import { useState } from 'react';
import { WordCard } from '@/types';
import FuriganaText from '@/components/common/FuriganaText';
import WordUsageInfo from '@/components/common/WordUsageInfo';
import { speakJapanese, wordToKana } from '@/utils/tts';
import { studyStorage } from '@/services/studyStorage';
import { RotateCw, Volume2 } from 'lucide-react';

interface FlashcardProps {
  card: WordCard;
  cardNumber?: number;
  totalCards?: number;
}

export default function Flashcard({
  card,
  cardNumber,
  totalCards,
}: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  // 음성 재생 (Web Speech API 브라우저 기본 내장 지원)
  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();
    speakJapanese(wordToKana(card));
  };

  const handleFlip = () => {
    setIsFlipped((prev) => !prev);
    studyStorage.recordToday();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleFlip();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={isFlipped ? '플래시카드 앞면으로 돌아가기' : '플래시카드 정답 보기'}
      aria-pressed={isFlipped}
      onClick={handleFlip}
      onKeyDown={handleKeyDown}
      className="cursor-pointer select-none perspective group w-full rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
    >
      <div
        className={`relative w-full min-h-[300px] rounded-3xl p-6 transition-all duration-300 shadow-md border flex flex-col justify-between ${
          isFlipped
            ? 'bg-gradient-to-b from-indigo-50/60 to-white border-indigo-200'
            : 'bg-white border-slate-200 hover:border-indigo-300 hover:shadow-lg'
        }`}
      >
        {/* 상단: 진행 번호 및 발음 듣기 버튼 */}
        <div className="flex items-center justify-between text-xs font-medium text-slate-400">
          <span className="px-2.5 py-0.5 bg-slate-100 rounded-full text-slate-600 font-semibold">
            {cardNumber !== undefined && totalCards !== undefined
              ? `${cardNumber} / ${totalCards}`
              : card.level || '학습'}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSpeak}
              title="발음 듣기"
              className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 hover:text-indigo-600 transition"
            >
              <Volume2 className="w-4 h-4" />
            </button>
            <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
              <RotateCw className="w-3 h-3" />
              <span>터치하여 뒤집기</span>
            </span>
          </div>
        </div>

        {/* 중앙 콘텐츠: 앞면(단어) or 뒷면(상세 해설) */}
        <div className="py-8 text-center flex-1 flex flex-col items-center justify-center">
          {!isFlipped ? (
            // [앞면]: 한자/표기 중심
            <div className="space-y-3">
              <div className="text-5xl font-extrabold text-slate-900 tracking-tight font-japanese">
                {card.kanji}
              </div>
              <p className="text-xs text-slate-400">
                발음과 의미를 머릿속으로 떠올려 보세요
              </p>
            </div>
          ) : (
            // [뒷면]: 읽는 법, 로마자, 한국어 뜻, 예문
            <div className="space-y-4 w-full">
              <div>
                <div className="text-2xl font-bold text-indigo-600">
                  {card.furigana}
                </div>
                {card.romaji && (
                  <div className="text-xs text-slate-400 font-mono mt-0.5">
                    [{card.romaji}]
                  </div>
                )}
              </div>

              <div className="text-xl font-bold text-slate-800">
                {card.meaning}
              </div>

              {card.example && (
                <div className="mt-4 pt-3 border-t border-slate-100/90 text-left bg-slate-50/70 p-3 rounded-xl">
                  <div className="text-xs font-semibold text-indigo-600 mb-1">
                    예문
                  </div>
                  <div className="text-sm font-semibold text-slate-800">
                    <FuriganaText segments={card.example.segments} />
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {card.example.translation}
                  </div>
                </div>
              )}

              <WordUsageInfo usage={card.usage} />
            </div>
          )}
        </div>

        {/* 하단 안내 문구 */}
        <div className="text-center">
          <span
            className={`text-[11px] font-medium transition ${
              isFlipped ? 'text-indigo-500 font-semibold' : 'text-slate-400'
            }`}
          >
            {isFlipped ? '다시 터치하면 앞면으로 돌아갑니다' : '카드를 터치하면 정답이 나타납니다'}
          </span>
        </div>
      </div>
    </div>
  );
}
