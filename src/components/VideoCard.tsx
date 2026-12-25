import { VideoInfo } from '../data/videos';
import { Play, X, ExternalLink } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from '../hooks/useTranslation';
import ModalDialog, { closeLabel } from './ModalDialog';

// FB SDK Video Player：支援 startTime / endTime 片段播放
function FbVideoPlayer({ video, isFbVertical }: { video: VideoInfo; isFbVertical: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // 從 embedUrl 取出真正的 FB 影片 URL
  const fbHref = (() => {
    const match = video.embedUrl.match(/href=([^&]+)/);
    return match ? decodeURIComponent(match[1]) : '';
  })();

  useEffect(() => {
    const cleanup = () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };

    let handleReady: ((msg: any) => void) | null = null;

    const setupPlayer = (FB: any) => {
      handleReady = (msg: any) => {
        if (msg.type !== 'video') return;
        const player = msg.instance;

        // seek 到開始時間
        if (video.startTime !== undefined) {
          player.seek(video.startTime);
        }
        player.play();

        // polling 到 endTime 時暫停
        if (video.endTime !== undefined) {
          intervalRef.current = setInterval(() => {
            try {
              const pos = player.getCurrentPosition();
              if (pos >= video.endTime!) {
                player.pause();
                cleanup();
              }
            } catch {
              cleanup();
            }
          }, 500);
        }
      };

      FB.Event.subscribe('xfbml.ready', handleReady);
      if (containerRef.current) {
        FB.XFBML.parse(containerRef.current);
      }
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
        script.async = true;
        script.defer = true;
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
    <div ref={containerRef} className="flex justify-center items-center w-full h-full bg-black">
      <div
        className="fb-video"
        data-href={fbHref}
        data-width={isFbVertical ? '316' : '560'}
        data-allowfullscreen="true"
        data-autoplay="false"
        data-show-text="false"
      />
    </div>
  );
}

// TikTok 官方 iframe 播放器 (player/v1)。
// 之前用的是 blockquote + embed.js：桌機常常只剩黑畫面，手機則是自動靜音播放且無法解除靜音。
// 改成官方播放器後，由使用者自己按播放（autoplay=0），聲音才不會被瀏覽器擋掉。
function TikTokEmbed({ videoId, title }: { videoId: string; title: string }) {
  return (
    <div className="w-full h-full flex justify-center items-center">
      <iframe
        title={title}
        src={`https://www.tiktok.com/player/v1/${videoId}?autoplay=0&music_info=1&description=1&controls=1&volume_control=1&fullscreen_button=1`}
        className="h-full aspect-[9/16] max-w-full mx-auto"
        style={{ border: 'none' }}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );
}

export const PLATFORM_LABELS: Record<VideoInfo['platform'], string> = {
  youtube: 'YouTube',
  facebook: 'Facebook',
  instagram: 'Instagram',
  threads: 'Threads',
  tiktok: 'TikTok',
  douyin: '抖音',
  bilibili: 'Bilibili',
  pbs: 'PBS',
};

export default function VideoCard({ video }: { video: VideoInfo; key?: any }) {
  const { t, lang } = useTranslation();
  const localizedTitle = (t as any)?.videoTitles?.[video.id] || video.title;

  const [isModalOpen, setIsModalOpen] = useState(false);
  // 判斷是否為直向 FB 影片 (Reels 或特定 ID)
  const isFbVertical = video.platform === 'facebook' && (
    (video.embedUrl.includes('reel') && video.id !== 'v-music-corner' && video.id !== 'v-fb-5299252240089221') ||
    ['v-fb-cat821', 'v-fb-995751751518630', 'v-fb-1387294209248782', 'v-fb-1026651136577463'].includes(video.id)
  );

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isModalOpen]);

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <div className="flex flex-col items-center w-full group relative">
        <div className="mb-4 text-left w-full">

          <h3 className="text-lg font-serif text-gray-200 group-hover:text-gold transition-colors line-clamp-2">
            {localizedTitle}
          </h3>
          {/* 日期旁標出平台（YouTube、Threads、FB…），讓人點之前就知道會在哪裡播放 */}
          <p className="text-sm text-gray-400 mt-1 font-mono tracking-wide">
            {video.displayDate || video.date}
            <span className="ml-2 font-sans tracking-normal text-gold/80">· {PLATFORM_LABELS[video.platform]}</span>
          </p>
        </div>

        <button
          type="button"
          aria-label={localizedTitle}
          className="w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black relative flex justify-center items-center group-hover:border-gold/50 transition-colors duration-500 cursor-pointer aspect-video focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          onClick={() => {
            if (video.platform === 'instagram') {
              window.open(`https://www.instagram.com/p/${video.embedUrl}/`, '_blank', 'noopener,noreferrer');
            } else if (video.platform === 'threads') {
              window.open(video.embedUrl, '_blank', 'noopener,noreferrer');
            } else {
              setIsModalOpen(true);
            }
          }}
        >
          {(video.platform === 'youtube' || video.platform === 'pbs') && (
            <>
              {video.thumbnailUrl ? (
                <img loading="lazy"
                  src={video.thumbnailUrl}
                  alt={localizedTitle}
                  className={`absolute inset-0 w-full h-full opacity-70 group-hover:opacity-90 transition-opacity ${video.category === 'p2' ? 'object-contain bg-black' : 'object-cover'}`}
                />
              ) : (
                <img loading="lazy"
                  src={`https://img.youtube.com/vi/${video.embedUrl}/maxresdefault.jpg`}
                  onError={(e) => {
                    const target = e.currentTarget as HTMLImageElement;
                    if (!target.src.includes('hqdefault.jpg')) {
                      target.src = `https://img.youtube.com/vi/${video.embedUrl}/hqdefault.jpg`;
                    } else if (!target.src.includes('mqdefault.jpg')) {
                      target.src = `https://img.youtube.com/vi/${video.embedUrl}/mqdefault.jpg`;
                    } else if (!target.src.includes('0.jpg')) {
                      target.src = `https://img.youtube.com/vi/${video.embedUrl}/0.jpg`;
                    }
                  }}
                  alt={localizedTitle}
                  className={`absolute inset-0 w-full h-full opacity-70 group-hover:opacity-90 transition-opacity ${video.category === 'p2' ? 'object-contain bg-black' : 'object-cover'}`}
                />
              )}

              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/5 transition-colors z-10">
                <div className="z-20 w-16 h-16 rounded-full flex justify-center items-center shadow-2xl group-hover:scale-110 transition-transform duration-500 bg-red-600/90 shadow-red-600/30">
                  <Play className="w-8 h-8 text-white ml-1" fill="white" />
                </div>
              </div>
            </>
          )}

          {/* FB 影片有自訂封面時用自己的圖：FB 預覽會把直式封面硬拉成橫式（例如〈奇妙能力歌〉），
              這裡改成完整顯示封面（object-contain），兩側用同一張圖模糊後補滿 */}
          {video.platform === 'facebook' && video.thumbnailUrl && (
            <>
              <img loading="lazy"
                src={video.thumbnailUrl}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-60"
              />
              <img loading="lazy"
                src={video.thumbnailUrl}
                alt={localizedTitle}
                className="relative w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/5 transition-colors z-10">
                <div className="z-20 w-16 h-16 bg-blue-600/80 rounded-full flex justify-center items-center shadow-[0_0_20px_rgba(37,99,235,0.5)] group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 text-white ml-1" fill="white" />
                </div>
              </div>
            </>
          )}

          {video.platform === 'facebook' && !video.thumbnailUrl && (
            <div className="w-full h-full flex justify-center items-center overflow-hidden relative pointer-events-none bg-black">
              <iframe
                title={localizedTitle}
                tabIndex={-1}
                aria-hidden="true"
                src={video.embedUrl.replace(/width=\d+/, isFbVertical ? 'width=316' : 'width=350')}
                className={isFbVertical ? "h-full aspect-[9/16]" : "w-full h-full"}
                style={{ border: 'none', overflow: 'hidden' }}
                scrolling="no"
                frameBorder="0"
                allowFullScreen
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition-colors z-10">
                <div className="z-20 w-16 h-16 bg-blue-600/80 rounded-full flex justify-center items-center shadow-[0_0_20px_rgba(37,99,235,0.5)] group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 text-white ml-1" fill="white" />
                </div>
              </div>
            </div>
          )}

          {video.platform === 'instagram' && (
            <>
              <img loading="lazy"
                src={video.thumbnailUrl || ''}
                alt={localizedTitle}
                className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/5 transition-colors z-10">
                <div className="z-20 w-16 h-16 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] rounded-full flex justify-center items-center shadow-[0_0_20px_rgba(238,42,123,0.5)] group-hover:scale-110 transition-transform duration-500">
                  <Play className="w-8 h-8 text-white ml-1" fill="white" />
                </div>
              </div>
            </>
          )}

          {video.platform === 'threads' && (
            <>
              <img loading="lazy"
                src={video.thumbnailUrl || ''}
                alt={localizedTitle}
                className="absolute inset-0 w-full h-full object-contain bg-black opacity-70 group-hover:opacity-90 transition-opacity"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/5 transition-colors z-10">
                <div className="z-20 w-16 h-16 bg-black/80 rounded-full flex justify-center items-center shadow-[0_0_20px_rgba(0,0,0,0.5)] group-hover:scale-110 transition-transform duration-500">
                  <Play className="w-8 h-8 text-white ml-1" fill="white" />
                </div>
              </div>
            </>
          )}

          {video.platform === 'douyin' && (
            <>
              {video.thumbnailUrl ? (
                // object-top：抖音多為直式影片，卡片是橫的，置中裁切會剛好切在畫面中段。
                <img loading="lazy"
                  src={video.thumbnailUrl}
                  alt={localizedTitle}
                  className="absolute inset-0 w-full h-full object-cover object-top opacity-70 group-hover:opacity-90 transition-opacity"
                />
              ) : (
                <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-black via-[#FE2C55]/10 to-[#161823]" />
              )}
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/5 transition-colors z-10">
                <div className="z-20 w-16 h-16 bg-black rounded-full flex justify-center items-center shadow-2xl group-hover:scale-110 transition-transform duration-500 ring-2 ring-[#FE2C55]">
                  <Play className="w-8 h-8 text-white ml-1" fill="white" />
                </div>
              </div>
            </>
          )}

          {video.platform === 'bilibili' && (
            <>
              {video.thumbnailUrl ? (
                <img loading="lazy"
                  src={video.thumbnailUrl}
                  alt={localizedTitle}
                  className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity"
                />
              ) : (
                <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-black via-[#00AEEC]/15 to-[#FB7299]/15" />
              )}
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/5 transition-colors z-10">
                <div className="z-20 w-16 h-16 bg-[#00AEEC]/90 rounded-full flex justify-center items-center shadow-[0_0_20px_rgba(0,174,236,0.5)] group-hover:scale-110 transition-transform duration-500">
                  <Play className="w-8 h-8 text-white ml-1" fill="white" />
                </div>
              </div>
            </>
          )}

          {video.platform === 'tiktok' && (
            <>
              {video.thumbnailUrl ? (
                <img loading="lazy"
                  src={video.thumbnailUrl}
                  alt={localizedTitle}
                  className="absolute inset-0 w-full h-full object-cover object-top opacity-70 group-hover:opacity-90 transition-opacity"
                />
              ) : (
                <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-black via-[#25F4EE]/10 to-[#FE2C55]/10" />
              )}
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/5 transition-colors z-10">
                <div className="z-20 w-16 h-16 bg-black rounded-full flex justify-center items-center shadow-2xl group-hover:scale-110 transition-transform duration-500 ring-2 ring-[#25F4EE]">
                  <Play className="w-8 h-8 text-white ml-1" fill="white" />
                </div>
              </div>
            </>
          )}
        </button>
      </div>

      {isModalOpen && typeof document !== 'undefined' && createPortal(
        <ModalDialog label={localizedTitle} onClose={handleCloseModal} className="fixed inset-0 z-[9999] flex items-center justify-center p-0 md:p-12 bg-black/95 backdrop-blur-xl transition-opacity animate-in fade-in duration-300">
          {(() => {
            let link = video.originalUrl;
            if (!link) {
              if (video.platform === 'youtube') link = `https://www.youtube.com/watch?v=${video.embedUrl}${video.startTime ? `&t=${video.startTime}s` : ''}`;
              else if (video.platform === 'instagram') link = `https://www.instagram.com/p/${video.embedUrl}/`;
              else if (video.platform === 'threads') link = video.embedUrl;
              else if (video.platform === 'douyin') link = `https://www.douyin.com/video/${video.embedUrl}`;
              else if (video.platform === 'bilibili') link = `https://www.bilibili.com/video/${video.embedUrl}/`;
              else if (video.platform === 'facebook') {
                const fbMatch = video.embedUrl.match(/href=([^&]+)/);
                if (fbMatch) link = decodeURIComponent(fbMatch[1]);
              }
            }
            if (!link) return null;
            return (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-4 left-4 md:top-8 md:left-8 p-3 bg-white/5 hover:bg-gold/20 hover:text-gold rounded-full text-white/70 hover:text-white transition-all cursor-pointer z-[10000] focus:outline-none flex items-center gap-2 group backdrop-blur-md"
                aria-label={lang === 'en' ? 'Watch on the original site' : lang === 'ja' ? '元のサイトで見る' : '前往原網站觀看'}
                title={lang === 'en' ? 'Watch on the original site' : lang === 'ja' ? '元のサイトで見る' : '前往原網站觀看'}
              >
                <ExternalLink className="w-6 h-6 md:w-7 md:h-7" />
                <span className="hidden md:inline text-sm font-medium pr-2 whitespace-nowrap">{lang === 'en' ? 'Original site' : lang === 'ja' ? '元のサイトで見る' : '在原網站觀看'}</span>
              </a>
            );
          })()}
          <button
            onClick={handleCloseModal}
            className="absolute top-4 right-4 md:top-8 md:right-8 p-3 bg-white/5 hover:bg-gold/20 hover:text-gold rounded-full text-white/70 hover:text-white transition-all cursor-pointer z-[10000] focus-visible:outline-2 focus-visible:outline-gold"
            aria-label="Close modal"
          >
            <X className="w-6 h-6 md:w-8 md:h-8" />
          </button>

          <div className={`bg-black md:rounded-2xl shadow-[0_0_80px_rgba(212,175,55,0.15)] ring-1 ring-white/10 md:ring-gold/30 relative flex flex-col items-center justify-center animate-in zoom-in-95 duration-300 w-full md:w-[90vw] max-w-[1600px] ${(video.platform === 'youtube' || video.platform === 'pbs' || video.platform === 'bilibili' || (video.platform === 'facebook' && !isFbVertical))
              ? 'aspect-video h-auto overflow-hidden'
              : 'h-[90vh] md:h-[85vh] py-6 md:py-10 overflow-y-auto'
            }`}>
            {video.platform === 'youtube' && (
              <iframe
                className="w-full h-full aspect-video"
                src={`https://www.youtube.com/embed/${video.embedUrl}?autoplay=1&vq=hd1080&hd=1${video.startTime ? `&start=${video.startTime}` : ''}${video.endTime ? `&end=${video.endTime}` : ''}`}
                title={localizedTitle}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            )}
            {video.platform === 'pbs' && (
              <iframe
                className="w-full h-full aspect-video"
                src={`https://player.pbs.org/viralplayer/${video.embedUrl}/?autoplay=true${video.startTime ? `&start=${video.startTime}` : ''}${video.endTime ? `&end=${video.endTime}` : ''}`}
                title={localizedTitle}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            )}
            {video.platform === 'facebook' && (
              video.startTime !== undefined
                ? <FbVideoPlayer video={video} isFbVertical={isFbVertical} />
                : <iframe
                    title={localizedTitle}
                    src={`${video.embedUrl.replace(/width=\d+/, isFbVertical ? 'width=500' : 'width=550')}`}
                    // 橫式：FB 播放器最寬約 1024px 且內容貼齊上緣，用 16:9 的高度包住它，才會在視窗中垂直置中
                    className={isFbVertical ? "h-full aspect-[9/16] max-w-full mx-auto" : "w-full max-w-5xl aspect-video mx-auto"}
                    style={{ border: 'none', overflow: 'hidden' }}
                    scrolling="no"
                    frameBorder="0"
                    allowFullScreen
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  />
            )}
            {video.platform === 'instagram' && (
              <iframe
                title={localizedTitle}
                src={`https://www.instagram.com/p/${video.embedUrl}/embed`}
                className="w-full max-w-xl mx-auto"
                style={{ border: 'none', overflow: 'hidden', minHeight: '500px', height: '100%' }}
                scrolling="no"
                frameBorder="0"
                allowTransparency
              ></iframe>
            )}
            {video.platform === 'tiktok' && (
              <TikTokEmbed videoId={video.embedUrl} title={localizedTitle} />
            )}
            {video.platform === 'douyin' && (
              // 抖音官方播放器：純 iframe，不需要外部 script，也不必登入。
              // 播放器本身是直式的，橫式影片會自動加上黑邊置中。
              <iframe
                title={localizedTitle}
                src={`https://open.douyin.com/player/video?vid=${video.embedUrl}&autoplay=0`}
                className="w-full h-full"
                style={{ border: 'none' }}
                referrerPolicy="unsafe-url"
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
              ></iframe>
            )}
            {video.platform === 'bilibili' && (
              // Bilibili 官方外嵌播放器：embedUrl 是 BV 號，danmaku=0 預設關閉彈幕。
              // 手機（觸控裝置）上一般外嵌播放器會要求安裝 App，改用 Bilibili 的手機網頁播放器。
              <iframe
                className="w-full h-full aspect-video"
                src={window.matchMedia('(hover: none) and (pointer: coarse)').matches
                  ? `https://www.bilibili.com/blackboard/html5mobileplayer.html?bvid=${video.embedUrl}&danmaku=0&high_quality=1`
                  : `https://player.bilibili.com/player.html?isOutside=true&bvid=${video.embedUrl}&autoplay=0&high_quality=1&danmaku=0`}
                title={localizedTitle}
                style={{ border: 'none' }}
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
              ></iframe>
            )}
          </div>
          {video.platform === 'bilibili' && (
            // 手機上 Bilibili 外嵌播放器常常不能播（要求開 App 或黑畫面），
            // 而左上角「在原網站觀看」在手機只剩圖示，所以在播放器下方放一顆明顯的按鈕。
            <a
              href={video.originalUrl || `https://www.bilibili.com/video/${video.embedUrl}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="md:hidden absolute bottom-10 left-1/2 -translate-x-1/2 z-[10000] flex items-center gap-2 px-5 py-3 rounded-full bg-[#00AEEC] text-white text-sm font-medium whitespace-nowrap shadow-[0_0_20px_rgba(0,174,236,0.4)]"
            >
              <ExternalLink className="w-4 h-4" />
              {lang === 'en' ? "Can't play? Watch on Bilibili" : lang === 'ja' ? '再生できない場合は Bilibili で見る' : '無法播放？到 Bilibili 觀看'}
            </a>
          )}
        </ModalDialog>,
        document.body
      )}
    </>
  );
}
