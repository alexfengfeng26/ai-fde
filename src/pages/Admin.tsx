import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Shield, ArrowLeft, LayoutDashboard, FileText, MessageSquare, GraduationCap,
  Briefcase, Code, Link2, Users, Plus, Save,
} from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/hooks/useAuth';
import { trpc } from '@/providers/trpc';
import { AdminCrudPanel, Modal, ActionButtons } from '@/components/admin';

type TabId = 'dashboard' | 'posts' | 'topics' | 'learning' | 'orders' | 'sources' | 'friendLinks' | 'users';

const tabs: { id: TabId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: '仪表盘', icon: LayoutDashboard },
  { id: 'posts', label: '观察管理', icon: FileText },
  { id: 'topics', label: '社区管理', icon: MessageSquare },
  { id: 'learning', label: '能力管理', icon: GraduationCap },
  { id: 'orders', label: '任务管理', icon: Briefcase },
  { id: 'sources', label: '模板管理', icon: Code },
  { id: 'friendLinks', label: '生态链接', icon: Link2 },
  { id: 'users', label: '用户管理', icon: Users },
];

// ===== Dashboard =====
function DashboardTab({ isDark }: { isDark: boolean }) {
  const { data: stats, isLoading } = trpc.admin.stats.useQuery();
  const statItems = [
    { label: '注册用户', value: stats?.users ?? 0, icon: Users, color: 'text-mars-accent' },
    { label: '观察', value: stats?.posts ?? 0, icon: FileText, color: 'text-mars-accent' },
    { label: '话题', value: stats?.topics ?? 0, icon: MessageSquare, color: 'text-mars-warning' },
    { label: '回复', value: stats?.replies ?? 0, icon: MessageSquare, color: 'text-mars-warning' },
    { label: '实战任务', value: stats?.orders ?? 0, icon: Briefcase, color: 'text-mars-accent' },
    { label: '部署模板', value: stats?.sources ?? 0, icon: Code, color: 'text-mars-accent' },
    { label: '能力路线', value: stats?.learningPaths ?? 0, icon: GraduationCap, color: 'text-mars-accent' },
    { label: '生态链接', value: stats?.friendLinks ?? 0, icon: Link2, color: 'text-mars-accent' },
  ];
  return (
    <div>
      <h2 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>数据概览</h2>
      {isLoading ? (
        <div className="text-center py-12"><div className="w-8 h-8 border-2 border-mars-accent border-t-transparent animate-spin mx-auto" /></div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {statItems.map(s => (
            <div key={s.label} className="pixel-card p-4 flex flex-col items-center justify-center min-h-[90px]">
              <s.icon size={18} className={`mb-1.5 ${s.color}`} />
              <div className="text-base md:text-lg font-bold text-mars-accent font-pixel leading-tight">{s.value}</div>
              <div className={`text-xs mt-1.5 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{s.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ===== Posts Tab =====
function PostsTab({ isDark }: { isDark: boolean }) {
  const utils = trpc.useUtils();
  const [page, setPage] = useState(1);
  const { data, isLoading } = trpc.admin.posts.useQuery({ page, pageSize: 10 });
  const deleteMutation = trpc.admin.deletePost.useMutation({ onSuccess: () => { utils.admin.posts.invalidate(); setPage(1); } });
  const updateMutation = trpc.admin.updatePost.useMutation({ onSuccess: () => { utils.admin.posts.invalidate(); setEditItem(null); } });
  const createMutation = trpc.admin.createPost.useMutation({ onSuccess: () => { utils.admin.posts.invalidate(); setEditItem(null); } });
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const [editItem, setEditItem] = useState<any>(null);
  const [form, setForm] = useState({ title: '', summary: '', content: '', author: '', authorAvatar: '', tags: '', isHot: 0 });

  const openCreate = () => { setForm({ title: '', summary: '', content: '', author: '', authorAvatar: '', tags: '', isHot: 0 }); setEditItem({ id: 0 }); };
  const openEdit = (item: any) => { setForm({ title: item.title || '', summary: item.summary || '', content: item.content || '', author: item.author || '', authorAvatar: item.authorAvatar || '', tags: item.tags || '', isHot: item.isHot || 0 }); setEditItem(item); };
  const handleSave = () => {
    if (editItem.id === 0) createMutation.mutate(form);
    else updateMutation.mutate({ id: editItem.id, ...form });
  };

  return (
    <AdminCrudPanel
      title="前沿观察管理"
      isDark={isDark}
      isLoading={isLoading}
      data={data}
      page={page}
      onPageChange={setPage}
      headers={['ID', '标题', '作者', '标签', '浏览', '点赞', '操作']}
      renderRow={(item) => (
        <tr key={item.id} className={`border-b ${isDark ? 'border-mars-border/50' : 'border-mars-border-light/50'}`}>
          <td className="py-3 px-2 font-pixel text-mars-accent">{item.id}</td>
          <td className="py-3 px-2 max-w-[200px] truncate">{item.title}</td>
          <td className="py-3 px-2">{item.author}</td>
          <td className="py-3 px-2">{item.tags || '-'}</td>
          <td className="py-3 px-2">{item.views}</td>
          <td className="py-3 px-2">{item.likes}</td>
          <td className="py-3 px-2"><ActionButtons onEdit={() => openEdit(item)} onDelete={() => setConfirmId(item.id)} isDark={isDark} /></td>
        </tr>
      )}
      onDelete={(id) => { deleteMutation.mutate({ id }); setConfirmId(null); }}
      confirmId={confirmId}
      confirmMessage="确定删除这条观察吗？"
      onCancelDelete={() => setConfirmId(null)}
      createButton={
        <button onClick={openCreate} className="pixel-btn text-sm py-2 px-4 flex items-center gap-1"><Plus size={14} /> 新增观察</button>
      }
    >
      {editItem && (
        <Modal title={editItem.id === 0 ? '新增观察' : '编辑观察'} onClose={() => setEditItem(null)} isDark={isDark}>
          <div className="space-y-3">
            <input type="text" placeholder="标题" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="pixel-input w-full text-sm" />
            <input type="text" placeholder="作者" value={form.author} onChange={e => setForm({ ...form, author: e.target.value })} className="pixel-input w-full text-sm" />
            <input type="text" placeholder="作者头像字母" value={form.authorAvatar} onChange={e => setForm({ ...form, authorAvatar: e.target.value })} className="pixel-input w-full text-sm" />
            <input type="text" placeholder="标签（逗号分隔）" value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} className="pixel-input w-full text-sm" />
            <input type="text" placeholder="摘要" value={form.summary} onChange={e => setForm({ ...form, summary: e.target.value })} className="pixel-input w-full text-sm" />
            <textarea placeholder="内容" value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} className="pixel-input w-full min-h-[100px] resize-none text-sm" />
            <label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={form.isHot === 1} onChange={e => setForm({ ...form, isHot: e.target.checked ? 1 : 0 })} /> 标记为热门</label>
            <button onClick={handleSave} className="pixel-btn text-sm py-2 px-4 w-full flex items-center justify-center gap-1"><Save size={14} /> 保存</button>
          </div>
        </Modal>
      )}
    </AdminCrudPanel>
  );
}

// ===== Topics Tab =====
function TopicsTab({ isDark }: { isDark: boolean }) {
  const utils = trpc.useUtils();
  const [topicsPage, setTopicsPage] = useState(1);
  const [repliesPage, setRepliesPage] = useState(1);
  const { data: topics, isLoading: topicsLoading } = trpc.admin.topics.useQuery({ page: topicsPage, pageSize: 10 });
  const { data: replies, isLoading: repliesLoading } = trpc.admin.topicReplies.useQuery({ page: repliesPage, pageSize: 10 });
  const deleteMutation = trpc.admin.deleteTopic.useMutation({ onSuccess: () => { utils.admin.topics.invalidate(); utils.admin.topicReplies.invalidate(); setTopicsPage(1); } });
  const deleteReplyMutation = trpc.admin.deleteTopicReply.useMutation({ onSuccess: () => { utils.admin.topicReplies.invalidate(); setRepliesPage(1); } });
  const [subTab, setSubTab] = useState<'topics' | 'replies'>('topics');
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const [confirmReplyId, setConfirmReplyId] = useState<number | null>(null);

  const subTabButtons = (
    <div className="flex gap-2">
      <button onClick={() => setSubTab('topics')} className={`px-3 py-1.5 text-xs font-medium border-2 ${subTab === 'topics' ? 'border-mars-accent bg-mars-accent-dim text-mars-accent' : isDark ? 'border-mars-border text-mars-text-muted' : 'border-mars-border-light text-mars-text-muted-light'}`}>话题</button>
      <button onClick={() => setSubTab('replies')} className={`px-3 py-1.5 text-xs font-medium border-2 ${subTab === 'replies' ? 'border-mars-accent bg-mars-accent-dim text-mars-accent' : isDark ? 'border-mars-border text-mars-text-muted' : 'border-mars-border-light text-mars-text-muted-light'}`}>回复</button>
    </div>
  );

  return (
    <div>
      {subTab === 'topics' ? (
        <AdminCrudPanel
      title="FDE社区管理"
          isDark={isDark}
          isLoading={topicsLoading}
          data={topics}
          page={topicsPage}
          onPageChange={setTopicsPage}
          headers={['ID', '标题', '作者', '分类', '回复', '浏览', '操作']}
          renderRow={(item) => (
            <tr key={item.id} className={`border-b ${isDark ? 'border-mars-border/50' : 'border-mars-border-light/50'}`}>
              <td className="py-3 px-2 font-pixel text-mars-accent">{item.id}</td>
              <td className="py-3 px-2 max-w-[200px] truncate">{item.title}</td>
              <td className="py-3 px-2">{item.author}</td>
              <td className="py-3 px-2">{item.tag}</td>
              <td className="py-3 px-2">{item.replies}</td>
              <td className="py-3 px-2">{item.views}</td>
              <td className="py-3 px-2"><ActionButtons onDelete={() => setConfirmId(item.id)} isDark={isDark} /></td>
            </tr>
          )}
          onDelete={(id) => { deleteMutation.mutate({ id }); setConfirmId(null); }}
          confirmId={confirmId}
          confirmMessage="确定删除这个话题吗？相关回复也会被删除。"
          onCancelDelete={() => setConfirmId(null)}
          extraHeader={subTabButtons}
        />
      ) : (
        <AdminCrudPanel
          title="FDE社区管理"
          isDark={isDark}
          isLoading={repliesLoading}
          data={replies}
          page={repliesPage}
          onPageChange={setRepliesPage}
          headers={['ID', '话题ID', '作者', '内容', '操作']}
          renderRow={(item) => (
            <tr key={item.id} className={`border-b ${isDark ? 'border-mars-border/50' : 'border-mars-border-light/50'}`}>
              <td className="py-3 px-2 font-pixel text-mars-accent">{item.id}</td>
              <td className="py-3 px-2">{item.topicId}</td>
              <td className="py-3 px-2">{item.author}</td>
              <td className="py-3 px-2 max-w-[300px] truncate">{item.content}</td>
              <td className="py-3 px-2"><ActionButtons onDelete={() => setConfirmReplyId(item.id)} isDark={isDark} /></td>
            </tr>
          )}
          onDelete={(id) => { deleteReplyMutation.mutate({ id }); setConfirmReplyId(null); }}
          confirmId={confirmReplyId}
          confirmMessage="确定删除这条回复吗？"
          onCancelDelete={() => setConfirmReplyId(null)}
          extraHeader={subTabButtons}
        />
      )}
    </div>
  );
}

// ===== Learning Tab =====
function LearningTab({ isDark }: { isDark: boolean }) {
  const utils = trpc.useUtils();
  const [page, setPage] = useState(1);
  const { data, isLoading } = trpc.admin.learningPaths.useQuery({ page, pageSize: 10 });
  const deleteMutation = trpc.admin.deleteLearningPath.useMutation({ onSuccess: () => { utils.admin.learningPaths.invalidate(); setPage(1); } });
  const updateMutation = trpc.admin.updateLearningPath.useMutation({ onSuccess: () => { utils.admin.learningPaths.invalidate(); setEditItem(null); } });
  const createMutation = trpc.admin.createLearningPath.useMutation({ onSuccess: () => { utils.admin.learningPaths.invalidate(); setEditItem(null); } });
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const [editItem, setEditItem] = useState<any>(null);
  const [form, setForm] = useState({ title: '', steps: 0, duration: '', learners: 0, tags: '', detail: '' });

  const openCreate = () => { setForm({ title: '', steps: 0, duration: '', learners: 0, tags: '', detail: '' }); setEditItem({ id: 0 }); };
  const openEdit = (item: any) => { setForm({ title: item.title || '', steps: item.steps || 0, duration: item.duration || '', learners: item.learners || 0, tags: item.tags || '', detail: item.detail || '' }); setEditItem(item); };
  const handleSave = () => {
    if (editItem.id === 0) createMutation.mutate(form);
    else updateMutation.mutate({ id: editItem.id, ...form });
  };

  return (
    <AdminCrudPanel
      title="能力路线管理"
      isDark={isDark}
      isLoading={isLoading}
      data={data}
      page={page}
      onPageChange={setPage}
      headers={['ID', '标题', '阶段数', '时长', '在学人数', '标签', '操作']}
      renderRow={(item) => (
        <tr key={item.id} className={`border-b ${isDark ? 'border-mars-border/50' : 'border-mars-border-light/50'}`}>
          <td className="py-3 px-2 font-pixel text-mars-accent">{item.id}</td>
          <td className="py-3 px-2 max-w-[200px] truncate">{item.title}</td>
          <td className="py-3 px-2">{item.steps}</td>
          <td className="py-3 px-2">{item.duration}</td>
          <td className="py-3 px-2">{item.learners}</td>
          <td className="py-3 px-2">{item.tags || '-'}</td>
          <td className="py-3 px-2"><ActionButtons onEdit={() => openEdit(item)} onDelete={() => setConfirmId(item.id)} isDark={isDark} /></td>
        </tr>
      )}
      onDelete={(id) => { deleteMutation.mutate({ id }); setConfirmId(null); }}
      confirmId={confirmId}
      confirmMessage="确定删除这条能力路线吗？"
      onCancelDelete={() => setConfirmId(null)}
      createButton={
        <button onClick={openCreate} className="pixel-btn text-sm py-2 px-4 flex items-center gap-1"><Plus size={14} /> 新增路线</button>
      }
    >
      {editItem && (
        <Modal title={editItem.id === 0 ? '新增能力路线' : '编辑能力路线'} onClose={() => setEditItem(null)} isDark={isDark}>
          <div className="space-y-3">
            <input type="text" placeholder="标题" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="pixel-input w-full text-sm" />
            <input type="text" placeholder="时长（例如：约6个月）" value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} className="pixel-input w-full text-sm" />
            <input type="text" placeholder="标签（逗号分隔）" value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} className="pixel-input w-full text-sm" />
            <input type="number" placeholder="阶段数" value={form.steps} onChange={e => setForm({ ...form, steps: Number(e.target.value) })} className="pixel-input w-full text-sm" />
            <input type="number" placeholder="在学人数" value={form.learners} onChange={e => setForm({ ...form, learners: Number(e.target.value) })} className="pixel-input w-full text-sm" />
            <textarea placeholder="详细内容（用换行分隔各阶段）" value={form.detail} onChange={e => setForm({ ...form, detail: e.target.value })} className="pixel-input w-full min-h-[100px] resize-none text-sm" />
            <button onClick={handleSave} className="pixel-btn text-sm py-2 px-4 w-full flex items-center justify-center gap-1"><Save size={14} /> 保存</button>
          </div>
        </Modal>
      )}
    </AdminCrudPanel>
  );
}

// ===== Orders Tab =====
function OrdersTab({ isDark }: { isDark: boolean }) {
  const utils = trpc.useUtils();
  const [page, setPage] = useState(1);
  const { data, isLoading } = trpc.admin.orders.useQuery({ page, pageSize: 10 });
  const deleteMutation = trpc.admin.deleteOrder.useMutation({ onSuccess: () => { utils.admin.orders.invalidate(); setPage(1); } });
  const updateMutation = trpc.admin.updateOrder.useMutation({ onSuccess: () => { utils.admin.orders.invalidate(); setEditItem(null); } });
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const [editItem, setEditItem] = useState<any>(null);
  const [form, setForm] = useState({ title: '', budget: '', deadline: '', skills: '', status: '招募中', detail: '', requirements: '' });

  const openEdit = (item: any) => { setForm({ title: item.title || '', budget: item.budget || '', deadline: item.deadline || '', skills: item.skills || '', status: item.status || '招募中', detail: item.detail || '', requirements: item.requirements || '' }); setEditItem(item); };
  const handleSave = () => { updateMutation.mutate({ id: editItem.id, ...form }); };

  return (
    <AdminCrudPanel
      title="实战任务管理"
      isDark={isDark}
      isLoading={isLoading}
      data={data}
      page={page}
      onPageChange={setPage}
      headers={['ID', '标题', '预算', '工期', '状态', '申请', '操作']}
      renderRow={(item) => (
        <tr key={item.id} className={`border-b ${isDark ? 'border-mars-border/50' : 'border-mars-border-light/50'}`}>
          <td className="py-3 px-2 font-pixel text-mars-accent">{item.id}</td>
          <td className="py-3 px-2 max-w-[200px] truncate">{item.title}</td>
          <td className="py-3 px-2">{item.budget}</td>
          <td className="py-3 px-2">{item.deadline}</td>
          <td className="py-3 px-2"><span className={`text-[10px] px-1.5 py-0.5 border ${item.status === '紧急' ? 'border-mars-danger text-mars-danger' : 'border-mars-accent text-mars-accent'}`}>{item.status}</span></td>
          <td className="py-3 px-2">{item.applications}</td>
          <td className="py-3 px-2"><ActionButtons onEdit={() => openEdit(item)} onDelete={() => setConfirmId(item.id)} isDark={isDark} /></td>
        </tr>
      )}
      onDelete={(id) => { deleteMutation.mutate({ id }); setConfirmId(null); }}
      confirmId={confirmId}
      confirmMessage="确定删除这个实战任务吗？"
      onCancelDelete={() => setConfirmId(null)}
    >
      {editItem && (
        <Modal title="编辑实战任务" onClose={() => setEditItem(null)} isDark={isDark}>
          <div className="space-y-3">
            <input type="text" placeholder="标题" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="pixel-input w-full text-sm" />
            <input type="text" placeholder="预算" value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })} className="pixel-input w-full text-sm" />
            <input type="text" placeholder="工期" value={form.deadline} onChange={e => setForm({ ...form, deadline: e.target.value })} className="pixel-input w-full text-sm" />
            <input type="text" placeholder="能力要求" value={form.skills} onChange={e => setForm({ ...form, skills: e.target.value })} className="pixel-input w-full text-sm" />
            <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} className="pixel-input w-full text-sm">
              <option value="招募中">招募中</option>
              <option value="紧急">紧急</option>
              <option value="已完成">已完成</option>
            </select>
            <textarea placeholder="任务描述" value={form.detail} onChange={e => setForm({ ...form, detail: e.target.value })} className="pixel-input w-full min-h-[80px] resize-none text-sm" />
            <input type="text" placeholder="工程师要求" value={form.requirements} onChange={e => setForm({ ...form, requirements: e.target.value })} className="pixel-input w-full text-sm" />
            <button onClick={handleSave} className="pixel-btn text-sm py-2 px-4 w-full flex items-center justify-center gap-1"><Save size={14} /> 保存</button>
          </div>
        </Modal>
      )}
    </AdminCrudPanel>
  );
}

// ===== Sources Tab =====
function SourcesTab({ isDark }: { isDark: boolean }) {
  const utils = trpc.useUtils();
  const [page, setPage] = useState(1);
  const { data, isLoading } = trpc.admin.sources.useQuery({ page, pageSize: 10 });
  const deleteMutation = trpc.admin.deleteSource.useMutation({ onSuccess: () => { utils.admin.sources.invalidate(); setPage(1); } });
  const updateMutation = trpc.admin.updateSource.useMutation({ onSuccess: () => { utils.admin.sources.invalidate(); setEditItem(null); } });
  const createMutation = trpc.admin.createSource.useMutation({ onSuccess: () => { utils.admin.sources.invalidate(); setEditItem(null); } });
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const [editItem, setEditItem] = useState<any>(null);
  const [form, setForm] = useState({ title: '', desc: '', detail: '', price: '免费', tags: '' });

  const openCreate = () => { setForm({ title: '', desc: '', detail: '', price: '免费', tags: '' }); setEditItem({ id: 0 }); };
  const openEdit = (item: any) => { setForm({ title: item.title || '', desc: item.desc || '', detail: item.detail || '', price: item.price || '免费', tags: item.tags || '' }); setEditItem(item); };
  const handleSave = () => {
    if (editItem.id === 0) createMutation.mutate(form);
    else updateMutation.mutate({ id: editItem.id, ...form });
  };

  return (
    <AdminCrudPanel
      title="部署模板管理"
      isDark={isDark}
      isLoading={isLoading}
      data={data}
      page={page}
      onPageChange={setPage}
      headers={['ID', '标题', '价格', '下载', '收藏', '标签', '操作']}
      renderRow={(item) => (
        <tr key={item.id} className={`border-b ${isDark ? 'border-mars-border/50' : 'border-mars-border-light/50'}`}>
          <td className="py-3 px-2 font-pixel text-mars-accent">{item.id}</td>
          <td className="py-3 px-2 max-w-[200px] truncate">{item.title}</td>
          <td className="py-3 px-2">{item.price}</td>
          <td className="py-3 px-2">{item.downloads}</td>
          <td className="py-3 px-2">{item.stars}</td>
          <td className="py-3 px-2">{item.tags || '-'}</td>
          <td className="py-3 px-2"><ActionButtons onEdit={() => openEdit(item)} onDelete={() => setConfirmId(item.id)} isDark={isDark} /></td>
        </tr>
      )}
      onDelete={(id) => { deleteMutation.mutate({ id }); setConfirmId(null); }}
      confirmId={confirmId}
      confirmMessage="确定删除这个部署模板吗？"
      onCancelDelete={() => setConfirmId(null)}
      createButton={
        <button onClick={openCreate} className="pixel-btn text-sm py-2 px-4 flex items-center gap-1"><Plus size={14} /> 新增模板</button>
      }
    >
      {editItem && (
        <Modal title={editItem.id === 0 ? '新增模板' : '编辑模板'} onClose={() => setEditItem(null)} isDark={isDark}>
          <div className="space-y-3">
            <input type="text" placeholder="标题" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="pixel-input w-full text-sm" />
            <input type="text" placeholder="价格" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} className="pixel-input w-full text-sm" />
            <input type="text" placeholder="标签" value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} className="pixel-input w-full text-sm" />
            <input type="text" placeholder="简介" value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} className="pixel-input w-full text-sm" />
            <textarea placeholder="详细描述" value={form.detail} onChange={e => setForm({ ...form, detail: e.target.value })} className="pixel-input w-full min-h-[80px] resize-none text-sm" />
            <button onClick={handleSave} className="pixel-btn text-sm py-2 px-4 w-full flex items-center justify-center gap-1"><Save size={14} /> 保存</button>
          </div>
        </Modal>
      )}
    </AdminCrudPanel>
  );
}

// ===== Friend Links Tab =====
function FriendLinksTab({ isDark }: { isDark: boolean }) {
  const utils = trpc.useUtils();
  const [page, setPage] = useState(1);
  const { data, isLoading } = trpc.admin.friendLinks.useQuery({ page, pageSize: 10 });
  const deleteMutation = trpc.admin.deleteFriendLink.useMutation({ onSuccess: () => { utils.admin.friendLinks.invalidate(); setPage(1); } });
  const updateMutation = trpc.admin.updateFriendLink.useMutation({ onSuccess: () => { utils.admin.friendLinks.invalidate(); setEditItem(null); } });
  const createMutation = trpc.admin.createFriendLink.useMutation({ onSuccess: () => { utils.admin.friendLinks.invalidate(); setEditItem(null); } });
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const [editItem, setEditItem] = useState<any>(null);
  const [form, setForm] = useState({ name: '', url: '', desc: '' });

  const openCreate = () => { setForm({ name: '', url: '', desc: '' }); setEditItem({ id: 0 }); };
  const openEdit = (item: any) => { setForm({ name: item.name || '', url: item.url || '', desc: item.desc || '' }); setEditItem(item); };
  const handleSave = () => {
    if (editItem.id === 0) createMutation.mutate(form);
    else updateMutation.mutate({ id: editItem.id, ...form });
  };

  return (
    <AdminCrudPanel
      title="生态链接管理"
      isDark={isDark}
      isLoading={isLoading}
      data={data}
      page={page}
      onPageChange={setPage}
      headers={['ID', '名称', 'URL', '描述', '操作']}
      renderRow={(item) => (
        <tr key={item.id} className={`border-b ${isDark ? 'border-mars-border/50' : 'border-mars-border-light/50'}`}>
          <td className="py-3 px-2 font-pixel text-mars-accent">{item.id}</td>
          <td className="py-3 px-2">{item.name}</td>
          <td className="py-3 px-2 max-w-[200px] truncate text-mars-accent">{item.url}</td>
          <td className="py-3 px-2 max-w-[150px] truncate">{item.desc || '-'}</td>
          <td className="py-3 px-2"><ActionButtons onEdit={() => openEdit(item)} onDelete={() => setConfirmId(item.id)} isDark={isDark} /></td>
        </tr>
      )}
      onDelete={(id) => { deleteMutation.mutate({ id }); setConfirmId(null); }}
      confirmId={confirmId}
      confirmMessage="确定删除这个生态链接吗？"
      onCancelDelete={() => setConfirmId(null)}
      createButton={
        <button onClick={openCreate} className="pixel-btn text-sm py-2 px-4 flex items-center gap-1"><Plus size={14} /> 新增生态链接</button>
      }
    >
      {editItem && (
        <Modal title={editItem.id === 0 ? '新增生态链接' : '编辑生态链接'} onClose={() => setEditItem(null)} isDark={isDark}>
          <div className="space-y-3">
            <input type="text" placeholder="网站名称" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="pixel-input w-full text-sm" />
            <input type="text" placeholder="URL" value={form.url} onChange={e => setForm({ ...form, url: e.target.value })} className="pixel-input w-full text-sm" />
            <input type="text" placeholder="描述" value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} className="pixel-input w-full text-sm" />
            <button onClick={handleSave} className="pixel-btn text-sm py-2 px-4 w-full flex items-center justify-center gap-1"><Save size={14} /> 保存</button>
          </div>
        </Modal>
      )}
    </AdminCrudPanel>
  );
}

// ===== Users Tab =====
function UsersTab({ isDark }: { isDark: boolean }) {
  const utils = trpc.useUtils();
  const [page, setPage] = useState(1);
  const { data, isLoading } = trpc.admin.users.useQuery({ page, pageSize: 10 });
  const deleteMutation = trpc.admin.deleteUser.useMutation({ onSuccess: () => { utils.admin.users.invalidate(); setPage(1); } });
  const updateMutation = trpc.admin.updateUser.useMutation({ onSuccess: () => { utils.admin.users.invalidate(); setEditItem(null); } });
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const [editItem, setEditItem] = useState<any>(null);
  const [form, setForm] = useState({ name: '', role: 'user', isMember: 'none' });

  const openEdit = (item: any) => { setForm({ name: item.name || '', role: item.role || 'user', isMember: item.isMember || 'none' }); setEditItem(item); };
  const handleSave = () => { updateMutation.mutate({ id: editItem.id, ...form }); };

  return (
    <AdminCrudPanel
      title="用户管理"
      isDark={isDark}
      isLoading={isLoading}
      data={data}
      page={page}
      onPageChange={setPage}
      headers={['ID', '昵称', '邮箱', '角色', '会员', '注册时间', '操作']}
      renderRow={(item) => (
        <tr key={item.id} className={`border-b ${isDark ? 'border-mars-border/50' : 'border-mars-border-light/50'}`}>
          <td className="py-3 px-2 font-pixel text-mars-accent">{item.id}</td>
          <td className="py-3 px-2">{item.name}</td>
          <td className="py-3 px-2 max-w-[150px] truncate">{item.email || '-'}</td>
          <td className="py-3 px-2">{item.role === 'admin' ? <span className="text-mars-danger text-xs font-bold">管理员</span> : <span className="text-xs">用户</span>}</td>
          <td className="py-3 px-2">{item.isMember === 'none' ? '-' : <span className="text-mars-accent text-xs">{item.isMember}</span>}</td>
          <td className="py-3 px-2 text-xs">{item.createdAt ? new Date(item.createdAt).toLocaleDateString() : '-'}</td>
          <td className="py-3 px-2"><ActionButtons onEdit={() => openEdit(item)} onDelete={() => setConfirmId(item.id)} isDark={isDark} /></td>
        </tr>
      )}
      onDelete={(id) => { deleteMutation.mutate({ id }); setConfirmId(null); }}
      confirmId={confirmId}
      confirmMessage="确定删除这个用户吗？此操作不可撤销。"
      onCancelDelete={() => setConfirmId(null)}
    >
      {editItem && (
        <Modal title="编辑用户" onClose={() => setEditItem(null)} isDark={isDark}>
          <div className="space-y-3">
            <input type="text" placeholder="昵称" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="pixel-input w-full text-sm" />
            <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} className="pixel-input w-full text-sm">
              <option value="user">普通用户</option>
              <option value="admin">管理员</option>
            </select>
            <select value={form.isMember} onChange={e => setForm({ ...form, isMember: e.target.value })} className="pixel-input w-full text-sm">
              <option value="none">普通</option>
              <option value="vip">VIP</option>
              <option value="svip">SVIP</option>
            </select>
            <button onClick={handleSave} className="pixel-btn text-sm py-2 px-4 w-full flex items-center justify-center gap-1"><Save size={14} /> 保存</button>
          </div>
        </Modal>
      )}
    </AdminCrudPanel>
  );
}

// ===== Main Admin Page =====
export default function Admin() {
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const { user, isAuthenticated, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/login');
    }
  }, [isLoading, isAuthenticated, navigate]);

  if (isLoading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isDark ? 'bg-mars-bg' : 'bg-mars-bg-light'}`}>
        <div className="w-8 h-8 border-2 border-mars-accent border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated || user?.role !== 'admin') {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isDark ? 'bg-mars-bg' : 'bg-mars-bg-light'}`}>
        <div className="pixel-card text-center py-12 px-8">
          <Shield size={48} className="mx-auto mb-4 text-mars-danger opacity-50" />
          <h2 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>无权访问</h2>
          <p className={`text-sm mb-6 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>您需要管理员权限才能访问此页面</p>
          <Link to="/" className="pixel-btn text-sm py-2 px-6">返回首页</Link>
        </div>
      </div>
    );
  }

  const tabContent: Record<TabId, React.ReactNode> = {
    dashboard: <DashboardTab isDark={isDark} />,
    posts: <PostsTab isDark={isDark} />,
    topics: <TopicsTab isDark={isDark} />,
    learning: <LearningTab isDark={isDark} />,
    orders: <OrdersTab isDark={isDark} />,
    sources: <SourcesTab isDark={isDark} />,
    friendLinks: <FriendLinksTab isDark={isDark} />,
    users: <UsersTab isDark={isDark} />,
  };

  return (
    <div className={isDark ? 'bg-mars-bg pixel-grid-bg min-h-screen' : 'bg-mars-bg-light pixel-grid-bg min-h-screen'}>
      {/* Header */}
      <header className="sticky top-0 left-0 right-0 h-14 z-40 backdrop-blur-xl border-b-2"
        style={{ backgroundColor: isDark ? 'rgba(15,15,26,0.95)' : 'rgba(240,240,245,0.95)', borderColor: isDark ? 'rgba(37,99,235,0.15)' : 'rgba(37,99,235,0.2)' }}>
        <div className="pixel-container h-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield size={20} className="text-mars-danger" />
            <h1 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-mars-text-light'}`}>管理后台</h1>
          </div>
          <Link to="/" className={`flex items-center gap-1 text-xs hover:text-mars-accent transition-colors ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>
            <ArrowLeft size={14} /> 返回前台
          </Link>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar - Desktop */}
        <aside className="hidden lg:block w-56 shrink-0 border-r-2 min-h-screen sticky top-14"
          style={{ borderColor: isDark ? 'rgba(37,99,235,0.15)' : 'rgba(37,99,235,0.2)' }}>
          <nav className="p-3 space-y-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium border-2 transition-all ${
                  activeTab === tab.id
                    ? 'border-mars-accent bg-mars-accent-dim text-mars-accent'
                    : isDark
                      ? 'border-transparent text-mars-text-muted hover:text-mars-accent hover:border-mars-accent/30'
                      : 'border-transparent text-mars-text-muted-light hover:text-mars-accent hover:border-mars-accent/30'
                }`}
              >
                <tab.icon size={16} /> {tab.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Mobile Tab Bar */}
        <div className="lg:hidden fixed top-14 left-0 right-0 z-30 border-b-2 overflow-x-auto"
          style={{ backgroundColor: isDark ? 'rgba(15,15,26,0.98)' : 'rgba(240,240,245,0.98)', borderColor: isDark ? 'rgba(37,99,235,0.15)' : 'rgba(37,99,235,0.2)' }}>
          <div className="flex gap-1 p-2 min-w-max">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1 px-3 py-2 text-xs font-medium border-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-mars-accent bg-mars-accent-dim text-mars-accent'
                    : isDark
                      ? 'border-mars-border text-mars-text-muted'
                      : 'border-mars-border-light text-mars-text-muted-light'
                }`}
              >
                <tab.icon size={12} /> {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <main className="flex-1 px-4 lg:px-8 pb-4 lg:pb-8 pt-0">
          <div className="lg:hidden h-12" /> {/* spacer for mobile tab bar */}
          {tabContent[activeTab]}
        </main>
      </div>
    </div>
  );
}
