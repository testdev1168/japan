import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { AlertCircle, CheckCircle2, Download, ShieldCheck, Upload } from 'lucide-react';
import { studyStorage, toDateString, validateStudyBackup } from '@/services/studyStorage';

type Message = { type: 'success' | 'error'; text: string };

export default function BackupRestoreCard() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<Message | null>(null);

  const exportBackup = () => {
    try {
      const backup = studyStorage.createBackup();
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `japanese-study-backup-${toDateString(new Date())}.json`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(url), 0);
      setMessage({ type: 'success', text: '학습 기록을 JSON 파일로 내보냈습니다.' });
    } catch {
      setMessage({ type: 'error', text: '백업 파일을 만들지 못했습니다. 브라우저 저장소 설정을 확인해 주세요.' });
    }
  };

  const importBackup = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setMessage({ type: 'error', text: '백업 파일은 2MB 이하여야 합니다.' });
      input.value = '';
      return;
    }

    try {
      const parsed: unknown = JSON.parse(await file.text());
      const validationError = validateStudyBackup(parsed);
      if (validationError) {
        setMessage({ type: 'error', text: validationError });
        return;
      }
      if (!window.confirm('현재 학습 기록을 백업 파일 내용으로 바꿉니다. 계속할까요?')) return;
      const result = studyStorage.restoreBackup(parsed);
      if (result.success) {
        setMessage({ type: 'success', text: '학습 기록을 복원하고 통계를 갱신했습니다.' });
      } else {
        setMessage({ type: 'error', text: result.error });
      }
    } catch {
      setMessage({ type: 'error', text: '백업 파일을 읽지 못했습니다. 올바른 JSON 파일인지 확인해 주세요.' });
    } finally {
      input.value = '';
    }
  };

  return (
    <section className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3" aria-labelledby="backup-title">
      <div className="flex items-start gap-2">
        <span className="p-2 bg-violet-50 text-violet-600 rounded-xl">
          <ShieldCheck className="w-4 h-4" />
        </span>
        <div>
          <h3 id="backup-title" className="text-sm font-bold text-slate-800">학습 기록 백업 & 복원</h3>
          <p className="mt-0.5 text-[11px] leading-relaxed text-slate-400">
            파일은 기기 안에서만 처리하며 서버로 전송하지 않습니다. 복원하면 현재 기록을 대체합니다.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={exportBackup}
          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-indigo-700"
        >
          <Download className="w-4 h-4" />
          백업 내보내기
        </button>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
        >
          <Upload className="w-4 h-4" />
          백업 가져오기
        </button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="application/json,.json"
        className="hidden"
        onChange={importBackup}
        aria-label="학습 기록 백업 파일 선택"
      />
      {message && (
        <div
          className={`flex items-start gap-1.5 rounded-xl p-2.5 text-[11px] leading-relaxed ${
            message.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
          }`}
          role={message.type === 'error' ? 'alert' : 'status'}
        >
          {message.type === 'success' ? <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" /> : <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />}
          <span>{message.text}</span>
        </div>
      )}
    </section>
  );
}
