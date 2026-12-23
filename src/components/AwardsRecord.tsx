import type { FC } from 'react';
import { Medal, Star, Trophy } from 'lucide-react';
import { awards, type AwardStatus } from '../data/awards';

const LABELS = {
  zh: {
    heading: '從少年舞台，到國際爵士。',
    intro: '國中時，Ponpon 就在歌唱與演藝選拔中得獎；多年後，她帶著吉他與歌聲來到洛杉磯，成為 Gibson 的焦點藝術家。',
    date: '日期', award: '獎項', category: '類別', result: '結果', region: '地區',
    won: '得獎', nominated: '入圍', honor: '榮譽',
  },
  en: {
    heading: 'From teenage stages to international jazz.',
    intro: 'Ponpon earned honors in singing and performing competitions while still in junior high. Years later, she took her guitar and voice to Los Angeles and became a Gibson Spotlight Artist.',
    date: 'Date', award: 'Award', category: 'Category', result: 'Result', region: 'Region',
    won: 'Won', nominated: 'Nominated', honor: 'Honor',
  },
  ja: {
    heading: '少女時代のステージから、世界のジャズへ。',
    intro: '中学時代に歌唱と芸能のコンテストで受賞したPonpon。その後、ギターと歌声を携えてロサンゼルスへ渡り、Gibsonの注目アーティストに選ばれました。',
    date: '日付', award: '賞', category: '部門', result: '結果', region: '地域',
    won: '受賞', nominated: 'ノミネート', honor: '栄誉',
  },
};

const STATUS: Record<AwardStatus, { Icon: typeof Trophy; badge: string }> = {
  won: { Icon: Trophy, badge: 'bg-gold text-dark' },
  nominated: { Icon: Medal, badge: 'bg-gray-300 text-dark' },
  honor: { Icon: Star, badge: 'border border-gold/50 text-gold-light' },
};

const COLS = 'md:grid md:grid-cols-[5rem_minmax(0,1fr)_8.5rem_10.5rem_3.5rem] md:gap-5 md:items-center';

export const AwardsRecord: FC<{ lang: 'zh' | 'en' | 'ja' }> = ({ lang }) => {
  const l = LABELS[lang];
  const rows = [...awards].sort((a, b) => b.date.localeCompare(a.date));
  // 只列出有紀錄的項目，不顯示 0
  const counts = (['won', 'nominated', 'honor'] as const)
    .map(status => ({ status, n: awards.filter(a => a.status === status).length }))
    .filter(({ n }) => n > 0);

  return (
    <div className="max-w-4xl mx-auto relative z-10">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-serif text-gold-light mb-4">{l.heading}</h2>
        <p className="text-gray-400 font-light leading-relaxed max-w-2xl mx-auto">{l.intro}</p>
        <div className="flex justify-center gap-10 mt-8">
          {counts.map(({ status, n }) => (
            <div key={status}>
              <div className="text-3xl font-serif text-white">{n}</div>
              <div className="text-sm text-gray-400 mt-1">{l[status]}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="md:border md:border-white/10 md:rounded-2xl md:bg-dark-lighter/50 md:overflow-hidden">
        <div aria-hidden="true" className={`hidden ${COLS} px-6 py-4 border-b border-gold/30 text-sm text-gold-light`}>
          <span>{l.date}</span><span>{l.award}</span><span>{l.category}</span><span>{l.result}</span><span>{l.region}</span>
        </div>
        <ul className="space-y-4 md:space-y-0 md:divide-y md:divide-white/5">
          {rows.map(a => {
            const { Icon, badge } = STATUS[a.status];
            return (
              <li key={a.date + a.name.en} className={`${COLS} p-6 border border-white/10 rounded-2xl bg-dark-lighter/50 md:border-x-0 md:border-b-0 md:rounded-none md:bg-transparent`}>
                <span className="font-mono text-sm text-gold-light">{a.date.replace('-', '.')}</span>
                <div className="mt-2 md:mt-0">
                  <h3 className="font-serif text-xl text-white leading-snug">{a.name[lang]}</h3>
                  {a.work && <p className="text-sm text-gold-light mt-1">{a.work}</p>}
                  {a.note && <p className="text-sm text-gray-400 font-light leading-relaxed mt-1">{a.note[lang]}</p>}
                </div>
                <span className="inline-block mt-3 mr-3 md:m-0 text-sm text-gray-300">{a.category[lang]}</span>
                <span className="block mt-3 md:mt-0">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${badge}`}>
                    <Icon className="w-3.5 h-3.5 shrink-0" />{l[a.status]}
                  </span>
                  <span className="ml-2 md:ml-0 md:block md:mt-1.5 text-sm text-white">{a.result[lang]}</span>
                </span>
                <span className="block mt-3 md:mt-0 text-sm text-gray-400">{a.region[lang]}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
