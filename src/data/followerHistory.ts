// Instagram @ponponofficial_ 粉絲數變化紀錄 / Follower count history
// 資料來源 / Source: Social Blade — https://socialblade.com/instagram/user/ponponofficial_
//
// 更新方式：每個月月底到 Social Blade 查一次當前粉絲數，
// 把新的一筆 { date: 'YYYY-MM-DD', followers: 數字 } 加到陣列最後面即可。
// （2026 年 8 月為每日資料，記錄了粉絲數從 3.8 萬爆發成長到 4.8 萬的過程。）

export interface FollowerDataPoint {
  date: string; // YYYY-MM-DD
  followers: number;
  // 選填：這個日期粉絲數變化的原因。可填單一字串，或三語物件 { zh, en, ja }。
  note?: string | { zh?: string; en?: string; ja?: string };
  // 選填：如果變化是某支影片帶動的，填該影片的網址，事件說明裡會出現「觀看影片」。
  // YouTube 影片會在本頁跳出播放視窗（直式短影音請用 youtube.com/shorts/ 網址，視窗才會是直的）；其他網站另開分頁。
  link?: string;
}

export const followerHistory: FollowerDataPoint[] = [
  // 七月底的基準點。Social Blade 免費版只保留最近 31 天，查不到 7/31 當天的數字，
  // 這裡沿用 8/1 的 38,083 當作七月底的水位（柱狀圖的第一根柱子）。
  { date: '2026-07-31', followers: 38083 },
  { date: '2026-08-01', followers: 38083 },
  { date: '2026-08-02', followers: 38151 },
  { date: '2026-08-03', followers: 38231 },
  { date: '2026-08-04', followers: 38244 },
  { date: '2026-08-05', followers: 38265 },
  { date: '2026-08-06', followers: 38330 },
  { date: '2026-08-07', followers: 38348 },
  { date: '2026-08-08', followers: 38396 },
  { date: '2026-08-09', followers: 38415 },
  { date: '2026-08-10', followers: 38432 },
  { date: '2026-08-11', followers: 38445 },
  { date: '2026-08-12', followers: 38457 },
  { date: '2026-08-13', followers: 38477 },
  { date: '2026-08-14', followers: 38515 },
  { date: '2026-08-15', followers: 38872 },
  { date: '2026-08-16', followers: 39386 },
  { date: '2026-08-17', followers: 40399 },
  { date: '2026-08-18', followers: 40727 },
  { date: '2026-08-19', followers: 41054 },
  { date: '2026-08-20', followers: 41201 },
  { date: '2026-08-21', followers: 41333 },
  {
    date: '2026-08-22',
    followers: 44667,
    link: 'https://www.youtube.com/shorts/US8gXwg853s',
    note: {
      zh: 'Ponpon 在 IG 發布〈How High The Moon〉短影音爆紅——她同步展現 scatting 擬聲吟唱、吉他與口哨的技巧，引發大量轉發與留言，短短幾天增加超過 5,000 位追蹤者。',
      en: 'Ponpon\'s "How High The Moon" short went viral on Instagram — scatting, guitar and whistling all at once drew a flood of shares and comments, adding over 5,000 followers in just a few days.',
      ja: 'PonponがInstagramに投稿した「How High The Moon」のショート動画がバズる。スキャット・ギター・口笛を同時に披露し、多数のシェアとコメントを呼び、わずか数日で5,000人以上のフォロワーが増加。',
    },
  },
  { date: '2026-08-23', followers: 45693 },
  { date: '2026-08-24', followers: 46234 },
  { date: '2026-08-25', followers: 46698 },
  { date: '2026-08-26', followers: 47012 },
  { date: '2026-08-27', followers: 47308 },
  { date: '2026-08-28', followers: 47640 },
  { date: '2026-08-29', followers: 47875 },
  { date: '2026-08-30', followers: 48061 },
  { date: '2026-08-31', followers: 48148 },
  { date: '2026-09-30', followers: 56060 },
  {
    date: '2026-10-22',
    followers: 60739,
    link: 'https://www.youtube.com/shorts/X6QlNOWjQeg',
    note: {
      zh: 'Gibson Custom 官方 IG 發布 Ponpon 試奏全新 1957 L-5 CES 復刻版的短影音，並講述一把 L-5 從 Wes Montgomery、George Benson 一路傳到 Pat Metheny 的故事。當天單日新增 1,074 位追蹤者，突破千人。',
      en: 'Gibson Custom posted a reel of Ponpon playing the new 1957 L-5 CES Reissue, telling the story of an L-5 that passed from Wes Montgomery to George Benson and on to Pat Metheny. She gained 1,074 followers that day — over a thousand in a single day.',
      ja: 'Gibson Custom 公式 Instagram が、Ponpon が新しい 1957 L-5 CES リイシューを演奏するショート動画を公開。Wes Montgomery から George Benson、そして Pat Metheny へと受け継がれた L-5 の物語を紹介。この日だけで 1,074 人のフォロワーが増え、1 日で千人を突破。',
    },
  },
  { date: '2026-10-31', followers: 61659 },
  {
    date: '2026-11-15',
    followers: 69605,
    link: 'https://www.youtube.com/shorts/Mywmi_c1R9Q',
    note: {
      zh: 'Ponpon 上傳與 YELLOW 黃宣合演〈獨上C樓〉的吉他 Solo 短影音，當天單日新增 5,002 位追蹤者，創下單日追蹤人數最高紀錄；11 月整月新增 13,333 位追蹤者，也創下單月新高。',
      en: 'Ponpon posted a short of her guitar solo on "獨上C樓", performed with YELLOW 黃宣. She gained 5,002 followers that day — her biggest single-day jump on record — and 13,333 over November, a new monthly high.',
      ja: 'Ponpon が YELLOW 黃宣と共演した「獨上C樓」でのギターソロのショート動画を投稿。この日だけで 5,002 人のフォロワーが増え、1 日の増加数として過去最高を記録。11 月全体でも 13,333 人増と、月間でも過去最高を更新。',
    },
  },
  { date: '2026-11-30', followers: 74992 },
];

// 單日新增追蹤人數的最高紀錄（看 Social Blade 每日表格的 Followers 欄）。
// 跟上面的月底統計分開，不會畫進圖表。之後破紀錄時，只要改日期和人數。
export const followerDayRecord = { date: '2026-11-15', gain: 5002 };

export const followerProfile = {
  handle: 'ponponofficial_',
  url: 'https://www.instagram.com/ponponofficial_/',
  following: 947,
  posts: 131,
  lastUpdated: '2026-11-30',
};
