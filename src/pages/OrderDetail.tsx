import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, DollarSign, Clock, Users, Tag, Send, CheckCircle, Check, Lock } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/hooks/useAuth';
import { trpc } from '@/providers/trpc';

export default function OrderDetail() {
  const { isDark } = useTheme();
  const { isAuthenticated } = useAuth();
  const { id } = useParams<{ id: string }>();
  const orderId = Number(id);
  const [applied, setApplied] = useState(false);
  const utils = trpc.useUtils();

  const { data: order, isLoading } = trpc.order.byId.useQuery({ id: orderId });

  const applyMutation = trpc.order.applyFor.useMutation({
    onSuccess: () => {
      utils.order.byId.invalidate({ id: orderId });
      utils.order.list.invalidate();
      setApplied(true);
    },
  });

  const handleApply = async () => {
    if (!isAuthenticated) return;
    try {
      await applyMutation.mutateAsync({ id: orderId });
    } catch {
      // handled by mutation
    }
  };

  if (isLoading) {
    return (
      <div className={`min-h-screen flex items-center justify-center pt-[70px] ${isDark ? 'bg-mars-bg' : 'bg-mars-bg-light'}`}>
        <div className="w-8 h-8 border-2 border-mars-accent border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className={`min-h-screen flex items-center justify-center pt-[70px] ${isDark ? 'bg-mars-bg' : 'bg-mars-bg-light'}`}>
        <div className="pixel-card text-center">
          <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>项目不存在</h2>
          <Link to="/orders" className="pixel-btn text-sm py-2 px-4">返回实战任务</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={isDark ? 'bg-mars-bg pixel-grid-bg' : 'bg-mars-bg-light pixel-grid-bg'}>
      <section className="pt-4 pb-12">
        <div className="pixel-container max-w-3xl">
          <Link to="/orders" className={`inline-flex items-center gap-1 text-xs mb-6 hover:text-mars-accent transition-colors ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
            <ArrowLeft size={14} /> 返回实战任务
          </Link>

          <div className="pixel-card mb-6">
            <div className="flex flex-wrap gap-2 mb-4">
              {order.skills?.split(',').map(s => (
                <span key={s} className="text-[10px] px-2 py-0.5 border border-mars-accent/30 text-mars-accent font-medium">{s.trim()}</span>
              ))}
              <span className={`text-[10px] px-2 py-0.5 font-bold border ${order.status === '紧急' ? 'border-mars-danger text-mars-danger bg-mars-danger/10' : 'border-mars-accent text-mars-accent bg-mars-accent-dim'}`}>{order.status}</span>
            </div>
            <h1 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{order.title}</h1>
            <div className={`flex flex-wrap items-center gap-4 text-xs mb-6 pb-4 border-b ${isDark ? 'border-mars-border' : 'border-mars-border-light'}`}>
              <span className="flex items-center gap-1 font-pixel text-mars-accent"><DollarSign size={12} />{order.budget}</span>
              <span className={`flex items-center gap-1 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}><Clock size={12} />{order.deadline}</span>
              <span className={`flex items-center gap-1 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}><Users size={12} />{order.applications}人已申请</span>
              <span className={`flex items-center gap-1 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}><Tag size={12} />{order.author}</span>
            </div>
            <h3 className={`text-sm font-bold mb-2 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>项目描述</h3>
            <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{order.detail}</p>
            <h3 className={`text-sm font-bold mb-2 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>技能要求</h3>
            <div className="space-y-2 mb-6">
              {order.requirements?.split(',').map((req: string, i: number) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle size={14} className="text-mars-accent shrink-0" />
                  <span className={`text-xs ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{req.trim()}</span>
                </div>
              ))}
            </div>

            {isAuthenticated ? (
              <div className="flex gap-3">
                {applied || applyMutation.isSuccess ? (
                  <button disabled className="pixel-btn text-sm py-2.5 px-6 opacity-60 flex items-center gap-1.5">
                    <Check size={14} /> 已申请
                  </button>
                ) : (
                  <button
                    onClick={handleApply}
                    disabled={applyMutation.isPending}
                    className="pixel-btn text-sm py-2.5 px-6 flex items-center gap-1.5"
                  >
                    <Send size={14} /> {applyMutation.isPending ? '申请中...' : '申请参与'}
                  </button>
                )}
                <button className="pixel-btn-outline text-sm py-2.5 px-6">收藏项目</button>
              </div>
            ) : (
              <div className={`pixel-card py-6 text-center ${isDark ? '' : ''}`}>
                <Lock size={20} className={`mx-auto mb-2 opacity-40 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`} />
                <p className={`text-sm mb-3 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>登录后才能申请参与任务</p>
                <Link to="/login" className="pixel-btn text-sm py-2 px-4">去登录</Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
