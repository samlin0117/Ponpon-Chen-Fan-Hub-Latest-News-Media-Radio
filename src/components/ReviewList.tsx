import type { FC } from 'react';
import { ArrowRight } from 'lucide-react';
import { reviews } from '../data/reviews';

const LABELS = {
  zh: { read: '閱讀原文', lang: (l: string) => `（${l}）` },
  en: { read: 'Read the article', lang: (l: string) => ` (${l})` },
  ja: { read: '記事を読む', lang: (l: string) => `（${l}）` },
};

export const ReviewList: FC<{ lang: 'zh' | 'en' | 'ja' }> = ({ lang }) => {
  const l = LABELS[lang];
  const rows = [...reviews].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {rows.map(r => (
        <article key={r.url} className="flex flex-col p-6 rounded-2xl border border-white/10 bg-dark/40 hover:border-gold/40 transition-colors">
          <p className="text-xs text-gray-400 mb-2">
            <span className="font-mono text-gold-light">{r.date}</span>
            <span className="ml-3">{r.source[lang]}</span>
          </p>
          <h3 className="text-xl font-serif text-white leading-snug mb-3">{r.name}</h3>
          <p className="text-gray-300 font-light leading-relaxed mb-6">{r.summary[lang]}</p>
          <a
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto self-start inline-flex items-center gap-2 text-sm text-gold hover:text-gold-light transition-colors"
          >
            <ArrowRight className="w-4 h-4 shrink-0" />
            <span>{l.read}{l.lang(r.articleLang[lang])}</span>
          </a>
        </article>
      ))}
    </div>
  );
};
