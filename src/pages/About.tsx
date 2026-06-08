import { Sparkles, Target, Users, Zap, Globe, Heart, BookOpen, Briefcase, Code } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

export default function About() {
  const { isDark } = useTheme();

  return (
    <div className={isDark ? 'bg-mars-bg pixel-grid-bg' : 'bg-mars-bg-light pixel-grid-bg'}>
      <section className="pt-6 pb-16">
        <div className="pixel-container text-center max-w-2xl mx-auto">
          <Sparkles size={40} className="text-mars-accent mx-auto mb-4" />
          <h1 className={`text-3xl md:text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>关于FDE导航</h1>
          <p className={`text-sm ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
            前沿部署工程师成长与工具导航
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="pixel-container max-w-3xl">
          {/* Mission */}
          <div className="pixel-card mb-8">
            <h2 className={`text-xl font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>
              <Target size={22} className="text-mars-accent" /> 我们的使命
            </h2>
            <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
              FDE导航是一个面向前沿部署工程师的一站式成长与工具导航。FDE指前沿部署工程师，关注AI应用、云原生服务和边缘节点如何稳定进入真实生产环境。
            </p>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
              在AI与云原生快速演进的时代，我们整理能力路线、部署模板、上线复盘和实战任务，帮助工程师把前沿技术可靠交付到客户和业务现场。
            </p>
          </div>

          {/* Features */}
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            {[
              { icon: BookOpen, title: '能力图谱', desc: '系统化拆解FDE成长路线和实战课程' },
              { icon: Briefcase, title: '实战任务', desc: '部署、观测、安全和交付场景任务' },
              { icon: Code, title: '部署模板库', desc: '脚本、清单、看板和交付文档模板' },
              { icon: Users, title: 'FDE社区', desc: '部署讨论、上线复盘、工具经验共享' },
              { icon: Zap, title: '前沿观察', desc: 'AI生产化、云原生和平台工程趋势' },
              { icon: Globe, title: '生态链接', desc: '合作伙伴、工具平台、标准文档导航' },
            ].map((item, i) => (
              <div key={i} className="pixel-card text-center">
                <div className="w-10 h-10 mx-auto mb-2 flex items-center justify-center border-2 border-mars-accent/30 bg-mars-accent-dim text-mars-accent">
                  <item.icon size={20} />
                </div>
                <h4 className={`text-sm font-bold mb-1 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{item.title}</h4>
                <p className={`text-xs ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="pixel-card text-center">
            <Heart size={24} className="text-mars-accent mx-auto mb-3" />
            <h3 className={`text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>感谢每一位社区成员</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { value: '12,580+', label: '注册用户' },
                { value: '2,340+', label: '前沿观察' },
                { value: '890+', label: '实战案例' },
                { value: '1,560+', label: '部署模板' },
              ].map(s => (
                <div key={s.label}>
                  <div className="text-xl font-bold text-mars-accent font-pixel">{s.value}</div>
                  <div className={`text-xs mt-1 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
