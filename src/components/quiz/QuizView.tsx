import { useState, useMemo } from 'react';
import { QuizQuestion } from '@/types';
import { N5_QUIZ_QUESTIONS } from '@/data/quizQuestions';
import { speakJapanese, extractSpeakable } from '@/utils/tts';
import { studyStorage } from '@/services/studyStorage';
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
  const [quizMode, setQuizMode] = useState<'mock10' | 'mock20' | 'full' | 'level'>('mock10');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [seed, setSeed] = useState(0); // 랜덤 재추출 시드
  const [reviewIds, setReviewIds] = useState<string[] | null>(null);
  const [wrongAnswers, setWrongAnswers] = useState(() => studyStorage.getWrongAnswers());
  const [showWrongNotes, setShowWrongNotes] = useState(false);
  const [sessionResults, setSessionResults] = useState<Record<string, boolean>>({});

  // 1. 단원 필터링 및 모드별(랜덤 10제/20제/전체) 문제 추출
  const questions = useMemo(() => {
    if (reviewIds) {
      return reviewIds
        .map((id) => N5_QUIZ_QUESTIONS.find((question) => question.id === id))
        .filter((question): question is QuizQuestion => question !== undefined);
    }

    if (quizMode === 'level') {
      return Array.from({ length: 20 }, (_, index) => {
        const unitNumber = index + 1;
        const pool = N5_QUIZ_QUESTIONS.filter((question) => question.unitNumber === unitNumber);
        return pool.length > 0 ? pool[index % pool.length] : undefined;
      }).filter((question): question is QuizQuestion => question !== undefined);
    }

    const pool = selectedUnit === 'all'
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
  }, [selectedUnit, quizMode, seed, reviewIds]);

  const currentQ: QuizQuestion = questions[currentIndex] || questions[0];
  const accuracy = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
  const weakUnits = useMemo(() => {
    const rows = new Map<number, { total: number; correct: number }>();
    questions.forEach((question) => {
      if (question.unitNumber === undefined || sessionResults[question.id] === undefined) return;
      const row = rows.get(question.unitNumber) ?? { total: 0, correct: 0 };
      row.total += 1;
      if (sessionResults[question.id]) row.correct += 1;
      rows.set(question.unitNumber, row);
    });
    return [...rows.entries()]
      .map(([unitNumber, row]) => ({
        unitNumber,
        percent: Math.round((row.correct / row.total) * 100),
      }))
      .filter((row) => row.percent < 70)
      .sort((a, b) => a.percent - b.percent)
      .slice(0, 3);
  }, [questions, sessionResults]);

  const playTTS = (text: string) => speakJapanese(extractSpeakable(text));

  const handleSelectOption = (idx: number) => {
    if (isAnswered || !currentQ) return;
    const isCorrect = idx === currentQ.correctIndex;
    setSelectedOption(idx);
    setIsAnswered(true);
    setSessionResults((prev) => ({ ...prev, [currentQ.id]: isCorrect }));
    studyStorage.recordQuizAnswer(currentQ, idx);
    setWrongAnswers(studyStorage.getWrongAnswers());

    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (questions.length === 0) return;
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  const resetSession = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
    setSessionResults({});
  };

  const handleRestart = () => {
    setReviewIds(null);
    resetSession();
    setShowWrongNotes(false);
    setSeed((prev) => prev + 1); // 새 문제들로 랜덤 셔플
  };

  const handleReviewWrong = () => {
    if (wrongAnswers.length === 0) return;
    setReviewIds(wrongAnswers.map((entry) => entry.questionId));
    resetSession();
    setShowWrongNotes(false);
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

      {/* 2. 모드 선택: 랜덤 10제 / 20제 / 전체 / 레벨 진단 */}
      <div className="grid grid-cols-2 gap-1 rounded-2xl bg-slate-200/80 p-1 text-[11px] font-bold">
        <button
          type="button"
          aria-pressed={quizMode === 'mock10'}
          onClick={() => {
            setQuizMode('mock10');
            handleRestart();
          }}
          className={`min-h-11 rounded-xl px-1 py-2 transition ${
            quizMode === 'mock10' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-500'
          }`}
        >
          ⚡ 실전 10제
        </button>
        <button
          type="button"
          aria-pressed={quizMode === 'mock20'}
          onClick={() => {
            setQuizMode('mock20');
            handleRestart();
          }}
          className={`min-h-11 rounded-xl px-1 py-2 transition ${
            quizMode === 'mock20' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-500'
          }`}
        >
          📋 실전 20제
        </button>
        <button
          type="button"
          aria-pressed={quizMode === 'full'}
          onClick={() => {
            setQuizMode('full');
            handleRestart();
          }}
          className={`min-h-11 rounded-xl px-1 py-2 transition ${
            quizMode === 'full' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-500'
          }`}
        >
          전체 풀기
        </button>
        <button
          type="button"
          aria-pressed={quizMode === 'level'}
          onClick={() => {
            setQuizMode('level');
            handleRestart();
          }}
          className={`min-h-11 rounded-xl px-1 py-2 transition ${
            quizMode === 'level' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-500'
          }`}
        >
          ◎ 레벨 테스트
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

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setShowWrongNotes((prev) => !prev)}
          aria-expanded={showWrongNotes}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-rose-200 hover:text-rose-600"
        >
          <BookOpen className="h-4 w-4" />
          오답 노트 ({wrongAnswers.length})
        </button>
      </div>

      {showWrongNotes && (
        <div className="space-y-3 rounded-2xl border border-rose-100 bg-rose-50/50 p-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-slate-800">오답 노트</h3>
              <p className="mt-0.5 text-[11px] text-slate-500">다시 맞히면 자동으로 삭제됩니다.</p>
            </div>
            <button
              type="button"
              onClick={() => setShowWrongNotes(false)}
              className="min-h-11 rounded-lg px-2 text-xs font-bold text-slate-400 hover:text-slate-700"
            >
              닫기
            </button>
          </div>

          {wrongAnswers.length === 0 ? (
            <p className="rounded-xl bg-white p-4 text-center text-xs text-slate-400">아직 틀린 문제가 없습니다.</p>
          ) : (
            <>
              <div className="max-h-80 space-y-2 overflow-y-auto pr-1">
                {wrongAnswers.map((entry) => {
                  const question = N5_QUIZ_QUESTIONS.find((item) => item.id === entry.questionId);
                  if (!question) return null;
                  return (
                    <div key={entry.questionId} className="rounded-xl border border-rose-100 bg-white p-3">
                      <div className="text-[11px] font-bold text-rose-500">
                        {entry.unitNumber ? `제 ${entry.unitNumber}과` : '종합'} · {entry.wrongCount}회 오답
                      </div>
                      <p className="mt-1 text-xs font-bold leading-relaxed text-slate-800">{question.question}</p>
                      {question.japaneseText && (
                        <p className="mt-1 text-sm font-bold text-slate-700 font-japanese">{question.japaneseText}</p>
                      )}
                      <p className="mt-1 text-[11px] font-bold text-rose-600">
                        내가 고른 답: {question.options[entry.selectedIndex]}
                      </p>
                      <p className="mt-1 text-[11px] font-bold text-emerald-700">
                        정답: {question.options[question.correctIndex]}
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-500">{question.explanation}</p>
                    </div>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={handleReviewWrong}
                className="min-h-11 w-full rounded-xl bg-rose-500 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-rose-600"
              >
                틀린 문제 다시 풀기
              </button>
            </>
          )}
        </div>
      )}

      {reviewIds !== null && (
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-rose-100 bg-rose-50 px-3 py-2 text-xs text-rose-700">
          <span className="font-bold">오답 복습 중 · {questions.length}문항</span>
          <button
            type="button"
            onClick={handleRestart}
            className="min-h-11 shrink-0 rounded-lg px-2 font-bold text-rose-600 hover:bg-rose-100"
          >
            일반 퀴즈로 돌아가기
          </button>
        </div>
      )}

      {/* 4. 결과 화면 */}
      {questions.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
          풀 수 있는 문제가 없습니다. 다른 모드를 선택해 주세요.
        </div>
      ) : isFinished ? (
        <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm text-center space-y-4 animate-fadeIn">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <Trophy className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800">테스트 완료!</h3>
            <p className="text-xs text-slate-500 mt-1">
              총 {questions.length}문제 중 <b>{score}개</b>를 맞히셨습니다. (정답률 {accuracy}%)
            </p>
          </div>

          {quizMode === 'level' && (
            <div className="rounded-2xl bg-emerald-50 p-3 text-left text-xs leading-relaxed text-emerald-800">
              <p className="font-bold">레벨 진단 결과</p>
              <p className="mt-0.5 text-[10px] text-emerald-600">20개 단원의 핵심 문항을 보는 간단 진단입니다.</p>
              <p className="mt-1">
                {accuracy >= 80
                  ? 'N5 핵심 표현은 어느 정도 익혔습니다. 틀린 단원을 복습한 뒤 N4 준비로 넘어가 보세요.'
                  : accuracy >= 50
                    ? '기초는 있지만 단원별 복습이 필요합니다. 아래 보완 단원부터 다시 학습해 보세요.'
                    : '기초부터 차근차근 다시 학습하는 것이 좋습니다. 1과부터 예문과 음성을 함께 복습해 보세요.'}
              </p>
            </div>
          )}

          {weakUnits.length > 0 && (
            <div className="rounded-2xl bg-amber-50 p-3 text-left text-xs leading-relaxed text-amber-800">
              <span className="font-bold">보완할 단원</span>
              <p className="mt-1">
                {weakUnits.map((row) => `제 ${row.unitNumber}과 (${row.percent}%)`).join(' · ')}
              </p>
            </div>
          )}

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
