import { useState } from 'react';
import KanaChart from '@/components/study/KanaChart';
import LessonCard from '@/components/study/LessonCard';
import { GRAMMAR_LESSONS } from '@/data/basicLessons';
import { Volume2, Sparkles, Hash, Calendar, Layers, BookOpen } from 'lucide-react';

export default function AppendixView() {
  const [activeTab, setActiveTab] = useState<'kana' | 'numbers' | 'counters' | 'verbs' | 'grammar'>('numbers');

  const playTTS = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  // 1. 숫자 1~10, 100, 1000, 10000 및 금액
  const NUMBERS_DATA = [
    { num: '0', kanji: '零 / ゼロ', read: 'ぜろ / れい', note: '제로 / 레이' },
    { num: '1', kanji: '一', read: 'いち', note: '이치' },
    { num: '2', kanji: '二', read: 'に', note: '니' },
    { num: '3', kanji: '三', read: 'さん', note: '산' },
    { num: '4', kanji: '四', read: 'よん / し', note: '욘 (시간은 요)' },
    { num: '5', kanji: '五', read: 'ご', note: '고' },
    { num: '6', kanji: '六', read: 'ろく', note: '로쿠' },
    { num: '7', kanji: '七', read: 'なな / しち', note: '나나 (시간은 시치)' },
    { num: '8', kanji: '八', read: 'はち', note: '하치' },
    { num: '9', kanji: '九', read: 'きゅう / く', note: '큐- (시간은 쿠)' },
    { num: '10', kanji: '十', read: 'じゅう', note: '쥬-' },
    { num: '100', kanji: '百', read: 'ひゃく', note: '햐쿠 (300: 산뱌쿠, 600: 롭표쿠, 800: 합표쿠)' },
    { num: '1,000', kanji: '千', read: 'せん', note: '센 (3,000: 산젠, 8,000: 핫센)' },
    { num: '10,000', kanji: '一万', read: 'いちまん', note: '이치만 (일본은 만 단위 앞에 반드시 一를 붙임)' },
  ];

  // 2. 조수사 (개수, 명, 잔, 장 등)
  const COUNTERS_DATA = [
    {
      title: '개수 세기 (하나, 둘, 셋...) - N5 빈출 1순위!',
      tip: '식당에서 "하나 주세요(ひとつください)" 할 때 가장 많이 쓰는 고유어 수사입니다.',
      items: [
        { label: '1개', kanji: '一つ', read: 'ひとつ (히토츠)' },
        { label: '2개', kanji: '二つ', read: 'ふたつ (후타츠)' },
        { label: '3개', kanji: '三つ', read: 'みっつ (밋츠)' },
        { label: '4개', kanji: '四つ', read: 'よっつ (욧츠)' },
        { label: '5개', kanji: '五つ', read: 'いつつ (이츠츠)' },
        { label: '6개', kanji: '六つ', read: 'むっつ (뭇츠)' },
        { label: '7개', kanji: '七つ', read: 'ななつ (나나츠)' },
        { label: '8개', kanji: '八つ', read: 'やっつ (얏츠)' },
        { label: '9개', kanji: '九つ', read: 'ここのつ (코코노츠)' },
        { label: '10개', kanji: '十', read: 'とお (토-)' },
      ]
    },
    {
      title: '사람 수 (명) 세기',
      tip: '1명(ひとり)과 2명(ふたり)만 특수 발음이고, 3명부터는 [숫자 + にん]입니다.',
      items: [
        { label: '1명 (혼자)', kanji: '一人', read: 'ひとり (히토리)' },
        { label: '2명', kanji: '二人', read: 'ふたり (후타리)' },
        { label: '3명', kanji: '三人', read: 'さんにん (산닌)' },
        { label: '4명', kanji: '四人', read: 'よにん (요닌 - 주의!)' },
        { label: '몇 명', kanji: '何人', read: 'なんにん (난닌)' },
      ]
    },
    {
      title: '잔(杯) / 장(枚) / 대(台)',
      tip: '맥주나 음료 잔: 杯(はい/ばい/ぱい), 얇은 종이나 셔츠: 枚(まい), 차/기계: 台(だい)',
      items: [
        { label: '1잔', kanji: '一杯', read: 'いっぱい (입파이)' },
        { label: '2잔', kanji: '二杯', read: 'にはい (니하이)' },
        { label: '3잔', kanji: '三杯', read: 'さんばい (산바이)' },
        { label: '1장', kanji: '一枚', read: 'いちまい (이치마이)' },
        { label: '1대', kanji: '一台', read: 'いちだい (이치다이)' },
      ]
    }
  ];

  // 3. N5 동사 3그룹 활용 규칙 요약표
  const VERB_RULES = [
    {
      group: '3그룹 동사 (불규칙 동사 2개)',
      rule: '그냥 무조건 외워야 하는 가장 중요한 2개 동사입니다.',
      items: [
        { verb: 'する (하다)', masu: 'します (합니다)', te: 'して (하고/해서)', nai: 'しない (안 하다)', ta: 'した (했다)' },
        { verb: '来る (くる, 오다)', masu: '来ます (きます)', te: '来て (きて)', nai: '来ない (こない)', ta: '来た (きた)' },
      ]
    },
    {
      group: '2그룹 동사 (1단 동사 - 아주 쉬움)',
      rule: '끝 글자 る 바로 앞 글자가 [이] 또는 [에] 단인 동사. る만 떼고 변형합니다.',
      items: [
        { verb: '食べる (먹다)', masu: '食べます (먹습니다)', te: '食べて (먹고)', nai: '食べない (안 먹다)', ta: '食べた (먹었다)' },
        { verb: '見る (보다)', masu: '見ます (봅니다)', te: '見て (보고)', nai: '見ない (안 보다)', ta: '見た (봤다)' },
        { verb: '起きる (일어나다)', masu: '起きます (일어납니다)', te: '起きて (일어나서)', nai: '起きない (안 일어나다)', ta: '起きた (일어났다)' },
      ]
    },
    {
      group: '1그룹 동사 (5단 동사 - 핵심 규칙)',
      rule: '끝 글자의 모음을 바꿔서 활용합니다. 특히 て형 변형(促音便, 撥音便, イ音便)이 시험의 핵심!',
      items: [
        { verb: '行く (가다)', masu: '行きます', te: '行って (가고 - 특수 예외)', nai: '行かない', ta: '行った' },
        { verb: '飲む (마시다)', masu: '飲みます', te: '飲んで (마시고)', nai: '飲まない', ta: '飲んだ' },
        { verb: '買う (사다)', masu: '買います', te: '買って (사고)', nai: '買わない', ta: '買った' },
        { verb: '待つ (기다리다)', masu: '待ちます', te: '待って (기다리고)', nai: '待たない', ta: '待った' },
      ]
    }
  ];

  return (
    <div className="space-y-4">
      {/* 부록 헤더 배너 */}
      <div className="bg-gradient-to-br from-amber-500 via-amber-600 to-orange-600 text-white p-4 rounded-2xl shadow-sm">
        <div className="flex items-center gap-1.5 mb-1">
          <Sparkles className="w-4 h-4 text-amber-200" />
          <span className="text-[11px] font-bold text-amber-100 uppercase tracking-wider">
            N5 정규 코스 공식 서플리먼트 (Appendix)
          </span>
        </div>
        <h2 className="text-base font-bold">N5 필수 숫자·조수사 & 동사 활용표</h2>
        <p className="text-xs text-amber-100/90 mt-0.5 leading-relaxed">
          정규 코스 1과~20과를 공부하면서 언제든 꺼내볼 수 있는 핵심 요약 치트시트입니다.
        </p>
      </div>

      {/* 부록 서브 탭 */}
      <div className="bg-slate-200/80 p-1 rounded-2xl flex items-center text-[11px] font-bold">
        <button
          type="button"
          onClick={() => setActiveTab('numbers')}
          className={`flex-1 py-2 rounded-xl transition flex items-center justify-center gap-1 ${
            activeTab === 'numbers' ? 'bg-white text-amber-700 shadow-sm' : 'text-slate-500'
          }`}
        >
          <Hash className="w-3.5 h-3.5" />
          <span>숫자/금액</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('counters')}
          className={`flex-1 py-2 rounded-xl transition flex items-center justify-center gap-1 ${
            activeTab === 'counters' ? 'bg-white text-amber-700 shadow-sm' : 'text-slate-500'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>조수사</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('verbs')}
          className={`flex-1 py-2 rounded-xl transition flex items-center justify-center gap-1 ${
            activeTab === 'verbs' ? 'bg-white text-amber-700 shadow-sm' : 'text-slate-500'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>동사 활용</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('kana')}
          className={`flex-1 py-2 rounded-xl transition flex items-center justify-center gap-1 ${
            activeTab === 'kana' ? 'bg-white text-amber-700 shadow-sm' : 'text-slate-500'
          }`}
        >
          <span>50음도</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('grammar')}
          className={`flex-1 py-2 rounded-xl transition flex items-center justify-center gap-1 ${
            activeTab === 'grammar' ? 'bg-white text-amber-700 shadow-sm' : 'text-slate-500'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>여행 문법</span>
        </button>
      </div>

      {/* 탭 1: 숫자 & 금액 */}
      {activeTab === 'numbers' && (
        <div className="space-y-3 animate-fadeIn">
          <div className="p-3 bg-white rounded-2xl border border-slate-200/90 shadow-xs space-y-1">
            <span className="text-[11px] font-bold text-amber-700">💡 일본어 숫자 읽기 팁</span>
            <p className="text-xs text-slate-600 leading-relaxed">
              4(よん/し), 7(なな/しち), 9(きゅう/く)는 상황에 따라 발음이 달라집니다. 특히 시간은 <b>4시(よじ), 7시(しちじ), 9시(くじ)</b>로 발음합니다.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {NUMBERS_DATA.map((item) => (
              <div
                key={item.num}
                className="p-3 bg-white rounded-2xl border border-slate-200/90 flex items-center justify-between hover:border-amber-300 transition"
              >
                <div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xs font-bold text-amber-600">{item.num}</span>
                    <span className="text-base font-bold text-slate-800 font-japanese">{item.kanji}</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-700">{item.read}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{item.note}</div>
                </div>
                <button
                  type="button"
                  onClick={() => playTTS(item.kanji)}
                  className="p-2 bg-slate-50 hover:bg-amber-50 text-slate-400 hover:text-amber-600 rounded-xl transition shrink-0"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 탭 2: 조수사 */}
      {activeTab === 'counters' && (
        <div className="space-y-4 animate-fadeIn">
          {COUNTERS_DATA.map((group, idx) => (
            <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-xs space-y-2.5">
              <div className="border-b border-slate-100 pb-2">
                <h4 className="text-sm font-bold text-slate-800">{group.title}</h4>
                <p className="text-xs text-slate-500 mt-0.5">{group.tip}</p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {group.items.map((item) => (
                  <div
                    key={item.label}
                    className="p-2.5 bg-slate-50/70 rounded-xl flex items-center justify-between border border-slate-100"
                  >
                    <div>
                      <span className="text-[10px] font-bold text-indigo-600 block">{item.label}</span>
                      <span className="text-sm font-bold text-slate-800 font-japanese">{item.kanji}</span>
                      <span className="text-xs text-slate-600 block">{item.read}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => playTTS(item.kanji)}
                      className="p-1.5 bg-white rounded-lg border border-slate-200 text-slate-400 hover:text-indigo-600 transition shrink-0"
                    >
                      <Volume2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 탭 3: 동사 3그룹 활용표 */}
      {activeTab === 'verbs' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="p-3 bg-white rounded-2xl border border-slate-200/90 shadow-xs text-xs text-slate-600 leading-relaxed">
            <span className="font-bold text-indigo-600 block mb-0.5">📌 N5 문법의 알파이자 오메가: 동사 활용</span>
            일본어 동사는 3가지 그룹으로 나뉘며, 그룹별로 て형(~하고), ない형(~안 하고), た형(~했다)으로 변형되는 공식이 정해져 있습니다.
          </div>

          {VERB_RULES.map((rule, idx) => (
            <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-xs space-y-2">
              <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md inline-block">
                {rule.group}
              </span>
              <p className="text-xs text-slate-500 font-medium">{rule.rule}</p>
              <div className="space-y-2 pt-1">
                {rule.items.map((v) => (
                  <div key={v.verb} className="p-2.5 bg-slate-50 rounded-xl text-xs space-y-1 border border-slate-100">
                    <div className="flex items-center justify-between font-bold text-slate-800 text-sm">
                      <span className="font-japanese text-indigo-700">{v.verb}</span>
                      <button
                        type="button"
                        onClick={() => playTTS(v.verb)}
                        className="text-slate-400 hover:text-indigo-600"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-1 text-[11px] text-slate-600 pt-1 border-t border-slate-200/60 font-japanese">
                      <div><b>ます:</b> {v.masu}</div>
                      <div><b>て형:</b> {v.te}</div>
                      <div><b>ない:</b> {v.nai}</div>
                      <div><b>た형:</b> {v.ta}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 탭 4: 50음도 */}
      {activeTab === 'kana' && <KanaChart />}

      {/* 탭 5: 여행 1분 문법 레슨 */}
      {activeTab === 'grammar' && (
        <div className="space-y-3 animate-fadeIn">
          <div className="p-3 bg-white rounded-2xl border border-slate-200/90 shadow-xs space-y-1">
            <span className="text-[11px] font-bold text-amber-700">💡 여행 1분 문법 레슨</span>
            <p className="text-xs text-slate-600 leading-relaxed">
              여행 현장에서 바로 써먹는 핵심 문법 패턴입니다. 예문을 소리 내어 따라 읽어 보세요.
            </p>
          </div>
          {GRAMMAR_LESSONS.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      )}
    </div>
  );
}
