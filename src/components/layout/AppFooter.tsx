import { Link } from 'react-router-dom';
import { Sparkles, Mail, Github, MessageCircle, ExternalLink } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

export function AppFooter() {
  const { isDark } = useTheme();

  return (
    <footer className="mt-20 border-t-2 transition-colors"
      style={{
        background: isDark ? 'linear-gradient(to bottom, #0f172a, #0a0f1a)' : 'linear-gradient(to bottom, #f0f0f5, #e8e8f0)',
        borderColor: isDark ? 'rgba(37,99,235,0.15)' : 'rgba(37,99,235,0.2)',
      }}>
      <div className="pixel-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 flex items-center justify-center border-2 border-mars-accent bg-mars-accent-dim">
                <Sparkles size={18} className="text-mars-accent" />
              </div>
              <span className="text-lg font-bold text-mars-accent">FDE导航</span>
            </div>
            <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
              前沿部署工程师成长与工具导航
            </p>
            <p className={`text-sm font-pixel ${isDark ? 'text-white' : 'text-mars-text-light'}`} style={{ textShadow: isDark ? '0 0 10px rgba(37,99,235,0.3)' : 'none' }}>
              AI应用上线 + 云原生部署
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`text-base font-bold mb-5 pb-3 border-b-2 relative ${isDark ? 'text-white' : 'text-mars-text-light'}`}
              style={{ borderColor: isDark ? '#1e3a5f' : '#d0d0e0' }}>
              快速导航
              <span className="absolute bottom-[-2px] left-0 w-10 h-[2px] bg-mars-accent" />
            </h4>
            <div className="flex flex-col gap-3">
              {[
                { name: '前沿观察', path: '/blog' },
                { name: '能力图谱', path: '/learn' },
                { name: '实战任务', path: '/orders' },
                { name: '部署模板', path: '/source' },
                { name: '进阶会员', path: '/super-member' },
              ].map(link => (
                <Link key={link.path} to={link.path}
                  className={`text-sm transition-colors hover:text-mars-accent ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Community */}
          <div>
            <h4 className={`text-base font-bold mb-5 pb-3 border-b-2 relative ${isDark ? 'text-white' : 'text-mars-text-light'}`}
              style={{ borderColor: isDark ? '#1e3a5f' : '#d0d0e0' }}>
              FDE社区
              <span className="absolute bottom-[-2px] left-0 w-10 h-[2px] bg-mars-accent" />
            </h4>
            <div className="flex flex-col gap-3">
              {[
                { name: '部署讨论', path: '/community' },
                { name: '上线复盘', path: '/community' },
                { name: '工程师档案', path: '/community' },
                { name: '关于我们', path: '/about' },
                { name: '生态链接', path: '/friend-link' },
              ].map(link => (
                <Link key={link.name} to={link.path}
                  className={`text-sm transition-colors hover:text-mars-accent ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className={`text-base font-bold mb-5 pb-3 border-b-2 relative ${isDark ? 'text-white' : 'text-mars-text-light'}`}
              style={{ borderColor: isDark ? '#1e3a5f' : '#d0d0e0' }}>
              联系我们
              <span className="absolute bottom-[-2px] left-0 w-10 h-[2px] bg-mars-accent" />
            </h4>
            <div className="flex flex-col gap-4">
              <div className={`flex items-center gap-2 text-sm ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
                <Mail size={16} className="text-mars-accent" />
                <span>contact@fde-guide.cn</span>
              </div>
              <div className={`flex items-center gap-2 text-sm ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
                <MessageCircle size={16} className="text-mars-accent" />
                <span>微信公众号：FDE导航</span>
              </div>
              <div className={`flex items-center gap-2 text-sm ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
                <Github size={16} className="text-mars-accent" />
                <span>GitHub: @FDEGuide</span>
              </div>
              <div className="mt-2">
                <Link to="/friend-link"
                  className="inline-flex items-center gap-1.5 text-sm text-mars-accent hover:underline">
                  <ExternalLink size={14} />
                  申请生态链接
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 text-center border-t-2" style={{ borderColor: isDark ? '#1e3a5f' : '#d0d0e0' }}>
          <p className={`text-xs ${isDark ? 'text-mars-text-muted/60' : 'text-mars-text-muted-light/60'}`}>
            &copy; 2026 FDE导航 fde-guide.cn | All Rights Reserved |
            <a href="#" className="ml-1 hover:text-mars-accent transition-colors">京ICP备XXXXXXXX号</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
