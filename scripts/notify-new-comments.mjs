/**
 * 留言板新留言的 Telegram 通知，由 .github/workflows/comment-notify.yml 定時執行。
 *
 * 為什麼不在網頁裡直接發：瀏覽器端的程式碼任何人都看得到，機器人密鑰放進網頁就等於公開
 * （VITE_ 開頭的變數會在建置時直接寫進 JS）。改由 GitHub Actions 在伺服器端讀 Firebase
 * 留言、發 Telegram，密鑰只存在 GitHub Secrets。
 *
 * 狀態：STATE_FILE 記錄「已通知過的最新一筆留言 key」。Firebase 用 POST 新增留言時，key 由
 * 伺服器依時間產生、可直接依字串排序，比留言裡由瀏覽器自己填的 timestamp 可靠。
 * 沒有狀態檔（第一次執行，或 GitHub 快取過期）時只記下目前最新的 key，不補發舊留言。
 */
import { readFile, writeFile, mkdir, appendFile } from 'node:fs/promises';
import { dirname } from 'node:path';

const COMMENTS_URL = process.env.COMMENTS_URL || 'https://ponpon-fans-default-rtdb.firebaseio.com/comments.json';
const TELEGRAM_API = process.env.TELEGRAM_API || 'https://api.telegram.org';
const STATE_FILE = process.env.STATE_FILE || '.comment-notify/last-key.txt';
// 貼進 GitHub Secrets 時常不小心帶到前後空白，空白會讓 Telegram 回 404
const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

// GitHub 的機器偶爾連不上 Telegram 或 Firebase（連線逾時）。這種網路錯誤重試幾次，還是不行就結束、
// 留到下一輪處理（狀態只在發送成功後才前進，不會漏發），不讓流程變紅、寄失敗通知信。
// HTTP 錯誤（例如密鑰錯誤的 401）不在這裡處理，照樣失敗，才看得到問題。
const RETRY_DELAY_MS = Number(process.env.RETRY_DELAY_MS ?? 5000);
const fetchOrWait = async (url, options) => {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fetch(url, { ...options, signal: AbortSignal.timeout(20000) });
    } catch (e) {
      if (attempt < 3) {
        await new Promise((r) => setTimeout(r, attempt * RETRY_DELAY_MS));
        continue;
      }
      // 只印主機名稱，網址裡有密鑰
      console.log(`::warning::${new URL(url).host} unreachable (${e.cause?.code || e.name}); will retry on the next run.`);
      process.exit(0);
    }
  }
};

// 告訴 workflow 狀態有沒有變、最新的 key 是什麼，變了才存快取
const saveState = async (key) => {
  await mkdir(dirname(STATE_FILE), { recursive: true });
  await writeFile(STATE_FILE, key + '\n');
  if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `changed=true\nlast_key=${key}\n`);
};

if (!token || !chatId) {
  console.log('Telegram secrets are not set; skipping.');
  process.exit(0);
}

// 格式不對時 Telegram 只會回 404 Not Found，這裡先檢查並說明哪裡不對。
// 只印字元數和機器人編號（冒號前的數字，不是機密），不印密鑰本身。
const tokenShape = /^(\d+):[A-Za-z0-9_-]{30,}$/.exec(token);
if (!tokenShape) {
  const [idPart, ...rest] = token.split(':');
  const secretPart = rest.join(':');
  // 不屬於密鑰的符號（引號、括號、句點…）印出來不會洩漏密鑰，可以直接看出多貼了什麼
  const stray = [...new Set(token.replace(/[A-Za-z0-9_\-:]/g, ''))].join(' ');
  const problems = [
    !token.includes(':') && 'no ":" (a full-width "：" does not count)',
    rest.length > 1 && `${rest.length} ":" instead of 1`,
    token.includes(':') && !/^\d+$/.test(idPart) && `${idPart.length} characters before ":" are not all digits`,
    token.includes(':') && `${idPart.length} characters before ":" and ${secretPart.length} after (BotFather gives about 10 and 35)`,
    /[^\x21-\x7e]/.test(token) && 'spaces or non-ASCII characters inside',
    /^bot/i.test(token) && 'starts with "bot" (paste only the token)',
    stray && `characters that never appear in a token: ${JSON.stringify(stray)}`,
  ].filter(Boolean);
  throw new Error(`TELEGRAM_BOT_TOKEN is not in the <bot id>:<secret> format BotFather gives (${token.length} characters${problems.length ? '; ' + problems.join('; ') : ''}).`);
}
console.log(`Using bot ${tokenShape[1]}.`);

const res = await fetchOrWait(COMMENTS_URL);
if (!res.ok) throw new Error(`Firebase responded ${res.status}`);
const data = (await res.json()) || {};
const keys = Object.keys(data).sort();
if (keys.length === 0) {
  console.log('No comments yet.');
  process.exit(0);
}

const lastKey = (await readFile(STATE_FILE, 'utf8').catch(() => '')).trim();
if (!lastKey) {
  await saveState(keys[keys.length - 1]);
  console.log('No saved state; starting from the newest comment without sending old ones.');
  process.exit(0);
}

const fresh = keys.filter((k) => k > lastKey);
for (const key of fresh) {
  const c = data[key] || {};
  // 網頁上有字數限制，但直接打 Firebase 可以繞過，這裡再截一次，避免超過 Telegram 的 4096 字上限
  // 最後一行的留言編號給 scripts/apply-telegram-replies.mjs 用：對這則通知按「回覆」就能回覆網站上的留言
  const text = `🎉 粉絲網站有新留言囉！\n\n👤 暱稱：${String(c.name ?? '').slice(0, 100)}\n💬 內容：${String(c.content ?? '').slice(0, 1500)}\n\n↩️ 直接回覆這則訊息，就能在網站上回覆這則留言\n🔑 留言編號：${key}`;
  const tg = await fetchOrWait(`${TELEGRAM_API}/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text }),
  });
  // 錯誤訊息不帶網址，避免把密鑰印進 log；Telegram 的 description（例如 Unauthorized、chat not found）不含密鑰
  if (!tg.ok) {
    const description = await tg.json().then((b) => b.description, () => '');
    throw new Error(`Telegram responded ${tg.status}${description ? ` (${description})` : ''} for comment ${key}`);
  }
  // 每發一則就存一次，後面失敗時重跑不會重複通知前面的
  await saveState(key);
}
console.log(`Sent ${fresh.length} notification(s).`);
