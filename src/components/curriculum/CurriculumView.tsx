import { useState } from 'react';
import { CurriculumUnit, WordCard } from '@/types';
import FuriganaText from '@/components/common/FuriganaText';
import Flashcard from '@/components/flashcard/Flashcard';
import {
  BookOpen,
  Volume2,
  ChevronRight,
  Layers,
  ChevronLeft,
  Shuffle,
  Compass,
  Sparkles,
  AlertCircle,
  Eye,
  EyeOff,
} from 'lucide-react';

interface CurriculumViewProps {
  units: CurriculumUnit[];
}

export default function CurriculumView({ units }: CurriculumViewProps) {
  const [selectedUnit, setSelectedUnit] = useState<CurriculumUnit>(units[0]);
  const [viewMode, setViewMode] = useState<'integrated' | 'cards'>('integrated');
  const [showFurigana, setShowFurigana] = useState(true);
  const [cardIndex, setCardIndex] = useState(0);

  const currentUnit = selectedUnit;
  const words = currentUnit.words;
  const currentCard = words[cardIndex] || words[0];

  const playTTS = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleNextCard = () => {
    if (cardIndex < words.length - 1) setCardIndex((prev) => prev + 1);
    else setCardIndex(0);
  };

  const handlePrevCard = () => {
    if (cardIndex > 0) setCardIndex((prev) => prev - 1);
    else setCardIndex(words.length - 1);
  };

  // 단원별 맞춤형 지침서 가이드
  const getUnitGuide = (unit: CurriculumUnit) => {
    if (unit.unitNumber === 1) {
      return {
        unitGoal: '처음 만난 사람에게 내 이름, 국적, 직업을 당당하게 말하고 상대방의 신원을 정중하게 물어보는 것이 1과의 목표입니다.',
        howToStudy: [
          '먼저 상단 공식 [A は B です]를 소리 내어 3번 읽어보세요.',
          '아래 단어들을 눈으로만 보지 말고, [단어 ➔ 문장] 순으로 스피커를 누르며 입으로 따라 하세요.',
          '오른쪽 상단 [단어 갈아끼우기]를 보면서 내 직업과 이름으로 문장을 직접 만들어 보세요.'
        ],
        cautionPoint: '주의! "私は"에서 "は"는 원래 [하]라고 쓰지만, 조사 "~은/는"으로 쓰일 때만 유일하게 [와]로 발음합니다!',
        substitutionPattern: {
          basePattern: '私 は [  단어  ] です。',
          slots: ['韓国人 (한국인)', '学生 (학생)', '会社員 (회사원)', '田中 (다나카)'],
          meaning: '저는 [  단어  ] 입니다.'
        }
      };
    } else if (unit.unitNumber === 2) {
      return {
        unitGoal: '내 눈앞의 물건을 가리키며 "이것/그것/저것"이 무엇인지 묻고, 내 소지품인지 남의 것인지 소유를 밝히는 법을 배웁니다.',
        howToStudy: [
          '나에게 가까운 것(これ), 상대에게 가까운 것(それ), 둘 다 먼 것(あれ)의 거리감을 머릿속에 그리세요.',
          '단어마다 딸려 있는 [소유의 の 문장]을 함께 섀도잉하세요.',
          '가방 속 소지품(지갑, 열쇠, 휴대폰)을 직접 가리키며 일본어로 말해보세요.'
        ],
        cautionPoint: '주의! "この(이)" 뒤에는 반드시 명사가 오고(この本), "これ(이것)"는 혼자 쓰입니다(これは本です).',
        substitutionPattern: {
          basePattern: 'これ は 私の [  단어  ] です。',
          slots: ['本 (책)', '傘 (우산)', '鞄 (가방)', '鍵 (열쇠)'],
          meaning: '이것은 저의 [  단어  ] 입니다.'
        }
      };
    } else {
      return {
        unitGoal: `${unit.title}의 핵심 표현을 익혀 실전에서 자연스럽게 활용하는 단원입니다.`,
        howToStudy: [
          '핵심 공식 패턴의 뼈대를 먼저 이해합니다.',
          '단어와 그 단어가 쓰인 실전 문장을 소리 내어 섀도잉합니다.',
          '플래시카드 모드로 넘어가 스스로 입에서 바로 튀어나오는지 점검합니다.'
        ],
        cautionPoint: '단어만 외우면 실전에서 안 나옵니다. 반드시 문장 단위로 통째로 낭독하세요!',
        substitutionPattern: {
          basePattern: `${unit.keyGrammar}`,
          slots: [words[0]?.kanji || '단어1', words[1]?.kanji || '단어2', words[2]?.kanji || '단어3'],
          meaning: `${unit.description}`
        }
      };
    }
  };

  const guide = getUnitGuide(currentUnit);

  return (
    <div className="space-y-4">
      {/* 1. 상단 단원 선택 캐러셀 */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            N5 정규 단원 선택
          </span>
          <span className="text-xs text-indigo-600 font-semibold">
            전체 20과 (671단어)
          </span>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {units.map((unit) => {
            const isSelected = selectedUnit.unitNumber === unit.unitNumber;
            return (
              <button
                key={unit.unitNumber}
                type="button"
                onClick={() => {
                  setSelectedUnit(unit);
                  setCardIndex(0);
                }}
                className={`flex-shrink-0 px-3.5 py-2.5 rounded-2xl border text-left transition ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                    : 'bg-white text-slate-700 border-slate-200/90 hover:bg-slate-50'
                }`}
              >
                <div className={`text-[10px] font-bold ${isSelected ? 'text-indigo-200' : 'text-slate-400'}`}>
                  제 {unit.unitNumber}과 ({unit.words.length}단어)
                </div>
                <div className="text-xs font-bold mt-0.5 whitespace-nowrap">
                  {unit.title.split(': ')[1] || unit.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. 상단 통합 학습 ↔ 카드 복습 스위처 */}
      <div className="bg-slate-200/80 p-1 rounded-2xl flex items-center text-xs font-bold">
        <button
          type="button"
          onClick={() => setViewMode('integrated')}
          className={`flex-1 py-2 rounded-xl flex items-center justify-center gap-1.5 transition ${
            viewMode === 'integrated' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>지침서 & 단어·문장 통합 학습</span>
        </button>

        <button
          type="button"
          onClick={() => setViewMode('cards')}
          className={`flex-1 py-2 rounded-xl flex items-center justify-center gap-1.5 transition ${
            viewMode === 'cards' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>플래시카드 자가 점검</span>
        </button>
      </div>

      {/* ========================================================= */}
      {/* 3. 모드 1: 지침서 + 단어 + 실전문장 결합형 통합 학습 뷰 */}
      {/* ========================================================= */}
      {viewMode === 'integrated' && (
        <div className="space-y-4 animate-fadeIn">
          {/* A. 단원 안내 지침서 카드 */}
          <div className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-5 rounded-3xl border border-indigo-100 shadow-sm space-y-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-indigo-600 text-white rounded-xl shadow-xs">
                  <Compass className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    {currentUnit.title} 학습 지침서
                  </h3>
                  <span className="text-[11px] text-indigo-600 font-semibold">선생님의 공부 가이드 & 꿀팁</span>
                </div>
              </div>
              <span className="text-xs font-bold text-slate-400">
                어휘 {words.length}개
              </span>
            </div>

            {/* 단원 목표 */}
            <div className="p-3 bg-white/90 rounded-2xl border border-indigo-100/80 space-y-1">
              <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider block">
                🎯 이번 단원의 핵심 목표
              </span>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                {guide.unitGoal}
              </p>
            </div>

            {/* 핵심 패턴 & 단어 갈아끼우기 (치환 공식) */}
            <div className="p-3.5 bg-indigo-600 text-white rounded-2xl shadow-sm space-y-2">
              <div className="flex items-center justify-between text-indigo-200 text-[10px] font-bold uppercase tracking-wider">
                <span>🔄 단어 갈아끼우기 (문장 확장 공식)</span>
                <span>입으로 말해보기</span>
              </div>
              <div className="text-sm font-bold font-japanese tracking-wide">
                {guide.substitutionPattern.basePattern}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {guide.substitutionPattern.slots.map((slot, i) => (
                  <span key={i} className="px-2 py-0.5 bg-white/20 rounded-lg text-[11px] font-medium">
                    {slot}
                  </span>
                ))}
              </div>
              <div className="text-[11px] text-indigo-100 pt-0.5">
                = {guide.substitutionPattern.meaning}
              </div>
            </div>

            {/* 3단계 공부법 가이드 순서 */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[11px] font-bold text-slate-700 block">
                📌 이 단원 3단계 완벽 공부법:
              </span>
              <div className="space-y-1 text-xs text-slate-600">
                {guide.howToStudy.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-700 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-snug">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 주의할 점 */}
            <div className="p-2.5 bg-amber-50 rounded-xl border border-amber-200/80 flex items-start gap-2 text-xs text-amber-900">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="leading-relaxed font-medium">
                {guide.cautionPoint}
              </p>
            </div>
          </div>

          {/* B. 후리가나 토글 바 */}
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-slate-700">
              단어 + 실전문장 묶음 학습 ({words.length}개)
            </span>
            <button
              type="button"
              onClick={() => setShowFurigana(!showFurigana)}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 bg-white border border-slate-200 px-2.5 py-1 rounded-lg hover:bg-slate-50 transition"
            >
              {showFurigana ? <EyeOff className="w-3 h-3 text-slate-400" /> : <Eye className="w-3 h-3 text-indigo-600" />}
              <span>{showFurigana ? '후리가나 숨기기' : '후리가나 보기'}</span>
            </button>
          </div>

          {/* C. 단어 + 즉시 실전문장 일체형 카드 리스트 */}
          <div className="space-y-3">
            {words.map((word: WordCard, idx) => {
              const sampleSentence = `${word.kanji} です。`;
              const sampleKorean = `${word.meaning}입니다.`;

              return (
                <div
                  key={word.id}
                  className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-xs hover:border-indigo-200 transition space-y-2.5"
                >
                  {/* 단어 영역 */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                      <span className="w-5 text-xs font-bold text-slate-300">
                        {idx + 1}
                      </span>
                      <span className="text-lg font-bold text-slate-900 font-japanese">
                        {word.kanji}
                      </span>
                      {word.kanji !== word.furigana && (
                        <span className="text-xs font-semibold text-indigo-600">
                          [{word.furigana}]
                        </span>
                      )}
                      {word.romaji && (
                        <span className="text-[10px] text-slate-400 font-mono">
                          {word.romaji}
                        </span>
                      )}
                      {word.partOfSpeech && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 font-medium">
                          {word.partOfSpeech}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => playTTS(word.kanji)}
                      className="p-1.5 bg-slate-50 hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 rounded-xl transition border border-slate-100 shrink-0"
                      title="단어 발음 듣기"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-xs font-bold text-slate-700 pl-7">
                    뜻: <span className="text-indigo-600 font-extrabold">{word.meaning}</span>
                  </div>

                  {/* 문장 속 적용 (단어만 외우지 않고 문장으로 체득하는 핵심 영역) */}
                  <div className="pl-7 pt-2 border-t border-slate-100/90">
                    <div className="p-2.5 bg-slate-50 rounded-xl flex items-center justify-between gap-2 border border-slate-100">
                      <div>
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">
                          <Sparkles className="w-3 h-3 text-amber-500" />
                          <span>문장 속 실전 적용</span>
                        </div>
                        <div className="text-xs font-bold text-slate-800 font-japanese">
                          <FuriganaText
                            segments={[{ kanji: word.kanji, furigana: word.furigana }, { kanji: ' です' }]}
                            showFurigana={showFurigana}
                          />
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {sampleKorean}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => playTTS(sampleSentence)}
                        className="px-2 py-1.5 bg-white hover:bg-indigo-50 text-indigo-600 border border-slate-200/80 rounded-lg text-[10px] font-bold transition flex items-center gap-1 shrink-0"
                        title="문장 통째로 듣기"
                      >
                        <Volume2 className="w-3 h-3" />
                        <span>문장 듣기</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 4. 모드 2: 단원 플래시카드 자가 점검 뷰 */}
      {/* ========================================================= */}
      {viewMode === 'cards' && currentCard && (
        <div className="space-y-4 animate-fadeIn">
          <Flashcard
            key={`${currentCard.id}-${cardIndex}`}
            card={currentCard}
            cardNumber={cardIndex + 1}
            totalCards={words.length}
          />

          <div className="flex items-center justify-between pt-1 px-1">
            <button
              type="button"
              onClick={handlePrevCard}
              className="flex items-center gap-1 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>이전</span>
            </button>

            <button
              type="button"
              onClick={() => setCardIndex(Math.floor(Math.random() * words.length))}
              title="랜덤 섞기"
              className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition"
            >
              <Shuffle className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleNextCard}
              className="flex items-center gap-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-sm transition"
            >
              <span>다음</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
