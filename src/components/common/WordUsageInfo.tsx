import type { MouseEvent } from 'react';
import type { WordUsageInfo as WordUsageInfoData, WordUsageItem } from '@/types';
import FuriganaText from '@/components/common/FuriganaText';
import { segmentsToKana, speakJapanese } from '@/utils/tts';
import { Volume2 } from 'lucide-react';

interface WordUsageInfoProps {
  usage?: WordUsageInfoData;
}

interface UsageListProps {
  title: string;
  items?: WordUsageItem[];
  spoken?: boolean;
}

const play = (event: MouseEvent<HTMLButtonElement>, text: string) => {
  event.stopPropagation();
  speakJapanese(text);
};

function UsageList({ title, items, spoken = false }: UsageListProps) {
  if (!items?.length) return null;

  return (
    <div>
      <div className="mb-1 text-[11px] font-bold text-slate-700">{title}</div>
      <div className="flex flex-wrap gap-1.5">
        {items.map((item, index) => {
          const content = (
            <>
              <span className="text-xs font-bold text-slate-800 font-japanese">{item.text}</span>
              {item.reading && <span className="text-[9px] text-slate-400">{item.reading}</span>}
              {item.note && <span className="text-[9px] text-slate-500">{item.note}</span>}
            </>
          );

          return spoken ? (
            <button
              key={`${item.text}-${index}`}
              type="button"
              onClick={(event) => play(event, item.reading ?? item.text)}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-left transition hover:border-indigo-200 hover:bg-indigo-50"
              aria-label={`${item.text} 발음 듣기`}
            >
              {content}
              <Volume2 className="h-3 w-3 text-indigo-500" />
            </button>
          ) : (
            <span key={`${item.text}-${index}`} className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2 py-1.5">
              {content}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function WordUsageInfo({ usage }: WordUsageInfoProps) {
  if (!usage) return null;

  const hasContent = Boolean(
    usage.conjugations?.length ||
      usage.particles?.length ||
      usage.expressions?.length ||
      usage.situations?.length,
  );
  if (!hasContent) return null;

  return (
    <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50/80 p-3 text-left" onClick={(event) => event.stopPropagation()}>
      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">단어 활용 정보</div>

      {Boolean(usage.conjugations?.length) && (
        <div>
          <div className="mb-1 text-[11px] font-bold text-slate-700">동사 활용형</div>
          <div className="flex flex-wrap gap-1.5">
            {usage.conjugations?.map((form) => (
              <button
                key={`${form.label}-${form.text}`}
                type="button"
                onClick={(event) => play(event, form.reading ?? form.text)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-left transition hover:border-indigo-200 hover:bg-indigo-50"
                aria-label={`${form.label} ${form.text} 발음 듣기`}
              >
                <span className="text-[10px] text-slate-400">{form.label}</span>
                <span className="text-xs font-bold text-slate-800 font-japanese">{form.text}</span>
                {form.reading && <span className="text-[9px] text-slate-400">{form.reading}</span>}
                <Volume2 className="h-3 w-3 text-indigo-500" />
              </button>
            ))}
          </div>
        </div>
      )}

      <UsageList title="함께 쓰는 조사" items={usage.particles} />
      <UsageList title="자주 쓰는 표현" items={usage.expressions} spoken />

      {Boolean(usage.situations?.length) && (
        <div className="space-y-2">
          <div className="text-[11px] font-bold text-slate-700">상황별 예문</div>
          {usage.situations?.map((situation) => (
            <div key={situation.label} className="rounded-xl border border-slate-200 bg-white p-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[10px] font-bold text-indigo-600">{situation.label}</div>
                  <div className="mt-1 text-xs font-bold text-slate-800 font-japanese">
                    <FuriganaText segments={situation.example.segments} />
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-500">{situation.example.translation}</p>
                </div>
                <button
                  type="button"
                  onClick={(event) => play(event, segmentsToKana(situation.example.segments))}
                  className="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-indigo-600 transition hover:bg-indigo-50"
                  aria-label={`${situation.label} 예문 듣기`}
                  title="상황별 예문 듣기"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
