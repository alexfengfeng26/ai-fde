import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Crown, Sparkles, Check, Zap, BookOpen, MessageCircle, Download, Video, Award, Lock, Loader2 } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/hooks/useAuth';
import { trpc } from '@/providers/trpc';

const tutorials = [
  { title: 'AI应用生产部署演练', level: '高级', lessons: 24, icon: 'Code' },
  { title: '模型网关观测与限流课', level: '中级', lessons: 18, icon: 'Brain' },
  { title: 'K8s灰度发布与回滚实战', level: '高级', lessons: 30, icon: 'Server' },
  { title: '边缘节点私有化交付', level: '中级', lessons: 22, icon: 'Smartphone' },
];

export default function SuperMemberDetail() {
  const { isDark } = useTheme();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [subscribingPlanId, setSubscribingPlanId] = useState<number | null>(null);

  const { data: plans, isLoading: plansLoading } = trpc.member.plans.useQuery();
  const { data: memberStatus } = trpc.member.status.useQuery(undefined, {
    enabled: isAuthenticated,
    retry: false,
  });
  const utils = trpc.useUtils();

  const subscribeMutation = trpc.member.subscribe.useMutation({
    onSuccess: () => {
      utils.member.status.invalidate();
      utils.auth.me.invalidate();
      setSubscribingPlanId(null);
      alert('开通成功！欢迎加入FDE进阶会员！');
    },
    onError: (err) => {
      setSubscribingPlanId(null);
      alert(`开通失败：${err.message}`);
    },
  });

  const handleSubscribe = (planId: number) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setSubscribingPlanId(planId);
    subscribeMutation.mutate({ planId });
  };

  const isCurrentPlan = (planId: number) => {
    return memberStatus?.activePlanId === planId;
  };

  const canUpgrade = (planId: number) => {
    if (!memberStatus?.isMember) return true;
    const plan = plans?.find(p => p.id === planId);
    if (!plan) return false;
    // svip > vip > none
    const levelOrder: Record<string, number> = { none: 0, vip: 1, svip: 2 };
    return levelOrder[plan.memberLevel] > levelOrder[memberStatus.level];
  };

  return (
    <div className={isDark ? 'bg-mars-bg pixel-grid-bg' : 'bg-mars-bg-light pixel-grid-bg'}>
      {/* Hero */}
      <section className="pt-6 pb-16 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(212,168,83,0.08) 0%, transparent 70%)' }} />
        <div className="pixel-container relative z-10">
          <div className="text-center max-w-2xl mx-auto">
            <Crown size={56} className="text-mars-gold mx-auto mb-4" />
            <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>
              <span className="text-gradient-gold">FDE进阶会员</span>
            </h1>
            <p className={`text-sm mb-8 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>解锁部署工程课程、专家答疑、实战任务和模板库资源</p>

            {/* Member Status Banner */}
            {isAuthenticated && memberStatus && (
              <div className={`pixel-card mb-6 inline-block px-6 py-3 ${memberStatus.isMember ? 'border-mars-gold/40' : ''}`}>
                <div className="flex items-center gap-3">
                  <Crown size={20} className={memberStatus.isSvip ? 'text-mars-gold' : memberStatus.isVip ? 'text-mars-accent' : 'text-mars-text-muted'} />
                  <span className={`text-sm font-bold ${isDark ? 'text-white' : 'text-mars-text-light'}`}>
                    {memberStatus.isMember ? `当前身份：${memberStatus.label}` : '你还未开通进阶会员'}
                  </span>
                  {memberStatus.expiresAt && (
                    <span className={`text-xs ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
                      有效期至 {new Date(memberStatus.expiresAt).toLocaleDateString('zh-CN')}
                    </span>
                  )}
                  {memberStatus.isMember && !memberStatus.expiresAt && (
                    <span className="text-xs text-mars-gold">永久有效</span>
                  )}
                </div>
              </div>
            )}

            <div className="flex flex-wrap justify-center gap-3 mb-6">
              {[{ icon: BookOpen, label: '进阶教程' }, { icon: MessageCircle, label: '专家答疑' }, { icon: Download, label: '模板畅用' }, { icon: Video, label: '实战直播' }, { icon: Award, label: '身份标识' }, { icon: Zap, label: '任务优先' }].map(b => (
                <span key={b.label} className="flex items-center gap-1.5 text-xs px-3 py-1.5 border border-mars-gold/30 text-mars-gold bg-mars-gold-dim">
                  <b.icon size={12} /> {b.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="pb-16">
        <div className="pixel-container max-w-4xl">
          <h2 className={`text-xl font-bold text-center mb-8 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>选择你的进阶方案</h2>
          {plansLoading ? (
            <div className="text-center py-10">
              <div className="w-8 h-8 border-2 border-mars-accent border-t-transparent animate-spin mx-auto" />
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {plans?.map((plan) => {
                const current = isCurrentPlan(plan.id);
                const upgradable = canUpgrade(plan.id);
                const isProcessing = subscribingPlanId === plan.id;

                return (
                  <div key={plan.id} className={`pixel-card relative text-center ${current ? 'border-mars-gold' : ''}`} style={plan.isPopular ? { borderColor: 'rgba(212,168,83,0.4)', boxShadow: '4px 4px 0px 0px rgba(212,168,83,0.25)' } : {}}>
                    {plan.isPopular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-mars-gold text-mars-bg text-[10px] font-bold flex items-center gap-1">
                        <Sparkles size={10} /> 最受欢迎
                      </div>
                    )}
                    {current && (
                      <div className="absolute -top-3 right-2 px-2 py-0.5 bg-mars-accent text-white text-[10px] font-bold">
                        当前方案
                      </div>
                    )}
                    <h3 className={`text-base font-bold mb-1 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{plan.name}</h3>
                    <p className={`text-xs mb-4 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{plan.desc}</p>
                    <div className="text-center mb-4">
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
                    <button
                      onClick={() => handleSubscribe(plan.id)}
                      disabled={current || !upgradable || isProcessing}
                      className={`w-full py-2.5 text-sm font-bold border-2 transition-all ${
                        current
                          ? 'bg-mars-border text-mars-text-muted border-mars-border cursor-not-allowed'
                          : !upgradable
                            ? 'bg-mars-border text-mars-text-muted border-mars-border cursor-not-allowed'
                            : plan.isPopular
                              ? 'bg-mars-gold text-mars-bg border-mars-gold hover:brightness-110'
                              : 'border-mars-gold text-mars-gold hover:bg-mars-gold-dim'
                      }`}
                    >
                      {isProcessing ? (
                        <span className="flex items-center justify-center gap-1"><Loader2 size={14} className="animate-spin" /> 处理中</span>
                      ) : current ? (
                        '当前方案'
                      ) : !upgradable ? (
                        '无需降级'
                      ) : (
                        '立即开通'
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Exclusive Content */}
      <section className={`pb-20 ${isDark ? 'bg-[#0c1222]' : 'bg-[#e8ecf0]'}`}>
        <div className="pixel-container max-w-3xl">
          <h2 className={`text-xl font-bold mb-8 flex items-center gap-2 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>
            <Lock size={20} className="text-mars-gold" /> FDE进阶课程
          </h2>
          <div className="space-y-3">
            {tutorials.map((t, i) => (
              <div key={i} className="pixel-card flex items-center gap-4" style={{ borderColor: 'rgba(212,168,83,0.2)', boxShadow: '4px 4px 0px 0px rgba(212,168,83,0.15)' }}>
                <div className="w-10 h-10 bg-mars-gold-dim border border-mars-gold/30 flex items-center justify-center shrink-0">
                  <Lock size={18} className="text-mars-gold" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{t.title}</h4>
                  <div className={`flex items-center gap-3 mt-1 text-xs ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
                    <span className="text-mars-accent border border-mars-accent/30 px-1 text-[10px]">{t.level}</span>
                    <span>{t.lessons}节课</span>
                  </div>
                </div>
                <button className="pixel-btn-gold text-xs py-1.5 px-4">进阶解锁</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
