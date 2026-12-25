import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Heart, Users, X, ChevronRight } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { renderRichText } from './HoverImageLink';
import ModalDialog, { closeLabel } from './ModalDialog';

// FB SDK Player with startTime/endTime control (must be outside Mentors component)
function FbVideoPlayerMentor({ url, startTime, endTime, isVertical }: { url: string, startTime?: number, endTime?: number, isVertical?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const cleanup = () => {
      if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null; }
    };
    let handleReady: ((msg: any) => void) | null = null;
    const setupPlayer = (FB: any) => {
      handleReady = (msg: any) => {
        if (msg.type !== 'video') return;
        const player = msg.instance;
        if (startTime !== undefined) player.seek(startTime);
        player.play();
        if (endTime !== undefined) {
          intervalRef.current = setInterval(() => {
            try {
              if (player.getCurrentPosition() >= endTime) { player.pause(); cleanup(); }
            } catch { cleanup(); }
          }, 500);
        }
      };
      FB.Event.subscribe('xfbml.ready', handleReady);
      if (containerRef.current) FB.XFBML.parse(containerRef.current);
    };
    if ((window as any).FB) {
      setupPlayer((window as any).FB);
    } else {
      const prevInit = (window as any).fbAsyncInit;
      (window as any).fbAsyncInit = () => {
        if (prevInit) prevInit();
        const FB = (window as any).FB;
        FB.init({ xfbml: false, version: 'v22.0' });
        setupPlayer(FB);
      };
      if (!document.getElementById('fb-sdk-script')) {
        const script = document.createElement('script');
        script.id = 'fb-sdk-script';
        script.src = 'https://connect.facebook.net/en_US/sdk.js';
        script.async = true; script.defer = true;
        document.body.appendChild(script);
      }
    }
    return () => {
      cleanup();
      if (handleReady && (window as any).FB) {
        try { (window as any).FB.Event.unsubscribe('xfbml.ready', handleReady); } catch {}
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 flex justify-center items-center bg-black">
      <div
        className="fb-video"
        data-href={url}
        data-width={isVertical ? '316' : '560'}
        data-allowfullscreen="true"
        data-autoplay="false"
        data-show-text="false"
      />
    </div>
  );
}

const Mentors = () => {
  const { t, lang } = useTranslation();
  const playerTitle = lang === 'en' ? 'Video player' : lang === 'ja' ? '動画プレーヤー' : '影片播放器';
  const mentorsData = (t as any).mentors;
  const navigate = useNavigate();

  // 打開的導師記在網址路徑 (/mentors/<清單索引>)，不只放在 state：
  // 1. 手機上點出去看 IG/FB 原文時，有些瀏覽器（LINE、FB 內建瀏覽器等）會無視
  //    target="_blank" 在同一頁開啟，按上一頁回來就會回到這位導師的視窗，而不是清單。
  // 2. 每位導師有自己的網址，build 時也會產生對應的靜態頁（scripts/prerender-routes.mjs），
  //    og:url 就是這個網址。若用 ?mentor= 查詢參數，靜態主機會回傳 /mentors 的頁面，
  //    FB 等平台照 og:url 把分享卡片連回 /mentors，別人點進來就看不到這位導師。
  // zh/en/ja 的導師清單順序相同，所以索引不受語言影響。
  const { mentorIdx } = useParams();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const selectedMentor = mentorIdx && /^\d+$/.test(mentorIdx) ? mentorsData.list[Number(mentorIdx)] ?? null : null;

  // 舊的 ?mentor=3 連結（已經分享出去的）→ 換成 /mentors/3
  const legacyParam = searchParams.get('mentor');
  useEffect(() => {
    if (!legacyParam || !/^\d+$/.test(legacyParam)) return;
    const p = new URLSearchParams(searchParams);
    p.delete('mentor');
    const rest = p.toString();
    navigate({ pathname: `/mentors/${legacyParam}`, search: rest ? `?${rest}` : '', hash: location.hash }, { replace: true });
  }, [legacyParam]);

  const openedHere = useRef(false);
  const openMentor = (idx: number) => {
    openedHere.current = true;
    navigate({ pathname: `/mentors/${idx}`, search: location.search });
  };
  const closeMentor = () => {
    if (openedHere.current) {
      // 在這頁點開的：退回上一筆紀錄，不留多餘的歷史紀錄
      openedHere.current = false;
      navigate(-1);
    } else {
      // 直接用導師網址進來的（分享連結、從 IG 按上一頁）：換成清單頁，免得退出本站
      navigate({ pathname: '/mentors', search: location.search }, { replace: true });
    }
  };
  const [activeVideo, setActiveVideo] = useState<{type: 'youtube' | 'facebook', url: string, videoId?: string, embedUrl?: string, isVertical?: boolean, startTime?: number, endTime?: number} | null>(null);

  const handleVideoClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const aTag = target.closest('a');
    if (aTag && aTag.href) {
      const url = aTag.href;
      if (url.includes('youtube.com/watch') || url.includes('youtu.be/') || url.includes('youtube.com/embed/')) {
        e.preventDefault();
        let videoId = '';
        let embedUrl = '';
        try {
          if (url.includes('youtube.com/embed/')) {
            const urlObj = new URL(url);
            videoId = urlObj.pathname.split('/').pop() || '';
            urlObj.searchParams.set('autoplay', '1');
            embedUrl = urlObj.toString();
          } else if (url.includes('youtube.com/watch')) {
            const urlObj = new URL(url);
            videoId = urlObj.searchParams.get('v') || '';
            const t = urlObj.searchParams.get('t');
            const start = urlObj.searchParams.get('start') || t;
            const end = urlObj.searchParams.get('end');
            embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1${start ? `&start=${parseInt(start as string)}` : ''}${end ? `&end=${parseInt(end)}` : ''}`;
          } else {
            videoId = url.split('youtu.be/')[1].split('?')[0];
            const urlObj = new URL(url);
            const t = urlObj.searchParams.get('t');
            const start = urlObj.searchParams.get('start') || t;
            const end = urlObj.searchParams.get('end');
            embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1${start ? `&start=${parseInt(start as string)}` : ''}${end ? `&end=${parseInt(end)}` : ''}`;
          }
        } catch (err) {}
        if (videoId) {
          setActiveVideo({ type: 'youtube', url, videoId, embedUrl });
        }
      } else if (url.includes('facebook.com') && (url.includes('/videos/') || url.includes('/share/v/') || url.includes('/reel/'))) {
        e.preventDefault();
        // FB Reels 是直式影片，跟影片頁一樣用 9:16 的播放框
        const isVertical = aTag.dataset.vertical === 'true' || url.includes('/reel/');
        const startTime = aTag.dataset.fbStart ? parseInt(aTag.dataset.fbStart) : undefined;
        const endTime = aTag.dataset.fbEnd ? parseInt(aTag.dataset.fbEnd) : undefined;
        setActiveVideo({ type: 'facebook', url, isVertical, startTime, endTime });
      }
    }
  };

  if (!mentorsData) return null;

  const renderContentWithHoverImage = (content: string) =>
    renderRichText(content, (t as any).hero?.photoSource || '照片來源：Ponpon的fb粉絲專頁');

  return (
    <section className="py-12 md:py-32 bg-dark-lighter relative min-h-[calc(100vh-80px)]">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-left mb-16">
            <Users className="w-8 h-8 text-gold mb-6 opacity-80" />
            <h1 className="text-3xl md:text-4xl font-serif mb-6">{mentorsData.title}</h1>
            <p className="text-gray-400 font-light max-w-2xl leading-relaxed" dangerouslySetInnerHTML={{ __html: mentorsData.description }}></p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mentorsData.list.map((mentor: any, idx: number) => (
              <motion.button
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                type="button"
                onClick={() => openMentor(idx)}
                className="bg-dark/50 border border-white/5 p-6 md:p-8 rounded-2xl cursor-pointer hover:bg-white/5 hover:border-gold/30 transition-all duration-300 group flex flex-col h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                    <Heart className="w-4 h-4 text-gold group-hover:scale-110 transition-transform" />
                  </div>
                  <div>
                    <h3 className="text-xl font-serif text-white group-hover:text-gold transition-colors">{mentor.name}</h3>
                    <p className="text-xs text-gold-light tracking-widest uppercase mt-1">{mentor.role}</p>
                  </div>
                </div>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed font-light flex-grow">
                  {mentor.shortDesc}
                </p>
                <div className="mt-6 flex items-center text-gold/70 text-sm font-medium group-hover:text-gold transition-colors">
                  {lang === 'en' ? 'Read more' : lang === 'ja' ? '続きを読む' : '閱讀更多'} <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedMentor && (
          <ModalDialog label={selectedMentor.name} onClose={closeMentor} className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMentor}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
            ></motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-3xl max-h-[85vh] bg-[#1a1a1a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-6 md:p-8 border-b border-white/5 flex justify-between items-start bg-black/20 shrink-0">
                <div>
                  <h3 className="text-2xl md:text-3xl font-serif text-gold mb-2">{selectedMentor.name}</h3>
                  <p className="text-sm tracking-widest text-gray-400 uppercase">{selectedMentor.role}</p>
                </div>
                <button
                  aria-label={closeLabel(lang)}
                  onClick={closeMentor}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 md:p-8 overflow-y-auto custom-scrollbar" onClick={handleVideoClick}>
                {/* 和 Ponpon 的合照，只在點進來的介紹裡顯示，外層卡片不放。
                    資料欄位：photo（必填）、photoWidth / photoHeight（不是正方形時填）、
                    photoLink（FB 原圖網址；有填才會變成可點的連結並顯示照片來源） */}
                {selectedMentor.photo && (() => {
                  const w = selectedMentor.photoWidth || 800;
                  const h = selectedMentor.photoHeight || 800;
                  // 直式窄一點、橫式寬一點，免得照片把視窗佔滿或太小
                  const frame = h > w ? 'max-w-xs sm:max-w-sm' : w > h ? 'max-w-md sm:max-w-xl' : 'max-w-sm sm:max-w-md';
                  const img = (
                    <img
                      src={selectedMentor.photo}
                      alt={`${selectedMentor.name} & Ponpon`}
                      width={w}
                      height={h}
                      className="w-full h-auto block"
                    />
                  );
                  return (
                    <figure className={`mb-10 mx-auto ${frame}`}>
                      {selectedMentor.photoLink ? (
                        <a
                          href={selectedMentor.photoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block rounded-2xl overflow-hidden border border-white/10 hover:border-gold/40 transition-colors"
                        >
                          {img}
                        </a>
                      ) : (
                        <div className="rounded-2xl overflow-hidden border border-white/10">{img}</div>
                      )}
                      {selectedMentor.photoLink && (
                        <figcaption className="mt-2 text-center text-xs text-gray-500">
                          {(t as any).hero?.photoSource || '照片來源：Ponpon的fb粉絲專頁'}
                        </figcaption>
                      )}
                    </figure>
                  );
                })()}
                {selectedMentor.intro && (
                  <div className="mb-12 bg-dark-lighter/50 border border-gold/20 rounded-2xl p-6 md:p-8 relative overflow-hidden group shadow-lg">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-bl-full -mr-8 -mt-8 pointer-events-none transition-transform group-hover:scale-110 duration-700"></div>
                    <div className="relative z-10">
                      <h4 className="text-gold font-serif text-xl mb-4 flex items-center gap-2">
                        {lang === 'en' ? `About ${selectedMentor.name}` : lang === 'ja' ? `${selectedMentor.name}について` : `關於 ${selectedMentor.name}`}
                      </h4>
                      <p className="text-gray-300 font-light leading-relaxed mb-6">
                        {renderContentWithHoverImage(selectedMentor.intro.bio)}
                      </p>
                      {selectedMentor.intro.classicSongs && (
                        <div>
                          <h5 className="text-xs font-mono text-gold-light tracking-widest uppercase mb-3 flex items-center gap-2">
                            <span className="w-4 h-px bg-gold/50"></span> {selectedMentor.intro.songListLabel || (lang === 'en' ? 'Essential Listening' : lang === 'ja' ? '必聴曲' : '經典必聽')} <span className="w-4 h-px bg-gold/50"></span>
                          </h5>
                          <div className="flex flex-col gap-2.5">
                            {selectedMentor.intro.classicSongs.map((song: any, idx: number) => (
                              <a
                                key={idx}
                                href={song.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 text-sm text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 px-4 py-2.5 rounded-xl border border-white/5 hover:border-gold/40 transition-all duration-300 w-fit group/song"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-youtube text-red-500 group-hover/song:scale-110 transition-transform"><path d="M2.5 7.1c.1-1.4 1.2-2.5 2.6-2.6 3.1-.2 9.7-.2 12.8 0 1.4.1 2.5 1.2 2.6 2.6.2 3.1.2 9.7 0 12.8-.1 1.4-1.2 2.5-2.6 2.6-3.1.2-9.7.2-12.8 0-1.4-.1-2.5-1.2-2.6-2.6-.2-3.1-.2-9.7 0-12.8z" /><polygon points="10 15 15 12 10 9 10 15" /></svg>
                                {song.name}
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
                  {selectedMentor.detailedStory.map((story: any, idx: number) => (
                    <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-[#1a1a1a] bg-dark shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-xl z-10">
                        <div className="w-2 h-2 rounded-full bg-gold"></div>
                      </div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white/5 border border-white/5 rounded-xl p-5 hover:border-gold/20 transition-colors relative z-20">
                        <h4 className="text-gold font-medium mb-3">{story.date}</h4>
                        <p className="text-gray-300 text-sm leading-relaxed font-light">
                          {renderContentWithHoverImage(story.content)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </ModalDialog>
        )}
      </AnimatePresence>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <ModalDialog label={playerTitle} onClose={() => setActiveVideo(null)} className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveVideo(null)}
              className="absolute inset-0 bg-dark/90 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className={`relative bg-black border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col ${activeVideo.isVertical ? 'w-[min(100%,400px,calc((100dvh_-_3rem)*9/16))] aspect-[9/16]' : 'w-full max-w-4xl'}`}
            >
              <div className="absolute top-0 right-0 z-20 p-4">
                <button
                  aria-label={closeLabel(lang)}
                  onClick={() => setActiveVideo(null)}
                  className="p-2 rounded-full bg-black/60 hover:bg-white/20 text-white backdrop-blur-md transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className={`relative w-full h-full bg-black ${!activeVideo.isVertical ? 'aspect-video' : ''}`}>
                {activeVideo.type === 'youtube' ? (
                  <iframe
                    title={playerTitle}
                    src={activeVideo.embedUrl || `https://www.youtube.com/embed/${activeVideo.videoId}?autoplay=1`}
                    className="absolute inset-0 w-full h-full border-0"
                    allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                ) : activeVideo.startTime !== undefined
                  ? <FbVideoPlayerMentor url={activeVideo.url} startTime={activeVideo.startTime} endTime={activeVideo.endTime} isVertical={activeVideo.isVertical} />
                  : (
                  <iframe
                    title={playerTitle}
                    src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(activeVideo.url)}&show_text=false&width=${activeVideo.isVertical ? 500 : 560}`}
                    className="absolute inset-0 w-full h-full border-0"
                    scrolling="no"
                    allowFullScreen={true}
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  ></iframe>
                )}
              </div>
            </motion.div>
          </ModalDialog>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Mentors;
