import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Users, ArrowLeft, MessageSquare, Eye, Clock, Send, ThumbsUp, Lock } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/hooks/useAuth';
import { trpc } from '@/providers/trpc';

export default function CommunityDetail() {
  const { isDark } = useTheme();
  const { id } = useParams<{ id: string }>();
  const topicId = Number(id);
  const [replyText, setReplyText] = useState('');
  const utils = trpc.useUtils();
  const { isAuthenticated } = useAuth();

  const { data, isLoading } = trpc.topic.byId.useQuery({ id: topicId });
  const replyMutation = trpc.topic.reply.useMutation({
    onSuccess: () => {
      utils.topic.byId.invalidate({ id: topicId });
      setReplyText('');
    },
  });

  const topic = data?.topic;
  const repliesList = data?.replies || [];

  if (isLoading) {
    return (
      <div className={`min-h-screen flex items-center justify-center pt-[70px] ${isDark ? 'bg-mars-bg' : 'bg-mars-bg-light'}`}>
        <div className="w-8 h-8 border-2 border-mars-accent border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!topic) {
    return (
      <div className={`min-h-screen flex items-center justify-center pt-[70px] ${isDark ? 'bg-mars-bg' : 'bg-mars-bg-light'}`}>
        <div className="pixel-card text-center">
          <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>话题不存在</h2>
          <Link to="/community" className="pixel-btn text-sm py-2 px-4">返回社区</Link>
        </div>
      </div>
    );
  }

  const handleReply = async () => {
    if (!replyText.trim()) return;
    if (!isAuthenticated) return;
    try {
      await replyMutation.mutateAsync({
        topicId,
        content: replyText.trim(),
      });
    } catch {
      // handled by mutation
    }
  };

  return (
    <div className={isDark ? 'bg-mars-bg pixel-grid-bg' : 'bg-mars-bg-light pixel-grid-bg'}>
      <section className="pt-4 pb-12">
        <div className="pixel-container max-w-3xl">
          <Link to="/community" className={`inline-flex items-center gap-1 text-xs mb-6 hover:text-mars-accent transition-colors ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
            <ArrowLeft size={14} /> 返回社区
          </Link>

          <div className="pixel-card mb-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-mars-accent/20 border-2 border-mars-accent/30 flex items-center justify-center shrink-0">
                <Users size={18} className="text-mars-accent" />
              </div>
              <span className="text-mars-accent border border-mars-accent/30 px-1.5 py-0.5 text-[10px] font-medium">{topic.tag}</span>
            </div>
            <h1 className={`text-xl md:text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{topic.title}</h1>
            <div className={`flex items-center gap-4 text-xs mb-6 pb-4 border-b ${isDark ? 'border-mars-border' : 'border-mars-border-light'}`}>
              <span className={isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}>作者: {topic.author}</span>
              <span className="flex items-center gap-1"><MessageSquare size={12} />{topic.replies}回复</span>
              <span className="flex items-center gap-1"><Eye size={12} />{topic.views}</span>
              <span className="flex items-center gap-1"><Clock size={12} />{new Date(topic.createdAt).toLocaleDateString()}</span>
            </div>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-mars-text' : 'text-mars-text-light'}`}>{topic.content}</p>
            <div className="flex gap-2 mt-4">
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs border-2 border-mars-border hover:border-mars-accent hover:text-mars-accent transition-all">
                <ThumbsUp size={14} /> 赞同
              </button>
            </div>
          </div>

          {repliesList.length > 0 && (
            <div className="mb-6">
              <h3 className={`text-sm font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>
                <MessageSquare size={16} className="text-mars-accent" /> {repliesList.length} 条回复
              </h3>
              <div className="space-y-3">
                {repliesList.map((reply) => (
                  <div key={reply.id} className="pixel-card">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-7 h-7 bg-mars-accent/20 border border-mars-accent/40 flex items-center justify-center text-xs font-bold text-mars-accent">{reply.authorAvatar}</div>
                      <span className={`text-xs font-medium ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{reply.author}</span>
                      <span className={`text-[10px] ${isDark ? 'text-mars-text-muted/60' : 'text-mars-text-muted-light/60'}`}>{new Date(reply.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className={`text-sm ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{reply.content}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {isAuthenticated ? (
            <div className="pixel-card">
              <h4 className={`text-sm font-bold mb-3 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>发表回复</h4>
              <textarea
                value={replyText}
                onChange={e => setReplyText(e.target.value)}
                placeholder="写下你的想法..."
                className="pixel-input min-h-[100px] resize-none mb-3 text-sm"
              />
              <button onClick={handleReply} disabled={replyMutation.isPending} className="pixel-btn text-sm py-2 px-6">
                <Send size={14} /> {replyMutation.isPending ? '发送中...' : '发送回复'}
              </button>
            </div>
          ) : (
            <div className={`pixel-card text-center py-8 ${isDark ? '' : ''}`}>
              <Lock size={24} className={`mx-auto mb-2 opacity-40 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`} />
              <p className={`text-sm mb-3 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>登录后才能发表回复</p>
              <Link to="/login" className="pixel-btn text-sm py-2 px-4">去登录</Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
