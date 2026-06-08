import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, Star, Github, FileCode, Shield, Lock, Crown } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/hooks/useAuth';
import { trpc } from '@/providers/trpc';

export default function SourceDetail() {
  const { isDark } = useTheme();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { data: item, isLoading } = trpc.source.byId.useQuery({ id: Number(id) });
  const { data: memberStatus } = trpc.member.status.useQuery(undefined, {
    enabled: isAuthenticated,
    retry: false,
  });

  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  const isFree = item?.price === '免费';
  const canDownload = isFree || (memberStatus?.isMember ?? false);

  const handleDownload = () => {
    if (!isAuthenticated) {
      setShowLoginPrompt(true);
      return;
    }
    if (!canDownload) {
      navigate('/super-member/detail');
      return;
    }
    // In real app, trigger actual download
    alert('开始下载模板...');
  };

  if (isLoading) {
    return (
      <div className={`min-h-screen flex items-center justify-center pt-[70px] ${isDark ? 'bg-mars-bg' : 'bg-mars-bg-light'}`}>
        <div className="w-8 h-8 border-2 border-mars-accent border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!item) {
    return (
      <div className={`min-h-screen flex items-center justify-center pt-[70px] ${isDark ? 'bg-mars-bg' : 'bg-mars-bg-light'}`}>
        <div className="pixel-card text-center">
          <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>模板不存在</h2>
          <Link to="/source" className="pixel-btn text-sm py-2 px-4">返回部署模板库</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={isDark ? 'bg-mars-bg pixel-grid-bg' : 'bg-mars-bg-light pixel-grid-bg'}>
      <section className="pt-4 pb-12">
        <div className="pixel-container max-w-3xl">
          <Link to="/source" className={`inline-flex items-center gap-1 text-xs mb-6 hover:text-mars-accent transition-colors ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
            <ArrowLeft size={14} /> 返回部署模板库
          </Link>

          <div className="pixel-card mb-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex gap-2 flex-wrap">
                {item.tags?.split(',').map(t => (
                  <span key={t} className="text-[10px] px-2 py-0.5 border border-mars-accent/30 text-mars-accent font-medium">{t.trim()}</span>
                ))}
              </div>
              <span className={`text-lg font-pixel font-bold ${isFree ? 'text-mars-accent' : 'text-mars-gold'}`}>{item.price}</span>
            </div>
            <h1 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{item.title}</h1>
            <div className={`flex items-center gap-4 text-xs mb-6 pb-4 border-b ${isDark ? 'border-mars-border' : 'border-mars-border-light'}`}>
              <span className="flex items-center gap-1"><Download size={12} className="text-mars-accent" />{item.downloads}次下载</span>
              <span className="flex items-center gap-1"><Star size={12} className="text-mars-warning" />{item.stars}星标</span>
              <span className="flex items-center gap-1"><Shield size={12} className="text-mars-accent" />已验证</span>
            </div>
            <h3 className={`text-sm font-bold mb-2 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>项目介绍</h3>
            <p className={`text-sm leading-relaxed mb-6 whitespace-pre-wrap ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{item.detail}</p>

            {/* Download Section */}
            <div className="flex flex-wrap gap-3">
              {canDownload ? (
                <button onClick={handleDownload} className="pixel-btn text-sm py-2.5 px-6">
                  <Download size={14} /> 下载模板
                </button>
              ) : (
                <Link to="/super-member/detail" className="pixel-btn-gold text-sm py-2.5 px-6 flex items-center gap-2">
                  <Crown size={14} /> 进阶会员免费下载
                </Link>
              )}
              <button className="pixel-btn-outline text-sm py-2.5 px-6"><Github size={14} /> 查看GitHub</button>
              <button className="flex items-center gap-1.5 px-4 py-2.5 text-sm border-2 border-mars-border hover:border-mars-accent hover:text-mars-accent transition-all"><Star size={14} /> 收藏</button>
            </div>

            {!canDownload && !isFree && (
              <div className={`mt-4 text-xs flex items-center gap-1 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
                <Lock size={12} />
                该模板为付费资源，开通FDE进阶会员后可免费下载
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[{ label: '下载次数', value: (item.downloads || 0).toLocaleString(), icon: Download }, { label: '收藏人数', value: (item.stars || 0).toLocaleString(), icon: Star }, { label: '文件大小', value: '12.5 MB', icon: FileCode }].map(meta => (
              <div key={meta.label} className="pixel-card text-center">
                <meta.icon size={18} className="text-mars-accent mx-auto mb-2" />
                <div className="text-lg font-pixel font-bold text-mars-accent">{meta.value}</div>
                <div className={`text-[10px] mt-1 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{meta.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Login Prompt Modal */}
      {showLoginPrompt && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}>
          <div className={`w-full max-w-sm pixel-card p-6 ${isDark ? 'bg-mars-bg' : 'bg-mars-bg-light'}`}>
            <div className="flex items-center gap-2 mb-4 text-mars-gold">
              <Lock size={20} />
              <h3 className="font-bold">需要登录</h3>
            </div>
            <p className={`text-sm mb-6 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>请先登录账号，再下载模板。</p>
            <div className="flex gap-3">
              <button onClick={() => setShowLoginPrompt(false)} className="pixel-btn-outline text-sm py-2 px-4 flex-1">取消</button>
              <button onClick={() => navigate('/login')} className="pixel-btn text-sm py-2 px-4 flex-1">去登录</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
