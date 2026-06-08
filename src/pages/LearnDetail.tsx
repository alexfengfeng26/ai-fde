import { useParams, Link } from 'react-router-dom';
import { GraduationCap, ArrowLeft, BookOpen, Clock, Users, CheckCircle, Lock, Crown } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/hooks/useAuth';
import { trpc } from '@/providers/trpc';

export default function LearnDetail() {
  const { isDark } = useTheme();
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated } = useAuth();
  const { data: path, isLoading } = trpc.learning.byId.useQuery({ id: Number(id) });
  const { data: memberStatus } = trpc.member.status.useQuery(undefined, {
    enabled: isAuthenticated,
    retry: false,
  });

  if (isLoading) {
    return (
      <div className={`min-h-screen flex items-center justify-center pt-[70px] ${isDark ? 'bg-mars-bg' : 'bg-mars-bg-light'}`}>
        <div className="w-8 h-8 border-2 border-mars-accent border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!path) {
    return (
      <div className={`min-h-screen flex items-center justify-center pt-[70px] ${isDark ? 'bg-mars-bg' : 'bg-mars-bg-light'}`}>
        <div className="pixel-card text-center">
          <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>能力路线不存在</h2>
          <Link to="/learn" className="pixel-btn text-sm py-2 px-4">返回能力图谱</Link>
        </div>
      </div>
    );
  }

  const steps = path.detail?.split('\n').filter((s: string) => s.trim()) || [];

  return (
    <div className={isDark ? 'bg-mars-bg pixel-grid-bg' : 'bg-mars-bg-light pixel-grid-bg'}>
      <section className="pt-4 pb-12">
        <div className="pixel-container max-w-3xl">
          <Link to="/learn" className={`inline-flex items-center gap-1 text-xs mb-6 hover:text-mars-accent transition-colors ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
            <ArrowLeft size={14} /> 返回能力图谱
          </Link>

          <div className="pixel-card mb-6">
            <div className="flex flex-wrap gap-2 mb-4">
              {path.tags?.split(',').map((tag: string) => (
                <span key={tag} className="text-[10px] px-2 py-0.5 border border-mars-accent/30 text-mars-accent font-medium">{tag.trim()}</span>
              ))}
            </div>
            <h1 className={`text-2xl md:text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{path.title}</h1>
            <div className={`flex items-center gap-4 text-xs mb-6 pb-4 border-b ${isDark ? 'border-mars-border' : 'border-mars-border-light'}`}>
              <span className="flex items-center gap-1 text-mars-accent"><BookOpen size={12} />{path.steps}个阶段</span>
              <span className={`flex items-center gap-1 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}><Clock size={12} />{path.duration}</span>
              <span className={`flex items-center gap-1 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}><Users size={12} />{path.learners}人在学</span>
            </div>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-mars-text' : 'text-mars-text-light'}`}>{path.detail?.split('\n\n')[0] || ''}</p>
          </div>

          <h3 className={`text-base font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>
            <GraduationCap size={18} className="text-mars-accent" /> 能力阶段
          </h3>
          <div className="space-y-3">
            {steps.map((step: string, i: number) => {
              if (!step.startsWith('阶段')) return null;
              const isUnlocked = i < 3 || (memberStatus?.isMember ?? false);
              return (
                <div key={i} className={`pixel-card ${isUnlocked ? '' : 'opacity-60'}`} style={isUnlocked ? {} : { borderColor: isDark ? '#1e3a5f' : '#c8d4e0', boxShadow: 'none' }}>
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 flex items-center justify-center border-2 shrink-0 ${isUnlocked ? 'bg-mars-accent border-mars-accent' : 'border-mars-border'}`}>
                      {isUnlocked ? <CheckCircle size={18} className="text-white" /> : <Lock size={18} className={isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'} />}
                    </div>
                    <div className="flex-1">
                      <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{step}</h4>
                    </div>
                    {isUnlocked ? (
                      <button className="pixel-btn text-xs py-1.5 px-3">开始训练</button>
                    ) : (
                      <Link to="/super-member/detail" className="flex items-center gap-1 text-[10px] px-2 py-0.5 border border-mars-gold text-mars-gold hover:bg-mars-gold-dim transition-colors">
                        <Crown size={10} /> 进阶解锁
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
