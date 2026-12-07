/**
 * 在 Telegram 回覆留言通知 → 寫成網站上的「管理員回覆」。
 * 由 .github/workflows/comment-replies.yml 在每次通知流程跑完後執行。
 *
 * 流程：用 getUpdates 讀機器人收到的訊息，只處理「通知那個對話」裡、對留言通知按「回覆」的文字，
 * 從被回覆的通知裡取出留言編號（scripts/notify-new-comments.mjs 寫在通知最後一行），
 * 用 Firebase 服務帳戶把文字寫進那則留言的 adminReply，再回一則確認訊息。
 * 再回覆同一則通知會取代原本的回覆；回覆「刪除回覆」會把它拿掉。
 *
 * 不用存狀態：處理完一則就用 offset 向 Telegram 確認，已確認的訊息之後不會再收到；
 * 中途失敗的會在下次重試（寫入同樣的內容沒有副作用）。
 */
import { createSign } from 'node:crypto';

const DB_URL = process.env.FIREBASE_DB_URL || 'https://ponpon-fans-default-rtdb.firebaseio.com';
const TELEGRAM_API = process.env.TELEGRAM_API || 'https://api.telegram.org';
const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT?.trim();

const REPLY_MAX = 500; // 和資料庫規則裡 adminReply 的上限一致
const KEY_PATTERN = /留言編號：([-\w]+)/;
const DELETE_WORDS = ['刪除回覆', '删除回复'];

if (!token || !chatId || !serviceAccount) {
  console.log('Telegram or Firebase secrets are not set; skipping.');
  process.exit(0);
}

// GitHub 的機器偶爾連不上 Telegram（連線逾時）。這種網路錯誤重試幾次，還是不行就結束、留到下一輪
// （還沒確認的訊息 Telegram 會保留，5 分鐘後再處理），不讓流程變紅、寄失敗通知信。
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

const tg = async (method, body) => {
  const res = await fetchOrWait(`${TELEGRAM_API}/bot${token}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body ?? {}),
  });
  const data = await res.json().catch(() => ({}));
  // 錯誤訊息不帶網址，避免把密鑰印進 log
  if (!res.ok || !data.ok) {
    const err = new Error(`Telegram ${method} responded ${res.status}${data.description ? ` (${data.description})` : ''}`);
    err.status = res.status;
    throw err;
  }
  return data.result;
};

// 服務帳戶 → Google OAuth 存取權杖（用私鑰簽一個 JWT 去換），有了它寫 Realtime Database 不受安全規則限制
let accessToken;
const getAccessToken = async () => {
  if (accessToken) return accessToken;
  const sa = JSON.parse(serviceAccount);
  const now = Math.floor(Date.now() / 1000);
  const b64url = (s) => Buffer.from(s).toString('base64url');
  const unsigned = `${b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))}.${b64url(JSON.stringify({
    iss: sa.client_email,
    scope: 'https://www.googleapis.com/auth/firebase.database https://www.googleapis.com/auth/userinfo.email',
    aud: sa.token_uri,
    iat: now,
    exp: now + 3600,
  }))}`;
  const signature = createSign('RSA-SHA256').update(unsigned).sign(sa.private_key).toString('base64url');
  const res = await fetchOrWait(sa.token_uri, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${signature}` }),
  });
  if (!res.ok) throw new Error(`Google token endpoint responded ${res.status}`);
  accessToken = (await res.json()).access_token;
  return accessToken;
};

const db = async (method, path, body) => {
  const url = `${DB_URL}/${path}.json?access_token=${encodeURIComponent(await getAccessToken())}`;
  const res = await fetchOrWait(url, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`Firebase ${method} ${path} responded ${res.status}`);
  return res.json();
};

// 對方設過 webhook 時 getUpdates 會回 409，先拿掉 webhook 再讀（機器人只用來發通知、收回覆，不需要 webhook）
let updates;
try {
  updates = await tg('getUpdates', { allowed_updates: ['message'] });
} catch (e) {
  if (e.status !== 409) throw e;
  await tg('deleteWebhook');
  updates = await tg('getUpdates', { allowed_updates: ['message'] });
}

let applied = 0;
for (const update of updates) {
  const msg = update.message;
  // 只處理通知送去的那個對話；別人私訊機器人一律略過（也不回應）
  if (msg && String(msg.chat?.id) === chatId) {
    const answer = (text) => tg('sendMessage', { chat_id: chatId, text, reply_to_message_id: msg.message_id });
    const key = msg.reply_to_message?.text?.match(KEY_PATTERN)?.[1];
    const text = msg.text?.trim();

    if (!msg.reply_to_message) {
      await answer('想回覆網站留言的話，請對那則「🎉 粉絲網站有新留言囉！」通知按「回覆」再輸入內容。');
    } else if (!key) {
      await answer('這則訊息沒有留言編號（可能是比較舊的通知），沒辦法回覆。舊留言請到 Firebase 主控台回覆。');
    } else if (!text) {
      await answer('目前只支援文字回覆。');
    } else if (!(await db('GET', `comments/${key}`))) {
      await answer('找不到這則留言，可能已經被刪除了。');
    } else if (DELETE_WORDS.includes(text)) {
      await db('DELETE', `comments/${key}/adminReply`);
      await answer('🗑 已刪除網站上的回覆。');
      applied++;
    } else {
      const reply = text.slice(0, REPLY_MAX);
      await db('PATCH', `comments/${key}`, { adminReply: reply });
      await answer(`✅ 已回覆，網站上 30 秒內會顯示：\n「${reply}」${text.length > REPLY_MAX ? `\n（超過 ${REPLY_MAX} 字，後面已截掉）` : ''}`);
      applied++;
    }
  }
  // 處理完就確認，之後不會再收到這則
  await tg('getUpdates', { offset: update.update_id + 1, limit: 1, allowed_updates: ['message'] });
}
console.log(`Checked ${updates.length} Telegram message(s), applied ${applied} reply change(s).`);
