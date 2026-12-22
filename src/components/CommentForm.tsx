import { useId, useRef, useState, type FC, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

export const COMMENTS_URL = 'https://ponpon-fans-default-rtdb.firebaseio.com/comments.json';
// 上限和 Firebase 資料庫規則一致，超過會被拒絕
const NAME_MAX = 30;
const CONTENT_MAX = 500;

interface Props {
  /** 送出成功後呼叫（例如重新載入留言列表） */
  onSent?: () => void;
}

/** 留言表單，首頁和留言板共用。先選題目再寫，或直接寫都可以 */
const CommentForm: FC<Props> = ({ onSent }) => {
  const { t } = useTranslation();
  const text = (t as any).comments.form;
  const questions = text.questions as { tag: string; q: string; hint: string }[];

  const [picked, setPicked] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const id = useId();

  // 選了題目就在內容前面標上主題，留言板上才看得懂在回答什麼
  const prefix = picked === null ? '' : `【${questions[picked].tag}】`;
  const max = CONTENT_MAX - prefix.length;
  const sending = status === 'sending';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContent = content.trim();
    if (!trimmedName || !trimmedContent || sending) return;

    setStatus('sending');
    try {
      const res = await fetch(COMMENTS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: trimmedName, content: prefix + trimmedContent, timestamp: Date.now() }),
      });
      // 被資料庫規則拒絕時 fetch 不會丟錯誤，要自己看狀態碼
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      // 新留言的 Telegram 通知由 GitHub Actions 定時發送（.github/workflows/comment-notify.yml），
      // 機器人密鑰不能放在網頁裡，否則任何訪客都看得到。
      setContent('');
      setPicked(null);
      setStatus('sent');
      onSent?.();
    } catch (error) {
      console.error('Error submitting comment:', error);
      setStatus('failed'); // 保留已經寫好的文字，讓訪客可以再試一次
    }
  };

  const field = 'w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-transparent transition-all';

  return (
    <form onSubmit={handleSubmit} className="text-left">
      <div className="flex flex-wrap gap-2 mb-4">
        {questions.map((item, i) => (
          <button
            key={item.tag}
            type="button"
            aria-pressed={picked === i}
            onClick={() => {
              setPicked(picked === i ? null : i);
              contentRef.current?.focus();
            }}
            className={`px-4 py-2 rounded-full border text-sm text-left transition-colors ${picked === i ? 'border-gold bg-gold/15 text-gold' : 'border-white/15 text-gray-300 hover:border-gold/60 hover:text-gold'}`}
          >
            {item.q}
          </button>
        ))}
      </div>

      <label htmlFor={`${id}-content`} className="sr-only">{text.content}</label>
      <textarea
        id={`${id}-content`}
        ref={contentRef}
        value={content}
        onChange={(e) => { setContent(e.target.value); if (status !== 'sending') setStatus('idle'); }}
        placeholder={picked === null ? text.placeholder : questions[picked].hint}
        required
        rows={3}
        maxLength={max}
        className={`${field} resize-y`}
      />
      {/* 快到上限才顯示字數 */}
      {content.length > max - 100 && (
        <p className="mt-1 text-right text-xs text-gray-500 tabular-nums">{content.length} / {max}</p>
      )}

      <div className="mt-3 flex flex-col sm:flex-row gap-3">
        <label htmlFor={`${id}-name`} className="sr-only">{text.name}</label>
        <input
          id={`${id}-name`}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={text.name}
          autoComplete="nickname"
          required
          maxLength={NAME_MAX}
          className={`${field} sm:flex-1`}
        />
        <button
          type="submit"
          disabled={sending || !name.trim() || !content.trim()}
          className="flex items-center justify-center gap-2 px-8 py-3 bg-gold hover:bg-gold-light text-dark font-bold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
        >
          <Send className="w-4 h-4" />
          <span>{sending ? text.sending : text.send}</span>
        </button>
      </div>

      <p role="status" className={`text-sm ${status === 'sent' ? 'mt-4 text-emerald-400' : status === 'failed' ? 'mt-4 text-red-400' : ''}`}>
        {status === 'sent' ? text.sent : status === 'failed' ? text.failed : ''}
      </p>
    </form>
  );
};

export default CommentForm;
