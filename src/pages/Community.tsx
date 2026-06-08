import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, MessageSquare, Eye, Clock, Flame, ThumbsUp, HelpCircle, Plus, X, Send } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/hooks/useAuth';
import { trpc } from '@/providers/trpc';
import { Pagination } from '@/components/Pagination';

const tabs = [
  { id: 'all', label: '全部话题', icon: MessageSquare },
  { id: 'hot', label: '热门讨论', icon: Flame },
  { id: 'tech', label: '部署讨论', icon: MessageSquare },
  { id: 'share', label: '上线复盘', icon: ThumbsUp },
  { id: 'qa', label: '工具问答', icon: HelpCircle },
];

const tagOptions = ['部署讨论', '上线复盘', '行业观察', '工具推荐', '安全合规'];

export default function Community() {
  const { isDark } = useTheme();
  const { isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('all');
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [formTitle, setFormTitle] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formTag, setFormTag] = useState('部署讨论');
  const [formError, setFormError] = useState('');

  const utils = trpc.useUtils();

  const { data, isLoading } = trpc.topic.list.useQuery({
    page,
    pageSize: 5,
    tag: activeTab === 'all' ? undefined : activeTab,
  });

  const createMutation = trpc.topic.create.useMutation({
    onSuccess: () => {
      utils.topic.list.invalidate();
      setShowForm(false);
      setFormTitle('');
      setFormContent('');
      setFormTag('部署讨论');
      setFormError('');
      setPage(1);
    },
    onError: (err) => {
      setFormError(err.message || '发布失败');
    },
  });

  const handleSubmit = async () => {
    if (!formTitle.trim() || !formContent.trim()) {
      setFormError('标题和内容不能为空');
      return;
    }
    setFormError('');
    try {
      await createMutation.mutateAsync({
        title: formTitle.trim(),
        content: formContent.trim(),
        tag: formTag,
      });
    } catch {
      // handled by onError
    }
  };

  return (
    <div className={isDark ? 'bg-mars-bg pixel-grid-bg' : 'bg-mars-bg-light pixel-grid-bg'}>
      <section className="pt-4 pb-12">
        <div className="pixel-container">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Users size={28} className="text-mars-accent" />
                <h1 className={`text-3xl md:text-4xl font-bold ${isDark ? 'text-white' : 'text-mars-text-light'}`}>FDE社区</h1>
              </div>
              <p className={`text-sm ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>交流部署经验、上线复盘、工具选择和职业成长</p>
            </div>
            {isAuthenticated && (
              <button
                onClick={() => setShowForm(true)}
                className="pixel-btn text-sm py-2.5 px-5 hidden sm:flex items-center gap-1.5"
              >
                <Plus size={16} /> 发布话题
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Create Topic Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}>
          <div className={`w-full max-w-lg pixel-card relative ${isDark ? 'bg-mars-bg' : 'bg-mars-bg-light'}`}>
            <button onClick={() => setShowForm(false)} className="absolute top-4 right-4 text-mars-text-muted hover:text-mars-accent">
              <X size={20} />
            </button>
            <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>发布新话题</h2>

            {formError && (
              <div className="mb-4 px-3 py-2 border border-mars-danger text-mars-danger text-xs">{formError}</div>
            )}

            <div className="space-y-4">
              <div>
                <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>标题</label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={e => setFormTitle(e.target.value)}
                  placeholder="一句话描述你的话题"
                  className="pixel-input w-full text-sm"
                />
              </div>

              <div>
                <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>分类</label>
                <div className="flex gap-2 flex-wrap">
                  {tagOptions.map(tag => (
                    <button
                      key={tag}
                      onClick={() => setFormTag(tag)}
                      className={`px-3 py-1 text-xs font-medium border-2 transition-all ${
                        formTag === tag
                          ? 'border-mars-accent bg-mars-accent-dim text-mars-accent'
                          : isDark ? 'border-mars-border text-mars-text-muted hover:border-mars-accent/30' : 'border-mars-border-light text-mars-text-muted-light hover:border-mars-accent/30'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>内容</label>
                <textarea
                  value={formContent}
                  onChange={e => setFormContent(e.target.value)}
                  placeholder="详细描述你的话题内容..."
                  className="pixel-input w-full min-h-[140px] resize-none text-sm"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button onClick={() => setShowForm(false)} className="pixel-btn-outline text-sm py-2.5 px-5 flex-1">取消</button>
                <button onClick={handleSubmit} disabled={createMutation.isPending} className="pixel-btn text-sm py-2.5 px-5 flex-1 flex items-center justify-center gap-1.5">
                  <Send size={14} /> {createMutation.isPending ? '发布中...' : '发布话题'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <section className="pb-20">
        <div className="pixel-container">
          <div className="flex gap-2 mb-8 flex-wrap">
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => { setActiveTab(tab.id); setPage(1); }}
                className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium border-2 transition-all ${activeTab === tab.id ? 'border-mars-accent bg-mars-accent-dim text-mars-accent' : isDark ? 'border-mars-border text-mars-text-muted hover:border-mars-accent/30' : 'border-mars-border-light text-mars-text-muted-light hover:border-mars-accent/30'}`}>
                <tab.icon size={14} /> {tab.label}
              </button>
            ))}
          </div>

          {isLoading ? (
            <div className="text-center py-20">
              <div className="w-8 h-8 border-2 border-mars-accent border-t-transparent animate-spin mx-auto" />
              <p className={`text-sm mt-4 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>加载中...</p>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {data?.items.map(topic => (
                  <Link key={topic.id} to={`/community/${topic.id}`} className="pixel-card flex flex-col sm:flex-row sm:items-center gap-4 cursor-pointer hover:border-mars-accent/50 transition-colors block">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-10 h-10 bg-mars-accent-dim border-2 border-mars-accent/30 flex items-center justify-center shrink-0">
                        <MessageSquare size={18} className="text-mars-accent" />
                      </div>
                      <div className="min-w-0">
                        <h3 className={`text-sm font-bold truncate hover:text-mars-accent transition-colors ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{topic.title}</h3>
                        <div className={`flex items-center gap-3 mt-1 text-xs ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
                          <span>{topic.author}</span>
                          <span className="text-mars-accent border border-mars-accent/30 px-1.5 py-0.5 text-[10px]">{topic.tag}</span>
                        </div>
                      </div>
                    </div>
                    <div className={`flex items-center gap-4 text-xs shrink-0 ${isDark ? 'text-mars-text-muted/60' : 'text-mars-text-muted-light/60'}`}>
                      <span className="flex items-center gap-1"><MessageSquare size={12} />{topic.replies}</span>
                      <span className="flex items-center gap-1"><Eye size={12} />{topic.views}</span>
                      <span className="flex items-center gap-1"><Clock size={12} />{new Date(topic.createdAt).toLocaleDateString()}</span>
                    </div>
                  </Link>
                ))}
              </div>
              <Pagination current={page} total={data?.totalPages || 1} onChange={setPage} />
            </>
          )}

          {/* Mobile create button */}
          {isAuthenticated && (
            <button
              onClick={() => setShowForm(true)}
              className="sm:hidden fixed bottom-6 right-6 w-12 h-12 bg-mars-accent text-white border-2 border-mars-accent flex items-center justify-center shadow-lg z-40"
            >
              <Plus size={20} />
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
