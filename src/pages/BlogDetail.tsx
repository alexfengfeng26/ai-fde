import { useParams, Link } from 'react-router-dom';
import { Eye, Heart, ArrowLeft, Clock, Share2, Bookmark } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { trpc } from '@/providers/trpc';

export default function BlogDetail() {
  const { isDark } = useTheme();
  const { id } = useParams<{ id: string }>();
  const postId = Number(id);

  const { data: post, isLoading } = trpc.post.byId.useQuery({ id: postId });

  if (isLoading) {
    return (
      <div className={`min-h-screen flex items-center justify-center pt-[70px] ${isDark ? 'bg-mars-bg' : 'bg-mars-bg-light'}`}>
        <div className="w-8 h-8 border-2 border-mars-accent border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className={`min-h-screen flex items-center justify-center pt-[70px] ${isDark ? 'bg-mars-bg' : 'bg-mars-bg-light'}`}>
        <div className="pixel-card text-center">
          <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>观察不存在</h2>
          <Link to="/blog" className="pixel-btn text-sm py-2 px-4">返回前沿观察</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={isDark ? 'bg-mars-bg pixel-grid-bg' : 'bg-mars-bg-light pixel-grid-bg'}>
      <section className="pt-4 pb-12">
        <div className="pixel-container max-w-3xl">
          <Link to="/blog" className={`inline-flex items-center gap-1 text-xs mb-6 hover:text-mars-accent transition-colors ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
            <ArrowLeft size={14} /> 返回前沿观察
          </Link>

          <div className="pixel-card mb-6">
            <div className="flex gap-2 flex-wrap mb-4">
              {post.tags?.split(',').map(tag => (
                <span key={tag} className="text-[10px] px-2 py-0.5 border border-mars-accent/30 text-mars-accent font-medium">{tag.trim()}</span>
              ))}
            </div>
            <h1 className={`text-2xl md:text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{post.title}</h1>
            <div className={`flex items-center gap-4 text-xs mb-6 pb-6 border-b ${isDark ? 'border-mars-border' : 'border-mars-border-light'}`}>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-mars-accent/20 border border-mars-accent/40 flex items-center justify-center text-xs font-bold text-mars-accent">{post.authorAvatar}</div>
                <span className={isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}>{post.author}</span>
              </div>
              <span className="flex items-center gap-1"><Clock size={12} />{new Date(post.createdAt).toLocaleDateString()}</span>
              <span className="flex items-center gap-1"><Eye size={12} />{post.views}</span>
              <span className="flex items-center gap-1"><Heart size={12} />{post.likes}</span>
            </div>
            <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{post.summary}</p>
            {post.content && (
              <div className={`text-sm leading-[1.8] whitespace-pre-wrap ${isDark ? 'text-mars-text' : 'text-mars-text-light'}`}>{post.content}</div>
            )}
            <div className={`flex items-center gap-2 pt-6 mt-6 border-t ${isDark ? 'border-mars-border' : 'border-mars-border-light'}`}>
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs border-2 border-mars-border hover:border-mars-accent hover:text-mars-accent transition-all">
                <Heart size={14} /> 点赞
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs border-2 border-mars-border hover:border-mars-accent hover:text-mars-accent transition-all">
                <Bookmark size={14} /> 收藏
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs border-2 border-mars-border hover:border-mars-accent hover:text-mars-accent transition-all">
                <Share2 size={14} /> 分享
              </button>
            </div>
          </div>
          <div className="pixel-card flex items-center gap-4">
            <div className="w-14 h-14 bg-mars-accent/20 border-2 border-mars-accent/40 flex items-center justify-center text-xl font-bold text-mars-accent">{post.authorAvatar}</div>
            <div>
              <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{post.author}</h4>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>FDE社区创作者</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
