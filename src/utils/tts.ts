/**
 * Web Speech API 기반 일본어 TTS 유틸 (브라우저 내장, 별도 의존성 없음)
 *
 * - 일본어 음성을 명시적으로 선택(voice)해서 기본 음성(한국어 등)으로
 *   읽혀 발음이 깨지는 문제를 방지한다.
 * - Chrome은 페이지 로드 직후 getVoices()가 빈 배열일 수 있으므로
 *   voiceschanged 이벤트로 음성 목록을 미리 캐싱해 둔다.
 * - cancel() 직후 speak()를 동기 호출하면 utterance가 유실되는 Chrome 버그를
 *   회피하기 위해 재생 중이던 경우에만 cancel 후 짧게 지연해서 speak 한다.
 */

let japaneseVoice: SpeechSynthesisVoice | null = null;

function refreshVoices(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const voices = window.speechSynthesis.getVoices();
  japaneseVoice =
    voices.find((v) => v.lang === 'ja-JP' && v.localService) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('ja') && v.localService) ||
    voices.find((v) => v.lang === 'ja-JP') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('ja')) ||
    null;
}

// 모듈 로드 시 음성 목록 워ーム업
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  refreshVoices();
  window.speechSynthesis.onvoiceschanged = () => refreshVoices();
}

/** 캐싱된 일본어 음성 반환 (없으면 목록을 다시 읽어 시도) */
export function getJapaneseVoice(): SpeechSynthesisVoice | null {
  if (!japaneseVoice && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    refreshVoices();
  }
  return japaneseVoice;
}

export interface SpeakCallbacks {
  onStart?: () => void;
  onEnd?: () => void; // 재생 완료/에러 모두에서 호출
}

export function speakJapanese(text: string, rate = 0.85, callbacks?: SpeakCallbacks): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const synth = window.speechSynthesis;

  const wasBusy = synth.speaking || synth.pending;
  if (wasBusy) synth.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP';
  utterance.rate = rate;
  const voice = getJapaneseVoice();
  if (voice) utterance.voice = voice;

  if (callbacks?.onStart) utterance.onstart = callbacks.onStart;
  if (callbacks?.onEnd) {
    utterance.onend = callbacks.onEnd;
    utterance.onerror = callbacks.onEnd;
  }

  if (wasBusy) {
    setTimeout(() => synth.speak(utterance), 30);
  } else {
    synth.speak(utterance);
  }
}

/** 재생 중지 */
export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

/**
 * 발음용 가나 변환 헬퍼
 *
 * 한자 표기를 그대로 TTS에 넣으면 엔진이 음독/훈독을 임의로 선택해서
 * 실제 발음과 완전히 다른 소리가 나는 문제가 있다. (예: 私 단독 → し)
 * 데이터에 이미 정확한 읽기(후리가나)가 있으므로 가나를 우선 사용한다.
 */

/** 루비 세그먼트 배열 -> 발음용 가나 문자열 (세그먼트별 후리가나 우선) */
export function segmentsToKana(segments: { kanji: string; furigana?: string }[]): string {
  return segments.map((s) => s.furigana ?? s.kanji).join('');
}

/** 단어 카드 -> 발음용 가나 문자열 (후리가나 우선, 없으면 표기 그대로) */
export function wordToKana(word: { kanji: string; furigana?: string }): string {
  const reading = word.furigana?.trim();
  return reading ? reading : word.kanji;
}

/**
 * "私 (わたし)", "来る (くる, 오다)" 처럼 괄호 주석이 붙은 문자열에서
 * 실제 발음 부분만 추출한다.
 * - 괄호 안에 가나가 있으면 그 가나만 사용
 * - 괄호에 가나가 없으면 괄호 앞 표기 사용
 * - 괄호가 없으면 원본 그대로 반환
 */
export function extractSpeakable(text: string): string {
  const paren = text.match(/\(([^)]*)\)/);
  if (!paren || paren.index === undefined) return text.trim();
  const kana = paren[1].match(/[ぁ-んァ-ヶー]+/g)?.join('') ?? '';
  return kana || text.slice(0, paren.index).trim();
}
