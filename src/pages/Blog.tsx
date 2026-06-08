import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Eye, Heart, Search, Filter, Flame } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { trpc } from '@/providers/trpc';
import { Pagination } from '@/components/Pagination';

const categories = ['全部', 'FDE', 'AI部署', 'K8s', 'CI/CD', '可观测性', '边缘部署', '安全合规', '平台工程', '职业趋势'];

export default function Blog() {
  const { isDark } = useTheme();
  const [activeCategory, setActiveCategory] = useState('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  const { data, isLoading } = trpc.post.list.useQuery({
    page,
    pageSize: 6,
    category: activeCategory === '全部' ? undefined : activeCategory,
    search: searchQuery || undefined,
  });

  return (
    <div className={isDark ? 'bg-mars-bg pixel-grid-bg' : 'bg-mars-bg-light pixel-grid-bg'}>
      <section className="pt-4 pb-8">
        <div className="pixel-container">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <BookOpen size={28} className="text-mars-accent" />
                <h1 className={`text-3xl md:text-4xl font-bold ${isDark ? 'text-white' : 'text-mars-text-light'}`}>前沿观察</h1>
              </div>
              <p className={`text-sm ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>追踪AI应用上线、云原生交付和部署工程趋势</p>
            </div>
            <div className="relative w-full md:w-64 lg:w-80">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-mars-text-muted" />
              <input type="text" placeholder="搜索观察..." value={searchQuery} onChange={e => { setSearchQuery(e.target.value); setPage(1); }} className="pixel-input pl-9 w-full" />
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap mt-4">
            <Filter size={14} className="text-mars-accent mr-1" />
            {categories.map(cat => (
              <button key={cat} onClick={() => { setActiveCategory(cat); setPage(1); }}
                className={`px-3 py-1.5 text-xs font-medium border-2 transition-all ${activeCategory === cat ? 'border-mars-accent bg-mars-accent-dim text-mars-accent' : isDark ? 'border-mars-border text-mars-text-muted hover:border-mars-accent/30' : 'border-mars-border-light text-mars-text-muted-light hover:border-mars-accent/30'}`}>{cat}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="pixel-container">
          {isLoading ? (
            <div className="text-center py-20">
              <div className="w-8 h-8 border-2 border-mars-accent border-t-transparent animate-spin mx-auto" />
              <p className={`text-sm mt-4 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>加载中...</p>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data?.items.map((post, i) => (
                  <article key={post.id} className="pixel-card group cursor-pointer animate-pixel-slide-up" style={{ animationDelay: `${i * 0.05}s` }}>
                    <Link to={`/blog/${post.id}`}>
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex gap-2 flex-wrap">
                          {post.tags?.split(',').map(tag => (
                            <span key={tag} className="text-[10px] px-2 py-0.5 border border-mars-accent/30 text-mars-accent font-medium">{tag.trim()}</span>
                          ))}
                        </div>
                        {post.isHot ? <span className="flex items-center gap-1 text-[10px] text-mars-danger font-bold"><Flame size={12} /> HOT</span> : null}
                      </div>
                      <h3 className={`text-base font-bold mb-2 line-clamp-2 group-hover:text-mars-accent transition-colors ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{post.title}</h3>
                      <p className={`text-xs line-clamp-2 mb-4 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{post.summary}</p>
                      <div className={`flex items-center justify-between pt-3 border-t ${isDark ? 'border-mars-border' : 'border-mars-border-light'}`}>
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-mars-accent/20 border border-mars-accent/40 flex items-center justify-center text-[10px] font-bold text-mars-accent">{post.authorAvatar}</div>
                          <span className={`text-xs ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{post.author}</span>
                        </div>
                        <div className={`flex items-center gap-3 text-[11px] ${isDark ? 'text-mars-text-muted/60' : 'text-mars-text-muted-light/60'}`}>
                          <span className="flex items-center gap-1"><Eye size={12} />{post.views}</span>
                          <span className="flex items-center gap-1"><Heart size={12} />{post.likes}</span>
                        </div>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>

              {(!data?.items.length) && (
                <div className="text-center py-20">
                  <p className={`text-sm ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>没有找到相关观察</p>
                </div>
              )}

              <Pagination current={page} total={data?.totalPages || 1} onChange={setPage} />
            </>
          )}
        </div>
      </section>
    </div>
  );
}
