import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, User, ArrowLeft, LogIn, Mail, Lock, UserPlus, Eye, EyeOff } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/hooks/useAuth';
import { trpc } from '@/providers/trpc';
import { getOAuthUrl } from '@/const';

export default function Login() {
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const { user, isLoading: authLoading } = useAuth();
  const utils = trpc.useUtils();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  const refreshUser = useCallback(async () => {
    await utils.invalidate();
  }, [utils]);

  const loginMutation = trpc.auth.login.useMutation();
  const registerMutation = trpc.auth.register.useMutation();

  const isPending = loginMutation.isPending || registerMutation.isPending;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      if (mode === 'login') {
        await loginMutation.mutateAsync({ email, password });
      } else {
        if (password.length < 6) {
          setError('密码至少需要6位');
          return;
        }
        await registerMutation.mutateAsync({ email, password, name });
      }
      await refreshUser();
      navigate('/', { replace: true });
    } catch (err: any) {
      setError(err.message || '操作失败，请重试');
    }
  };

  if (authLoading) {
    return (
      <div className={`min-h-screen flex items-center justify-center pt-[70px] ${isDark ? 'bg-mars-bg' : 'bg-mars-bg-light'}`}>
        <div className="w-8 h-8 border-2 border-mars-accent border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex items-center justify-center pt-[70px] ${isDark ? 'bg-mars-bg pixel-grid-bg' : 'bg-mars-bg-light pixel-grid-bg'}`}>
      <div className="w-full max-w-md px-4">
        <button onClick={() => navigate('/')} className={`inline-flex items-center gap-1 text-sm mb-6 hover:text-mars-accent transition-colors ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
          <ArrowLeft size={14} /> 返回首页
        </button>

        <div className="pixel-card">
          <div className="text-center mb-6">
            <div className="w-14 h-14 mx-auto mb-3 flex items-center justify-center border-2 border-mars-accent bg-mars-accent-dim">
              <Sparkles size={28} className="text-mars-accent" />
            </div>
            <h2 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-mars-text-light'}`}>
              {mode === 'login' ? '欢迎回来' : '创建账号'}
            </h2>
            <p className={`text-xs mt-1 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
              {mode === 'login' ? '登录FDE导航' : '注册加入FDE社区'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'register' && (
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-mars-text-muted" />
                <input
                  type="text"
                  placeholder="用户名"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="pixel-input pl-9 w-full text-sm"
                />
              </div>
            )}
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-mars-text-muted" />
              <input
                type="email"
                placeholder="邮箱地址"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="pixel-input pl-9 w-full text-sm"
              />
            </div>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-mars-text-muted" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder={mode === 'login' ? '密码' : '密码（至少6位）'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={mode === 'register' ? 6 : undefined}
                className="pixel-input pl-9 pr-9 w-full text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-mars-text-muted hover:text-mars-accent"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {error && (
              <p className="text-xs text-mars-danger">{error}</p>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="pixel-btn w-full justify-center text-sm py-2.5 disabled:opacity-50"
            >
              {isPending ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent animate-spin" />
                  处理中...
                </span>
              ) : mode === 'login' ? (
                <span className="flex items-center gap-2"><LogIn size={16} /> 登录</span>
              ) : (
                <span className="flex items-center gap-2"><UserPlus size={16} /> 注册</span>
              )}
            </button>
          </form>

          <div className="flex items-center gap-3 my-4">
            <div className={`flex-1 h-px ${isDark ? 'bg-mars-border' : 'bg-mars-border-light'}`} />
            <span className={`text-[10px] ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>或者</span>
            <div className={`flex-1 h-px ${isDark ? 'bg-mars-border' : 'bg-mars-border-light'}`} />
          </div>

          <a href={getOAuthUrl()} className="pixel-btn-outline w-full justify-center text-sm py-2.5 mb-4">
            <LogIn size={16} />
            使用 OAuth 登录
          </a>

          <div className={`text-center text-xs ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
            {mode === 'login' ? (
              <span>
                还没有账号？{' '}
                <button type="button" onClick={() => { setMode('register'); setError(''); }} className="text-mars-accent hover:underline">
                  立即注册
                </button>
              </span>
            ) : (
              <span>
                已有账号？{' '}
                <button type="button" onClick={() => { setMode('login'); setError(''); }} className="text-mars-accent hover:underline">
                  直接登录
                </button>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
