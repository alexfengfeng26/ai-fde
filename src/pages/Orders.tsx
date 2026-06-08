import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Search, Clock, DollarSign, Users, Filter, ChevronRight, Plus, X, Send } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/hooks/useAuth';
import { trpc } from '@/providers/trpc';
import { Pagination } from '@/components/Pagination';

const orderTypes = ['全部', '招募中', '紧急', '已完成'];
const skillFilters = ['全部技能', 'Docker', 'K8s', 'CI/CD', 'LLM', 'Grafana', 'Terraform', '边缘部署'];

export default function Orders() {
  const { isDark } = useTheme();
  const { isAuthenticated } = useAuth();
  const [activeType, setActiveType] = useState('全部');
  const [activeSkill, setActiveSkill] = useState('全部技能');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);

  // Form state
  const [formTitle, setFormTitle] = useState('');
  const [formBudget, setFormBudget] = useState('');
  const [formDeadline, setFormDeadline] = useState('');
  const [formSkills, setFormSkills] = useState('');
  const [formDetail, setFormDetail] = useState('');
  const [formRequirements, setFormRequirements] = useState('');
  const [formError, setFormError] = useState('');

  const utils = trpc.useUtils();

  const { data, isLoading } = trpc.order.list.useQuery({
    page,
    pageSize: 4,
    status: activeType === '全部' ? undefined : activeType,
    skill: activeSkill === '全部技能' ? undefined : activeSkill,
    search: searchQuery || undefined,
  });

  const createMutation = trpc.order.create.useMutation({
    onSuccess: () => {
      utils.order.list.invalidate();
      setShowForm(false);
      resetForm();
      setPage(1);
    },
    onError: (err) => {
      setFormError(err.message || '发布失败');
    },
  });

  const resetForm = () => {
    setFormTitle('');
    setFormBudget('');
    setFormDeadline('');
    setFormSkills('');
    setFormDetail('');
    setFormRequirements('');
    setFormError('');
  };

  const handleSubmit = async () => {
    if (!formTitle.trim() || !formBudget.trim() || !formDeadline.trim() || !formSkills.trim() || !formDetail.trim()) {
      setFormError('请填写所有必填项');
      return;
    }
    setFormError('');
    try {
      await createMutation.mutateAsync({
        title: formTitle.trim(),
        budget: formBudget.trim(),
        deadline: formDeadline.trim(),
        skills: formSkills.trim(),
        detail: formDetail.trim(),
        requirements: formRequirements.trim() || undefined,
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
                <Briefcase size={28} className="text-mars-accent" />
                <h1 className={`text-3xl md:text-4xl font-bold ${isDark ? 'text-white' : 'text-mars-text-light'}`}>实战任务</h1>
              </div>
              <p className={`text-sm ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>真实部署、观测、交付和治理任务汇聚地</p>
            </div>
            {isAuthenticated && (
              <button
                onClick={() => setShowForm(true)}
                className="pixel-btn text-sm py-2.5 px-5 hidden sm:flex items-center gap-1.5"
              >
                <Plus size={16} /> 发布需求
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Create Order Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}>
          <div className={`w-full max-w-lg pixel-card relative max-h-[90vh] overflow-y-auto ${isDark ? 'bg-mars-bg' : 'bg-mars-bg-light'}`}>
            <button onClick={() => setShowForm(false)} className="absolute top-4 right-4 text-mars-text-muted hover:text-mars-accent">
              <X size={20} />
            </button>
            <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>发布新需求</h2>

            {formError && (
              <div className="mb-4 px-3 py-2 border border-mars-danger text-mars-danger text-xs">{formError}</div>
            )}

            <div className="space-y-4">
              <div>
                <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>任务标题 *</label>
                <input type="text" value={formTitle} onChange={e => setFormTitle(e.target.value)} placeholder="例如：AI知识库应用生产部署" className="pixel-input w-full text-sm" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>预算 *</label>
                  <input type="text" value={formBudget} onChange={e => setFormBudget(e.target.value)} placeholder="例如：¥8,000 - ¥15,000" className="pixel-input w-full text-sm" />
                </div>
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>工期 *</label>
                  <input type="text" value={formDeadline} onChange={e => setFormDeadline(e.target.value)} placeholder="例如：30天" className="pixel-input w-full text-sm" />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>能力要求 *</label>
                <input type="text" value={formSkills} onChange={e => setFormSkills(e.target.value)} placeholder="例如：Docker,K8s,Prometheus" className="pixel-input w-full text-sm" />
              </div>

              <div>
                <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>任务描述 *</label>
                <textarea value={formDetail} onChange={e => setFormDetail(e.target.value)} placeholder="详细描述部署目标、环境和验收口径..." className="pixel-input w-full min-h-[100px] resize-none text-sm" />
              </div>

              <div>
                <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>工程师要求</label>
                <input type="text" value={formRequirements} onChange={e => setFormRequirements(e.target.value)} placeholder="例如：有生产环境部署经验,熟悉K8s" className="pixel-input w-full text-sm" />
              </div>

              <div className="flex gap-3 pt-2">
                <button onClick={() => setShowForm(false)} className="pixel-btn-outline text-sm py-2.5 px-5 flex-1">取消</button>
                <button onClick={handleSubmit} disabled={createMutation.isPending} className="pixel-btn text-sm py-2.5 px-5 flex-1 flex items-center justify-center gap-1.5">
                  <Send size={14} /> {createMutation.isPending ? '发布中...' : '发布需求'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <section className="pb-20">
        <div className="pixel-container">
          <div className="pixel-card mb-8 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ background: isDark ? 'rgba(37,99,235,0.05)' : 'rgba(37,99,235,0.03)' }}>
            <div>
              <h3 className={`text-base font-bold ${isDark ? 'text-white' : 'text-mars-text-light'}`}>有部署任务需要推进？</h3>
              <p className={`text-xs mt-1 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>发布任务，快速找到合适的FDE工程师</p>
            </div>
            <button onClick={() => setShowForm(true)} className="pixel-btn text-sm py-2 px-6"><Briefcase size={14} /> 发布需求</button>
          </div>

          <div className="relative flex-1 mb-6">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-mars-text-muted" />
            <input type="text" placeholder="搜索任务..." value={searchQuery} onChange={e => { setSearchQuery(e.target.value); setPage(1); }} className="pixel-input pl-9" />
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            <Filter size={14} className="text-mars-accent mr-1 self-center" />
            {orderTypes.map(t => (
              <button key={t} onClick={() => { setActiveType(t); setPage(1); }}
                className={`px-3 py-1.5 text-xs font-medium border-2 transition-all ${activeType === t ? 'border-mars-accent bg-mars-accent-dim text-mars-accent' : isDark ? 'border-mars-border text-mars-text-muted hover:border-mars-accent/30' : 'border-mars-border-light text-mars-text-muted-light hover:border-mars-accent/30'}`}>{t}</button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mb-8">
            {skillFilters.map(s => (
              <button key={s} onClick={() => { setActiveSkill(s); setPage(1); }}
                className={`px-3 py-1.5 text-xs font-medium border-2 transition-all ${activeSkill === s ? 'border-mars-accent bg-mars-accent-dim text-mars-accent' : isDark ? 'border-mars-border text-mars-text-muted hover:border-mars-accent/30' : 'border-mars-border-light text-mars-text-muted-light hover:border-mars-accent/30'}`}>{s}</button>
            ))}
          </div>

          {isLoading ? (
            <div className="text-center py-10">
              <div className="w-8 h-8 border-2 border-mars-accent border-t-transparent animate-spin mx-auto" />
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 gap-6">
                {data?.items.map(order => (
                  <div key={order.id} className="pixel-card group cursor-pointer">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex gap-2 flex-wrap">
                        {order.skills?.split(',').map(s => (
                          <span key={s} className="text-[10px] px-2 py-0.5 border border-mars-accent/30 text-mars-accent font-medium">{s.trim()}</span>
                        ))}
                      </div>
                      <span className={`text-[10px] px-2 py-0.5 font-bold border ${order.status === '紧急' ? 'border-mars-danger text-mars-danger bg-mars-danger/10' : 'border-mars-accent text-mars-accent bg-mars-accent-dim'}`}>{order.status}</span>
                    </div>
                    <Link to={`/orders/${order.id}`}>
                      <h3 className={`text-base font-bold mb-2 group-hover:text-mars-accent transition-colors ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{order.title}</h3>
                    </Link>
                    <div className={`flex items-center gap-4 text-xs mb-3 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
                      <span className="flex items-center gap-1 font-pixel text-mars-accent"><DollarSign size={12} />{order.budget}</span>
                      <span className="flex items-center gap-1"><Clock size={12} />{order.deadline}</span>
                      <span className="flex items-center gap-1"><Users size={12} />{order.applications}人已申请</span>
                    </div>
                    <div className={`flex items-center justify-between pt-3 border-t ${isDark ? 'border-mars-border' : 'border-mars-border-light'}`}>
                      <span className={`text-xs ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>发布: {order.author}</span>
                      <Link to={`/orders/${order.id}`} className="text-xs text-mars-accent flex items-center gap-1 hover:underline">
                        查看详情 <ChevronRight size={12} />
                      </Link>
                    </div>
                  </div>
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
