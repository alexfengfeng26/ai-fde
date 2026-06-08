import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Code, Search, Download, Star, ShoppingCart, Filter, ChevronRight } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { trpc } from '@/providers/trpc';
import { Pagination } from '@/components/Pagination';

const sourceCategories = ['全部', '开源免费', '付费精品'];

export default function SourceMarket() {
  const { isDark } = useTheme();
  const [activeCat, setActiveCat] = useState('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  const { data, isLoading } = trpc.source.list.useQuery({
    page,
    pageSize: 4,
    category: activeCat === '全部' ? undefined : activeCat,
    search: searchQuery || undefined,
  });

  return (
    <div className={isDark ? 'bg-mars-bg pixel-grid-bg' : 'bg-mars-bg-light pixel-grid-bg'}>
      <section className="pt-4 pb-8">
        <div className="pixel-container">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <Code size={28} className="text-mars-accent" />
                <h1 className={`text-3xl md:text-4xl font-bold ${isDark ? 'text-white' : 'text-mars-text-light'}`}>部署模板库</h1>
              </div>
              <p className={`text-sm ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>沉淀部署脚本、发布清单、观测看板和交付模板</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
              <div className="relative w-full md:w-64 lg:w-80">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-mars-text-muted" />
                <input type="text" placeholder="搜索模板..." value={searchQuery} onChange={e => { setSearchQuery(e.target.value); setPage(1); }} className="pixel-input pl-9 w-full" />
              </div>
              <button className="pixel-btn text-sm py-2 px-4 whitespace-nowrap"><ShoppingCart size={14} /> 发布模板</button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            <Filter size={14} className="text-mars-accent mr-1 self-center" />
            {sourceCategories.map(c => (
              <button key={c} onClick={() => { setActiveCat(c); setPage(1); }}
                className={`px-3 py-1.5 text-xs font-medium border-2 transition-all ${activeCat === c ? 'border-mars-accent bg-mars-accent-dim text-mars-accent' : isDark ? 'border-mars-border text-mars-text-muted hover:border-mars-accent/30' : 'border-mars-border-light text-mars-text-muted-light hover:border-mars-accent/30'}`}>{c}</button>
            ))}
          </div>

          {isLoading ? (
            <div className="text-center py-10">
              <div className="w-8 h-8 border-2 border-mars-accent border-t-transparent animate-spin mx-auto" />
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 gap-6">
                {data?.items.map(item => (
                  <div key={item.id} className="pixel-card group cursor-pointer">
                    <div className="flex items-start justify-between mb-3">
                      <Link to={`/source/${item.id}`} className="flex-1">
                        <h3 className={`text-base font-bold group-hover:text-mars-accent transition-colors ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{item.title}</h3>
                      </Link>
                      <span className={`text-sm font-pixel font-bold ml-2 ${item.price === '免费' ? 'text-mars-accent' : 'text-mars-gold'}`}>{item.price}</span>
                    </div>
                    <p className={`text-xs mb-4 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{item.desc}</p>
                    <div className="flex gap-2 flex-wrap mb-4">
                      {item.tags?.split(',').map(t => (
                        <span key={t} className="text-[10px] px-2 py-0.5 border border-mars-accent/30 text-mars-accent font-medium">{t.trim()}</span>
                      ))}
                    </div>
                    <div className={`flex items-center justify-between pt-3 border-t ${isDark ? 'border-mars-border' : 'border-mars-border-light'}`}>
                      <div className={`flex items-center gap-4 text-xs ${isDark ? 'text-mars-text-muted/60' : 'text-mars-text-muted-light/60'}`}>
                        <span className="flex items-center gap-1"><Download size={12} />{item.downloads}</span>
                        <span className="flex items-center gap-1"><Star size={12} className="text-mars-warning" />{item.stars}</span>
                      </div>
                      <Link to={`/source/${item.id}`} className="text-xs text-mars-accent flex items-center gap-1 hover:underline">
                        查看详情 <ChevronRight size={12} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
              <Pagination current={page} total={data?.totalPages || 1} onChange={setPage} />
            </>
          )}
        </div>
      </section>
    </div>
  );
}
