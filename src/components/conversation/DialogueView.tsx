import { useState } from 'react';
import { DialogueSession, DialogueLine } from '@/types';
import FuriganaText from '@/components/common/FuriganaText';
import { Volume2, Eye, EyeOff, BookOpen, Lightbulb, PlayCircle } from 'lucide-react';

interface DialogueViewProps {
  sessions: DialogueSession[];
}

export default function DialogueView({ sessions }: DialogueViewProps) {
  const [selectedSessionId, setSelectedSessionId] = useState<string>(sessions[0]?.id || '');
  const [showFurigana, setShowFurigana] = useState<boolean>(true);
  const [showTranslation, setShowTranslation] = useState<boolean>(true);
  const [activeLineId, setActiveLineId] = useState<string | null>(null);

  const currentSession = sessions.find((s) => s.id === selectedSessionId) || sessions[0];

  const playTTS = (text: string, lineId?: string) => {
    if (lineId) setActiveLineId(lineId);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.9;
      utterance.onend = () => setActiveLineId(null);
      window.speechSynthesis.speak(utterance);
    }
  };

  const playAllLines = () => {
    if (!currentSession || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    let index = 0;
    const playNext = () => {
      if (index >= currentSession.lines.length) {
        setActiveLineId(null);
        return;
      }
      const line = currentSession.lines[index];
      setActiveLineId(line.id);
      const utterance = new SpeechSynthesisUtterance(line.rawText);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.9;
      utterance.onend = () => {
        index++;
        setTimeout(playNext, 600); // 문장 사이 0.6초 텀
      };
      window.speechSynthesis.speak(utterance);
    };
    playNext();
  };

  return (
    <div className="space-y-4">
      {/* 1. 세션 선택 탭 */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {sessions.map((session) => {
          const isSelected = session.id === selectedSessionId;
          return (
            <button
              key={session.id}
              type="button"
              onClick={() => setSelectedSessionId(session.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition border ${
                isSelected
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span className="mr-1.5 px-1.5 py-0.5 rounded-md text-[10px] bg-white/20">
                {session.level}
              </span>
              {session.title}
            </button>
          );
        })}
      </div>

      {currentSession && (
        <div className="space-y-4">
          {/* 2. 상황 설명 및 N3 핵심 문법 박스 */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                {currentSession.theme === 'travel_smalltalk' ? '✈️ 현지 여행 스몰토크' : '🎬 드라마/일상 회화'}
              </span>
              <button
                type="button"
                onClick={playAllLines}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3 py-1 rounded-full transition"
              >
                <PlayCircle className="w-3.5 h-3.5" />
                <span>전체 대화 듣기</span>
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              📍 <b>상황</b>: {currentSession.situation}
            </p>

            {currentSession.keyGrammar && (
              <div className="pt-2 border-t border-slate-100 flex items-start gap-2 text-xs text-slate-600">
                <BookOpen className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-800 mr-1.5">
                    핵심 N3 문형 [{currentSession.keyGrammar.pattern}]
                  </span>
                  <span className="text-slate-500 text-[11px]">
                    {currentSession.keyGrammar.explanation}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* 3. 후리가나 / 번역 컨트롤러 */}
          <div className="flex items-center justify-end gap-2 px-1">
            <button
              type="button"
              onClick={() => setShowFurigana(!showFurigana)}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 bg-white border border-slate-200 px-2.5 py-1 rounded-lg hover:bg-slate-50 transition"
            >
              {showFurigana ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3 text-indigo-600" />}
              <span>{showFurigana ? '후리가나 숨기기' : '후리가나 보기'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowTranslation(!showTranslation)}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 bg-white border border-slate-200 px-2.5 py-1 rounded-lg hover:bg-slate-50 transition"
            >
              {showTranslation ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3 text-indigo-600" />}
              <span>{showTranslation ? '해석 숨기기' : '해석 보기'}</span>
            </button>
          </div>

          {/* 4. 메신저 롤플레잉 대화창 (말풍선) */}
          <div className="space-y-3.5 bg-slate-50/70 p-4 rounded-3xl border border-slate-200/80">
            {currentSession.lines.map((line: DialogueLine) => {
              const isUser = line.speakerRole === 'user';
              const isPlaying = activeLineId === line.id;

              return (
                <div
                  key={line.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-1`}
                >
                  <span className="text-[11px] font-bold text-slate-400 px-1">
                    {line.speaker}
                  </span>

                  <div className={`flex items-start gap-1.5 max-w-[88%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                    {/* 말풍선 */}
                    <div
                      className={`p-3.5 rounded-2xl text-sm transition-all shadow-xs ${
                        isUser
                          ? 'bg-indigo-600 text-white rounded-tr-xs'
                          : 'bg-white text-slate-800 border border-slate-200/80 rounded-tl-xs'
                      } ${isPlaying ? 'ring-2 ring-amber-400 scale-[1.01]' : ''}`}
                    >
                      <div className="font-japanese font-bold text-[15px] leading-relaxed">
                        <FuriganaText
                          segments={line.sentence}
                          showFurigana={showFurigana}
                          rubyClassName={isUser ? 'text-indigo-200' : 'text-indigo-500'}
                        />
                      </div>

                      {showTranslation && (
                        <p
                          className={`text-xs mt-1.5 leading-snug font-normal ${
                            isUser ? 'text-indigo-100' : 'text-slate-500'
                          }`}
                        >
                          {line.translation}
                        </p>
                      )}
                    </div>

                    {/* 개별 TTS 재생 버튼 */}
                    <button
                      type="button"
                      onClick={() => playTTS(line.rawText, line.id)}
                      className="p-1.5 mt-1 rounded-full bg-white hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 border border-slate-200/80 shadow-2xs transition shrink-0"
                      title="한 문장 듣기"
                    >
                      <Volume2 className={`w-3.5 h-3.5 ${isPlaying ? 'text-indigo-600 animate-pulse' : ''}`} />
                    </button>
                  </div>

                  {/* 현지인 뉘앙스 팁 */}
                  {line.nuanceTip && (
                    <div className="flex items-start gap-1 max-w-[85%] text-[10px] text-amber-700 bg-amber-50/90 border border-amber-200/70 px-2.5 py-1.5 rounded-xl mt-0.5">
                      <Lightbulb className="w-3 h-3 text-amber-500 shrink-0 mt-0.5" />
                      <span>{line.nuanceTip}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
