import { Globe } from 'lucide-react';

/**
 * 新聞標題在語系檔裡寫成「2026-10-06 標題 (原文：中文)」。
 * 這裡把日期、原文語言拆出來，讓標題只顯示標題；格式對不上時整串當標題，不會漏字。
 */
export function splitNewsTitle(raw: string): { date: string; title: string; original: string } {
  const [, date = '', title = raw, original = ''] =
    raw.match(/^(?:(\d{4}-\d{2}-\d{2})\s+)?(.*?)(?:\s*[(（]((?:原文|Original)\s*[:：][^)）]*)[)）])?$/s) ?? [];
  return { date, title, original };
}

/** 標題上方的小字：媒體名稱・日期・原文語言 */
export default function NewsMeta({ source, article }: { source: string; article: string }) {
  const { date, original } = splitNewsTitle(article);
  return (
    <div className="flex items-start mb-4">
      <Globe className="w-4 h-4 text-gold mr-2 shrink-0" />
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs font-mono">
        <span className="text-gold-light tracking-widest">{source}</span>
        {(date || original) && (
          <span className="flex gap-x-3 whitespace-nowrap text-gray-400">
            {date && <time dateTime={date}>{date}</time>}
            {original && <span>{original}</span>}
          </span>
        )}
      </div>
    </div>
  );
}
