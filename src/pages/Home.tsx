import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Flame, TrendingUp, Eye, Heart, Clock, Briefcase, Crown, ArrowRight, ChevronRight, Star, Zap, Trophy } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { heroCode, stats, hotPosts, hotOrders } from '@/data/siteData';

// Typewriter effect component
function TypewriterEffect({ text, speed = 50 }: { text: string; speed?: number }) {
  const [displayText, setDisplayText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const indexRef = useRef(0);

  useEffect(() => {
    indexRef.current = 0;
    setDisplayText('');
    const interval = setInterval(() => {
      if (indexRef.current < text.length) {
        setDisplayText(text.slice(0, indexRef.current + 1));
        indexRef.current++;
      } else {
        clearInterval(interval);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  useEffect(() => {
    const blink = setInterval(() => setShowCursor(prev => !prev), 530);
    return () => clearInterval(blink);
  }, []);

  return (
    <span className="font-mono text-sm leading-relaxed whitespace-pre">
      {displayText}
      <span className={`inline-block w-2 h-4 bg-mars-accent ml-0.5 ${showCursor ? 'opacity-100' : 'opacity-0'}`} />
    </span>
  );
}

// Pixel star decoration
function PixelStars() {
  const stars = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: `${Math.random() * 3}s`,
    size: Math.random() > 0.5 ? 2 : 3,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map(star => (
        <div
          key={star.id}
          className="absolute bg-mars-accent animate-star-twinkle"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
            opacity: 0.4,
          }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  const { isDark } = useTheme();

  return (
    <div className={isDark ? 'bg-mars-bg pixel-grid-bg' : 'bg-mars-bg-light pixel-grid-bg'}>
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <PixelStars />

        {/* Decorative pixel blocks */}
        <div className="absolute top-20 left-10 w-4 h-4 border border-mars-accent/20 hidden lg:block" />
        <div className="absolute top-32 left-16 w-3 h-3 bg-mars-accent/10 hidden lg:block" />
        <div className="absolute bottom-40 right-20 w-6 h-6 border border-mars-accent/15 hidden lg:block" />
        <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-mars-accent/20 hidden lg:block" />

        <div className="pixel-container relative z-10 grid lg:grid-cols-2 gap-12 items-center py-20">
          {/* Left: Text */}
          <div className="animate-pixel-slide-up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border-2 border-mars-accent/30 bg-mars-accent-dim mb-6">
              <Zap size={14} className="text-mars-accent" />
              <span className="text-xs font-medium text-mars-accent">前沿部署工程师成长导航</span>
            </div>

            <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>
              FDE导航
              <span className="block text-2xl md:text-3xl mt-2 font-normal" style={{ color: isDark ? '#8888a0' : '#666680' }}>
                前沿部署工程师成长与工具导航
              </span>
            </h1>

            <p className={`text-base mb-8 max-w-lg ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
              FDE指前沿部署工程师，专注把AI应用、云原生服务和边缘节点稳定交付到真实生产环境。
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <Link to="/learn" className="pixel-btn">
                <Zap size={16} />
                查看能力图谱
              </Link>
              <Link to="/orders" className="pixel-btn-outline">
                <Briefcase size={16} />
                查看实战任务
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <div key={i} className="pixel-card p-4 flex flex-col items-center justify-center min-h-[90px]">
                  <div className="text-base md:text-lg font-bold text-mars-accent font-pixel leading-tight">{stat.value}</div>
                  <div className={`text-xs mt-1.5 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Code Editor */}
          <div className="hidden lg:block animate-pixel-fade-in">
            <div className="pixel-card p-0 overflow-hidden">
              {/* Title bar */}
              <div className={`flex items-center gap-2 px-4 py-3 border-b-2 ${isDark ? 'bg-[#1e293b] border-mars-border' : 'bg-gray-50 border-mars-border-light'}`}>
                <div className="flex gap-2">
                  <div className="w-3 h-3 bg-mars-danger" />
                  <div className="w-3 h-3 bg-mars-warning" />
                  <div className="w-3 h-3 bg-mars-accent" />
                </div>
                <span className={`text-xs ml-2 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>developer.js</span>
              </div>
              {/* Code content */}
              <div className={`p-5 ${isDark ? 'bg-[#0f172a]' : 'bg-white'}`}>
                <TypewriterEffect text={heroCode} speed={40} />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <span className="text-[10px] font-pixel">SCROLL</span>
          <div className="w-4 h-6 border-2 border-current flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-mars-accent animate-pixel-float" />
          </div>
        </div>
      </section>

      {/* ===== HOT POSTS SECTION ===== */}
      <section className="py-20">
        <div className="pixel-container">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Flame size={20} className="text-mars-accent" />
                <h2 className={`text-2xl md:text-3xl font-bold ${isDark ? 'text-white' : 'text-mars-text-light'}`}>
                  前沿观察
                </h2>
              </div>
              <p className={`text-sm ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
                聚焦AI上线、云原生交付、可观测性与部署安全
              </p>
            </div>
            <Link to="/blog" className="hidden sm:flex items-center gap-1 text-sm text-mars-accent hover:underline font-medium">
              查看更多 <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hotPosts.map((post, index) => (
              <article
                key={post.id}
                className="pixel-card group cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Link to={`/blog/${post.id}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex gap-2">
                      {post.tags.map(tag => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 border border-mars-accent/30 text-mars-accent font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                    {post.hot && (
                      <span className="flex items-center gap-1 text-[10px] text-mars-danger font-bold">
                        <Flame size={12} /> HOT
                      </span>
                    )}
                  </div>

                  <h3 className={`text-base font-bold mb-2 line-clamp-2 group-hover:text-mars-accent transition-colors ${isDark ? 'text-white' : 'text-mars-text-light'}`}>
                    {post.title}
                  </h3>

                  <p className={`text-xs line-clamp-2 mb-4 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
                    {post.summary}
                  </p>

                  <div className={`flex items-center justify-between pt-3 border-t ${isDark ? 'border-mars-border' : 'border-mars-border-light'}`}>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-mars-accent/20 border border-mars-accent/40 flex items-center justify-center text-[10px] font-bold text-mars-accent">
                        {post.avatar}
                      </div>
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

          <div className="sm:hidden mt-6 text-center">
            <Link to="/blog" className="inline-flex items-center gap-1 text-sm text-mars-accent hover:underline font-medium">
              查看更多观察 <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== HOT ORDERS SECTION ===== */}
      <section className={`py-20 ${isDark ? 'bg-[#0f1a2e]' : 'bg-[#e8e8f0]'}`}>
        <div className="pixel-container">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp size={20} className="text-mars-accent" />
                <h2 className={`text-2xl md:text-3xl font-bold ${isDark ? 'text-white' : 'text-mars-text-light'}`}>
                  热门实战任务
                </h2>
              </div>
              <p className={`text-sm ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
                从CI/CD到边缘部署，进入真实交付场景
              </p>
            </div>
            <Link to="/orders" className="hidden sm:flex items-center gap-1 text-sm text-mars-accent hover:underline font-medium">
              查看全部 <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {hotOrders.map((order) => (
              <div
                key={order.id}
                className="pixel-card group cursor-pointer"
              >
                <Link to={`/orders`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex gap-2 flex-wrap">
                      {order.skills.map(skill => (
                        <span key={skill} className="text-[10px] px-2 py-0.5 border border-mars-accent/30 text-mars-accent font-medium">
                          {skill}
                        </span>
                      ))}
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 font-bold border ${
                      order.status === '紧急'
                        ? 'border-mars-danger text-mars-danger bg-mars-danger/10'
                        : 'border-mars-accent text-mars-accent bg-mars-accent-dim'
                    }`}>
                      {order.status}
                    </span>
                  </div>

                  <h3 className={`text-base font-bold mb-2 group-hover:text-mars-accent transition-colors ${isDark ? 'text-white' : 'text-mars-text-light'}`}>
                    {order.title}
                  </h3>

                  <div className={`flex items-center gap-4 text-xs mb-3 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
                    <span className="flex items-center gap-1 font-pixel text-mars-accent">{order.budget}</span>
                    <span className="flex items-center gap-1"><Clock size={12} />{order.deadline}</span>
                  </div>

                  <div className={`flex items-center justify-between pt-3 border-t ${isDark ? 'border-mars-border' : 'border-mars-border-light'}`}>
                    <span className={`text-xs ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
                      发布: {order.author}
                    </span>
                    <span className="text-xs text-mars-accent">
                      {order.applications} 人已申请
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== MARQUEE BANNER ===== */}
      <section className="py-6 border-y-2 overflow-hidden" style={{ borderColor: isDark ? 'rgba(37,99,235,0.15)' : 'rgba(37,99,235,0.2)' }}>
        <div className="flex animate-scroll-left whitespace-nowrap">
          {[...Array(2)].map((_, setIdx) => (
            <div key={setIdx} className="flex items-center gap-8 px-4">
              {['AI Gateway', 'Kubernetes', 'CI/CD', 'Docker', 'OpenTelemetry', 'Prometheus', 'Edge Node', 'Terraform', 'DevSecOps', 'FinOps'].map((tech) => (
                <span key={`${setIdx}-${tech}`} className="flex items-center gap-2 text-sm font-pixel text-mars-accent/60">
                  <ChevronRight size={14} /> {tech}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-20">
        <div className="pixel-container">
          <div className="pixel-card text-center py-16 relative overflow-hidden" style={{ boxShadow: '4px 4px 0px 0px rgba(37,99,235,0.3)' }}>
            <div className="absolute inset-0 pixel-stars opacity-30" />
            <div className="relative z-10">
              <Trophy size={48} className="text-mars-accent mx-auto mb-4" />
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>
                加入FDE进阶计划
              </h2>
              <p className={`text-base mb-8 max-w-xl mx-auto ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
                解锁部署工程课程、专家答疑、实战任务优先权和模板库资源
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/super-member" className="pixel-btn-gold">
                  <Crown size={18} />
                  立即进阶
                </Link>
                <Link to="/community" className="pixel-btn-outline">
                  <Star size={16} />
                  了解更多
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
