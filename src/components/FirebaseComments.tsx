import React, { useEffect, useState } from 'react';
import { Sparkles, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import CommentForm, { COMMENTS_URL } from './CommentForm';

interface Comment {
  id: string;
  name: string;
  content: string;
  timestamp: number;
  adminReply?: string;
}

interface FirebaseCommentsProps {
  lang: 'zh' | 'en' | 'ja';
  t: any;
}

const FirebaseComments: React.FC<FirebaseCommentsProps> = ({ lang, t }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchComments = async () => {
    try {
      const res = await fetch(COMMENTS_URL);
      const data = await res.json();
      if (data && !data.error) {
        const parsedComments = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        // Sort descending by timestamp
        parsedComments.sort((a, b) => b.timestamp - a.timestamp);
        setComments(parsedComments);
      } else {
        if (data?.error) {
          console.error('Firebase Error:', data.error);
        }
        setComments([]);
      }
    } catch (error) {
      console.error('Error fetching comments:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();

    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchComments, 30000);
    return () => clearInterval(interval);
  }, []);

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString(
      lang === 'zh' ? 'zh-TW' : lang === 'ja' ? 'ja-JP' : 'en-US',
      {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }
    );
  };

  return (
    <div className="w-full" id="fan-lounge">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <p className="text-gray-300 text-sm leading-relaxed">{t.welcome}</p>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 w-fit shrink-0">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-medium text-emerald-500">{t.tag_no_login}</span>
        </div>
      </div>

      <div className="mb-12">
        <CommentForm onSent={fetchComments} />
      </div>

      {/* Comments List */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
          {lang === 'zh' ? '最新留言' : lang === 'ja' ? '最新のコメント' : 'Latest Comments'}
          <span className="text-sm font-normal text-gray-500 bg-white/5 px-2 py-0.5 rounded-full">
            {comments.length}
          </span>
        </h3>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          </div>
        ) : comments.length === 0 ? (
          <div className="text-center py-12 text-gray-500 bg-white/[0.01] rounded-xl border border-white/5">
            {lang === 'zh' ? '目前還沒有留言，來搶頭香吧！' :
             lang === 'ja' ? 'まだコメントがありません。最初のコメントを書きましょう！' :
             'No comments yet. Be the first to comment!'}
          </div>
        ) : (
          <AnimatePresence>
            {comments.map((comment) => (
              <motion.div
                key={comment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold/20 to-amber-500/20 flex items-center justify-center border border-gold/20">
                      <span className="text-gold font-bold text-lg">
                        {comment.name ? comment.name.charAt(0).toUpperCase() : '?'}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-white">{comment.name || 'Anonymous'}</h4>
                      <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-0.5">
                        <Clock className="w-3 h-3" />
                        <span>{formatDate(comment.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-gray-300 leading-relaxed whitespace-pre-wrap pl-[52px]">
                  {comment.content}
                </p>

                {/* Admin Reply Display (edited from the Firebase console) */}
                {comment.adminReply && (
                  <div className="mt-4 ml-[52px] pl-4 border-l-2 border-gold/50 bg-gold/5 p-3 rounded-r-xl">
                    <div className="text-gold font-bold text-xs mb-1 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      {lang === 'zh' ? '管理員回覆：' : lang === 'ja' ? '管理人からの返信：' : 'Admin Reply:'}
                    </div>
                    <div className="text-gray-300 text-sm whitespace-pre-wrap">{comment.adminReply}</div>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};

export default FirebaseComments;
