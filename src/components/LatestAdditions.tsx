import type { FC } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';
import { newsArticles, newsText } from '../data/news';
import { videoList, type VideoInfo } from '../data/videos';
import { splitNewsTitle } from './NewsMeta';

interface Props {
  /** 影音專區分頁 id → 網址上的 ?tab= 名稱 */
  tabSlugs: Record<string, string>;
  onPlay: (video: VideoInfo) => void;
}

interface Card {
  label: string;
  title: string;
  date: string;
  image: string;
  imageTop?: boolean;
  /** 站內對應的完整列表 */
  moreTo: string;
  /** 有 video 就在站內播放；沒有就開 url（外部新聞） */
  video?: VideoInfo;
  url?: string;
}

const newest = (categories: VideoInfo['category'][]) =>
  videoList
    .filter((v) => categories.includes(v.category))
    .reduce<VideoInfo | undefined>((a, b) => (a && a.date >= b.date ? a : b), undefined);

/** 首頁「最新收錄」：每一類各取日期最新的一則，新增影片或新聞後會自動更新 */
const LatestAdditions: FC<Props> = ({ tabSlugs, onPlay }) => {
  const { t } = useTranslation();
  const text = (t as any).latest;

  const videoCard = (label: string, video: VideoInfo): Card => ({
    label,
    title: video.title,
    date: video.date,
    image: video.thumbnailUrl || `https://i.ytimg.com/vi/${video.embedUrl}/hqdefault.jpg`,
    moreTo: `/videos?tab=${tabSlugs[video.category]}`,
    video,
  });

  const latestVideo = newest(['p1', 'p2', 'p6', 'p7']);
  const latestInterview = newest(['p3']);
  const latestTribute = newest(['p8']);

  // 新聞清單本來就由新到舊，第一篇就是最新的
  const article = newsArticles[0];
  const articleText = newsText(t.news, article.id).article;
  const { date: articleDate, title: articleTitle } = splitNewsTitle(articleText);

  const pressCard: Card =
    latestInterview && latestInterview.date >= articleDate
      ? videoCard(text.press, latestInterview)
      : { label: text.press, title: articleTitle, date: articleDate, image: article.image, imageTop: article.imageTop, moreTo: '/news', url: article.url };

  const cards = [
    latestVideo && videoCard(text.video, latestVideo),
    pressCard,
    latestTribute && videoCard(text.tribute, latestTribute),
  ].filter((c): c is Card => !!c);

  return (
    <section className="relative py-16 md:py-24 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-serif text-center mb-10 md:mb-14">{text.title}</h2>
        <div className="grid md:grid-cols-3 gap-8 md:gap-6">
          {cards.map((card, i) => {
            const body = (
              <>
                <span className="relative block aspect-video overflow-hidden bg-black">
                  <img
                    loading="lazy"
                    src={card.image}
                    alt=""
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition duration-500 ${card.imageTop ? 'object-top' : ''}`}
                  />
                  {card.video && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-black/60 border border-gold/60 text-gold flex items-center justify-center group-hover:bg-gold group-hover:text-dark transition-colors">
                        <Play className="w-5 h-5 ml-0.5 fill-current" />
                      </span>
                    </span>
                  )}
                </span>
                <span className="block px-5 pt-5">
                  <span className="flex items-baseline justify-between gap-3 mb-3 text-xs">
                    <span className="text-gold tracking-widest">{card.label}</span>
                    <time dateTime={card.date} className="font-mono text-gray-400 shrink-0">{card.date}</time>
                  </span>
                  <span className="font-serif text-lg leading-snug line-clamp-3 group-hover:text-gold transition-colors">{card.title}</span>
                </span>
              </>
            );
            const { video } = card;
            const mainClass = 'group block w-full text-left cursor-pointer';
            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col border border-white/10 rounded-2xl bg-dark-lighter overflow-hidden hover:border-gold/50 transition-colors"
              >
                {!video ? (
                  <a href={card.url} target="_blank" rel="noopener noreferrer" className={mainClass}>{body}</a>
                ) : video.platform === 'youtube' ? (
                  <button type="button" onClick={() => onPlay(video)} className={mainClass}>{body}</button>
                ) : (
                  // 其他平台的播放器尺寸各不相同，直接帶到影音專區觀看
                  <Link to={card.moreTo} className={mainClass}>{body}</Link>
                )}
                <Link to={card.moreTo} className="mt-auto flex items-center gap-2 px-5 pt-4 pb-5 text-sm text-gray-400 hover:text-gold transition-colors">
                  {text.more}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LatestAdditions;
