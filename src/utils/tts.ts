/**
 * Web Speech API 기반 일본어 TTS 재생 유틸 (브라우저 내장, 별도 의존성 없음)
 */
export function speakJapanese(text: string, rate = 0.85): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP';
  utterance.rate = rate;
  window.speechSynthesis.speak(utterance);
}
