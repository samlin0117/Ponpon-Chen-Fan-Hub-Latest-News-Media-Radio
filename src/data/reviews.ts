/**
 * 「各界推薦」頁的樂評與部落格文章。
 * 新增文章時在陣列加一筆即可，頁面會依日期由新到舊排列。
 * summary 用自己的話整理重點，不要整段轉貼原文。
 */
type Text = { zh: string; en: string; ja: string };

export interface Review {
  date: string; // YYYY-MM-DD，文章發表日
  name: string; // 部落格或作者名稱，保留原文
  source: Text; // 國家與平台
  articleLang: Text; // 原文語言
  url: string;
  summary: Text;
}

const JAPANESE: Text = { zh: '日文', en: 'Japanese', ja: '日本語' };

export const reviews: Review[] = [
  {
    date: '2026-11-04',
    name: 'ジャズとボッサ・ノヴァの日々',
    source: { zh: '日本・note', en: 'Japan · note', ja: '日本・note' },
    articleLang: JAPANESE,
    url: 'https://note.com/jazz_and_bossa/n/n2693931b8409',
    summary: {
      zh: '作者聽音樂超過 50 年，自稱「音樂偵探」。文中透過三段演出影片介紹 Ponpon，談她的英文咬字、搖擺節奏感，以及吉他與擬聲吟唱的齊奏，認為她讓人重新想起聽爵士樂時的雀躍。',
      en: 'Written by a self-described "music detective" with more than 50 years of listening behind them. The article introduces Ponpon through three performance videos, looking at her English diction, her sense of swing, and her guitar-and-scat unison, and says she brings back the simple excitement of listening to jazz.',
      ja: '50年余り音楽を聴き続けてきた「音楽探偵」による紹介記事。3本の演奏動画を通して、英語の発音やスウィング感、ギターとスキャットのユニゾンに触れ、ジャズを聴く楽しさを思い出させてくれる存在として紹介しています。',
    },
  },
  {
    date: '2026-10-19',
    name: 'みなみまなぶのブログ',
    source: { zh: '日本・Hatena Blog', en: 'Japan · Hatena Blog', ja: '日本・はてなブログ' },
    articleLang: JAPANESE,
    url: 'https://mcnang.hatenablog.com/entry/2026/10/19/233609',
    summary: {
      zh: '作者平時也是貝斯手，連續兩天到東京 BLUE NOTE PLACE 看 Ponpon 的演出。文章從樂手的角度記錄現場，提到歌聲、口哨與吉他交錯時，聽起來像不只一個人在演奏，也寫到安可曲〈Route 66〉的洗衣板對奏。',
      en: "The author, who also plays bass, saw Ponpon at BLUE NOTE PLACE in Tokyo on two consecutive days. This musician's-eye report describes how her voice, whistling, and guitar weave together until it sounds like more than one player, and covers the washboard exchanges in the encore, \"Route 66.\"",
      ja: 'ベーシストとしても活動する筆者が、東京・BLUE NOTE PLACEでの公演を2日続けて鑑賞したライブレポート。歌と口笛とギターが入り混じり、一人ではなく複数の奏者がいるように聴こえたことや、アンコール「Route 66」でのウォッシュボードの掛け合いを、演奏者の視点で綴っています。',
    },
  },
];
