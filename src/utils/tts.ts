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
