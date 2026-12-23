/**
 * 得獎與榮譽紀錄，顯示在里程碑頁的「得獎與榮譽」。
 * 新增獎項時在陣列加一筆即可，頁面會依日期由新到舊排列。
 * 得獎、入圍、榮譽要分清楚：受邀演出、媒體報導、品牌合作不算得獎。
 */
type Text = { zh: string; en: string; ja: string };

export type AwardStatus = 'won' | 'nominated' | 'honor';

export interface AwardRecord {
  date: string; // YYYY-MM；只知道年份時寫 YYYY
  status: AwardStatus;
  name: Text;
  category: Text;
  result: Text;
  region: Text;
  note?: Text;
  work?: string; // 入圍或得獎作品
  source: string; // 查證用，不顯示在網頁上
}

const taiwan: Text = { zh: '台灣', en: 'Taiwan', ja: '台湾' };
const usa: Text = { zh: '美國', en: 'USA', ja: 'アメリカ' };

export const awards: AwardRecord[] = [
  {
    date: '2026-08',
    status: 'honor',
    name: { zh: 'Gibson Artist Spotlight', en: 'Gibson Artist Spotlight', ja: 'Gibson Artist Spotlight' },
    category: { zh: '新興音樂人計畫', en: 'Emerging Artist Program', ja: '新進アーティスト支援' },
    result: { zh: '8 月份焦點藝術家', en: 'August Spotlight Artist', ja: '8月の注目アーティスト' },
    region: usa,
    note: {
      zh: '獲選加入 Gibson 介紹並支持優秀新興音樂人的計畫',
      en: "Selected for Gibson's program showcasing exceptional emerging talent",
      ja: '優れた新進アーティストを紹介・支援するGibsonのプログラムに選出',
    },
    source: 'https://www.gibson.com/blogs/gibson-gazette/ponpon-joins-the-gibson-artist-spotlight-program',
  },
  {
    date: '2016-08',
    status: 'won',
    name: { zh: '第 5 屆伊林璀璨之星', en: '5th Eelin Star', ja: '第5回 イーリン・スター' },
    category: { zh: '演藝組', en: 'Entertainment Group', ja: 'エンターテインメント部門' },
    result: { zh: '冠軍', en: 'Champion', ja: '優勝' },
    region: taiwan,
    note: {
      zh: '14 歲獲獎，是該屆年紀最小的得獎者',
      en: "Won at age 14, the youngest winner of that year's competition",
      ja: '14歳で受賞、その年の最年少受賞者',
    },
    source: 'https://www.chinatimes.com/newspapers/20160824000626-260507',
  },
  {
    date: '2015-05',
    status: 'won',
    name: { zh: '城市之星歌唱比賽', en: 'City Star Singing Contest', ja: '「城市之星」歌唱コンテスト' },
    category: { zh: '青少年歌唱選拔', en: 'Youth Singing', ja: '青少年歌唱部門' },
    result: { zh: '第二名', en: '2nd Place', ja: '第2位' },
    region: taiwan,
    note: {
      zh: '國中一年級參賽，共 600 名青少年報名',
      en: 'Entered in her first year of junior high; 600 teenagers signed up',
      ja: '中学1年生で出場、応募者は600名',
    },
    source: 'https://news.ltn.com.tw/news/life/breakingnews/1327418',
  },
];
