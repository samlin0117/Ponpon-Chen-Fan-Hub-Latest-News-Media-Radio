export type Platform = 'youtube' | 'facebook' | 'instagram' | 'threads' | 'pbs' | 'tiktok' | 'douyin' | 'bilibili';

export interface VideoInfo {
  id: string;
  platform: Platform;
  category: 'p1' | 'p2' | 'p3' | 'p5' | 'p6' | 'p7' | 'p8';
  title: string;
  date: string;
  displayDate?: string;
  embedUrl: string;
  thumbnailUrl?: string;
  isFeatured: boolean;
  eventGroup?: string;
  /** 同一個 eventGroup 合輯內的順序（例如演出曲序），數字小的在前；沒寫的排在後面，照上傳者與歌名排 */
  groupOrder?: number;
  startTime?: number;
  endTime?: number;
  originalUrl?: string;
  /** 網友創意致敬 (p8) 用來依歌曲篩選；同一首歌的翻奏、採譜要寫成一模一樣的歌名 */
  song?: string;
  /** 暫時不在網站上顯示（例如巡演期間先不公開），資料保留，拿掉這個欄位就會恢復 */
  hidden?: boolean;
}

const allVideos: VideoInfo[] = [
  {
    "id": "v-Hqm2rPEhOhI",
    "platform": "youtube",
    "category": "p8",
    "song": "World News Polka",
    "title": "Ponpon Chen - \"World News Polka\" Bass Cover + TABS @MoiMusi",
    "date": "2026-12-19",
    "embedUrl": "Hqm2rPEhOhI",
    "thumbnailUrl": "https://i.ytimg.com/vi/Hqm2rPEhOhI/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=Hqm2rPEhOhI"
  },
  {
    "id": "v-gNu6h7dOEJU",
    "platform": "youtube",
    "category": "p8",
    "song": "Billie's Bounce",
    "title": "Ponpon Chen - \"Billie's Bounce\" Guitar Solo Transcription + TAB @Anthony Brennan",
    "date": "2026-12-17",
    "embedUrl": "gNu6h7dOEJU",
    "thumbnailUrl": "https://i.ytimg.com/vi/gNu6h7dOEJU/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=gNu6h7dOEJU"
  },
  {
    "id": "v-H9GTS32gW9g",
    "platform": "youtube",
    "category": "p8",
    "song": "But Not For Me",
    "title": "Ponpon Chen - But Not For Me (Scat Solo \"Mouth Guitar\" Cover / 스캣 솔로 입기타 커버) @Doyun Bang",
    "date": "2026-10-02",
    "embedUrl": "H9GTS32gW9g",
    "thumbnailUrl": "https://i.ytimg.com/vi/H9GTS32gW9g/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=H9GTS32gW9g"
  },
  {
    "id": "v-VlLUZj4o_7Y",
    "platform": "youtube",
    "category": "p8",
    "song": "But Not For Me",
    "title": "Ponpon Chen - But Not For Me (95 歲爵士鼓手鼓刷伴奏 / Brush Drums Play-Along by a 95-Year-Old Jazz Drummer) @Murray Green",
    "date": "2026-11-19",
    "embedUrl": "VlLUZj4o_7Y",
    "thumbnailUrl": "https://i.ytimg.com/vi/VlLUZj4o_7Y/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=VlLUZj4o_7Y"
  },
  {
    "id": "v-Mywmi_c1R9Q",
    "platform": "youtube",
    "category": "p2",
    "title": "Ponpon’s Guitar Solo on “獨上C樓” (Shorts)",
    "date": "2026-11-15",
    "embedUrl": "Mywmi_c1R9Q",
    "thumbnailUrl": "https://i.ytimg.com/vi/Mywmi_c1R9Q/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/shorts/Mywmi_c1R9Q"
  },
  {
    "id": "v-NMD7UT4hzf4",
    "platform": "youtube",
    "category": "p1",
    "title": "Ponpon 陳芃瑄 x YELLOW 黃宣｜獨上C樓・Once in a Blue Moon (Live in Taipei)",
    "date": "2026-11-14",
    "embedUrl": "NMD7UT4hzf4",
    "thumbnailUrl": "https://i.ytimg.com/vi/NMD7UT4hzf4/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=NMD7UT4hzf4"
  },
  {
    "id": "v-CDmvxDAB8nA",
    "platform": "youtube",
    "category": "p2",
    "title": "Ponpon × YELLOW —— 獨上C樓 • Once in a Blue Moon (Live in Taipei) coming soon… (Shorts)",
    "date": "2026-11-13",
    "embedUrl": "CDmvxDAB8nA",
    "thumbnailUrl": "https://i.ytimg.com/vi/CDmvxDAB8nA/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/shorts/CDmvxDAB8nA"
  },
  {
    "id": "v-8HeuE9I0JFQ",
    "platform": "youtube",
    "category": "p1",
    "title": "Ponpon｜Come Fly With Me (Live in Taipei)",
    "date": "2026-11-08",
    "embedUrl": "8HeuE9I0JFQ",
    "thumbnailUrl": "https://i.ytimg.com/vi/8HeuE9I0JFQ/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=8HeuE9I0JFQ"
  },
  {
    "id": "v-Zi_9KKCTmKY",
    "platform": "youtube",
    "category": "p1",
    "title": "Ponpon Quintet｜2026 臺北爵士音樂節 完整演出 Full Concert (video by 阿興)",
    "date": "2026-10-10",
    "embedUrl": "Zi_9KKCTmKY",
    "thumbnailUrl": "https://i.ytimg.com/vi/Zi_9KKCTmKY/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=Zi_9KKCTmKY"
  },
  {
    "id": "v-btu_t-ghn0M",
    "platform": "youtube",
    "category": "p1",
    "title": "Ponpon Quintet｜2026 臺北爵士音樂節 安可曲 Encore: How High The Moon (video by 阿興)",
    "date": "2026-10-10",
    "embedUrl": "btu_t-ghn0M",
    "thumbnailUrl": "https://i.ytimg.com/vi/btu_t-ghn0M/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=btu_t-ghn0M"
  },
  {
    "id": "v-dy-7582153248744721701",
    "platform": "douyin",
    "category": "p8",
    "song": "How High The Moon",
    "title": "How High The Moon - Scat 薩克斯風翻奏（爵士扒譜第二彈）@Decaf",
    "date": "2025-12-10",
    "embedUrl": "7582153248744721701",
    "thumbnailUrl": "/douyin-how-high-the-moon-sax.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.douyin.com/video/7582153248744721701"
  },
  {
    "id": "v-dy-7579565083682250085",
    "platform": "douyin",
    "category": "p8",
    "song": "But Not For Me",
    "title": "But Not For Me - Scat 薩克斯風翻奏 @Decaf",
    "date": "2025-12-03",
    "embedUrl": "7579565083682250085",
    "thumbnailUrl": "/douyin-but-not-for-me-sax.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.douyin.com/video/7579565083682250085"
  },
  {
    "id": "v-Pn5vo_CG1Tw",
    "platform": "youtube",
    "category": "p1",
    "title": "Ponpon Chen 陳芃瑄 - Yardbird Suite (錄音室二重奏單曲 / Studio Duo Single)",
    "date": "2026-08-16",
    "embedUrl": "Pn5vo_CG1Tw",
    "thumbnailUrl": "https://i.ytimg.com/vi/Pn5vo_CG1Tw/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=Pn5vo_CG1Tw&list=OLAK5uy_kfzE2S5pH0ooDXqbo1BFRSHo2gJJMxS14"
  },
  {
    "id": "v-gUXx6-WK-V0",
    "platform": "youtube",
    "category": "p1",
    "title": "Frank Vignola's Guitar Night with Ponpon Chen and James Chirillo Aug. 12 2026",
    "date": "2026-08-12",
    "embedUrl": "gUXx6-WK-V0",
    "thumbnailUrl": "https://i.ytimg.com/vi/gUXx6-WK-V0/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-j7H8iMQSbFQ",
    "platform": "youtube",
    "category": "p2",
    "title": "Ponpon｜Come Fly With Me (Live in Taipei) (Shorts)",
    "date": "2026-11-08",
    "embedUrl": "j7H8iMQSbFQ",
    "thumbnailUrl": "https://i.ytimg.com/vi/j7H8iMQSbFQ/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/shorts/j7H8iMQSbFQ"
  },
  {
    "id": "v-X6QlNOWjQeg",
    "platform": "youtube",
    "category": "p2",
    "title": "Ponpon introduces the Gibson Custom 1957 L-5 CES Reissue (Gibson TV)",
    "date": "2026-10-16",
    "embedUrl": "X6QlNOWjQeg",
    "thumbnailUrl": "https://i.ytimg.com/vi/X6QlNOWjQeg/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/shorts/X6QlNOWjQeg"
  },
  {
    "id": "v-WMZ94n5T1WQ",
    "platform": "youtube",
    "category": "p2",
    "title": "Ponpon Chen｜Happy Birthday to You 吉他彈唱 @2026 臺北爵士音樂節記者會 (@funlife2u)",
    "date": "2026-10-06",
    "embedUrl": "WMZ94n5T1WQ",
    "thumbnailUrl": "https://i.ytimg.com/vi/WMZ94n5T1WQ/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/shorts/WMZ94n5T1WQ"
  },
  {
    "id": "v-YF45zI5wSJ8",
    "platform": "youtube",
    "category": "p2",
    "title": "\"Skylark\" —— Ponpon",
    "date": "2026-09-13",
    "embedUrl": "YF45zI5wSJ8",
    "thumbnailUrl": "https://i.ytimg.com/vi/YF45zI5wSJ8/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-WyWI5oTo5Qo",
    "platform": "youtube",
    "category": "p2",
    "title": "\"Autumn Leaves\" —— Ponpon",
    "date": "2026-09-07",
    "embedUrl": "WyWI5oTo5Qo",
    "thumbnailUrl": "https://i.ytimg.com/vi/WyWI5oTo5Qo/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-US8gXwg853s",
    "platform": "youtube",
    "category": "p2",
    "title": "Ponpon - \"How High The Moon\" ｜A little taste of my upcoming debut album.❤️‍🔥",
    "date": "2026-08-22",
    "embedUrl": "US8gXwg853s",
    "thumbnailUrl": "https://i.ytimg.com/vi/US8gXwg853s/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-fb-1387294209248782",
    "platform": "facebook",
    "category": "p1",
    "title": "Ponpon｜I Can't Give You Anything But Love (Live at Cicada Club)",
    "date": "2025-04-12",
    "embedUrl": "https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/reel/1387294209248782/&show_text=0&width=500",
    "isFeatured": false
  },
  {
    "id": "v-fb-1364553878201641",
    "platform": "facebook",
    "category": "p1",
    "title": "Ponpon｜It's Been a Long, Long Time (Live at Cicada Club)",
    "date": "2025-04-12",
    "embedUrl": "https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/reel/1364553878201641/&show_text=0&width=500",
    "isFeatured": false
  },
  {
    "id": "v-ig-CJ-39RJnPhQ",
    "platform": "instagram",
    "category": "p1",
    "title": "Ponpon｜Cellophane (Cover by Ponpon)",
    "date": "2021-01-14",
    "embedUrl": "CJ-39RJnPhQ",
    "thumbnailUrl": "/ig-cellophane.jpg",
    "isFeatured": false
  },
  {
    "id": "v-ig-CRwRLU1n5c4",
    "platform": "instagram",
    "category": "p1",
    "title": "Ponpon｜Someday (Cover by Ponpon)",
    "date": "2021-07-25",
    "embedUrl": "CRwRLU1n5c4",
    "thumbnailUrl": "/ig-someday.jpg",
    "isFeatured": false
  },
  {
    "id": "v-fb-995751751518630",
    "platform": "facebook",
    "category": "p1",
    "title": "Ponpon｜I’ll Close My Eyes (Live at The Barkley)",
    "date": "2023-11-22",
    "embedUrl": "https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=995751751518630&show_text=0&width=500",
    "isFeatured": false
  },
  {
    "id": "v-ig-C9g4xitu6qT",
    "platform": "instagram",
    "category": "p1",
    "title": "Ponpon｜Blue Skies (Live at Pacific GROOVE)",
    "date": "2024-07-16",
    "embedUrl": "C9g4xitu6qT",
    "thumbnailUrl": "/ig-blue-skies.jpg",
    "isFeatured": false
  },
  {
    "id": "v-ig-C18e6XCL0G8",
    "platform": "instagram",
    "category": "p1",
    "title": "Ponpon｜Billie’s Bounce / Charlie Parker (Live at The Barkley)",
    "date": "2024-01-10",
    "embedUrl": "C18e6XCL0G8",
    "thumbnailUrl": "/ig-billies-bounce.jpg",
    "isFeatured": false
  },
  {
    "id": "v-ig-COP_dlIgVCM",
    "platform": "instagram",
    "category": "p1",
    "title": "Ponpon｜找自己 (Live at OKIII Studio)",
    "date": "2021-04-25",
    "embedUrl": "COP_dlIgVCM",
    "thumbnailUrl": "/ig-find-myself.jpg",
    "isFeatured": false
  },
  {
    "id": "v-fb-1295790065336477",
    "platform": "facebook",
    "category": "p1",
    "title": "Ponpon｜If I Had You (Live in San Francisco)",
    "date": "2025-09-21",
    "embedUrl": "https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/reel/1295790065336477&show_text=0&width=500",
    "isFeatured": false
  },
  {
    "id": "v-fb-5299252240089221",
    "platform": "facebook",
    "category": "p1",
    "title": "Ponpon｜Just Friends (Live at Oldie Goodie)",
    "date": "2021-12-17",
    "embedUrl": "https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/reel/5299252240089221&show_text=0&width=500",
    "isFeatured": false
  },
  {
    "id": "v-PBjJmX-bf_0",
    "platform": "youtube",
    "category": "p1",
    "title": "陳綺貞 Cheer Chen -【台北某個地方 Somewhere, Taipei】 Cover by 陳芃瑄 Ponpon",
    "date": "2020-09-30",
    "embedUrl": "PBjJmX-bf_0",
    "thumbnailUrl": "https://i.ytimg.com/vi/PBjJmX-bf_0/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-fb-353832705569724",
    "platform": "facebook",
    "category": "p1",
    "title": "陳粒 · 奇妙能力歌/純字幕 【cover by-Ponpon陳芃瑄】",
    "date": "2019-08-07",
    "embedUrl": "https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/ponpon0405/videos/353832705569724/&show_text=0&width=500",
    "thumbnailUrl": "/fb-353832705569724.jpg",
    "isFeatured": false
  },
  {
    "id": "v-HCUE2cDCOqs",
    "platform": "youtube",
    "category": "p1",
    "title": "Ponpon｜Let It Snow & Sleigh Ride (Live)",
    "date": "2025-12-24",
    "embedUrl": "HCUE2cDCOqs",
    "thumbnailUrl": "https://i.ytimg.com/vi/HCUE2cDCOqs/maxresdefault.jpg",
    "isFeatured": true
  },
  {
    "id": "v-pbs-a8tyjp",
    "platform": "pbs",
    "category": "p1",
    "title": "Ponpon｜Let It Snow & Sleigh Ride (Live 官方高畫質版)",
    "date": "2025-12-24",
    "embedUrl": "3106497621",
    "thumbnailUrl": "https://i.ytimg.com/vi/HCUE2cDCOqs/maxresdefault.jpg",
    "isFeatured": true,
    "startTime": 4749,
    "endTime": 5097,
    "originalUrl": "https://www.pbs.org/video/66th-annual-la-county-holiday-celebration-a8tyjp/"
  },
  {
    "id": "v-1X0U_GupqPQ",
    "platform": "youtube",
    "category": "p1",
    "title": "Ponpon Chen 陳芃瑄 - The Moon Represents My Heart 月亮代表我的心(Live at Biscuits and Blues)",
    "date": "2025-09-20",
    "embedUrl": "1X0U_GupqPQ",
    "thumbnailUrl": "https://i.ytimg.com/vi/1X0U_GupqPQ/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-3L2s2zq0dM8",
    "platform": "youtube",
    "category": "p1",
    "title": "Shirley Diaz Tribute - \"Over The Rainbow\" Ponpon Chen",
    "date": "2025-07-15",
    "embedUrl": "3L2s2zq0dM8",
    "thumbnailUrl": "https://i.ytimg.com/vi/3L2s2zq0dM8/hqdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-1Fnnr4TOjVQ",
    "platform": "youtube",
    "category": "p1",
    "title": "Ponpon｜The World News Polka (ABC-TV Debut) 純享版",
    "date": "2025-05-09",
    "embedUrl": "1Fnnr4TOjVQ",
    "thumbnailUrl": "https://i.ytimg.com/vi/1Fnnr4TOjVQ/maxresdefault.jpg",
    "isFeatured": true
  },
  {
    "id": "v-5YdGLRsudOE",
    "platform": "youtube",
    "category": "p1",
    "title": "Sway...LIVE!",
    "date": "2025-05-04",
    "embedUrl": "5YdGLRsudOE",
    "thumbnailUrl": "https://i.ytimg.com/vi/5YdGLRsudOE/hqdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-PwxGVbZvWXI",
    "platform": "youtube",
    "category": "p1",
    "title": "Ponpon｜Them There Eyes (Live)",
    "date": "2025-04-12",
    "embedUrl": "PwxGVbZvWXI",
    "thumbnailUrl": "https://i.ytimg.com/vi/PwxGVbZvWXI/maxresdefault.jpg",
    "isFeatured": true
  },
  {
    "id": "v-fb-938722408121993",
    "platform": "facebook",
    "category": "p1",
    "title": "Ponpon Chen 陳芃瑄 - Reflection (Live at Disney Hotel)",
    "date": "2025-03-23",
    "embedUrl": "https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/reel/938722408121993&show_text=0&width=500",
    "isFeatured": false
  },
  {
    "id": "v-n28RVYQhuKg",
    "platform": "youtube",
    "category": "p1",
    "title": "CHEEK TO CHEEK (4), PonPon Chen live at PBDA  #swingdance  #Jitterbug #dance  #JoeNDancer",
    "date": "2025-03-22",
    "embedUrl": "n28RVYQhuKg",
    "thumbnailUrl": "https://i.ytimg.com/vi/n28RVYQhuKg/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-iHhSNW5aqp8",
    "platform": "youtube",
    "category": "p1",
    "title": "FLY ME TO THE MOON (6), PonPon Chen and her Quintet  #swingdance  #Jitterbug #dance  #JoeNDancer",
    "date": "2025-01-19",
    "embedUrl": "iHhSNW5aqp8",
    "thumbnailUrl": "https://i.ytimg.com/vi/iHhSNW5aqp8/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-ckiVCfDHduk",
    "platform": "youtube",
    "category": "p1",
    "title": "Fall in love with her voice, Feat Ponpon Chen, I'VE NEVER BEEN IN LOVE BEFORE (5)",
    "date": "2025-01-14",
    "embedUrl": "ckiVCfDHduk",
    "thumbnailUrl": "https://i.ytimg.com/vi/ckiVCfDHduk/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-TwpQd-D4Lf8",
    "platform": "youtube",
    "category": "p1",
    "title": "ROUTE 66 (1) by Ponpon Chen live at The Moose Lodge",
    "date": "2025-01-17",
    "embedUrl": "TwpQd-D4Lf8",
    "thumbnailUrl": "https://i.ytimg.com/vi/TwpQd-D4Lf8/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-KmhrMOit4dI",
    "platform": "youtube",
    "category": "p1",
    "title": "Ponpon｜But Not For Me (Live)",
    "date": "2025-01-02",
    "embedUrl": "KmhrMOit4dI",
    "thumbnailUrl": "https://i.ytimg.com/vi/KmhrMOit4dI/maxresdefault.jpg",
    "isFeatured": true
  },
  {
    "id": "v-fb-1104056930986826",
    "platform": "facebook",
    "category": "p1",
    "title": "Ponpon Chen 陳芃瑄 - It’s beginning to look a lot like Christmas (Live at Riverside)",
    "date": "2024-12-13",
    "embedUrl": "https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/reel/1104056930986826&show_text=0&width=500",
    "isFeatured": false
  },
  {
    "id": "v-fb-565723796377618",
    "platform": "facebook",
    "category": "p1",
    "title": "Ponpon Chen 陳芃瑄 - They can’t take that away from me (Live at Riverside)",
    "date": "2024-12-13",
    "embedUrl": "https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/reel/565723796377618&show_text=0&width=500",
    "isFeatured": false
  },
  {
    "id": "v-fb-492894840464111",
    "platform": "facebook",
    "category": "p1",
    "title": "Ponpon Chen 陳芃瑄 - Benny’s from heaven (Live at Riverside)",
    "date": "2024-12-13",
    "embedUrl": "https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/reel/492894840464111&show_text=0&width=500",
    "isFeatured": false
  },
  {
    "id": "v-fb-943741067777001",
    "platform": "facebook",
    "category": "p1",
    "title": "Ponpon Chen 陳芃瑄 - All of me (Live in LA)",
    "date": "2024-10-31",
    "embedUrl": "https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/reel/943741067777001&show_text=0&width=500",
    "isFeatured": false
  },
  {
    "id": "_BVm-hixXt4",
    "platform": "youtube",
    "category": "p1",
    "title": "Ponpon Chen \"How High The Moon\"",
    "date": "2024-08-15",
    "displayDate": "2024 Q3",
    "embedUrl": "_BVm-hixXt4",
    "thumbnailUrl": "https://i.ytimg.com/vi/_BVm-hixXt4/maxresdefault.jpg",
    "isFeatured": true
  },
  {
    "id": "v-hY3H5ob2wbE",
    "platform": "youtube",
    "category": "p1",
    "title": "Ponpon Chen 陳芃瑄 - 夢想騎士-唐吉訶德(2021希望城堡主題曲)Dream Knight – Don Quixote (2021 Castle of Hope Theme Song)",
    "date": "2021-03",
    "embedUrl": "hY3H5ob2wbE",
    "thumbnailUrl": "https://i.ytimg.com/vi/hY3H5ob2wbE/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-03_h4Pnn3jA",
    "platform": "youtube",
    "category": "p1",
    "title": "ALL OF ME (3) by Ponpon Chen live at The Barkley #JoeNDancer",
    "date": "2025-05-04",
    "embedUrl": "03_h4Pnn3jA",
    "thumbnailUrl": "https://i.ytimg.com/vi/03_h4Pnn3jA/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-WB2B_y2jbhQ",
    "platform": "youtube",
    "category": "p1",
    "title": "IF I HAD YOU (2) by Ponpon Chen live at The Barkley",
    "date": "2025-05-03",
    "embedUrl": "WB2B_y2jbhQ",
    "thumbnailUrl": "https://i.ytimg.com/vi/WB2B_y2jbhQ/hqdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-fb-1347708726174990",
    "platform": "facebook",
    "category": "p1",
    "title": "Ponpon Chen 陳芃瑄 - I’ve never been in love before",
    "date": "2023-08-31",
    "embedUrl": "https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/ponpon0405/videos/1347708726174990/&show_text=0&width=500",
    "isFeatured": false
  },
  {
    "id": "v-4myuA0yusHE",
    "platform": "youtube",
    "category": "p1",
    "title": "陳芃瑄Ponpon - 找到一樣在邊緣徘徊中的你｜Music Video",
    "date": "2022-09-03",
    "embedUrl": "4myuA0yusHE",
    "thumbnailUrl": "https://i.ytimg.com/vi/4myuA0yusHE/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-jPLzOi0IRiU",
    "platform": "youtube",
    "category": "p1",
    "title": "陳芃瑄Ponpon - 無畏無謂 | Live Video",
    "date": "2022-07-23",
    "embedUrl": "jPLzOi0IRiU",
    "thumbnailUrl": "https://i.ytimg.com/vi/jPLzOi0IRiU/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-6mbNk1uqzns",
    "platform": "youtube",
    "category": "p1",
    "title": "陳芃瑄Ponpon - 愛的代價 The price of love | Live Video",
    "date": "2022-07-23",
    "embedUrl": "6mbNk1uqzns",
    "thumbnailUrl": "https://i.ytimg.com/vi/6mbNk1uqzns/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-5IMYZKvUgTY",
    "platform": "youtube",
    "category": "p1",
    "title": "陳芃瑄Ponpon - On The Sunny Side Of The Street | Live Video",
    "date": "2022-07-23",
    "embedUrl": "5IMYZKvUgTY",
    "thumbnailUrl": "https://i.ytimg.com/vi/5IMYZKvUgTY/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-5_Z4G6ar7d4",
    "platform": "youtube",
    "category": "p1",
    "title": "陳芃瑄 [周休六日]￼",
    "date": "2022-02-02",
    "embedUrl": "5_Z4G6ar7d4",
    "thumbnailUrl": "https://i.ytimg.com/vi/5_Z4G6ar7d4/hqdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-EOqoo_513Ic",
    "platform": "youtube",
    "category": "p1",
    "title": "木匠兄妹The Carpenters【Top of the world 】 Cover by 陳芃瑄 Ponpon Chen（Live At Oldie Goodie）",
    "date": "2021-05-14",
    "embedUrl": "EOqoo_513Ic",
    "thumbnailUrl": "https://i.ytimg.com/vi/EOqoo_513Ic/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-p53N4_5HdmE",
    "platform": "youtube",
    "category": "p1",
    "title": "盧廣仲 Crowd Lu 【100種生活 100 Kinds of Living】 Cover by 陳芃瑄 Ponpon",
    "date": "2020-12-25",
    "embedUrl": "p53N4_5HdmE",
    "thumbnailUrl": "https://i.ytimg.com/vi/p53N4_5HdmE/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-jCo0cspQ65M",
    "platform": "youtube",
    "category": "p1",
    "title": "陳綺貞 Cheer Chen -【After 17】 Cover by 陳芃瑄 Ponpon",
    "date": "2020-12-11",
    "embedUrl": "jCo0cspQ65M",
    "thumbnailUrl": "https://i.ytimg.com/vi/jCo0cspQ65M/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-noykxfdrOnw",
    "platform": "youtube",
    "category": "p1",
    "title": "木匠兄妹The carpenters【Top of the world 】 Cover by 陳芃瑄 Ponpon",
    "date": "2021-02-09",
    "embedUrl": "noykxfdrOnw",
    "thumbnailUrl": "https://i.ytimg.com/vi/noykxfdrOnw/maxresdefault.jpg",
    "isFeatured": false
  },

  {
    "id": "v-5lPml-yAc2I",
    "platform": "youtube",
    "category": "p7",
    "title": "【聲林之王2】Ep13 陳芃瑄精華片段｜踢館小魔王馬來貘年僅17歲 吉他彈唱陳綺貞《台北某個地方》獲得三位導師一致好評",
    "date": "2019-11-17",
    "embedUrl": "5lPml-yAc2I",
    "thumbnailUrl": "https://i.ytimg.com/vi/5lPml-yAc2I/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-JNy94_bUgx0",
    "platform": "youtube",
    "category": "p7",
    "title": "【我想和你唱3】Ep2 陳芃瑄精華片段｜TFBOYS王源搭檔元氣少女陳芃瑄 清新溫暖薄荷音同台合唱《我們的時光》《十七》《第一天》《驕傲》",
    "date": "2018-05-04",
    "embedUrl": "JNy94_bUgx0",
    "thumbnailUrl": "https://i.ytimg.com/vi/JNy94_bUgx0/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-wINZhpe7ZSY",
    "platform": "youtube",
    "category": "p7",
    "title": "【希望之星】陳芃瑄《葉子》〈EP3 20171021〉",
    "date": "2017-10-21",
    "embedUrl": "wINZhpe7ZSY",
    "thumbnailUrl": "https://i.ytimg.com/vi/wINZhpe7ZSY/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-D4eou5cff68",
    "platform": "youtube",
    "category": "p7",
    "title": "Ponpon Chen 陳芃瑄 2016 伊林璀璨之星演藝組冠軍高光與訪問 (Performing Arts Champion Highlights & Interview)",
    "date": "2016-08-23",
    "embedUrl": "D4eou5cff68",
    "thumbnailUrl": "https://i.ytimg.com/vi/D4eou5cff68/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-zQf79JxO9k4",
    "platform": "youtube",
    "category": "p7",
    "title": "仁中校慶星光大道決賽 陳芃瑄 張宗奇",
    "date": "2015-10",
    "embedUrl": "zQf79JxO9k4",
    "thumbnailUrl": "https://i.ytimg.com/vi/zQf79JxO9k4/hqdefault.jpg",
    "isFeatured": false
  },


  {
    "id": "v-jaj7plDk9x8",
    "platform": "youtube",
    "category": "p6",
    "title": "Ponpon Chen 陳芃瑄 – Jazz Guitar Solos 爵士吉他 Solo 精選｜Live 2024–2026",
    "date": "2026-12-10",
    "embedUrl": "jaj7plDk9x8",
    "thumbnailUrl": "https://i.ytimg.com/vi/jaj7plDk9x8/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-TyEmFDNbn7w",
    "platform": "youtube",
    "category": "p6",
    "title": "Ponpon Chen 陳芃瑄 – Washboard Highlights 洗衣板精華｜Live 2025–2026",
    "date": "2026-11-03",
    "embedUrl": "TyEmFDNbn7w",
    "thumbnailUrl": "https://i.ytimg.com/vi/TyEmFDNbn7w/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-_TrOjlqmV_w",
    "platform": "youtube",
    "category": "p6",
    "title": "陳芃瑄 Ponpon Chen Quintet｜2026 臺北爵士音樂節 精華 Taipei Jazz Festival Highlights (2026.10.10)",
    "date": "2026-10-21",
    "embedUrl": "_TrOjlqmV_w",
    "thumbnailUrl": "https://i.ytimg.com/vi/_TrOjlqmV_w/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-4ktiVC2MGYA",
    "platform": "youtube",
    "category": "p6",
    "title": "Ponpon Chen(陳芃瑄) | Whistling, Scat Singing & Guitar — An Unbelievable Musical Performance",
    "date": "2026-09-03",
    "embedUrl": "4ktiVC2MGYA",
    "thumbnailUrl": "https://i.ytimg.com/vi/4ktiVC2MGYA/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=4ktiVC2MGYA"
  },
  {
    "id": "v-LHz2Y36D4bM",
    "platform": "youtube",
    "category": "p6",
    "title": "Ponpon Chen(陳芃瑄) - Christmas Song Medley (Taipei & Los Angeles) 陳芃瑄 - 耶誕暖心歌曲串燒 (台北 & 洛杉磯)",
    "date": "2026-04-10",
    "embedUrl": "LHz2Y36D4bM",
    "thumbnailUrl": "https://i.ytimg.com/vi/LHz2Y36D4bM/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-3UbzT0qT1w8",
    "platform": "youtube",
    "category": "p6",
    "title": "他們都笑了 They All Laugh｜Ponpon Chen 陳芃瑄  Highlights of Joyful Moments",
    "date": "2025-11-07",
    "embedUrl": "3UbzT0qT1w8",
    "thumbnailUrl": "https://i.ytimg.com/vi/3UbzT0qT1w8/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-tEqs-1S47Fw",
    "platform": "youtube",
    "category": "p6",
    "title": "Ponpon Chen  陳芃瑄– Guitar, Scat Singing, Washboard & Whistling Highlights 吉他彈唱・即興哼唱・Washboard 打擊與口哨精華",
    "date": "2025-10-11",
    "embedUrl": "tEqs-1S47Fw",
    "thumbnailUrl": "https://i.ytimg.com/vi/tEqs-1S47Fw/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-nhcE4DW--A4",
    "platform": "youtube",
    "category": "p6",
    "title": "Ponpon Chen 陳芃瑄– Guitar, Scat Singing, Washboard, Shaker & Whistling Highlights",
    "date": "2025-10-06",
    "embedUrl": "nhcE4DW--A4",
    "thumbnailUrl": "https://i.ytimg.com/vi/nhcE4DW--A4/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-S_eBj6DrYOY",
    "platform": "youtube",
    "category": "p6",
    "title": "Ponpon Chen 陳芃瑄 即興哼唱 Scat Singing 精華 | Ponpon Chen Scat Singing Highlights",
    "date": "2025-10-04",
    "embedUrl": "S_eBj6DrYOY",
    "thumbnailUrl": "https://i.ytimg.com/vi/S_eBj6DrYOY/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-tIed1O57EPg",
    "platform": "youtube",
    "category": "p6",
    "title": "陳芃瑄 Ponpon Chen 微博早期翻唱精華(我還年輕 我還年輕&我愛你&魚仔&你不知道的事&真心話太冒險)",
    "date": "2025-09-26",
    "embedUrl": "tIed1O57EPg",
    "thumbnailUrl": "https://i.ytimg.com/vi/tIed1O57EPg/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-2GXGTsKk1hE",
    "platform": "youtube",
    "category": "p6",
    "title": "陳芃瑄 Ponpon Chen 微博早期翻唱精華(我不願讓你一個人&寵愛&如果沒有你&紙短情長)",
    "date": "2025-09-23",
    "embedUrl": "2GXGTsKk1hE",
    "thumbnailUrl": "https://i.ytimg.com/vi/2GXGTsKk1hE/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-QYjG_8KhaJY",
    "platform": "youtube",
    "category": "p6",
    "title": "陳芃瑄 Ponpon Chen 微博早期翻唱精華(被馴服的象&斑馬，斑馬&蒲公英的約定&陽光不鏽&因為遇見你)",
    "date": "2025-09-14",
    "embedUrl": "QYjG_8KhaJY",
    "thumbnailUrl": "https://i.ytimg.com/vi/QYjG_8KhaJY/maxresdefault.jpg",
    "isFeatured": false
  },


  {
    "id": "v-omov--yzMQw",
    "platform": "youtube",
    "category": "p2",
    "title": "Ponpon Chen 唱歌也太好聽了吧⋯⋯ #跳脫do式圈",
    "date": "2025-09",
    "embedUrl": "omov--yzMQw",
    "thumbnailUrl": "https://i.ytimg.com/vi/omov--yzMQw/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-XaiYQoDK6uM",
    "platform": "youtube",
    "category": "p2",
    "title": "They all laughed when Ponpon played some piano…😝 #1930s #Swing #Jazz #Vocals #Piano #fun",
    "date": "2025-02-21",
    "embedUrl": "XaiYQoDK6uM",
    "thumbnailUrl": "https://i.ytimg.com/vi/XaiYQoDK6uM/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-HC1NYr_GeaU",
    "platform": "youtube",
    "category": "p2",
    "title": "Ponpon Chen Jazzes Up \"On the Sunny Side of the Street\" Duo Performance! #jazz #duo #vocal #bass",
    "date": "2024-06",
    "embedUrl": "HC1NYr_GeaU",
    "thumbnailUrl": "https://i.ytimg.com/vi/HC1NYr_GeaU/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-bCBVW_Xs-NY",
    "platform": "youtube",
    "category": "p2",
    "title": "Ponpon's guitar solo over \"This I Dig Of You\" #1960s #swing #jazz #guitar #solo #livemusic",
    "date": "2024-06",
    "embedUrl": "bCBVW_Xs-NY",
    "thumbnailUrl": "https://i.ytimg.com/vi/bCBVW_Xs-NY/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-3p26J-MbuTY",
    "platform": "youtube",
    "category": "p2",
    "title": "Ponpon Chen's vocal sactting and guitar solo over \"But Not For Me\" (1930, Girl Crazy) #jazz #swing",
    "date": "2024-06",
    "embedUrl": "3p26J-MbuTY",
    "thumbnailUrl": "https://i.ytimg.com/vi/3p26J-MbuTY/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-11czxqFegzI",
    "platform": "youtube",
    "category": "p2",
    "title": "純淨嗓音｜#台北某個地方｜#陳芃瑄  #Shorts｜#聲林之王",
    "date": "2019-11-17",
    "embedUrl": "11czxqFegzI",
    "thumbnailUrl": "https://i.ytimg.com/vi/11czxqFegzI/maxresdefault.jpg",
    "isFeatured": false
  },


  {
    "id": "v-lyte6lzkkBo",
    "platform": "youtube",
    "category": "p3",
    "title": "Ponponの音楽人生を本人に聞いてみた！｜井たくま × マコトコンドウ「すべての道はジャズに通ず。」",
    "date": "2026-12-18",
    "embedUrl": "lyte6lzkkBo",
    "thumbnailUrl": "https://i.ytimg.com/vi/lyte6lzkkBo/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=lyte6lzkkBo"
  },
  {
    "id": "v-RvXkdBIkuCA",
    "platform": "youtube",
    "category": "p3",
    "title": "Ponpon Chen專訪｜從吉他新手到洛杉磯爵士舞台，她的音樂成長與爵士學習心得",
    "date": "2026-11-27",
    "embedUrl": "RvXkdBIkuCA",
    "thumbnailUrl": "https://i.ytimg.com/vi/RvXkdBIkuCA/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=RvXkdBIkuCA"
  },
  {
    "id": "v-dvBCMb_VpI8",
    "platform": "youtube",
    "category": "p3",
    "title": "Ponpon introduces the Gibson Custom 1957 L-5 CES Reissue (Gibson TV)",
    "date": "2026-10-06",
    "embedUrl": "dvBCMb_VpI8",
    "thumbnailUrl": "https://i.ytimg.com/vi/dvBCMb_VpI8/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=dvBCMb_VpI8"
  },
  {
    "id": "v-Ij3FLtfR8-0",
    "platform": "youtube",
    "category": "p3",
    "title": "台灣女孩被國際看見! 陳芃瑄熱愛爵士樂「獨自闖美」受邀登ABC News片尾走紅｜TVBS新聞",
    "date": "2026-10-06",
    "embedUrl": "Ij3FLtfR8-0",
    "thumbnailUrl": "https://i.ytimg.com/vi/Ij3FLtfR8-0/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-aSF8_wx4mhs",
    "platform": "youtube",
    "category": "p3",
    "title": "【首播】Interview with Ponpon Chen 陳芃瑄｜爵士鍾情｜主持：鍾一諾 Roger（D100 Radio）",
    "date": "2026-08-28",
    "embedUrl": "aSF8_wx4mhs",
    "thumbnailUrl": "https://i.ytimg.com/vi/aSF8_wx4mhs/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=aSF8_wx4mhs&list=PLLwWHVIUlB8llQJXiVeWR7vSSsg8Ink4e"
  },
  {
    "id": "v-VeCMKd4rd6w",
    "platform": "youtube",
    "category": "p3",
    "title": "Gibson Artist Spotlight - Ponpon (August 2026)",
    "date": "2026-08-14",
    "embedUrl": "VeCMKd4rd6w",
    "thumbnailUrl": "https://i.ytimg.com/vi/VeCMKd4rd6w/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-ZakfOT7pN6c",
    "platform": "youtube",
    "category": "p3",
    "title": "ジョージ・ベンソンスタイルの台湾人ジャズシンガーPONPON CHEN（ポンポンチェン：陳芃瑄）がおすすめ！",
    "date": "2026-01-25",
    "embedUrl": "ZakfOT7pN6c",
    "thumbnailUrl": "https://i.ytimg.com/vi/ZakfOT7pN6c/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-cQfT0dLeFVM",
    "platform": "youtube",
    "category": "p3",
    "title": "Ponpon Chen (陳芃瑄) - How High The Moon, A Layman's Reaction",
    "date": "2025-12-09",
    "embedUrl": "cQfT0dLeFVM",
    "thumbnailUrl": "https://i.ytimg.com/vi/cQfT0dLeFVM/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=cQfT0dLeFVM"
  },
  {
    "id": "v-jtArmZvzigs",
    "platform": "youtube",
    "category": "p3",
    "title": "不是衝動休學　以精準計畫開啟美國爵士夢　需要勇氣更需要規畫　台灣女孩用行動證明自己｜叫我CEO｜鏡新聞調查報告｜#鏡新聞",
    "date": "2025-11-22",
    "embedUrl": "jtArmZvzigs",
    "thumbnailUrl": "https://i.ytimg.com/vi/jtArmZvzigs/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-Snovf3c8Qnk",
    "platform": "youtube",
    "category": "p3",
    "title": "Ponpon Chen 陳芃瑄 - The Moon Represents My Heart 月亮代表我的心(Live @ Biscuits & Blues), A Layman's Reaction",
    "date": "2025-11-21",
    "embedUrl": "Snovf3c8Qnk",
    "thumbnailUrl": "https://i.ytimg.com/vi/Snovf3c8Qnk/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-7GvGhrEkp80",
    "platform": "youtube",
    "category": "p3",
    "title": "EP125｜休學勇闖洛杉磯追夢！連 ABC News 都看到她的爵士實力！feat.Ponpon Chen 陳芃瑄 @ponponchen2002",
    "date": "2025-09-15",
    "embedUrl": "7GvGhrEkp80",
    "thumbnailUrl": "https://i.ytimg.com/vi/7GvGhrEkp80/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-425ULiZebD8",
    "platform": "youtube",
    "category": "p3",
    "title": "Ponpon Chen (with her quintet performed at Cicada Restaurant) - Them There Eyes. A Layman's Reaction",
    "date": "2025-07-28",
    "embedUrl": "425ULiZebD8",
    "thumbnailUrl": "https://i.ytimg.com/vi/425ULiZebD8/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-aswtSPQCcOU",
    "platform": "youtube",
    "category": "p3",
    "title": "23歲台灣歌手陳芃瑄　登ABC新聞片尾 | 中央社影音新聞",
    "date": "2025-07-19",
    "embedUrl": "aswtSPQCcOU",
    "thumbnailUrl": "https://i.ytimg.com/vi/aswtSPQCcOU/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-DbZEcTrNNyw",
    "platform": "youtube",
    "category": "p3",
    "title": "歌もギターもチャーミングなPonpon Chen【Aji Radio 94】",
    "date": "2025-05-28",
    "embedUrl": "DbZEcTrNNyw",
    "thumbnailUrl": "https://i.ytimg.com/vi/DbZEcTrNNyw/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-2j1KwBp28Nk",
    "platform": "youtube",
    "category": "p3",
    "title": "陳芃瑄Ponpon - 找到一樣在邊緣徘徊中的你｜MV 花絮",
    "date": "2022-09-10",
    "embedUrl": "2j1KwBp28Nk",
    "thumbnailUrl": "https://i.ytimg.com/vi/2j1KwBp28Nk/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-erFPDQHv8fg",
    "platform": "youtube",
    "category": "p5",
    "title": "Music Corner 角落音樂餐廳",
    "date": "2026-02-04",
    "embedUrl": "erFPDQHv8fg",
    "thumbnailUrl": "https://i.ytimg.com/vi/erFPDQHv8fg/sd3.jpg",
    "isFeatured": false
  },
  {
    "id": "v-fb-cat821",
    "platform": "facebook",
    "category": "p5",
    "title": "Ponpon Chen Quintet at View Music Bar",
    "date": "2025-09-05",
    "embedUrl": "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Fcat821%2Fvideos%2F1786267441981450%2F&show_text=false&width=316&t=0",
    "isFeatured": false
  },
  {
    "id": "v-0uxWxdIMtbk",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - On the Sunny Side of the Street (Stella Chen)",
    "date": "2025-07-27",
    "eventGroup": "Arcadia Elks Lodge (2025-07-27)",
    "embedUrl": "0uxWxdIMtbk",
    "thumbnailUrl": "https://i.ytimg.com/vi/0uxWxdIMtbk/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-t9ajbW_ge5U",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - Them There Eyes (Stella Chen)",
    "date": "2025-07-27",
    "eventGroup": "Arcadia Elks Lodge (2025-07-27)",
    "embedUrl": "t9ajbW_ge5U",
    "thumbnailUrl": "https://i.ytimg.com/vi/t9ajbW_ge5U/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-cFz6HHFAZ18",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - Almost Like Being in Love (Stella Chen)",
    "date": "2025-07-27",
    "eventGroup": "Arcadia Elks Lodge (2025-07-27)",
    "embedUrl": "cFz6HHFAZ18",
    "thumbnailUrl": "https://i.ytimg.com/vi/cFz6HHFAZ18/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-479YPbzDjBE",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - On the Sunny Side of the Street (Fu-Tien Chiou)",
    "date": "2025-07-27",
    "eventGroup": "Arcadia Elks Lodge (2025-07-27)",
    "embedUrl": "479YPbzDjBE",
    "thumbnailUrl": "https://i.ytimg.com/vi/479YPbzDjBE/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-FQ8HoS0HQxg",
    "platform": "youtube",
    "category": "p5",
    "title": "The Frim-Fram Sauce cover by PonPon Chen (Fu-Tien Chiou)",
    "date": "2025-07-27",
    "eventGroup": "Arcadia Elks Lodge (2025-07-27)",
    "embedUrl": "FQ8HoS0HQxg",
    "thumbnailUrl": "https://i.ytimg.com/vi/FQ8HoS0HQxg/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-S57lXI0jQ_o",
    "platform": "youtube",
    "category": "p5",
    "title": "Moon River by PonPon Chen (Fu-Tien Chiou)",
    "date": "2025-07-27",
    "eventGroup": "Arcadia Elks Lodge (2025-07-27)",
    "embedUrl": "S57lXI0jQ_o",
    "thumbnailUrl": "https://i.ytimg.com/vi/S57lXI0jQ_o/maxresdefault.jpg",
    "isFeatured": false
  },

  {
    "id": "v-p3v2XboDUEU",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - Benny's From Heaven (Stella Chen)",
    "date": "2025-07-27",
    "eventGroup": "Arcadia Elks Lodge (2025-07-27)",
    "embedUrl": "p3v2XboDUEU",
    "thumbnailUrl": "https://i.ytimg.com/vi/p3v2XboDUEU/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-ZvreeOM6rKg",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - Skylark (Stella Chen)",
    "date": "2025-07-27",
    "eventGroup": "Arcadia Elks Lodge (2025-07-27)",
    "embedUrl": "ZvreeOM6rKg",
    "thumbnailUrl": "https://i.ytimg.com/vi/ZvreeOM6rKg/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-YEK5rj1BSe4",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - How High the Moon (Stella Chen)",
    "date": "2025-07-27",
    "eventGroup": "Arcadia Elks Lodge (2025-07-27)",
    "embedUrl": "YEK5rj1BSe4",
    "thumbnailUrl": "https://i.ytimg.com/vi/YEK5rj1BSe4/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-ATPRb9TE41w",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - The Frim-Fram Sauce (Stella Chen)",
    "date": "2025-07-27",
    "eventGroup": "Arcadia Elks Lodge (2025-07-27)",
    "embedUrl": "ATPRb9TE41w",
    "thumbnailUrl": "https://i.ytimg.com/vi/ATPRb9TE41w/maxresdefault.jpg",
    "isFeatured": false
  },

  {
    "id": "v-kuJ4iRKAwz8",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - Destination Moon (Stella Chen)",
    "date": "2025-07-27",
    "eventGroup": "Arcadia Elks Lodge (2025-07-27)",
    "embedUrl": "kuJ4iRKAwz8",
    "thumbnailUrl": "https://i.ytimg.com/vi/kuJ4iRKAwz8/maxresdefault.jpg",
    "isFeatured": false
  },

  {
    "id": "v-LcM-CXK7VJo",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - How High the Moon scatting (Stella Chen)",
    "date": "2025-07-27",
    "eventGroup": "Arcadia Elks Lodge (2025-07-27)",
    "embedUrl": "LcM-CXK7VJo",
    "thumbnailUrl": "https://i.ytimg.com/vi/LcM-CXK7VJo/maxresdefault.jpg",
    "isFeatured": false
  },

  {
    "id": "v-uEnrXSQpXDY",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - Benny's From Heaven-2 (Stella Chen)",
    "date": "2025-07-27",
    "eventGroup": "Arcadia Elks Lodge (2025-07-27)",
    "embedUrl": "uEnrXSQpXDY",
    "thumbnailUrl": "https://i.ytimg.com/vi/uEnrXSQpXDY/maxresdefault.jpg",
    "isFeatured": false
  },

  {
    "id": "v-ORpAsB_xC8c",
    "platform": "youtube",
    "category": "p5",
    "title": "Sway - cover by PonPon Chen (Fu-Tien Chiou)",
    "date": "2025-07-27",
    "eventGroup": "Arcadia Elks Lodge (2025-07-27)",
    "embedUrl": "ORpAsB_xC8c",
    "thumbnailUrl": "https://i.ytimg.com/vi/ORpAsB_xC8c/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-KemQ67OBJCk",
    "platform": "youtube",
    "category": "p5",
    "title": "Skylark - cover by PonPon Chen (Fu-Tien Chiou)",
    "date": "2025-07-27",
    "eventGroup": "Arcadia Elks Lodge (2025-07-27)",
    "embedUrl": "KemQ67OBJCk",
    "thumbnailUrl": "https://i.ytimg.com/vi/KemQ67OBJCk/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-threads-DecFh3gkhm1",
    "platform": "threads",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 & YELLOW黃宣 - 獨上C樓 (@scarf.h)",
    "date": "2026-10-13",
    "eventGroup": "Ponpon 亞巡西門河岸留言專場 (2026-10-13)",
    "embedUrl": "https://www.threads.com/@scarf.h/post/DecFh3gkhm1",
    "thumbnailUrl": "/threads-DecFh3gkhm1.jpg",
    "isFeatured": false
  },
  {
    "id": "v-fb-1466038758920198",
    "platform": "facebook",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 & YELLOW黃宣 - 現場演出 (秀珠老師)",
    "date": "2026-10-13",
    "eventGroup": "Ponpon 亞巡西門河岸留言專場 (2026-10-13)",
    "embedUrl": "https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/reel/1466038758920198&show_text=0&width=500",
    "thumbnailUrl": "/fb-1466038758920198.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.facebook.com/reel/1466038758920198"
  },
  {
    "id": "v-threads-DecQR6tGolo",
    "platform": "threads",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - 專場現場片段 (@ac_bm_1001)",
    "date": "2026-10-13",
    "eventGroup": "Ponpon 亞巡西門河岸留言專場 (2026-10-13)",
    "embedUrl": "https://www.threads.com/@ac_bm_1001/post/DecQR6tGolo",
    "thumbnailUrl": "/threads-DecQR6tGolo.jpg",
    "isFeatured": false
  },
  {
    "id": "v-threads-DecQGO2koH_",
    "platform": "threads",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - 專場現場片段 (@brecht)",
    "date": "2026-10-13",
    "eventGroup": "Ponpon 亞巡西門河岸留言專場 (2026-10-13)",
    "embedUrl": "https://www.threads.com/@brecht/post/DecQGO2koH_",
    "thumbnailUrl": "/threads-DecQGO2koH_.jpg",
    "isFeatured": false
  },
  {
    "id": "v-UT98Oy5TuHE",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 & YELLOW黃宣 - 獨上C樓 (Sam Lin)",
    "date": "2026-10-13",
    "eventGroup": "Ponpon 亞巡西門河岸留言專場 (2026-10-13)",
    "groupOrder": 1,
    "embedUrl": "UT98Oy5TuHE",
    "thumbnailUrl": "https://i.ytimg.com/vi/UT98Oy5TuHE/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=UT98Oy5TuHE"
  },
  {
    "id": "v-EECbyzt8z9U",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - Mama Don't Allow It (Sam Lin)",
    "date": "2026-10-13",
    "eventGroup": "Ponpon 亞巡西門河岸留言專場 (2026-10-13)",
    "groupOrder": 2,
    "embedUrl": "EECbyzt8z9U",
    "thumbnailUrl": "https://i.ytimg.com/vi/EECbyzt8z9U/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=EECbyzt8z9U"
  },
  {
    "id": "v-Js8LQMAsvVs",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - Route 66 安可曲 Encore (Sam Lin)",
    "date": "2026-10-13",
    "eventGroup": "Ponpon 亞巡西門河岸留言專場 (2026-10-13)",
    "groupOrder": 3,
    "embedUrl": "Js8LQMAsvVs",
    "thumbnailUrl": "https://i.ytimg.com/vi/Js8LQMAsvVs/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=Js8LQMAsvVs"
  },
  {
    "id": "v-xfp8RghL9EU",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 & YELLOW黃宣 - 獨上C樓 (Joanne조앤)",
    "date": "2026-10-13",
    "eventGroup": "Ponpon 亞巡西門河岸留言專場 (2026-10-13)",
    "embedUrl": "xfp8RghL9EU",
    "thumbnailUrl": "https://i.ytimg.com/vi/xfp8RghL9EU/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=xfp8RghL9EU"
  },
  {
    "id": "v-e9PNV_54NDM",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - Mama Don't Allow It (Joanne조앤)",
    "date": "2026-10-13",
    "eventGroup": "Ponpon 亞巡西門河岸留言專場 (2026-10-13)",
    "embedUrl": "e9PNV_54NDM",
    "thumbnailUrl": "https://i.ytimg.com/vi/e9PNV_54NDM/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=e9PNV_54NDM"
  },
  {
    "id": "v-hQvDZYiKFgY",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - Yardbird Suite (Art Jazz)",
    "date": "2026-10-10",
    "eventGroup": "2026 臺北爵士音樂節 (2026-10-10)",
    "embedUrl": "hQvDZYiKFgY",
    "thumbnailUrl": "https://i.ytimg.com/vi/hQvDZYiKFgY/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=hQvDZYiKFgY"
  },
  {
    "id": "v-bg7s8Ni34MQ",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - Moon River (Art Jazz)",
    "date": "2026-10-10",
    "eventGroup": "2026 臺北爵士音樂節 (2026-10-10)",
    "embedUrl": "bg7s8Ni34MQ",
    "thumbnailUrl": "https://i.ytimg.com/vi/bg7s8Ni34MQ/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=bg7s8Ni34MQ"
  },
  {
    "id": "v-V7xlmnLsgfc",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - No More Blues (Chega de Saudade) (Art Jazz)",
    "date": "2026-10-10",
    "eventGroup": "2026 臺北爵士音樂節 (2026-10-10)",
    "embedUrl": "V7xlmnLsgfc",
    "thumbnailUrl": "https://i.ytimg.com/vi/V7xlmnLsgfc/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=V7xlmnLsgfc"
  },
  {
    "id": "v-BBwWt-lmYCg",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - Destination Moon (Art Jazz)",
    "date": "2026-10-10",
    "eventGroup": "2026 臺北爵士音樂節 (2026-10-10)",
    "embedUrl": "BBwWt-lmYCg",
    "thumbnailUrl": "https://i.ytimg.com/vi/BBwWt-lmYCg/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=BBwWt-lmYCg"
  },
  {
    "id": "v-4UXm0U6mp94",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - Come Fly With Me (Art Jazz)",
    "date": "2026-10-10",
    "eventGroup": "2026 臺北爵士音樂節 (2026-10-10)",
    "embedUrl": "4UXm0U6mp94",
    "thumbnailUrl": "https://i.ytimg.com/vi/4UXm0U6mp94/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=4UXm0U6mp94"
  },
  {
    "id": "v-3nI5_lXmxns",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - Moon River (Maxine Lin)",
    "date": "2026-10-10",
    "eventGroup": "2026 臺北爵士音樂節 (2026-10-10)",
    "embedUrl": "3nI5_lXmxns",
    "thumbnailUrl": "https://i.ytimg.com/vi/3nI5_lXmxns/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=3nI5_lXmxns"
  },
  {
    "id": "v-SqDxrENHXsY",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - How High The Moon (Steve Chen)",
    "date": "2026-10-10",
    "eventGroup": "2026 臺北爵士音樂節 (2026-10-10)",
    "embedUrl": "SqDxrENHXsY",
    "thumbnailUrl": "https://i.ytimg.com/vi/SqDxrENHXsY/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=SqDxrENHXsY"
  },
  {
    "id": "v-8iMOiYe4u50",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - Yardbird Suite (Steve Chen)",
    "date": "2026-10-10",
    "eventGroup": "2026 臺北爵士音樂節 (2026-10-10)",
    "embedUrl": "8iMOiYe4u50",
    "thumbnailUrl": "https://i.ytimg.com/vi/8iMOiYe4u50/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=8iMOiYe4u50"
  },
  {
    "id": "v-mgrJHeY7xlw",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - Destination Moon (Steve Chen)",
    "date": "2026-10-10",
    "eventGroup": "2026 臺北爵士音樂節 (2026-10-10)",
    "embedUrl": "mgrJHeY7xlw",
    "thumbnailUrl": "https://i.ytimg.com/vi/mgrJHeY7xlw/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=mgrJHeY7xlw"
  },
  {
    "id": "v-PmteBqxM9sw",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - Take the A Train (Steve Chen)",
    "date": "2026-10-10",
    "eventGroup": "2026 臺北爵士音樂節 (2026-10-10)",
    "embedUrl": "PmteBqxM9sw",
    "thumbnailUrl": "https://i.ytimg.com/vi/PmteBqxM9sw/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=PmteBqxM9sw"
  },
  {
    "id": "v-sEBVir_7phE",
    "platform": "youtube",
    "category": "p5",
    "title": "Ponpon Chen 陳芃瑄 - No More Blues (Steve Chen)",
    "date": "2026-10-10",
    "eventGroup": "2026 臺北爵士音樂節 (2026-10-10)",
    "embedUrl": "sEBVir_7phE",
    "thumbnailUrl": "https://i.ytimg.com/vi/sEBVir_7phE/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=sEBVir_7phE"
  },
  {
    "id": "v-fb-1701729444257743",
    "platform": "facebook",
    "category": "p5",
    "title": "Ponpon Chen｜If I Had You & Happy Birthday to You 吉他彈唱 @2026 臺北爵士音樂節記者會 (郭宏治)",
    "date": "2026-10-06",
    "embedUrl": "https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/reel/1701729444257743&show_text=0&width=500",
    "thumbnailUrl": "/fb-1701729444257743.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.facebook.com/reel/1701729444257743"
  },
  {
    "id": "v-threads-riverside-20241213",
    "platform": "threads",
    "category": "p5",
    "title": "Ponpon Chen & 古皓｜Scatting 擬聲吟唱即興現場 @河岸留言",
    "date": "2024-12-13",
    "embedUrl": "https://www.threads.net/@singaporeanintaipei/post/DDhn0bKzMn9",
    "thumbnailUrl": "/threads-riverside.jpg",
    "isFeatured": false
  },
  {
    "id": "v-GysSBjaTFRM",
    "platform": "youtube",
    "category": "p8",
    "song": "Yardbird Suite",
    "title": "Ponpon Chen - \"Yardbird Suite\" Guitar Solo Transcription @Sound Cat Movie",
    "date": "2026-11-04",
    "embedUrl": "GysSBjaTFRM",
    "thumbnailUrl": "https://i.ytimg.com/vi/GysSBjaTFRM/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=GysSBjaTFRM"
  },
  {
    "id": "v-imubuoCWgBw",
    "platform": "youtube",
    "category": "p8",
    "song": "Yardbird Suite",
    "title": "Ponpon Chen - \"Yardbird Suite\" Guitar Solo Transcription @Changhee Han",
    "date": "2026-10-21",
    "embedUrl": "imubuoCWgBw",
    "thumbnailUrl": "https://i.ytimg.com/vi/imubuoCWgBw/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=imubuoCWgBw"
  },
  {
    "id": "v-2a_khGtXk_I",
    "platform": "youtube",
    "category": "p8",
    "song": "How High The Moon",
    "title": "Ponpon Chen - \"How High The Moon\" Guitar Solo Cover @K. Kiyohisa",
    "date": "2026-10-09",
    "embedUrl": "2a_khGtXk_I",
    "thumbnailUrl": "https://i.ytimg.com/vi/2a_khGtXk_I/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=2a_khGtXk_I"
  },
  {
    "id": "v-pT1askRMq04",
    "platform": "youtube",
    "category": "p8",
    "song": "All Of Me",
    "title": "Ponpon Chen - \"All Of Me\" Guitar Solo Transcription & Cover @Sound Cat Movie",
    "date": "2026-10-09",
    "embedUrl": "pT1askRMq04",
    "thumbnailUrl": "https://i.ytimg.com/vi/pT1askRMq04/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=pT1askRMq04"
  },
  {
    "id": "v-E0AEMj45UH4",
    "platform": "youtube",
    "category": "p8",
    "song": "World News Polka",
    "title": "Ponpon Chen - \"World News Polka\" Guitar Solo Transcription @Sound Cat Movie",
    "date": "2026-09-11",
    "embedUrl": "E0AEMj45UH4",
    "thumbnailUrl": "https://i.ytimg.com/vi/E0AEMj45UH4/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-nWc4pxQ_Z4E",
    "platform": "youtube",
    "category": "p8",
    "song": "But Not For Me",
    "title": "Ponpon Chen - But Not for Me (直笛採譜 / Recorder Transcription) @Hsing-an Lee",
    "date": "2026-08-20",
    "embedUrl": "nWc4pxQ_Z4E",
    "thumbnailUrl": "https://i.ytimg.com/vi/nWc4pxQ_Z4E/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-yu1AC_p5EpQ",
    "platform": "youtube",
    "category": "p8",
    "song": "You'd Be So Nice To Come Home To",
    "title": "Ponpon Chen - \"You'd Be So Nice To Come Home To\" Guitar Solo Transcription @Anthony Brennan",
    "date": "2026-08-14",
    "embedUrl": "yu1AC_p5EpQ",
    "thumbnailUrl": "https://i.ytimg.com/vi/yu1AC_p5EpQ/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-6Os17fNa0P8",
    "platform": "youtube",
    "category": "p8",
    "song": "獨上C樓",
    "title": "Ponpon Chen - \"獨上C樓\" Guitar Solo Analysis @Bojue",
    "date": "2026-11-16",
    "embedUrl": "6Os17fNa0P8",
    "thumbnailUrl": "https://i.ytimg.com/vi/6Os17fNa0P8/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=6Os17fNa0P8"
  },
  {
    "id": "v-Rc_DA04vpNo",
    "platform": "youtube",
    "category": "p8",
    "song": "Out of Nowhere",
    "title": "Ponpon Chen - \"Out of Nowhere\" Guitar Solo Transcription @Rama Dimasatria",
    "date": "2026-08-13",
    "embedUrl": "Rc_DA04vpNo",
    "thumbnailUrl": "https://i.ytimg.com/vi/Rc_DA04vpNo/maxresdefault.jpg",
    "isFeatured": false,
    "originalUrl": "https://www.youtube.com/watch?v=Rc_DA04vpNo"
  },
  {
    "id": "v-fb-1026651136577463",
    "platform": "facebook",
    "category": "p8",
    "song": "How High The Moon",
    "title": "Ponpon Chen - How high the moon (Electric Guitar Cover)",
    "date": "2026-06-16",
    "embedUrl": "https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=1026651136577463&show_text=0&width=500",
    "isFeatured": false
  },
  {
    "id": "v-01XxA9Xze-U",
    "platform": "youtube",
    "category": "p8",
    "song": "All Of Me",
    "title": "Ponpon Chen 陳芃瑄 - All Of Me Scat Solo Transcription",
    "date": "2026-04-21",
    "embedUrl": "01XxA9Xze-U",
    "thumbnailUrl": "https://i.ytimg.com/vi/01XxA9Xze-U/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-NLcXFaTeCw4",
    "platform": "youtube",
    "category": "p8",
    "song": "But Not For Me",
    "title": "Ponpon Chen 陳芃瑄 - But Not For Me Scat & Guitar Solo Transcription",
    "date": "2025-10-21",
    "embedUrl": "NLcXFaTeCw4",
    "thumbnailUrl": "https://i.ytimg.com/vi/NLcXFaTeCw4/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-ZoRF-C-fzOg",
    "platform": "youtube",
    "category": "p8",
    "song": "Fly Me To The Moon",
    "title": "Ponpon Chen - Fly Me To The Moon Cover (Tap Dance)",
    "date": "2026-01-16",
    "embedUrl": "ZoRF-C-fzOg",
    "thumbnailUrl": "https://i.ytimg.com/vi/ZoRF-C-fzOg/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-ig-DWhAwQeiJqa",
    "platform": "instagram",
    "category": "p8",
    "song": "How High The Moon",
    "title": "Ponpon Chen - How high the moon (Electric Guitar Cover)",
    "date": "2026-03-31",
    "embedUrl": "DWhAwQeiJqa",
    "thumbnailUrl": "/ig-DWhAwQeiJqa.png",
    "isFeatured": false
  },
  {
    "id": "v-5MkCK5aRCNk",
    "platform": "youtube",
    "category": "p8",
    "song": "How High The Moon",
    "title": "Ponpon Chen Beautiful Jazz Guitar Solo How High The Moon #guitartabs #amazingguitar",
    "date": "2025-08-24",
    "embedUrl": "5MkCK5aRCNk",
    "thumbnailUrl": "https://i.ytimg.com/vi/5MkCK5aRCNk/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-ig-C7vde9ru1w-",
    "platform": "instagram",
    "category": "p2",
    "title": "“All The Things You Are” —— Jerome Kern",
    "date": "2024-06-03",
    "embedUrl": "C7vde9ru1w-",
    "thumbnailUrl": "/ig-All The Things You Are.JPG",
    "isFeatured": false
  },
  {
    "id": "v-U-OxnwsQB8Y",
    "platform": "youtube",
    "category": "p3",
    "title": "REQUEST FEST 53 -THE WARNING -  HALESTORM - MISSIONED SOULS - LUCY THOMAS - PONPON CHEN  - TPW",
    "date": "2026-06-08",
    "embedUrl": "U-OxnwsQB8Y",
    "thumbnailUrl": "/REQUEST FEST.JPG",
    "isFeatured": false,
    "startTime": 5697,
    "endTime": 6767
  },
  {
    "id": "v-da9z6rvy5F4",
    "platform": "youtube",
    "category": "p8",
    "song": "World News Polka",
    "title": "Ponpon Chen - World News Polka (Electric Guitar Solo Cover)",
    "date": "2025-07-06",
    "embedUrl": "da9z6rvy5F4",
    "thumbnailUrl": "https://i.ytimg.com/vi/da9z6rvy5F4/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-JIDmHcdXiEM",
    "platform": "youtube",
    "category": "p8",
    "song": "But Not For Me",
    "title": "Ponpon Chen - But Not For Me (Electric Guitar Solo Cover)",
    "date": "2025-09-03",
    "embedUrl": "JIDmHcdXiEM",
    "thumbnailUrl": "https://i.ytimg.com/vi/JIDmHcdXiEM/hqdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-F4WTq8jOnEw",
    "platform": "youtube",
    "category": "p8",
    "song": "But Not For Me",
    "title": "Ponpon Chen - \"But Not for Me\" (Electric Guitar Solo Cover)",
    "date": "2026-07-09",
    "embedUrl": "F4WTq8jOnEw",
    "thumbnailUrl": "https://i.ytimg.com/vi/F4WTq8jOnEw/hqdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-Xz0IF3zKDhM",
    "platform": "youtube",
    "category": "p8",
    "song": "This I Dig Of You",
    "title": "Ponpon Chen 陳芃瑄 - This I Dig Of You Guitar Solo Transcription",
    "date": "2026-08-06",
    "embedUrl": "Xz0IF3zKDhM",
    "thumbnailUrl": "https://i.ytimg.com/vi/Xz0IF3zKDhM/hqdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-tt-7667497735225888030",
    "platform": "tiktok",
    "category": "p2",
    "title": "It Don't Mean a Thing",
    "date": "2026-07-28",
    "embedUrl": "7667497735225888030",
    "originalUrl": "https://www.tiktok.com/@ponponofficial_/video/7667497735225888030",
    "thumbnailUrl": "/tt-it-dont-mean-a-thing.png",
    "isFeatured": false
  },
  {
    "id": "v-HD2usveL-Ww",
    "platform": "youtube",
    "category": "p1",
    "title": "「幸福在歌唱」（清唱版）Cover by 陳芃瑄、楊豐彥、古晧",
    "date": "2026-06-29",
    "embedUrl": "HD2usveL-Ww",
    "thumbnailUrl": "https://i.ytimg.com/vi/HD2usveL-Ww/maxresdefault.jpg",
    "isFeatured": false
  },
  {
    "id": "v-threads-DZoh3Ewkzkn",
    "platform": "threads",
    "category": "p8",
    "song": "But Not For Me",
    "title": "Ponpon Chen - But Not For Me (直笛(recorder) Cover)",
    "date": "2026-06-16",
    "embedUrl": "https://www.threads.net/@eason.chiou197/post/DZoh3Ewkzkn",
    "thumbnailUrl": "/threads-but-not-for-me.jpg",
    "isFeatured": false
  },
  {
    "id": "v-ig-DQb-Oo6Ev7m",
    "platform": "instagram",
    "category": "p8",
    "song": "But Not For Me",
    "title": "Ponpon Chen - But Not For Me (Electric Guitar Cover)",
    "date": "2025-10-30",
    "embedUrl": "DQb-Oo6Ev7m",
    "thumbnailUrl": "/ig-but-not-for-me-backtothefirsttime.jpg",
    "isFeatured": false
  },
  {
    "id": "v-ig-DJbeXx1z078",
    "platform": "instagram",
    "category": "p8",
    "song": "But Not For Me",
    "title": "But not for me (Electric Guitar Cover)(@min_suuuuuuu8)",
    "date": "2025-05-09",
    "embedUrl": "DJbeXx1z078",
    "thumbnailUrl": "/ig-DJbeXx1z078.jpg",
    "isFeatured": false
  },
  {
    "id": "v-ig-DWywNjjE7uu",
    "platform": "instagram",
    "category": "p8",
    "song": "But Not For Me",
    "title": "🎵But Not For Me (Guitar Cover) (@i_am_21)",
    "date": "2026-04-06",
    "embedUrl": "DWywNjjE7uu",
    "thumbnailUrl": "/ig-DWywNjjE7uu.jpg",
    "isFeatured": false
  },
  {
    "id": "v-ig-DXrpoJFjWeK",
    "platform": "instagram",
    "category": "p8",
    "song": "But Not For Me",
    "title": "But not for me - Ponpon Chen (Classical Guitar Cover) (@hanaminhchi)",
    "date": "2026-04-28",
    "embedUrl": "DXrpoJFjWeK",
    "thumbnailUrl": "/ig-DXrpoJFjWeK.jpg",
    "isFeatured": false
  },
  {
    "id": "v-ig-DJ7CPUezm1q",
    "platform": "instagram",
    "category": "p8",
    "song": "How High The Moon",
    "title": "How high the moon(Electric Guitar Cover) (@hanaminhchi)",
    "date": "2025-05-21",
    "embedUrl": "DJ7CPUezm1q",
    "thumbnailUrl": "/ig-DJ7CPUezm1q.jpg",
    "isFeatured": false
  }
];

export const videoList = allVideos.filter(v => !v.hidden);
