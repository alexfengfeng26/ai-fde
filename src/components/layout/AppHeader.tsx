import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, Users, GraduationCap, Briefcase, Code, Crown, Link2, Sun, Moon, Sparkles, Bell, User, Menu, X, LogOut, ChevronRight, Shield } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/hooks/useAuth';
import { navItems } from '@/data/siteData';

const iconMap: Record<string, React.ReactNode> = {
  'Home': <Home size={16} />,
  'Book': <BookOpen size={16} />,
  'Users': <Users size={16} />,
  'GraduationCap': <GraduationCap size={16} />,
  'Briefcase': <Briefcase size={16} />,
  'Code': <Code size={16} />,
  'Crown': <Crown size={16} />,
  'Link': <Link2 size={16} />,
};

const desktopNavLabelMap: Record<string, string> = {
  '前沿观察': '前沿\n观察',
  'FDE社区': 'FDE\n社区',
  '能力图谱': '能力\n图谱',
  '实战任务': '实战\n任务',
  '部署模板': '部署\n模板',
  '进阶会员': '进阶\n会员',
};

export function AppHeader() {
  const { isDark, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-[70px] z-50 backdrop-blur-xl border-b-2 transition-colors"
      style={{
        backgroundColor: isDark ? 'rgba(15,15,26,0.9)' : 'rgba(240,240,245,0.9)',
        borderColor: isDark ? 'rgba(37,99,235,0.15)' : 'rgba(37,99,235,0.2)',
      }}>
      <div className="pixel-container h-full flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 flex items-center justify-center border-2 border-mars-accent bg-mars-accent-dim">
            <Sparkles size={20} className="text-mars-accent" />
          </div>
          <div className="hidden sm:block">
            <span className="text-lg font-bold tracking-wide" style={{ color: isDark ? '#2563EB' : '#1D4ED8' }}>
              FDE导航
            </span>
            <span className="hidden lg:inline-block ml-2 text-[10px] font-pixel opacity-50" style={{ color: isDark ? '#e0e0e8' : '#1f1f2e' }}>
              FRONTIER DEPLOYMENT ENGINEER
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path ||
              (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-1.5 px-2 xl:px-3 py-1.5 xl:py-2 text-xs xl:text-sm font-medium transition-all border-2 ${
                  isActive
                    ? 'border-mars-accent bg-mars-accent-dim text-mars-accent'
                    : isDark
                      ? 'border-transparent text-mars-text-muted hover:text-mars-accent hover:border-mars-accent/30'
                      : 'border-transparent text-mars-text-muted-light hover:text-[#1D4ED8] hover:border-[#1D4ED8]/30'
                }`}
              >
                {iconMap[item.icon]}
                <span className="whitespace-pre-line text-center leading-tight">{desktopNavLabelMap[item.name] ?? item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className={`p-2 border-2 transition-all ${
              isDark
                ? 'border-mars-border text-mars-text-muted hover:text-mars-accent hover:border-mars-accent'
                : 'border-mars-border-light text-mars-text-muted-light hover:text-[#1D4ED8] hover:border-[#1D4ED8]'
            }`}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button className={`relative p-2 border-2 transition-all hidden sm:flex ${
            isDark
              ? 'border-mars-border text-mars-text-muted hover:text-mars-accent hover:border-mars-accent'
              : 'border-mars-border-light text-mars-text-muted-light hover:text-[#1D4ED8] hover:border-[#1D4ED8]'
          }`}>
            <Bell size={18} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-mars-danger text-white text-[10px] flex items-center justify-center font-bold">3</span>
          </button>

          {isAuthenticated && user ? (
            <div className="hidden sm:flex items-center gap-2">
              <Link to="/profile" className="flex items-center gap-2 group">
                <div className="w-8 h-8 bg-mars-accent/20 border border-mars-accent/40 flex items-center justify-center text-xs font-bold text-mars-accent group-hover:bg-mars-accent group-hover:text-white transition-all">
                  {user.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <span className={`text-sm font-medium hidden xl:block group-hover:text-mars-accent transition-colors ${isDark ? 'text-white' : 'text-mars-text-light'}`}>
                  {user.name}
                </span>
              </Link>
              {user.role === 'admin' && (
                <Link
                  to="/admin"
                  title="后台"
                  className={`hidden lg:flex items-center gap-1.5 px-2 py-1.5 text-xs font-bold border border-mars-danger text-mars-danger hover:bg-mars-danger hover:text-white transition-all`}
                >
                  <Shield size={14} />
                </Link>
              )}
              <button
                onClick={handleLogout}
                className={`p-2 border-2 transition-all ${
                  isDark
                    ? 'border-mars-border text-mars-text-muted hover:text-mars-danger hover:border-mars-danger'
                    : 'border-mars-border-light text-mars-text-muted-light hover:text-mars-danger hover:border-mars-danger'
                }`}
                title="退出登录"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 text-sm font-semibold border-2 border-mars-accent text-mars-accent hover:bg-mars-accent hover:text-mars-bg transition-all"
            >
              <User size={16} />
              <span>登录</span>
            </Link>
          )}

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2 border-2 transition-all ${
              isDark
                ? 'border-mars-border text-mars-text-muted'
                : 'border-mars-border-light text-mars-text-muted-light'
            }`}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-[70px] left-0 right-0 p-4 border-b-2 backdrop-blur-xl"
          style={{
            backgroundColor: isDark ? 'rgba(15,15,26,0.98)' : 'rgba(240,240,245,0.98)',
            borderColor: isDark ? 'rgba(37,99,235,0.15)' : 'rgba(37,99,235,0.2)',
          }}>
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 text-sm font-medium border-2 transition-all ${
                    isActive
                      ? 'border-mars-accent bg-mars-accent-dim text-mars-accent'
                      : isDark
                        ? 'border-transparent text-mars-text-muted hover:text-mars-accent hover:border-mars-accent/30'
                        : 'border-transparent text-mars-text-muted-light hover:text-[#1D4ED8] hover:border-[#1D4ED8]/30'
                  }`}
                >
                  {iconMap[item.icon]}
                  <span>{item.name}</span>
                </Link>
              );
            })}

            {/* Mobile login/logout */}
            {isAuthenticated && user ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 border-2 border-mars-accent/30 ${isDark ? 'hover:bg-mars-accent/10' : 'hover:bg-mars-accent/5'}`}
                >
                  <div className="w-8 h-8 bg-mars-accent/20 border border-mars-accent/40 flex items-center justify-center text-xs font-bold text-mars-accent">
                    {user.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <span className={`text-sm font-medium ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{user.name}</span>
                  <ChevronRight size={14} className="ml-auto text-mars-accent" />
                </Link>
                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 text-sm font-medium border-2 border-mars-danger text-mars-danger hover:bg-mars-danger hover:text-white transition-all`}
                  >
                    <Shield size={16} /> 管理后台
                    <ChevronRight size={14} className="ml-auto" />
                  </Link>
                )}
                <button
                  onClick={() => { setMobileMenuOpen(false); handleLogout(); }}
                  className={`flex items-center gap-3 px-4 py-3 text-sm font-medium border-2 transition-all ${
                    isDark
                      ? 'border-mars-border text-mars-text-muted hover:text-mars-danger hover:border-mars-danger'
                      : 'border-mars-border-light text-mars-text-muted-light hover:text-mars-danger hover:border-mars-danger'
                  }`}
                >
                  <LogOut size={16} /> 退出登录
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-sm font-medium border-2 border-mars-accent text-mars-accent hover:bg-mars-accent hover:text-mars-bg transition-all"
              >
                <User size={16} />
                <span>登录 / 注册</span>
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
