import { Link } from 'react-router-dom';
import { Crown, Sparkles, Zap, BookOpen, MessageCircle, Download, Video, Award, Check } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { trpc } from '@/providers/trpc';

const benefits = [
  { icon: BookOpen, title: '进阶教程', desc: 'FDE专属部署工程课程和案例拆解' },
  { icon: MessageCircle, title: '专家答疑', desc: '部署、观测、安全和交付问题答疑' },
  { icon: Zap, title: '任务优先', desc: '优质实战任务优先推荐和参与权' },
  { icon: Download, title: '模板畅用', desc: '部署模板库资源免费下载和更新' },
  { icon: Video, title: '实战直播', desc: '定期FDE上线演练和复盘直播' },
  { icon: Award, title: '身份标识', desc: '专属FDE进阶身份和社区标识' },
];

export default function SuperMember() {
  const { isDark } = useTheme();
  const { data: plans, isLoading } = trpc.member.plans.useQuery();

  return (
    <div className={isDark ? 'bg-mars-bg pixel-grid-bg' : 'bg-mars-bg-light pixel-grid-bg'}>
      <section className="pt-6 pb-16 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(212,168,83,0.08) 0%, transparent 70%)' }} />
        <div className="pixel-container relative z-10 text-center">
          <Crown size={56} className="text-mars-gold mx-auto mb-4 animate-pixel-float" />
          <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>
            <span className="text-gradient-gold">FDE进阶会员</span>
          </h1>
          <p className={`text-base max-w-lg mx-auto mb-8 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>解锁部署工程课程、专家答疑、实战任务和模板库资源</p>
          <div className="flex flex-wrap justify-center gap-3">
            {benefits.slice(0, 4).map(b => (
              <span key={b.title} className="flex items-center gap-1.5 text-xs px-3 py-1.5 border border-mars-gold/30 text-mars-gold bg-mars-gold-dim">
                <b.icon size={12} /> {b.title}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="pixel-container">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <div key={i} className="pixel-card text-center group cursor-pointer hover:border-mars-gold/40 transition-all" style={{ borderColor: 'rgba(212,168,83,0.2)', boxShadow: '4px 4px 0px 0px rgba(212,168,83,0.15)' }}>
                <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center border-2 border-mars-gold/30 bg-mars-gold-dim text-mars-gold group-hover:scale-110 transition-transform">
                  <b.icon size={24} />
                </div>
                <h4 className={`text-sm font-bold mb-1 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{b.title}</h4>
                <p className={`text-xs ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`pb-20 ${isDark ? 'bg-[#0c1222]' : 'bg-[#e8ecf0]'}`}>
        <div className="pixel-container max-w-4xl">
          <h2 className={`text-2xl font-bold text-center mb-10 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>选择你的进阶方案</h2>

          {isLoading ? (
            <div className="text-center py-10">
              <div className="w-8 h-8 border-2 border-mars-accent border-t-transparent animate-spin mx-auto" />
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {plans?.map((plan, i) => (
                <div key={i} className="pixel-card relative text-center group hover:-translate-y-1 transition-all" style={plan.isPopular ? { borderColor: 'rgba(212,168,83,0.4)', boxShadow: '4px 4px 0px 0px rgba(212,168,83,0.25)' } : {}}>
                  {plan.isPopular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-mars-gold text-mars-bg text-[10px] font-bold flex items-center gap-1 animate-pixel-bounce">
                      <Sparkles size={10} /> 最受欢迎
                    </div>
                  )}
                  <h3 className={`text-lg font-bold mb-1 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{plan.name}</h3>
                  <p className={`text-xs mb-4 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{plan.desc}</p>
                  <div className="text-center mb-6">
                    <span className="text-3xl font-pixel font-bold text-mars-gold">{plan.price}</span>
                    <span className={`text-xs ml-1 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{plan.period}</span>
                  </div>
                  <div className="space-y-2 mb-6 text-left">
                    {plan.features?.split(',').map(f => (
                      <div key={f} className="flex items-center gap-2 text-xs">
                        <Check size={14} className="text-mars-accent shrink-0" />
                        <span className={isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}>{f.trim()}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/super-member/detail" className={`block w-full py-2.5 text-sm font-bold border-2 transition-all ${plan.isPopular ? 'bg-mars-gold text-white border-mars-gold hover:brightness-110' : 'border-mars-gold text-mars-gold hover:bg-mars-gold-dim'}`}>
                    立即开通
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
