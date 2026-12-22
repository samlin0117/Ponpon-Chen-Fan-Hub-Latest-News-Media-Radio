/**
 * 新聞報導頁的卡片，由新到舊排列。首頁「最新收錄」也讀這份清單。
 * 文字放在語系檔的 news 區塊：article{id}（寫成「2026-10-06 標題 (原文：中文)」）、
 * article{id}Desc、source{id}（id 1 的媒體名稱是 source，沒有數字）。
 * 新增一篇：這裡加一筆，三個語系檔各補這三個欄位。
 */
export interface NewsArticle {
  id: number;
  url: string;
  image: string;
  /** 圖片裁切時保留上緣（人物頭部） */
  imageTop?: boolean;
}

export const newsArticles: NewsArticle[] = [
  { id: 13, url: 'https://partystar.media/73149', image: 'https://i0.wp.com/partystar.media/wp-content/uploads/2026/10/%E6%BC%94%E5%87%BA%E5%98%89%E8%B3%93-Ponpon-2.jpg?fit=1621%2C1080&ssl=1', imageTop: true },
  { id: 15, url: 'https://stars.udn.com/star/story/10092/9798632', image: 'https://pgw.udn.com.tw/gw/photo.php?u=https://uc.udn.com.tw/photo/t3/2026/10/06/35396081.jpg&M=1&s=Y&x=0&y=0&sw=1170&sh=780&sl=W&fw=800&exp=3600', imageTop: true },
  { id: 14, url: 'https://news.nextapple.com/entertainment/20261006/4F2C740F6CBBBA7E9E84EAEA727FE1C4', image: 'https://static-cdn.nextapple.tw/prod/2026-10/4F2C740F6CBBBA7E9E84EAEA727FE1C4/4d897bbf787a72a9bab2cf1f9ddf1848_1280.jpeg', imageTop: true },
  { id: 12, url: 'https://jazzguitartoday.com/2026/09/taiwianese-american-singer-and-guitarist-ponpon-chen/', image: 'https://jazzguitartoday.com/wp-content/uploads/2026/09/IMG_2169-copy.jpeg', imageTop: true },
  { id: 1, url: 'https://www.worldjournal.com/wj/story/121360/9063230', image: 'https://pgw.worldjournal.com/gw/photo.php?u=https://uc.udn.com.tw/photo/wj/realtime/2025/10/11/33336910.jpg&s=Y&x=0&y=19&sw=1280&sh=852&sl=W&fw=800&exp=3600' },
  { id: 10, url: 'https://www.instagram.com/p/DM2TUqZTFYx/', image: '/heavenraven-cover.JPG' },
  { id: 4, url: 'https://www.taipeitimes.com/News/taiwan/archives/2025/07/27/2003840999', image: 'https://img.taipeitimes.com/images/2025/07/27/P03-250727-601.jpg' },
  { id: 5, url: 'https://ocacnews.net/article/403781', image: 'https://ocacnews.net/storage/articleImages/20250722/M2_dbff1573ef73ec0a4780d7e1726880bc.jpeg' },
  { id: 8, url: 'https://ocacnews.net/article/403561', image: 'https://ocacnews.net/storage/articleImages/20250719/M2_yYFC1QYylcwhLOAcFiLFesVyj7ZJYaL5apEMScyD.jpg' },
  { id: 3, url: 'https://www.cna.com.tw/news/amov/202507180145.aspx', image: 'https://imgcdn.cna.com.tw/www/webphotos/WebOg/600/20250718/1365x716_469323157184.jpg' },
  { id: 6, url: 'https://shoutoutla.com/meet-ponpon-chen-singer-jazz-guitarist-songwriter/', image: 'https://shoutoutla.s3.us-west-1.amazonaws.com/wp-content/uploads/2024/04/c-PersonalPonponChen__IMG3539_1712979648617.jpg' },
  { id: 9, url: 'https://star.ettoday.net/news/1164745', image: 'https://cdn2.ettoday.net/images/3271/e3271688.jpg' },
  { id: 2, url: 'https://www.chinatimes.com/newspapers/20160824000626-260507?chdtv', image: 'https://images.chinatimes.com/newsphoto/2016-08-24/1024/BBC100_P_02_02.jpg', imageTop: true },
  { id: 11, url: 'https://news.ltn.com.tw/news/life/breakingnews/1327418', image: 'https://img.ltn.com.tw/Upload/news/600/2015/05/24/1327418_1.jpg' },
];

export const newsText = (news: Record<string, any>, id: number) => ({
  article: news[`article${id}`] as string,
  desc: news[`article${id}Desc`] as string,
  source: news[id === 1 ? 'source' : `source${id}`] as string,
});
