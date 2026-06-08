import { Link } from 'react-router-dom';
import { GraduationCap, BookOpen, Clock, Users, ChevronRight, Star, Code, Database, Brain, Smartphone } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { trpc } from '@/providers/trpc';

const quickCourses = [
  { title: 'Docker生产部署实战', author: 'FDE观察员', learners: 2340, icon: Code, color: '#2563EB' },
  { title: '可观测性看板搭建', author: '观测台值班员', learners: 1890, icon: Database, color: '#44aaff' },
  { title: 'AI应用上线演练', author: 'AI交付架构师', learners: 4560, icon: Brain, color: '#ffaa00' },
  { title: '边缘节点部署入门', author: '边缘部署员', learners: 1230, icon: Smartphone, color: '#ff4466' },
];

export default function Learn() {
  const { isDark } = useTheme();
  const { data: pathsData, isLoading } = trpc.learning.list.useQuery({ page: 1, pageSize: 10 });

  return (
    <div className={isDark ? 'bg-mars-bg pixel-grid-bg' : 'bg-mars-bg-light pixel-grid-bg'}>
      <section className="pt-4 pb-12">
        <div className="pixel-container">
          <div className="flex items-center gap-3 mb-3">
            <GraduationCap size={28} className="text-mars-accent" />
            <h1 className={`text-3xl md:text-4xl font-bold ${isDark ? 'text-white' : 'text-mars-text-light'}`}>能力图谱</h1>
          </div>
          <p className={`text-sm ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>系统化拆解前沿部署工程师的技能成长路径</p>
        </div>
      </section>

      <section className="pb-20">
        <div className="pixel-container">
          <h2 className={`text-xl font-bold mb-6 flex items-center gap-2 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>
            <Star size={20} className="text-mars-accent" /> 推荐能力路线
          </h2>

          {isLoading ? (
            <div className="text-center py-10">
              <div className="w-8 h-8 border-2 border-mars-accent border-t-transparent animate-spin mx-auto" />
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6 mb-16">
              {pathsData?.items.map((path, i) => (
                <Link key={path.id} to={`/learn/${path.id}`} className="pixel-card group cursor-pointer block animate-pixel-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="flex items-start justify-between mb-3">
                    <h3 className={`text-base font-bold group-hover:text-mars-accent transition-colors ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{path.title}</h3>
                    <ChevronRight size={18} className="text-mars-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="flex items-center gap-4 mb-3 text-xs">
                    <span className="flex items-center gap-1 text-mars-accent"><BookOpen size={12} />{path.steps}个阶段</span>
                    <span className={`flex items-center gap-1 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}><Clock size={12} />{path.duration}</span>
                    <span className={`flex items-center gap-1 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}><Users size={12} />{path.learners}人在学</span>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {path.tags?.split(',').map(tag => (
                      <span key={tag} className="text-[10px] px-2 py-0.5 border border-mars-accent/30 text-mars-accent font-medium">{tag.trim()}</span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          )}

          <h2 className={`text-xl font-bold mb-6 flex items-center gap-2 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>
            <Code size={20} className="text-mars-accent" /> 热门实战课
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickCourses.map((course, i) => (
              <div key={i} className="pixel-card text-center cursor-pointer group hover:border-mars-accent/50 transition-colors">
                <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center border-2" style={{ borderColor: course.color + '40', backgroundColor: course.color + '15' }}>
                  <course.icon size={24} style={{ color: course.color }} />
                </div>
                <h4 className={`text-sm font-bold mb-1 group-hover:text-mars-accent transition-colors ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{course.title}</h4>
                <p className={`text-xs mb-2 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{course.author}</p>
                <span className={`text-[10px] ${isDark ? 'text-mars-text-muted/60' : 'text-mars-text-muted-light/60'}`}>{course.learners}人在学</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
