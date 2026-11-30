import { RubySegment } from '@/types';

interface FuriganaTextProps {
  segments: RubySegment[];
  showFurigana?: boolean;
  className?: string;
  rubyClassName?: string;
}

/**
 * 일본어 텍스트와 후리가나(루비)를 렌더링하는 컴포넌트
 * showFurigana가 false이면 후리가나(읽는 법)를 투명 처리하여 단어 암기 테스트 모드 지원
 */
export default function FuriganaText({
  segments,
  showFurigana = true,
  className = '',
  rubyClassName = '',
}: FuriganaTextProps) {
  return (
    <span className={`inline-flex flex-wrap items-baseline gap-x-0.5 ${className}`}>
      {segments.map((seg, idx) => {
        if (!seg.furigana) {
          return <span key={idx}>{seg.kanji}</span>;
        }

        return (
          <ruby key={idx} className={`inline-flex flex-col items-center ${rubyClassName}`}>
            <rt
              className={`transition-opacity duration-150 text-indigo-500 mb-0.5 ${
                showFurigana ? 'opacity-100' : 'opacity-0 select-none'
              }`}
            >
              {seg.furigana}
            </rt>
            <span>{seg.kanji}</span>
          </ruby>
        );
      })}
    </span>
  );
}
