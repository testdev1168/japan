import { useState, useMemo } from 'react';
import { QuizQuestion } from '@/types';
import { N5_QUIZ_QUESTIONS } from '@/data/quizQuestions';
import {
  CheckCircle2,
  XCircle,
  Volume2,
  HelpCircle,
  Trophy,
  ArrowRight,
  BookOpen,
  Shuffle,
} from 'lucide-react';

export default function QuizView() {
  const [selectedUnit, setSelectedUnit] = useState<number | 'all'>('all');
  const [quizMode, setQuizMode] = useState<'mock10' | 'mock20' | 'full'>('mock10');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [seed, setSeed] = useState(0); // 랜덤 재추출 시드

  // 1. 단원 필터링 및 모드별(랜덤 10제/20제/전체) 문제 추출
  const questions = useMemo(() => {
    let pool = selectedUnit === 'all'
      ? [...N5_QUIZ_QUESTIONS]
      : N5_QUIZ_QUESTIONS.filter((q) => q.unitNumber === selectedUnit);

    // 랜덤 셔플
    pool.sort(() => 0.5 - Math.random());

    if (quizMode === 'mock10') {
      return pool.slice(0, Math.min(pool.length, 10));
    } else if (quizMode === 'mock20') {
      return pool.slice(0, Math.min(pool.length, 20));
    }
    return pool;
  }, [selectedUnit, quizMode, seed]);

  const currentQ: QuizQuestion = questions[currentIndex] || questions[0];

  const playTTS = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    if (idx === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
    setSeed((prev) => prev + 1); // 새 문제들로 랜덤 셔플
  };

  return (
    <div className="space-y-4">
      {/* 1. 상단 퀴즈 대시보드 배너 */}
      <div className="bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-700 text-white p-4 rounded-2xl shadow-sm flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1.5 mb-0.5">
            <HelpCircle className="w-4 h-4 text-emerald-200" />
            <span className="text-[11px] font-bold text-emerald-100 uppercase tracking-wider">
              N5 실전 문제 은행 ({N5_QUIZ_QUESTIONS.length}문제 보유)
            </span>
          </div>
          <h2 className="text-base font-bold">단원별 & 실전 모의테스트</h2>
        </div>
        <div className="px-3 py-1 bg-white/20 rounded-xl text-center">
          <span className="text-[10px] text-emerald-100 block">현재 점수</span>
          <span className="text-sm font-extrabold">{score} / {questions.length}</span>
        </div>
      </div>

      {/* 2. 모드 선택: 랜덤 10제 / 20제 / 전체 */}
      <div className="bg-slate-200/80 p-1 rounded-2xl flex items-center text-xs font-bold">
        <button
          type="button"
          onClick={() => {
            setQuizMode('mock10');
            handleRestart();
          }}
          className={`flex-1 py-1.5 rounded-xl transition ${
            quizMode === 'mock10' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-500'
          }`}
        >
          ⚡ 실전 10제 (빠른 테스트)
        </button>
        <button
          type="button"
          onClick={() => {
            setQuizMode('mock20');
            handleRestart();
          }}
          className={`flex-1 py-1.5 rounded-xl transition ${
            quizMode === 'mock20' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-500'
          }`}
        >
          📋 실전 20제 모의고사
        </button>
        <button
          type="button"
          onClick={() => {
            setQuizMode('full');
            handleRestart();
          }}
          className={`flex-1 py-1.5 rounded-xl transition ${
            quizMode === 'full' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-500'
          }`}
        >
          전체 풀기
        </button>
      </div>

      {/* 3. 단원 선택 필터 칩 (1과~20과 전체 스크롤) */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        <button
          type="button"
          onClick={() => {
            setSelectedUnit('all');
            handleRestart();
          }}
          className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${
            selectedUnit === 'all'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          전체 단원 복합 ({N5_QUIZ_QUESTIONS.length}제)
        </button>
        {Array.from({ length: 20 }, (_, i) => i + 1).map((u) => {
          const count = N5_QUIZ_QUESTIONS.filter((q) => q.unitNumber === u).length;
          if (count === 0) return null;
          return (
            <button
              key={u}
              type="button"
              onClick={() => {
                setSelectedUnit(u);
                handleRestart();
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${
                selectedUnit === u
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              제 {u}과 ({count}제)
            </button>
          );
        })}
      </div>

      {/* 4. 결과 화면 */}
      {isFinished ? (
        <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm text-center space-y-4 animate-fadeIn">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <Trophy className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800">테스트 완료!</h3>
            <p className="text-xs text-slate-500 mt-1">
              총 {questions.length}문제 중 <b>{score}개</b>를 맞히셨습니다. (정답률 {Math.round((score / questions.length) * 100)}%)
            </p>
          </div>

          <div className="p-3 bg-slate-50 rounded-2xl text-xs font-semibold text-slate-600">
            {score === questions.length ? (
              <span className="text-emerald-600">🎉 완벽합니다! 이번 모의고사 문제를 100% 정복하셨습니다.</span>
            ) : score >= questions.length * 0.7 ? (
              <span className="text-indigo-600">👍 우수합니다! 틀린 문제는 단원별 지침서와 단어장에서 다시 점검해 보세요.</span>
            ) : (
              <span className="text-amber-600">💪 조금 더 집중해 보세요! 정규 코스 단어와 실전문장을 섀도잉하고 재도전해 보세요.</span>
            )}
          </div>

          <button
            type="button"
            onClick={handleRestart}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold text-sm shadow-sm transition flex items-center justify-center gap-1.5"
          >
            <Shuffle className="w-4 h-4" />
            <span>새로운 문제로 다시 풀기</span>
          </button>
        </div>
      ) : (
        /* 5. 개별 문제 풀이 카드 */
        currentQ && (
          <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-sm space-y-4 animate-fadeIn">
            {/* 상단 문제 번호 및 단원 표시 */}
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                문제 {currentIndex + 1} / {questions.length}
              </span>
              <span className="text-emerald-600 font-semibold">
                {currentQ.unitNumber ? `제 ${currentQ.unitNumber}과 출제` : '종합'}
              </span>
            </div>

            {/* 질문 & 일본어 제시문 */}
            <div className="space-y-2 pt-1">
              <h3 className="text-sm font-bold text-slate-800 leading-snug">
                {currentQ.question}
              </h3>

              {currentQ.japaneseText && (
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-base font-bold text-indigo-950 font-japanese tracking-wide">
                    {currentQ.japaneseText}
                  </span>
                  <button
                    type="button"
                    onClick={() => playTTS(currentQ.japaneseText || '')}
                    className="p-1.5 bg-white rounded-lg border border-slate-200 text-slate-400 hover:text-indigo-600 transition shrink-0"
                    title="음성 듣기"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* 4지선다 보기 */}
            <div className="space-y-2 pt-1">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQ.correctIndex;

                let btnStyle = 'bg-white border-slate-200/90 text-slate-700 hover:border-emerald-300 hover:bg-slate-50';

                if (isAnswered) {
                  if (isCorrect) {
                    btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold';
                  } else if (isSelected) {
                    btnStyle = 'bg-rose-50 border-rose-400 text-rose-800 font-bold';
                  } else {
                    btnStyle = 'bg-slate-50 border-slate-100 text-slate-400 opacity-60';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full p-3.5 rounded-2xl border text-left text-xs transition flex items-center justify-between ${btnStyle}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-500 font-bold text-[11px] flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="font-medium text-sm">{opt}</span>
                    </div>

                    {isAnswered && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                    {isAnswered && isSelected && !isCorrect && (
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* 해설 및 다음 버튼 */}
            {isAnswered && (
              <div className="pt-3 border-t border-slate-100 space-y-3 animate-fadeIn">
                <div className="p-3 bg-indigo-50/70 rounded-2xl border border-indigo-100 text-xs text-indigo-950 space-y-1">
                  <div className="flex items-center gap-1 font-bold text-indigo-700">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>정답 해설 & 핵심 포인트</span>
                  </div>
                  <p className="leading-relaxed text-slate-700 font-normal">
                    {currentQ.explanation}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold text-xs shadow-sm transition flex items-center justify-center gap-1"
                >
                  <span>{currentIndex < questions.length - 1 ? '다음 문제' : '결과 보기'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )
      )}
    </div>
  );
}
