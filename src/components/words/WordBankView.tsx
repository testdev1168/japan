import { useEffect, useMemo, useState } from 'react';
import { StudyCategory, WordCard } from '@/types';
import { wordService } from '@/services/wordService';
import { studyStorage } from '@/services/studyStorage';
import { speakJapanese, wordToKana } from '@/utils/tts';
import CategoryTabs from '@/components/flashcard/CategoryTabs';
import Flashcard from '@/components/flashcard/Flashcard';
import FuriganaText from '@/components/common/FuriganaText';
import WordUsageInfo from '@/components/common/WordUsageInfo';
import {
  Layers,
  LayoutGrid,
  List,
  Search,
  Volume2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  Eye,
  EyeOff,
  Sparkles,
  GraduationCap,
} from 'lucide-react';

type ViewMode = 'grid' | 'list' | 'deck';
type FilterStatus = 'all' | 'unmemorized' | 'review' | 'memorized';
type HideMode = 'none' | 'meaning' | 'word';

/** 한 페이지 단위 — 모든 보기 모드를 30개씩 끊어서 표시 */
const PAGE_SIZE = 30;

/** 카테고리별 카드 "이미지" 상단 밴드 비주얼 메타 */
const CATEGORY_META: Record<
  string,
  { label: string; gradient: string; chip: string }
> = {
  n5_curriculum: {
    label: 'N5 정규',
    gradient: 'from-indigo-500 to-violet-600',
    chip: 'bg-indigo-100 text-indigo-700',
  },
  n5_words: {
    label: '여행 필수',
    gradient: 'from-amber-400 to-orange-500',
    chip: 'bg-amber-100 text-amber-700',
  },
  phrases: {
    label: '회화 표현',
    gradient: 'from-emerald-500 to-teal-600',
    chip: 'bg-emerald-100 text-emerald-700',
  },
};

const FALLBACK_META = {
  label: '단어',
  gradient: 'from-slate-500 to-slate-700',
  chip: 'bg-slate-100 text-slate-600',
};

interface PaginationBarProps {
  page: number; // 0-based 현재 페이지 (범위 보정済み 값 전달)
  totalPages: number;
  total: number;
  pageSize: number;
  onPage: (p: number) => void;
}

/** 이전/다음 + 페이지 점프 드롭다운이 있는 공용 페이지네이션 바 */
function PaginationBar({ page, totalPages, total, pageSize, onPage }: PaginationBarProps) {
  const start = page * pageSize + 1;
  const end = Math.min((page + 1) * pageSize, total);
  return (
    <div className="flex items-center justify-between gap-2 bg-white rounded-2xl border border-slate-200 p-2.5 shadow-sm">
      <button
        type="button"
        onClick={() => onPage(page - 1)}
        disabled={page === 0}
        className="flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>이전</span>
      </button>

      <div className="text-center">
        <select
          value={page}
          onChange={(e) => onPage(Number(e.target.value))}
          className="text-[11px] font-bold text-slate-700 bg-slate-100 border border-slate-200 rounded-lg px-1.5 py-1 focus:outline-none focus:border-indigo-500"
          aria-label="페이지 바로 이동"
        >
          {Array.from({ length: totalPages }, (_, i) => (
            <option key={i} value={i}>
              {i + 1} / {totalPages} 페이지
            </option>
          ))}
        </select>
        <span className="block text-[10px] font-medium text-slate-400 mt-0.5">
          {total}개 중 {start}–{end}
        </span>
      </div>

      <button
        type="button"
        onClick={() => onPage(page + 1)}
        disabled={page >= totalPages - 1}
        className="flex items-center gap-1 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <span>다음</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

/**
 * 통합 단어 카드장
 * - N5 정규 코스 전 단원 단어(671개) + 여행 생존 단어를 하나의 카드 덱으로 통합
 * - 이미지 카드 그리드 / 플래시카드 덱 두 가지 학습 모드
 * - 카테고리 필터, 검색, 암기 상태 필터, 가림판(뜻/단어 숨김) 지원
 */
export default function WordBankView() {
  const allWords = useMemo(() => wordService.getCombinedWords(), []);

  const [category, setCategory] = useState<StudyCategory | 'all'>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [hideMode, setHideMode] = useState<HideMode>('none');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [memorizedIds, setMemorizedIds] = useState<string[]>(() => studyStorage.getMemorizedIds());
  const [cardIndex, setCardIndex] = useState(0);
  const [page, setPage] = useState(0);
  const [reviewRevision, setReviewRevision] = useState(0);

  const toggleMemorized = (id: string) => {
    const wasMemorized = memorizedIds.includes(id);
    const updated = studyStorage.toggleMemorized(id);
    // 새로 외운 단어로 표시하면 간격 반복 복습 기록 시작
    if (!wasMemorized) studyStorage.recordReview(id);
    setMemorizedIds(updated);
  };

  const completeReview = (id: string) => {
    studyStorage.recordReview(id);
    setReviewRevision((prev) => prev + 1);
  };

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleExample = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // 현재 카테고리 기준 단어군
  const categoryWords = useMemo(() => {
    return category === 'all' ? allWords : allWords.filter((w) => w.category === category);
  }, [allWords, category]);

  // 오늘 복습 기한인 단어 ID 집합 (암기된 단어 중)
  const dueIdSet = useMemo(
    () => new Set(studyStorage.getDueWordIds(memorizedIds)),
    [memorizedIds, reviewRevision]
  );

  // 현재 카테고리 내 오늘 복습할 단어 수
  const reviewCount = useMemo(
    () => categoryWords.filter((w) => memorizedIds.includes(w.id) && dueIdSet.has(w.id)).length,
    [categoryWords, memorizedIds, dueIdSet]
  );

  // 검색 + 암기상태 필터 적용된 최종 목록
  const filteredWords = useMemo(() => {
    let list = categoryWords;
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (w) =>
          w.kanji.toLowerCase().includes(q) ||
          w.furigana.toLowerCase().includes(q) ||
          w.meaning.toLowerCase().includes(q) ||
          (w.romaji ? w.romaji.toLowerCase().includes(q) : false)
      );
    }
    if (filterStatus === 'memorized') return list.filter((w) => memorizedIds.includes(w.id));
    if (filterStatus === 'unmemorized') return list.filter((w) => !memorizedIds.includes(w.id));
    if (filterStatus === 'review')
      return list.filter((w) => memorizedIds.includes(w.id) && dueIdSet.has(w.id));
    return list;
  }, [categoryWords, searchQuery, filterStatus, memorizedIds, dueIdSet]);

  // 페이지네이션 계산 (모든 보기 모드를 30개 단위로 끊음, 범위를 벗어나면 보정)
  const pageSize = PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(filteredWords.length / pageSize));
  const safePage = Math.min(page, totalPages - 1);
  const pageStart = safePage * pageSize;
  const pagedWords = filteredWords.slice(pageStart, pageStart + pageSize);

  // 현재 페이지의 카드가 줄어들어 카드 인덱스가 범위를 벗어나면 처음으로
  useEffect(() => {
    if (pagedWords.length > 0 && cardIndex >= pagedWords.length) {
      setCardIndex(0);
    }
  }, [pagedWords.length, cardIndex]);

  // 덱 모드는 현재 페이지(30장) 안에서만 카드를 넘김
  const currentCard = pagedWords[cardIndex] || pagedWords[0];

  const categoryMemorizedCount = categoryWords.filter((w) => memorizedIds.includes(w.id)).length;
  const categoryProgress = categoryWords.length > 0
    ? Math.round((categoryMemorizedCount / categoryWords.length) * 100)
    : 0;
  const pageMemorizedCount = pagedWords.filter((w) => memorizedIds.includes(w.id)).length;

  const selectCategory = (c: StudyCategory | 'all') => {
    setCategory(c);
    setCardIndex(0);
    setPage(0);
  };

  const handlePrevCard = () => {
    if (pagedWords.length === 0) return;
    setCardIndex((i) => (i - 1 + pagedWords.length) % pagedWords.length);
  };

  const handleNextCard = () => {
    if (pagedWords.length === 0) return;
    setCardIndex((i) => (i + 1) % pagedWords.length);
  };

  const renderGridCard = (word: WordCard, idx: number) => {
    const meta = CATEGORY_META[word.category] ?? FALLBACK_META;
    const isMem = memorizedIds.includes(word.id);
    const isRevealed = revealedIds[word.id] ?? false;
    const isExampleOpen = expandedIds[word.id] ?? false;
    const hideWord = hideMode === 'word' && !isRevealed;
    const hideMeaning = hideMode === 'meaning' && !isRevealed;

    return (
      <div
        key={word.id}
        className={`rounded-2xl border bg-white shadow-sm overflow-hidden flex flex-col transition ${
          isMem ? 'border-emerald-300 bg-emerald-50/30' : 'border-slate-200/90 hover:border-indigo-200'
        }`}
      >
        {/* 이미지 카드 상단 밴드: 큰 일본어 표기 */}
        <div
          className={`relative h-20 bg-gradient-to-br ${meta.gradient} flex items-center justify-center ${
            hideWord ? 'cursor-pointer' : ''
          }`}
          onClick={() => hideMode === 'word' && toggleReveal(word.id)}
          title={hideWord ? '클릭하여 단어 확인' : word.kanji}
        >
          <span
            className={`text-3xl font-extrabold text-white font-japanese drop-shadow-sm tracking-tight transition ${
              hideWord ? 'blur-md select-none' : ''
            }`}
          >
            {word.kanji}
          </span>

          <div className="absolute top-1.5 left-1.5 flex items-center gap-1">
            <span className="px-1.5 py-0.5 rounded-md bg-white/25 text-white text-[9px] font-bold backdrop-blur-sm">
              {idx + 1}
            </span>
            {word.unitNumber !== undefined && (
              <span className="px-1.5 py-0.5 rounded-md bg-black/20 text-white text-[9px] font-bold">
                제{word.unitNumber}과
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleMemorized(word.id);
            }}
            className={`absolute top-1.5 right-1.5 p-1 rounded-full backdrop-blur-sm transition ${
              isMem ? 'bg-white text-emerald-600' : 'bg-black/20 text-white/80 hover:bg-black/30'
            }`}
            title={isMem ? '외운 단어 해제' : '외운 단어로 표시'}
            aria-label={isMem ? '외운 단어 표시 해제' : '외운 단어로 표시'}
          >
            <CheckCircle2 className={`w-4 h-4 ${isMem ? 'fill-emerald-100' : ''}`} />
          </button>
        </div>

        {/* 카드 본문: 읽는 법 / 뜻 / 품사 / 예문 */}
        <div className="p-3 space-y-1.5 flex-1 flex flex-col">
          <div className="flex items-baseline gap-1.5">
            {word.kanji !== word.furigana && (
              <span className="text-xs font-bold text-indigo-600 font-japanese">{word.furigana}</span>
            )}
            {word.romaji && <span className="text-[10px] text-slate-400 font-mono">{word.romaji}</span>}
          </div>

          <div
            onClick={() => hideMode === 'meaning' && toggleReveal(word.id)}
            className={`text-sm font-extrabold leading-snug transition ${
              isMem ? 'text-emerald-700' : 'text-slate-800'
            } ${
              hideMeaning
                ? 'blur-sm select-none cursor-pointer bg-slate-100 px-1 rounded text-transparent hover:blur-none'
                : ''
            }`}
            title={hideMeaning ? '클릭하여 뜻 확인' : word.meaning}
          >
            {word.meaning}
          </div>

          <div className="mt-auto pt-1.5 flex items-center justify-between gap-1">
            <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${meta.chip}`}>
              {word.partOfSpeech || meta.label}
            </span>

            <div className="flex items-center gap-0.5">
              {word.example && (
                <button
                  type="button"
                  onClick={() => toggleExample(word.id)}
                  className={`p-1 rounded-lg transition ${
                    isExampleOpen
                      ? 'bg-slate-200 text-slate-700'
                      : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50'
                  }`}
                  title="예문 보기/접기"
                  aria-label={isExampleOpen ? '예문 접기' : '예문 보기'}
                >
                  {isExampleOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>
              )}
              <button
                type="button"
                onClick={() => speakJapanese(wordToKana(word))}
                className="p-1 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition"
                title="발음 듣기"
                aria-label={`${word.kanji} 발음 듣기`}
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {isExampleOpen && word.example && (
            <div className="pt-1.5 mt-1 border-t border-slate-100 animate-fadeIn">
              <div className="text-xs font-semibold text-slate-700 font-japanese leading-relaxed">
                <FuriganaText segments={word.example.segments} />
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">{word.example.translation}</div>
            </div>
          )}

          <WordUsageInfo usage={word.usage} />
        </div>
      </div>
    );
  };

  // 컴팩트 리스트 행: 한 줄에 번호/단어/읽기/뜻/버튼을 촘촘하게 배치해 가독성 확보
  const renderListRow = (word: WordCard, idx: number) => {
    const isMem = memorizedIds.includes(word.id);
    const isRevealed = revealedIds[word.id] ?? false;
    const isExampleOpen = expandedIds[word.id] ?? false;
    const hideWord = hideMode === 'word' && !isRevealed;
    const hideMeaning = hideMode === 'meaning' && !isRevealed;

    return (
      <div key={word.id} className={isMem ? 'bg-emerald-50/40' : ''}>
        <div className="flex items-center gap-2 px-3 py-2">
          <span className="w-6 text-center text-[10px] font-bold text-slate-300 shrink-0">
            {idx + 1}
          </span>

          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-1.5">
              <span
                onClick={() => hideMode === 'word' && toggleReveal(word.id)}
                title={hideWord ? '클릭하여 단어 확인' : word.kanji}
                className={`text-[15px] font-extrabold font-japanese text-slate-900 truncate transition ${
                  hideWord ? 'blur-md select-none cursor-pointer' : ''
                }`}
              >
                {word.kanji}
              </span>
              {word.kanji !== word.furigana && (
                <span className="text-[11px] font-bold text-indigo-600 font-japanese shrink-0">
                  [{word.furigana}]
                </span>
              )}
              {word.romaji && (
                <span className="text-[10px] text-slate-400 font-mono truncate">{word.romaji}</span>
              )}
            </div>
            <div
              onClick={() => hideMode === 'meaning' && toggleReveal(word.id)}
              title={hideMeaning ? '클릭하여 뜻 확인' : word.meaning}
              className={`text-xs font-bold truncate transition ${
                isMem ? 'text-emerald-700' : 'text-slate-600'
              } ${
                hideMeaning
                  ? 'blur-sm select-none cursor-pointer bg-slate-100 px-1 rounded text-transparent hover:blur-none'
                  : ''
              }`}
            >
              {word.meaning}
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleMemorized(word.id)}
            className={`p-1 rounded-full transition shrink-0 ${
              isMem ? 'text-emerald-500' : 'text-slate-300 hover:text-emerald-400'
            }`}
            title={isMem ? '외운 단어 해제' : '외운 단어로 표시'}
            aria-label={isMem ? '외운 단어 표시 해제' : '외운 단어로 표시'}
          >
            <CheckCircle2 className={`w-4 h-4 ${isMem ? 'fill-emerald-100' : ''}`} />
          </button>
          {word.example && (
            <button
              type="button"
              onClick={() => toggleExample(word.id)}
              className={`p-1 rounded-lg transition shrink-0 ${
                isExampleOpen
                  ? 'bg-slate-200 text-slate-700'
                  : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50'
              }`}
              title="예문 보기/접기"
              aria-label={isExampleOpen ? '예문 접기' : '예문 보기'}
            >
              {isExampleOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          )}
          <button
            type="button"
            onClick={() => speakJapanese(wordToKana(word))}
            className="p-1 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition shrink-0"
            title="발음 듣기"
            aria-label={`${word.kanji} 발음 듣기`}
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>

        {isExampleOpen && word.example && (
          <div className="px-3 pb-2 pl-9 animate-fadeIn">
            <div className="text-xs font-semibold text-slate-700 font-japanese leading-relaxed">
              <FuriganaText segments={word.example.segments} />
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">{word.example.translation}</div>
          </div>
        )}

        {word.usage && (
          <div className="px-3 pb-2">
            <WordUsageInfo usage={word.usage} />
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* 1. 상단 배너: 통합 단어 수 + 현재 카테고리 암기 진행률 */}
      <div className="bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-700 text-white p-4 rounded-2xl shadow-sm">
        <div className="flex items-center gap-1.5 mb-1">
          <GraduationCap className="w-4 h-4 text-sky-200" />
          <span className="text-[11px] font-bold text-sky-100 uppercase tracking-wider">
            통합 단어 뱅크 · 총 {allWords.length}단어
          </span>
        </div>
        <h2 className="text-base font-bold">단어 카드장</h2>
        <p className="text-xs text-sky-100/90 mt-0.5 leading-relaxed">
          N5 정규 코스 전 단원 단어와 여행 생존 단어를 이미지 카드로 한꺼번에 복습하세요.
        </p>

        <div className="mt-3 flex items-center gap-2">
          <div className="flex-1 bg-white/20 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-emerald-400 to-teal-300 h-full rounded-full transition-all duration-500"
              style={{ width: `${categoryProgress}%` }}
            />
          </div>
          <span className="text-[11px] font-bold text-sky-50 whitespace-nowrap">
            암기 {categoryMemorizedCount}/{categoryWords.length} ({categoryProgress}%)
          </span>
        </div>
      </div>

      {/* 2. 학습 모드 스위처: 이미지 카드 그리드 ↔ 플래시카드 덱 */}
      <div className="bg-slate-200/80 p-1 rounded-2xl flex items-center text-xs font-bold">
        <button
          type="button"
          onClick={() => {
            setViewMode('grid');
            setPage(0);
          }}
          className={`flex-1 py-2 rounded-xl flex items-center justify-center gap-1 transition ${
            viewMode === 'grid' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'
          }`}
        >
          <LayoutGrid className="w-4 h-4" />
          <span>이미지 카드</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setViewMode('list');
            setPage(0);
          }}
          className={`flex-1 py-2 rounded-xl flex items-center justify-center gap-1 transition ${
            viewMode === 'list' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'
          }`}
        >
          <List className="w-4 h-4" />
          <span>리스트</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setViewMode('deck');
            setCardIndex(0);
            setPage(0);
          }}
          className={`flex-1 py-2 rounded-xl flex items-center justify-center gap-1 transition ${
            viewMode === 'deck' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>플래시카드 덱</span>
        </button>
      </div>

      {/* 3. 카테고리 탭 */}
      <CategoryTabs selectedCategory={category} onSelectCategory={selectCategory} />

      {/* 4. 검색 & 필터 & 가림판 툴바 */}
      <div className="bg-white rounded-2xl p-3 border border-slate-200 shadow-sm flex flex-col gap-2.5 text-xs">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="단어/뜻/읽는 법 검색..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCardIndex(0);
                setPage(0);
              }}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* 암기 상태 필터 */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-[11px] font-bold shrink-0">
            {(
              [
                { id: 'all', label: `전체 ${filteredWords.length}` },
                { id: 'unmemorized', label: '미암기' },
                { id: 'review', label: `복습 ${reviewCount}` },
                { id: 'memorized', label: '외움' },
              ] as { id: FilterStatus; label: string }[]
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFilterStatus(f.id);
                  setCardIndex(0);
                  setPage(0);
                }}
                className={`px-2 py-1.5 rounded-lg transition-all ${
                  filterStatus === f.id
                    ? f.id === 'memorized'
                      ? 'bg-white text-emerald-600 shadow-sm'
                      : f.id === 'unmemorized'
                        ? 'bg-white text-amber-600 shadow-sm'
                        : f.id === 'review'
                          ? 'bg-white text-sky-600 shadow-sm'
                          : 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* 가림판 모드 (카드/리스트 모드 전용) */}
        {viewMode !== 'deck' && (
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-[11px] font-bold self-start">
            <button
              type="button"
              onClick={() => setHideMode('none')}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg transition ${
                hideMode === 'none' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
              }`}
            >
              <Eye className="w-3 h-3" />
              <span>기본</span>
            </button>
            <button
              type="button"
              onClick={() => setHideMode('meaning')}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg transition ${
                hideMode === 'meaning' ? 'bg-amber-500 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
              title="뜻을 가리고 단어만 보고 회상합니다"
            >
              <EyeOff className="w-3 h-3" />
              <span>뜻 가림</span>
            </button>
            <button
              type="button"
              onClick={() => setHideMode('word')}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg transition ${
                hideMode === 'word' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
              title="단어를 가리고 뜻을 보고 읽는 법을 회상합니다"
            >
              <EyeOff className="w-3 h-3" />
              <span>단어 가림</span>
            </button>
          </div>
        )}
      </div>

      {/* 5. 모드 1: 이미지 카드 그리드 */}
      {viewMode === 'grid' && (
        <div className="space-y-3 animate-fadeIn">
          {filteredWords.length === 0 ? (
            <div className="bg-white rounded-2xl p-10 text-center border border-slate-200 text-slate-400 text-sm font-semibold">
              <Sparkles className="w-6 h-6 mx-auto mb-2 text-slate-300" />
              검색 조건에 맞는 단어가 없습니다.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3">
                {pagedWords.map((word, idx) => renderGridCard(word, pageStart + idx))}
              </div>

              {/* 페이지네이션: 한 번에 전부 렌더링하지 않고 페이지 단위로 표시 */}
              {totalPages > 1 && (
                <PaginationBar
                  page={safePage}
                  totalPages={totalPages}
                  total={filteredWords.length}
                  pageSize={pageSize}
                  onPage={setPage}
                />
              )}
            </>
          )}
        </div>
      )}

      {/* 5-2. 모드 1-b: 컴팩트 리스트 (한 줄에 핵심 정보만 배치해 훑어보기 좋음) */}
      {viewMode === 'list' && (
        <div className="space-y-3 animate-fadeIn">
          {filteredWords.length === 0 ? (
            <div className="bg-white rounded-2xl p-10 text-center border border-slate-200 text-slate-400 text-sm font-semibold">
              <Sparkles className="w-6 h-6 mx-auto mb-2 text-slate-300" />
              검색 조건에 맞는 단어가 없습니다.
            </div>
          ) : (
            <>
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y divide-slate-100 overflow-hidden">
                {pagedWords.map((word, idx) => renderListRow(word, pageStart + idx))}
              </div>

              {totalPages > 1 && (
                <PaginationBar
                  page={safePage}
                  totalPages={totalPages}
                  total={filteredWords.length}
                  pageSize={pageSize}
                  onPage={setPage}
                />
              )}
            </>
          )}
        </div>
      )}

      {/* 6. 모드 2: 플래시카드 덱 (자가 점검) */}
      {viewMode === 'deck' && currentCard && (
        <div className="space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between text-xs text-slate-500 px-1 font-medium">
            <span>
              카드 {cardIndex + 1} / {pagedWords.length} (페이지 {safePage + 1}/{totalPages})
            </span>
            <span className="text-emerald-600 font-bold">
              외운 단어: {pageMemorizedCount} / {pagedWords.length}
            </span>
          </div>

          <Flashcard
            key={currentCard.id}
            card={currentCard}
            cardNumber={cardIndex + 1}
            totalCards={pagedWords.length}
          />

          <div className="flex items-center justify-between gap-3 pt-1 px-1">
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
              onClick={() => toggleMemorized(currentCard.id)}
              className={`flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                memorizedIds.includes(currentCard.id)
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{memorizedIds.includes(currentCard.id) ? '외움' : '외우기'}</span>
            </button>

            <button
              type="button"
              onClick={() => setCardIndex(Math.floor(Math.random() * pagedWords.length))}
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

          {memorizedIds.includes(currentCard.id) && dueIdSet.has(currentCard.id) && (
            <button
              type="button"
              onClick={() => completeReview(currentCard.id)}
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl bg-sky-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-sky-700"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>오늘 복습 완료</span>
            </button>
          )}

          {/* 덱 모드에서도 30장 단위 페이지 이동 가능 */}
          {totalPages > 1 && (
            <PaginationBar
              page={safePage}
              totalPages={totalPages}
              total={filteredWords.length}
              pageSize={pageSize}
              onPage={setPage}
            />
          )}
        </div>
      )}
    </div>
  );
}
