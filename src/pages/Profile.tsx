import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FileText, MessageSquare, Briefcase, Reply,
  Crown, Shield, Clock, Mail, Phone, Calendar,
  Eye, Heart, Flame, Tag, ChevronRight, ArrowLeft,
  Zap, BookOpen, Download, Video, Award, History, MessageCircle,
} from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/hooks/useAuth';
import { trpc } from '@/providers/trpc';

type TabId = 'posts' | 'topics' | 'orders' | 'replies';

const tabs: { id: TabId; label: string; icon: typeof FileText }[] = [
  { id: 'posts', label: '我的观察', icon: FileText },
  { id: 'topics', label: '我的话题', icon: MessageSquare },
  { id: 'orders', label: '我的任务', icon: Briefcase },
  { id: 'replies', label: '我的回复', icon: Reply },
];

const memberLabels: Record<string, { label: string; color: string }> = {
  none: { label: '普通用户', color: 'text-mars-text-muted' },
  vip: { label: 'FDE进阶会员', color: 'text-mars-accent' },
  svip: { label: 'FDE高阶会员', color: 'text-mars-warning' },
};

export default function Profile() {
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<TabId>('posts');

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login');
    }
  }, [authLoading, isAuthenticated, navigate]);

  const userId = user?.id;

  const { data: stats, isLoading: statsLoading } = trpc.user.stats.useQuery(
    { userId: userId! },
    { enabled: !!userId }
  );

  const { data: posts, isLoading: postsLoading } = trpc.user.posts.useQuery(
    { userId: userId! },
    { enabled: !!userId && activeTab === 'posts' }
  );

  const { data: topics, isLoading: topicsLoading } = trpc.user.topics.useQuery(
    { userId: userId! },
    { enabled: !!userId && activeTab === 'topics' }
  );

  const { data: orders, isLoading: ordersLoading } = trpc.user.orders.useQuery(
    { userId: userId! },
    { enabled: !!userId && activeTab === 'orders' }
  );

  const { data: replies, isLoading: repliesLoading } = trpc.user.replies.useQuery(
    { userId: userId! },
    { enabled: !!userId && activeTab === 'replies' }
  );

  const { data: memberStatus } = trpc.member.status.useQuery(undefined, {
    enabled: !!userId,
    retry: false,
  });

  const { data: memberHistory } = trpc.member.history.useQuery(undefined, {
    enabled: !!userId,
    retry: false,
  });

  if (authLoading) {
    return (
      <div className={`min-h-screen pt-4 flex items-center justify-center ${isDark ? 'bg-mars-bg pixel-grid-bg' : 'bg-mars-bg-light pixel-grid-bg'}`}>
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-mars-accent border-t-transparent animate-spin mx-auto" />
          <p className={`text-sm mt-4 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>加载中...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  const memberInfo = memberLabels[user.isMember || 'none'] || memberLabels.none;

  const benefits = [
    { icon: BookOpen, title: '进阶教程', desc: 'FDE专享部署课程' },
    { icon: MessageCircle, title: '1对1答疑', desc: memberStatus?.isSvip ? '无限次' : memberStatus?.isVip ? '5次/月' : '未开通' },
    { icon: Zap, title: '任务优先', desc: '优质实战任务优先推荐' },
    { icon: Download, title: '模板畅用', desc: '付费部署模板免费下载' },
    { icon: Video, title: '实战直播', desc: '进阶会员专属直播' },
    { icon: Award, title: '身份标识', desc: '专属FDE身份标识' },
  ];

  const statItems = [
    { label: '观察', value: stats?.posts ?? 0, icon: FileText },
    { label: '话题', value: stats?.topics ?? 0, icon: MessageSquare },
    { label: '任务', value: stats?.orders ?? 0, icon: Briefcase },
    { label: '回复', value: stats?.replies ?? 0, icon: Reply },
  ];

  const isTabLoading =
    (activeTab === 'posts' && postsLoading) ||
    (activeTab === 'topics' && topicsLoading) ||
    (activeTab === 'orders' && ordersLoading) ||
    (activeTab === 'replies' && repliesLoading);

  return (
    <div className={isDark ? 'bg-mars-bg pixel-grid-bg' : 'bg-mars-bg-light pixel-grid-bg'}>
      {/* Header */}
      <section className="pt-4 pb-8">
        <div className="pixel-container">
          <Link to="/" className={`inline-flex items-center gap-1 text-sm mb-4 hover:underline ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
            <ArrowLeft size={14} /> 返回首页
          </Link>
        </div>
      </section>

      {/* Profile Card */}
      <section className="pb-8">
        <div className="pixel-container">
          <div className={`pixel-card p-6 md:p-8 relative overflow-hidden ${isDark ? '' : ''}`}>
            {/* Decorative corner */}
            <div className="absolute top-0 right-0 w-20 h-20 border-l-2 border-b-2 border-mars-accent/10" />

            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              {/* Avatar */}
              <div className="w-20 h-20 md:w-24 md:h-24 bg-mars-accent/20 border-2 border-mars-accent flex items-center justify-center text-2xl md:text-3xl font-bold text-mars-accent shrink-0">
                {user.name?.charAt(0).toUpperCase() || 'U'}
              </div>

              {/* Info */}
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-3 mb-2">
                  <h1 className={`text-2xl md:text-3xl font-bold ${isDark ? 'text-white' : 'text-mars-text-light'}`}>
                    {user.name}
                  </h1>
                  <div className="flex items-center justify-center md:justify-start gap-2">
                    {user.role === 'admin' && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold border border-mars-danger text-mars-danger">
                        <Shield size={10} /> 管理员
                      </span>
                    )}
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold border ${memberInfo.color} ${isDark ? 'border-mars-border' : 'border-mars-border-light'}`}>
                      {user.isMember !== 'none' && <Crown size={10} />}
                      {memberInfo.label}
                    </span>
                    {memberStatus?.isMember && (
                      <Link to="/super-member/detail" className="text-[10px] px-2 py-0.5 border border-mars-gold text-mars-gold hover:bg-mars-gold-dim transition-colors">
                        {memberStatus.expiresAt ? '续费' : '升级'}
                      </Link>
                    )}
                  </div>
                </div>

                <div className={`flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
                  {user.email && (
                    <span className="flex items-center gap-1">
                      <Mail size={12} /> {user.email}
                    </span>
                  )}
                  {user.phone && (
                    <span className="flex items-center gap-1">
                      <Phone size={12} /> {user.phone}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    注册于 {user.createdAt ? new Date(user.createdAt).toLocaleDateString('zh-CN') : '-'}
                  </span>
                  {user.lastSignInAt && (
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      最后登录 {new Date(user.lastSignInAt).toLocaleDateString('zh-CN')}
                    </span>
                  )}
                  {memberStatus?.isMember && memberStatus.expiresAt && (
                    <span className="flex items-center gap-1 text-mars-gold">
                      <Crown size={12} />
                      有效期至 {new Date(memberStatus.expiresAt).toLocaleDateString('zh-CN')}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="pb-8">
        <div className="pixel-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {statItems.map((stat) => (
              <div key={stat.label} className="pixel-card p-4 flex flex-col items-center justify-center min-h-[90px]">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <stat.icon size={14} className="text-mars-accent" />
                  <span className={`text-xs ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{stat.label}</span>
                </div>
                <div className="text-base md:text-lg font-bold text-mars-accent font-pixel leading-tight">
                  {statsLoading ? '-' : stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Member Benefits */}
      {memberStatus?.isMember && (
        <section className="pb-8">
          <div className="pixel-container">
            <h3 className={`text-base font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>
              <Crown size={16} className="text-mars-gold" /> 我的权益
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {benefits.map((b) => (
                <div key={b.title} className="pixel-card p-4 flex items-center gap-3" style={{ borderColor: 'rgba(212,168,83,0.2)' }}>
                  <div className="w-9 h-9 flex items-center justify-center border border-mars-gold/30 bg-mars-gold-dim text-mars-gold shrink-0">
                    <b.icon size={16} />
                  </div>
                  <div>
                    <div className={`text-sm font-bold ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{b.title}</div>
                    <div className={`text-xs ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{b.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Member History */}
      {memberHistory && memberHistory.length > 0 && (
        <section className="pb-8">
          <div className="pixel-container">
            <h3 className={`text-base font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>
              <History size={16} className="text-mars-accent" /> 购买记录
            </h3>
            <div className="space-y-2">
              {memberHistory.map((h) => (
                <div key={h.id} className="pixel-card p-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 flex items-center justify-center border shrink-0 ${h.memberLevel === 'svip' ? 'border-mars-gold text-mars-gold bg-mars-gold-dim' : 'border-mars-accent text-mars-accent bg-mars-accent-dim'}`}>
                      <Crown size={14} />
                    </div>
                    <div>
                      <div className={`text-sm font-bold ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{h.planName}</div>
                      <div className={`text-xs ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
                        {new Date(h.createdAt).toLocaleDateString('zh-CN')}
                        {h.expiresAt && ` ~ ${new Date(h.expiresAt).toLocaleDateString('zh-CN')}`}
                        {!h.expiresAt && '（永久）'}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-pixel font-bold text-mars-gold">{h.price}</span>
                    <span className={`text-[10px] px-2 py-0.5 border ${h.status === 'active' ? 'border-mars-accent text-mars-accent' : h.status === 'expired' ? 'border-mars-text-muted text-mars-text-muted' : 'border-mars-danger text-mars-danger'}`}>
                      {h.status === 'active' ? '有效' : h.status === 'expired' ? '已过期' : '已取消'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Content Tabs */}
      <section className="pb-20">
        <div className="pixel-container">
          {/* Tab Buttons */}
          <div className="flex gap-2 mb-6 flex-wrap">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium border-2 transition-all ${
                  activeTab === tab.id
                    ? 'border-mars-accent bg-mars-accent-dim text-mars-accent'
                    : isDark
                      ? 'border-mars-border text-mars-text-muted hover:border-mars-accent/30'
                      : 'border-mars-border-light text-mars-text-muted-light hover:border-mars-accent/30'
                }`}
              >
                <tab.icon size={14} /> {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {isTabLoading ? (
            <div className="text-center py-16">
              <div className="w-8 h-8 border-2 border-mars-accent border-t-transparent animate-spin mx-auto" />
              <p className={`text-sm mt-4 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>加载中...</p>
            </div>
          ) : (
            <>
              {/* Posts Tab */}
              {activeTab === 'posts' && (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {posts && posts.length > 0 ? (
                    posts.map((post, i) => (
                      <article key={post.id} className="pixel-card group cursor-pointer animate-pixel-slide-up" style={{ animationDelay: `${i * 0.05}s` }}>
                        <Link to={`/blog/${post.id}`}>
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex gap-2 flex-wrap">
                              {post.tags?.split(',').map((tag) => (
                                <span key={tag} className="text-[10px] px-2 py-0.5 border border-mars-accent/30 text-mars-accent font-medium">{tag.trim()}</span>
                              ))}
                            </div>
                            {post.isHot ? <span className="flex items-center gap-1 text-[10px] text-mars-danger font-bold"><Flame size={12} /> HOT</span> : null}
                          </div>
                          <h3 className={`text-base font-bold mb-2 line-clamp-2 group-hover:text-mars-accent transition-colors ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{post.title}</h3>
                          <p className={`text-xs line-clamp-2 mb-4 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{post.summary}</p>
                          <div className={`flex items-center justify-between pt-3 border-t ${isDark ? 'border-mars-border' : 'border-mars-border-light'}`}>
                            <div className={`flex items-center gap-3 text-[11px] ${isDark ? 'text-mars-text-muted/60' : 'text-mars-text-muted-light/60'}`}>
                              <span className="flex items-center gap-1"><Eye size={12} />{post.views}</span>
                              <span className="flex items-center gap-1"><Heart size={12} />{post.likes}</span>
                            </div>
                            <ChevronRight size={14} className="text-mars-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        </Link>
                      </article>
                    ))
                  ) : (
                    <EmptyState icon={FileText} message="还没有发布观察" />
                  )}
                </div>
              )}

              {/* Topics Tab */}
              {activeTab === 'topics' && (
                <div className="space-y-4">
                  {topics && topics.length > 0 ? (
                    topics.map((topic) => (
                      <Link key={topic.id} to={`/community/${topic.id}`} className={`pixel-card flex flex-col sm:flex-row sm:items-center gap-4 cursor-pointer hover:border-mars-accent/50 transition-colors block`}>
                        <div className="flex items-center gap-3 flex-1">
                          <div className="w-10 h-10 bg-mars-accent/20 border border-mars-accent/40 flex items-center justify-center text-sm font-bold text-mars-accent shrink-0">
                            <MessageSquare size={16} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className={`text-sm font-bold truncate ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{topic.title}</h3>
                            <p className={`text-xs line-clamp-1 mt-0.5 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{topic.content}</p>
                          </div>
                        </div>
                        <div className={`flex items-center gap-4 text-xs shrink-0 ${isDark ? 'text-mars-text-muted/60' : 'text-mars-text-muted-light/60'}`}>
                          <span className="flex items-center gap-1"><Tag size={12} />{topic.tag}</span>
                          <span className="flex items-center gap-1"><MessageSquare size={12} />{topic.replies}</span>
                          <span className="flex items-center gap-1"><Eye size={12} />{topic.views}</span>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <EmptyState icon={MessageSquare} message="还没有发布话题" />
                  )}
                </div>
              )}

              {/* Orders Tab */}
              {activeTab === 'orders' && (
                <div className="space-y-4">
                  {orders && orders.length > 0 ? (
                    orders.map((order) => (
                      <div key={order.id} className="pixel-card group">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex gap-2 flex-wrap">
                            {order.skills?.split(',').map((skill) => (
                              <span key={skill} className="text-[10px] px-2 py-0.5 border border-mars-accent/30 text-mars-accent font-medium">{skill.trim()}</span>
                            ))}
                          </div>
                          <span className={`text-[10px] px-2 py-0.5 font-bold border ${
                            order.status === '紧急'
                              ? 'border-mars-danger text-mars-danger bg-mars-danger/10'
                              : 'border-mars-accent text-mars-accent bg-mars-accent-dim'
                          }`}>{order.status}</span>
                        </div>
                        <h3 className={`text-base font-bold mb-2 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{order.title}</h3>
                        <div className={`flex items-center gap-4 text-xs mb-3 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
                          <span className="flex items-center gap-1 font-pixel text-mars-accent">{order.budget}</span>
                          <span className="flex items-center gap-1"><Clock size={12} />{order.deadline}</span>
                        </div>
                        <div className={`flex items-center justify-between pt-3 border-t ${isDark ? 'border-mars-border' : 'border-mars-border-light'}`}>
                          <span className={`text-xs ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>发布: {order.author}</span>
                          <span className="text-xs text-mars-accent">{order.applications} 人已申请</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <EmptyState icon={Briefcase} message="还没有发布实战任务" />
                  )}
                </div>
              )}

              {/* Replies Tab */}
              {activeTab === 'replies' && (
                <div className="space-y-4">
                  {replies && replies.length > 0 ? (
                    replies.map((reply) => (
                      <div key={reply.id} className="pixel-card">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-6 h-6 bg-mars-accent/20 border border-mars-accent/40 flex items-center justify-center text-[10px] font-bold text-mars-accent">
                            {reply.authorAvatar}
                          </div>
                          <span className={`text-xs font-medium ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{reply.author}</span>
                          <span className={`text-[10px] ${isDark ? 'text-mars-text-muted/60' : 'text-mars-text-muted-light/60'}`}>
                            {reply.createdAt ? new Date(reply.createdAt).toLocaleDateString('zh-CN') : ''}
                          </span>
                        </div>
                        <p className={`text-sm ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{reply.content}</p>
                        <div className="mt-2">
                          <Link to={`/community/${reply.topicId}`} className="text-xs text-mars-accent hover:underline inline-flex items-center gap-1">
                            查看话题 <ChevronRight size={12} />
                          </Link>
                        </div>
                      </div>
                    ))
                  ) : (
                    <EmptyState icon={Reply} message="还没有发布回复" />
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}

function EmptyState({ icon: Icon, message }: { icon: typeof FileText; message: string }) {
  const { isDark } = useTheme();
  return (
    <div className={`col-span-full pixel-card py-16 text-center`}>
      <Icon size={40} className={`mx-auto mb-3 opacity-30 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`} />
      <p className={`text-sm ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{message}</p>
    </div>
  );
}
