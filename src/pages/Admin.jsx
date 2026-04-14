import React, { useState, useEffect, useCallback } from 'react';
import { useAppStore } from '../store/appStore';
import { supabase } from '../lib/supabase';
import { COMPANIES } from '../data/companies';
import {
  LayoutDashboard, Users, UserPlus, ShieldCheck, Briefcase,
  FileClock, BookOpen, Building2, Search, Plus, Edit2, Trash2,
  Eye, ChevronRight, X, Check, AlertCircle, Star
} from 'lucide-react';

// ─── SEED DATA ────────────────────────────────────────────────────────────────

const SEED_BLOGS = [
  {
    title: 'How to Choose the Right Health Insurance Plan in 2025',
    excerpt: 'With 25+ insurers competing for your attention, picking the right policy can feel overwhelming. Our expert guide breaks down the 7 key factors you must evaluate before committing.',
    content: 'Choosing the right health insurance plan requires careful evaluation of multiple factors including sum insured, network hospitals, waiting periods, and claim settlement ratios. This comprehensive guide walks you through each consideration systematically.',
    category: 'Buying Guide',
    author: 'MehtaSecure Team',
    tags: ['health insurance', 'buying guide', '2025', 'tips'],
    read_time: '8 min read',
    badge: 'Most Read',
    published: true,
  },
  {
    title: 'Top 5 Health Insurance Plans for Senior Citizens in India',
    excerpt: 'After 60, insurance gets expensive and restrictive. We analyzed every senior-specific plan to find the 5 that actually offer value — with low waiting periods and high claim ratios.',
    content: 'Senior citizens face unique challenges when purchasing health insurance. This article breaks down the top 5 plans specifically designed for individuals above 60, comparing premiums, waiting periods, OPD benefits, and claim settlement efficiency.',
    category: 'Senior Health',
    author: 'MehtaSecure Team',
    tags: ['senior citizens', 'health insurance', 'top plans'],
    read_time: '6 min read',
    badge: 'Trending',
    published: true,
  },
  {
    title: 'Section 80D Tax Benefits: Save Up to ₹75,000 on Health Insurance',
    excerpt: 'Most policy holders leave significant tax money on the table. This complete guide shows you exactly how to maximize your 80D deductions for self, spouse, children and parents.',
    content: 'Section 80D of the Income Tax Act allows deductions on health insurance premiums. Learn how to claim up to ₹75,000 in deductions for yourself, your family, and senior citizen parents.',
    category: 'Tax & Finance',
    author: 'MehtaSecure Team',
    tags: ['tax', '80D', 'deductions', 'finance'],
    read_time: '5 min read',
    badge: "Editor's Pick",
    published: true,
  },
  {
    title: 'Cashless vs Reimbursement Claims: Which is Better?',
    excerpt: "Understanding the two claim modes can save you thousands and hours of stress during a medical emergency. Here's everything you need to know.",
    content: 'When filing a health insurance claim, you have two options: cashless and reimbursement. Each has its own process, advantages, and use cases. This guide explains both in detail so you can make the best choice during an emergency.',
    category: 'Claims Guide',
    author: 'MehtaSecure Team',
    tags: ['claims', 'cashless', 'reimbursement', 'guide'],
    read_time: '4 min read',
    badge: 'None',
    published: true,
  },
  {
    title: 'Family Floater vs Individual Plans: The Ultimate Comparison',
    excerpt: 'Should your whole family share one policy or have separate plans? The math might surprise you. We crunch the numbers for families of all sizes.',
    content: 'Family floater plans cover the entire family under one sum insured, while individual plans give each member separate coverage. This article helps you decide which structure is financially optimal for your household.',
    category: 'Buying Guide',
    author: 'MehtaSecure Team',
    tags: ['family floater', 'individual plan', 'comparison'],
    read_time: '7 min read',
    badge: 'None',
    published: true,
  },
  {
    title: 'IRDAI New Rules 2025: What Policyholders Must Know',
    excerpt: 'The insurance regulator has introduced significant changes this year — from new minimum coverage mandates to updated claim rejection guidelines. Stay compliant and informed.',
    content: 'IRDAI has rolled out several regulatory changes in 2025 that directly impact policyholders. From mandatory coverage requirements to streamlined claim rejection processes, this article keeps you up to date.',
    category: 'Regulation',
    author: 'MehtaSecure Team',
    tags: ['IRDAI', 'regulation', '2025', 'compliance'],
    read_time: '6 min read',
    badge: 'None',
    published: true,
  },
];

const SEED_HOSPITALS = [
  { name: 'Apollo Hospitals', city: 'Mumbai', area: 'Navi Mumbai', beds: 710, rating: 4.8, accepted_plans: ['HDFC ERGO', 'Star Health', 'ICICI Lombard', 'Niva Bupa'], type: 'Multi-Specialty', timing: '24/7 Emergency', phone: '022-27656666', cashless: true },
  { name: 'Kokilaben Dhirubhai Ambani Hospital', city: 'Mumbai', area: 'Andheri West', beds: 750, rating: 4.9, accepted_plans: ['HDFC ERGO', 'Star Health', 'ICICI Lombard'], type: 'Super Specialty', timing: '24/7 Emergency', phone: '022-30999999', cashless: true },
  { name: 'Fortis Hospital', city: 'Mumbai', area: 'Mulund', beds: 280, rating: 4.7, accepted_plans: ['Star Health', 'Niva Bupa', 'HDFC ERGO'], type: 'Multi-Specialty', timing: '24/7 Emergency', phone: '022-42084208', cashless: true },
  { name: 'Hinduja Hospital', city: 'Mumbai', area: 'Mahim', beds: 350, rating: 4.6, accepted_plans: ['ICICI Lombard', 'HDFC ERGO', 'Bajaj Allianz'], type: 'Multi-Specialty', timing: '8am – 10pm', phone: '022-24452222', cashless: true },
  { name: 'Manipal Hospital', city: 'Bangalore', area: 'Whitefield', beds: 600, rating: 4.8, accepted_plans: ['HDFC ERGO', 'ManipalCigna', 'Star Health'], type: 'Super Specialty', timing: '24/7 Emergency', phone: '080-25024444', cashless: true },
  { name: 'Narayana Health City', city: 'Bangalore', area: 'Electronic City', beds: 1800, rating: 4.9, accepted_plans: ['HDFC ERGO', 'Star Health', 'ICICI Lombard', 'Niva Bupa', 'ManipalCigna'], type: 'Super Specialty', timing: '24/7 Emergency', phone: '080-71222222', cashless: true },
  { name: 'Aster CMI Hospital', city: 'Bangalore', area: 'Hebbal', beds: 400, rating: 4.7, accepted_plans: ['Aster Health', 'HDFC ERGO', 'Star Health'], type: 'Multi-Specialty', timing: '24/7 Emergency', phone: '080-44566666', cashless: true },
  { name: 'AIIMS Delhi', city: 'Delhi', area: 'Ansari Nagar', beds: 2400, rating: 4.9, accepted_plans: ['Star Health', 'HDFC ERGO', 'ICICI Lombard', 'Niva Bupa'], type: 'Government Super Specialty', timing: '24/7 Emergency', phone: '011-26588500', cashless: false },
  { name: 'Max Super Specialty Hospital', city: 'Delhi', area: 'Saket', beds: 500, rating: 4.7, accepted_plans: ['HDFC ERGO', 'Star Health', 'ICICI Lombard', 'Bajaj Allianz'], type: 'Super Specialty', timing: '24/7 Emergency', phone: '011-26515050', cashless: true },
  { name: 'Medanta The Medicity', city: 'Delhi', area: 'Gurugram', beds: 1250, rating: 4.8, accepted_plans: ['HDFC ERGO', 'Star Health', 'ICICI Lombard', 'Niva Bupa', 'ManipalCigna'], type: 'Super Specialty', timing: '24/7 Emergency', phone: '0124-4141414', cashless: true },
  { name: 'Lilavati Hospital', city: 'Mumbai', area: 'Bandra', beds: 323, rating: 4.7, accepted_plans: ['Star Health', 'ICICI Lombard', 'Bajaj Allianz'], type: 'Multi-Specialty', timing: '24/7 Emergency', phone: '022-26751000', cashless: true },
  { name: 'Jaslok Hospital', city: 'Mumbai', area: 'Pedder Road', beds: 325, rating: 4.6, accepted_plans: ['HDFC ERGO', 'Niva Bupa', 'ICICI Lombard'], type: 'Multi-Specialty', timing: '8am – 8pm', phone: '022-66573333', cashless: true },
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────

const titleToSlug = (title) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const fmtDate = (iso) => {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

const fmtCurrency = (val) => {
  if (!val && val !== 0) return '—';
  return '₹' + Number(val).toLocaleString('en-IN');
};

const Spinner = () => (
  <div className="flex items-center justify-center py-20">
    <div className="w-8 h-8 border-4 border-gold border-t-transparent rounded-full animate-spin" />
  </div>
);

const StatusBadge = ({ status }) => {
  const map = {
    Active: 'bg-teal/20 text-teal',
    Approved: 'bg-teal/20 text-teal',
    Published: 'bg-teal/20 text-teal',
    Settled: 'bg-teal/20 text-teal',
    Pending: 'bg-gold/20 text-yellow-700',
    'Quote Sent': 'bg-gold/20 text-yellow-700',
    'In Consultation': 'bg-gold/20 text-yellow-700',
    Cancelled: 'bg-red-100 text-red-600',
    Rejected: 'bg-red-100 text-red-600',
    Expired: 'bg-gray-100 text-mid-gray',
    'Under Review': 'bg-gray-100 text-mid-gray',
    'Payment Pending': 'bg-orange-100 text-orange-600',
    Completed: 'bg-teal/20 text-teal',
    Inactive: 'bg-gray-100 text-mid-gray',
  };
  const cls = map[status] || 'bg-gray-100 text-mid-gray';
  return (
    <span className={`px-2 py-1 rounded text-[10px] font-black uppercase whitespace-nowrap ${cls}`}>
      {status || '—'}
    </span>
  );
};

// ─── MODAL WRAPPER ────────────────────────────────────────────────────────────

const Modal = ({ title, onClose, children }) => (
  <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
    <div className="bg-white rounded-2xl p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-serif text-navy">{title}</h3>
        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <X className="w-5 h-5 text-mid-gray" />
        </button>
      </div>
      {children}
    </div>
  </div>
);

const ModalActions = ({ onSave, onClose, saving }) => (
  <div className="flex gap-3 mt-6">
    <button
      onClick={onSave}
      disabled={saving}
      className="flex-1 bg-navy text-white py-3 rounded-xl font-bold disabled:opacity-50 flex items-center justify-center gap-2"
    >
      {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Check className="w-4 h-4" />}
      {saving ? 'Saving...' : 'Save'}
    </button>
    <button onClick={onClose} className="flex-1 border border-gray-200 py-3 rounded-xl font-bold text-mid-gray">Cancel</button>
  </div>
);

// ─── FORM FIELD ───────────────────────────────────────────────────────────────

const Field = ({ label, required, children }) => (
  <div>
    <label className="block text-sm font-bold text-navy mb-1">{label}{required && <span className="text-red-500 ml-1">*</span>}</label>
    {children}
  </div>
);

const inputCls = 'w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold text-navy';
const selectCls = 'w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold text-navy bg-white';

// ─── SECTION CARD ─────────────────────────────────────────────────────────────

const SectionCard = ({ title, badge, children }) => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
    <div className="flex items-center gap-3 p-6 border-b border-gray-100">
      <h3 className="font-serif text-xl text-navy">{title}</h3>
      {badge !== undefined && (
        <span className="bg-navy/10 text-navy text-xs font-black px-2 py-0.5 rounded-full">{badge}</span>
      )}
    </div>
    <div className="p-6">{children}</div>
  </div>
);

// ─── TABLE WRAPPER ────────────────────────────────────────────────────────────

const TableWrap = ({ heads, children, empty }) => (
  <div className="overflow-x-auto">
    <table className="w-full text-left border-collapse text-sm">
      <thead>
        <tr className="bg-off-white text-mid-gray uppercase tracking-widest text-[10px]">
          {heads.map((h, i) => <th key={i} className="p-4 first:rounded-tl-lg last:rounded-tr-lg">{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {children}
        {empty && (
          <tr><td colSpan={heads.length} className="p-12 text-center text-mid-gray">{empty}</td></tr>
        )}
      </tbody>
    </table>
  </div>
);

// ─── INFO ROW ─────────────────────────────────────────────────────────────────

const InfoRow = ({ label, value }) => (
  <div className="flex justify-between py-3 border-b border-gray-50 last:border-0">
    <span className="text-xs font-bold text-mid-gray uppercase tracking-wider">{label}</span>
    <span className="text-sm text-navy font-medium text-right max-w-[60%] break-words">{value || '—'}</span>
  </div>
);

// ─── TOAST (simple, inline) ───────────────────────────────────────────────────

const useToast = () => {
  const [toasts, setToasts] = useState([]);
  const toast = useCallback((msg, type = 'success') => {
    const id = Date.now();
    setToasts(p => [...p, { id, msg, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3500);
  }, []);
  const ToastContainer = () => (
    <div className="fixed top-6 right-6 z-[9999] flex flex-col gap-2">
      {toasts.map(t => (
        <div key={t.id} className={`flex items-center gap-3 px-5 py-3 rounded-xl shadow-xl text-sm font-bold text-white animate-fade-in ${t.type === 'error' ? 'bg-red-600' : 'bg-teal'}`}>
          {t.type === 'error' ? <AlertCircle className="w-4 h-4" /> : <Check className="w-4 h-4" />}
          {t.msg}
        </div>
      ))}
    </div>
  );
  return { toast, ToastContainer };
};

// ═══════════════════════════════════════════════════════════════════════════════
// TAB: DASHBOARD
// ═══════════════════════════════════════════════════════════════════════════════

const DashboardTab = ({ pushView }) => {
  const [stats, setStats] = useState({ users: 0, leads: 0, policies: 0, claims: 0, revenue: 0 });
  const [recentLeads, setRecentLeads] = useState([]);
  const [recentPolicies, setRecentPolicies] = useState([]);
  const [policyStatusDist, setPolicyStatusDist] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [usersRes, leadsRes, policiesRes, claimsRes, revenueRes] = await Promise.all([
          supabase.from('users').select('id', { count: 'exact', head: true }),
          supabase.from('leads').select('id', { count: 'exact', head: true }),
          supabase.from('policies').select('id', { count: 'exact', head: true }),
          supabase.from('claims').select('id', { count: 'exact', head: true }),
          supabase.from('policies').select('premium_amount, status'),
        ]);

        const policies = revenueRes.data || [];
        const revenue = policies
          .filter(p => p.status === 'Active')
          .reduce((s, p) => s + (p.premium_amount || 0), 0);

        const dist = {};
        policies.forEach(p => { dist[p.status] = (dist[p.status] || 0) + 1; });

        setStats({
          users: usersRes.count || 0,
          leads: leadsRes.count || 0,
          policies: policiesRes.count || 0,
          claims: claimsRes.count || 0,
          revenue,
        });
        setPolicyStatusDist(dist);

        const [lr, pr] = await Promise.all([
          supabase.from('leads').select('*').order('created_at', { ascending: false }).limit(5),
          supabase.from('policies').select('*').order('created_at', { ascending: false }).limit(5),
        ]);
        setRecentLeads(lr.data || []);
        setRecentPolicies(pr.data || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <Spinner />;

  const statCards = [
    { label: 'Total Users', val: stats.users, color: 'text-teal' },
    { label: 'Total Leads', val: stats.leads, color: 'text-gold' },
    { label: 'Active Policies', val: stats.policies, color: 'text-navy' },
    { label: 'Revenue (₹)', val: stats.revenue.toLocaleString('en-IN'), color: 'text-crimson' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-3xl font-serif text-navy">Admin Overview</h1>
        <p className="text-mid-gray text-sm mt-1">Live data from Supabase</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {statCards.map((s, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <p className="text-xs text-mid-gray font-bold uppercase tracking-wider mb-2">{s.label}</p>
            <p className={`text-4xl font-mono font-bold ${s.color}`}>{s.val}</p>
          </div>
        ))}
      </div>

      {/* Policy Status Distribution */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="font-serif text-xl mb-4 text-navy">Policy Status Distribution</h3>
        <div className="flex flex-wrap gap-3">
          {Object.entries(policyStatusDist).map(([status, count]) => (
            <div key={status} className="flex items-center gap-2">
              <StatusBadge status={status} />
              <span className="text-sm font-bold text-navy">{count}</span>
            </div>
          ))}
          {Object.keys(policyStatusDist).length === 0 && <p className="text-mid-gray text-sm">No policies yet.</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <SectionCard title="Recent Leads" badge={recentLeads.length}>
          <TableWrap heads={['Name', 'Type', 'Status']} empty={recentLeads.length === 0 ? 'No leads yet.' : undefined}>
            {recentLeads.map(lead => (
              <tr key={lead.id} onClick={() => pushView('lead-detail', lead)} className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer">
                <td className="p-4">
                  <div className="font-bold text-navy">{lead.name}</div>
                  <div className="text-[10px] text-mid-gray font-mono">{lead.id}</div>
                </td>
                <td className="p-4 text-sm">{lead.type || '—'}</td>
                <td className="p-4"><StatusBadge status={lead.status} /></td>
              </tr>
            ))}
          </TableWrap>
        </SectionCard>

        <SectionCard title="Recent Policies" badge={recentPolicies.length}>
          <TableWrap heads={['Customer', 'Plan', 'Status']} empty={recentPolicies.length === 0 ? 'No policies yet.' : undefined}>
            {recentPolicies.map(p => (
              <tr key={p.id} onClick={() => pushView('policy-detail', p)} className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer">
                <td className="p-4">
                  <div className="font-bold text-navy">{p.user_name || '—'}</div>
                  <div className="text-[10px] text-mid-gray">{p.user_email}</div>
                </td>
                <td className="p-4">
                  <div className="text-sm">{p.plan}</div>
                  <div className="text-[10px] text-mid-gray">{p.company}</div>
                </td>
                <td className="p-4"><StatusBadge status={p.status} /></td>
              </tr>
            ))}
          </TableWrap>
        </SectionCard>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// TAB: USERS
// ═══════════════════════════════════════════════════════════════════════════════

const EMPTY_USER = { name: '', email: '', phone: '', city: '', state: '', role: 'user', dob: '' };

const UsersTab = ({ pushView }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [editUser, setEditUser] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [addModal, setAddModal] = useState(false);
  const [newUser, setNewUser] = useState(EMPTY_USER);
  const [saving, setSaving] = useState(false);
  const { toast, ToastContainer } = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.from('users').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      setUsers(data || []);
    } catch (e) {
      toast(e.message, 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const openEdit = (u, e) => { e?.stopPropagation(); setEditUser(u); setEditForm({ name: u.name || '', phone: u.phone || '', city: u.city || '', state: u.state || '', role: u.role || 'user', dob: u.dob || '' }); };

  const handleEditSave = async () => {
    setSaving(true);
    try {
      const { error } = await supabase.from('users').update(editForm).eq('id', editUser.id);
      if (error) throw error;
      toast('User updated.');
      setEditUser(null);
      load();
    } catch (e) { toast(e.message, 'error'); }
    finally { setSaving(false); }
  };

  const handleAddSave = async () => {
    if (!newUser.email) return toast('Email is required.', 'error');
    setSaving(true);
    try {
      const { error } = await supabase.from('users').insert({ ...newUser, created_at: new Date().toISOString() });
      if (error) throw error;
      toast('User added.');
      setAddModal(false);
      setNewUser(EMPTY_USER);
      load();
    } catch (e) { toast(e.message, 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (u, e) => {
    e?.stopPropagation();
    if (!window.confirm(`Delete user ${u.email}? This cannot be undone.`)) return;
    try {
      const { error } = await supabase.from('users').delete().eq('id', u.id);
      if (error) throw error;
      toast('User deleted.');
      load();
    } catch (e) { toast(e.message, 'error'); }
  };

  const filtered = users.filter(u =>
    u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Spinner />;

  return (
    <>
      <ToastContainer />
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 min-h-[600px]">
        <div className="flex flex-wrap justify-between items-center gap-4 p-6 border-b border-gray-100">
          <h2 className="text-3xl font-serif text-navy">Users <span className="text-base text-mid-gray font-normal ml-2">{users.length} total</span></h2>
          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-mid-gray" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or email..."
                className="border border-gray-200 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-gold w-64" />
            </div>
            <button onClick={() => { setNewUser(EMPTY_USER); setAddModal(true); }}
              className="flex items-center gap-2 bg-gold text-navy px-4 py-2 rounded-xl font-bold text-sm hover:bg-gold/90 transition-colors shadow-sm">
              <Plus className="w-4 h-4" /> Add User
            </button>
          </div>
        </div>
        <TableWrap heads={['Actions', 'Name', 'Email', 'Phone', 'City', 'Role', 'Joined']}
          empty={filtered.length === 0 ? 'No users found.' : undefined}>
          {filtered.map(u => (
            <tr key={u.id} className="border-b border-gray-50 hover:bg-gray-50">
              <td className="p-4">
                <div className="flex items-center gap-2">
                  <button onClick={() => pushView('user-detail', u)}
                    className="flex items-center gap-1 text-xs bg-navy text-white px-3 py-1.5 rounded-lg font-bold hover:bg-navy/80 transition-colors">
                    <Eye className="w-3 h-3" /> View
                  </button>
                  <button onClick={e => openEdit(u, e)}
                    className="flex items-center gap-1 text-xs bg-gold text-navy px-3 py-1.5 rounded-lg font-bold hover:bg-gold/80 transition-colors">
                    <Edit2 className="w-3 h-3" /> Edit
                  </button>
                  <button onClick={e => handleDelete(u, e)}
                    className="flex items-center gap-1 text-xs bg-red-100 text-crimson px-3 py-1.5 rounded-lg font-bold hover:bg-red-200 transition-colors">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </td>
              <td className="p-4 font-bold text-navy">{u.name || '—'}</td>
              <td className="p-4 text-sm text-mid-gray">{u.email}</td>
              <td className="p-4 text-sm">{u.phone || '—'}</td>
              <td className="p-4 text-sm">{u.city || '—'}</td>
              <td className="p-4">
                <span className={`px-2 py-1 rounded text-[10px] font-black uppercase ${u.role === 'admin' ? 'bg-red-100 text-crimson' : 'bg-teal/20 text-teal'}`}>
                  {u.role || 'user'}
                </span>
              </td>
              <td className="p-4 text-xs text-mid-gray">{fmtDate(u.created_at)}</td>
            </tr>
          ))}
        </TableWrap>
      </div>

      {/* Edit User Modal */}
      {editUser && (
        <Modal title={`Edit User — ${editUser.email}`} onClose={() => setEditUser(null)}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Field label="Full Name"><input value={editForm.name} onChange={e => setEditForm(p => ({ ...p, name: e.target.value }))} className={inputCls} placeholder="Full name" /></Field>
              <Field label="Date of Birth"><input type="date" value={editForm.dob} onChange={e => setEditForm(p => ({ ...p, dob: e.target.value }))} className={inputCls} /></Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Phone"><input value={editForm.phone} onChange={e => setEditForm(p => ({ ...p, phone: e.target.value }))} className={inputCls} placeholder="10-digit mobile" /></Field>
              <Field label="Role">
                <select value={editForm.role} onChange={e => setEditForm(p => ({ ...p, role: e.target.value }))} className={selectCls}>
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="City"><input value={editForm.city} onChange={e => setEditForm(p => ({ ...p, city: e.target.value }))} className={inputCls} placeholder="City" /></Field>
              <Field label="State"><input value={editForm.state} onChange={e => setEditForm(p => ({ ...p, state: e.target.value }))} className={inputCls} placeholder="State" /></Field>
            </div>
          </div>
          <ModalActions onSave={handleEditSave} onClose={() => setEditUser(null)} saving={saving} />
        </Modal>
      )}

      {/* Add User Modal */}
      {addModal && (
        <Modal title="Add New User" onClose={() => setAddModal(false)}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Field label="Full Name" required><input value={newUser.name} onChange={e => setNewUser(p => ({ ...p, name: e.target.value }))} className={inputCls} placeholder="Full name" /></Field>
              <Field label="Email Address" required><input type="email" value={newUser.email} onChange={e => setNewUser(p => ({ ...p, email: e.target.value }))} className={inputCls} placeholder="email@example.com" /></Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Phone"><input value={newUser.phone} onChange={e => setNewUser(p => ({ ...p, phone: e.target.value }))} className={inputCls} placeholder="10-digit mobile" /></Field>
              <Field label="Date of Birth"><input type="date" value={newUser.dob} onChange={e => setNewUser(p => ({ ...p, dob: e.target.value }))} className={inputCls} /></Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="City"><input value={newUser.city} onChange={e => setNewUser(p => ({ ...p, city: e.target.value }))} className={inputCls} placeholder="City" /></Field>
              <Field label="State"><input value={newUser.state} onChange={e => setNewUser(p => ({ ...p, state: e.target.value }))} className={inputCls} placeholder="State" /></Field>
            </div>
            <Field label="Role">
              <select value={newUser.role} onChange={e => setNewUser(p => ({ ...p, role: e.target.value }))} className={selectCls}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </Field>
          </div>
          <ModalActions onSave={handleAddSave} onClose={() => setAddModal(false)} saving={saving} />
        </Modal>
      )}
    </>
  );
};

// ─── USER DETAIL ──────────────────────────────────────────────────────────────

const UserDetail = ({ user, pushView }) => {
  const [policies, setPolicies] = useState([]);
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        // Policies: fetch by user_id AND by user_email separately, then merge (avoids PostgREST .or() email encoding issues)
        const [byUserId, byEmail, claimRes] = await Promise.all([
          user.id
            ? supabase.from('policies').select('*').eq('user_id', user.id)
            : Promise.resolve({ data: [] }),
          user.email
            ? supabase.from('policies').select('*').eq('user_email', user.email)
            : Promise.resolve({ data: [] }),
          user.id
            ? supabase.from('claims').select('*').eq('user_id', user.id)
            : user.email
              ? supabase.from('claims').select('*').eq('user_email', user.email)
              : Promise.resolve({ data: [] }),
        ]);

        // Merge policies deduped by id
        const seen = new Set();
        const merged = [];
        for (const p of [...(byUserId.data || []), ...(byEmail.data || [])]) {
          if (!seen.has(p.id)) { seen.add(p.id); merged.push(p); }
        }

        setPolicies(merged);
        setClaims(claimRes.data || []);
      } catch (e) { console.error('UserDetail load error:', e); }
      finally { setLoading(false); }
    };
    load();
  }, [user.id, user.email]);

  return (
    <div className="space-y-6">
      <SectionCard title="User Profile">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
          <InfoRow label="Name" value={user.name || '(Name not set)'} />
          <InfoRow label="Email" value={user.email} />
          <InfoRow label="Phone" value={user.phone} />
          <InfoRow label="City" value={user.city} />
          <InfoRow label="State" value={user.state} />
          <InfoRow label="Role" value={user.role} />
          <InfoRow label="Joined" value={fmtDate(user.created_at)} />
          <InfoRow label="DOB" value={user.dob} />
        </div>
        {!user.name && (
          <p className="text-xs text-mid-gray mt-3 italic">Profile incomplete — user hasn't filled their profile yet</p>
        )}
      </SectionCard>

      {loading ? <Spinner /> : (
        <>
          <SectionCard title="Policies" badge={policies.length}>
            <TableWrap heads={['Policy ID', 'Plan', 'Company', 'Cover', 'Status', 'Renewal']}
              empty={policies.length === 0 ? 'No policies for this user.' : undefined}>
              {policies.map(p => (
                <tr key={p.id} onClick={() => pushView('policy-detail', p)}
                  className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer">
                  <td className="p-4 font-mono text-xs text-mid-gray">{p.id}</td>
                  <td className="p-4 font-bold text-navy">{p.plan}</td>
                  <td className="p-4 text-sm">{p.company}</td>
                  <td className="p-4 text-sm">{p.cover}</td>
                  <td className="p-4"><StatusBadge status={p.status} /></td>
                  <td className="p-4 text-xs text-mid-gray">{fmtDate(p.renewal_date)}</td>
                </tr>
              ))}
            </TableWrap>
          </SectionCard>

          <SectionCard title="Claims" badge={claims.length}>
            <TableWrap heads={['Claim ID', 'Type', 'Hospital', 'Amount', 'Status', 'Filed']}
              empty={claims.length === 0 ? 'No claims for this user.' : undefined}>
              {claims.map(c => (
                <tr key={c.id} onClick={() => pushView('claim-detail', c)}
                  className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer">
                  <td className="p-4 font-mono text-xs text-mid-gray">{c.id}</td>
                  <td className="p-4 text-sm">{c.claim_type}</td>
                  <td className="p-4 text-sm">{c.hospital_name}</td>
                  <td className="p-4 font-bold text-navy">{fmtCurrency(c.amount)}</td>
                  <td className="p-4"><StatusBadge status={c.status} /></td>
                  <td className="p-4 text-xs text-mid-gray">{fmtDate(c.created_at)}</td>
                </tr>
              ))}
            </TableWrap>
          </SectionCard>
        </>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// TAB: LEADS
// ═══════════════════════════════════════════════════════════════════════════════

const LEAD_TYPES = ['Individual', 'Family Floater', 'Self+Spouse', 'Self+Parents', 'Group', 'Travel'];
const LEAD_STATUSES = ['New', 'In Consultation', 'Quote Sent', 'Payment Pending', 'Completed', 'Cancelled'];

const emptyLead = () => ({ name: '', phone: '', email: '', type: 'Individual', status: 'New', sum_insured: '', notes: '' });

const LeadsTab = ({ pushView }) => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editLead, setEditLead] = useState(null);
  const [form, setForm] = useState(emptyLead());
  const [saving, setSaving] = useState(false);
  const { toast, ToastContainer } = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.from('leads').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      setLeads(data || []);
    } catch (e) { toast(e.message, 'error'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const openAdd = () => { setEditLead(null); setForm(emptyLead()); setShowModal(true); };
  const openEdit = (lead, e) => { e.stopPropagation(); setEditLead(lead); setForm({ name: lead.name, phone: lead.phone, email: lead.email || '', type: lead.type, status: lead.status, sum_insured: lead.sum_insured || '', notes: lead.notes || '' }); setShowModal(true); };

  const handleSave = async () => {
    if (!form.name || !form.phone) return toast('Name and Phone are required.', 'error');
    setSaving(true);
    try {
      if (editLead) {
        const { error } = await supabase.from('leads').update({ ...form, updated_at: new Date().toISOString() }).eq('id', editLead.id);
        if (error) throw error;
        toast('Lead updated.');
      } else {
        const { error } = await supabase.from('leads').insert({ id: 'L' + Date.now(), ...form, created_at: new Date().toISOString(), updated_at: new Date().toISOString() });
        if (error) throw error;
        toast('Lead created.');
      }
      setShowModal(false);
      load();
    } catch (e) { toast(e.message, 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Delete this lead?')) return;
    try {
      const { error } = await supabase.from('leads').delete().eq('id', id);
      if (error) throw error;
      toast('Lead deleted.');
      load();
    } catch (e) { toast(e.message, 'error'); }
  };

  const filtered = leads.filter(l => {
    const matchSearch = l.name?.toLowerCase().includes(search.toLowerCase()) || l.id?.toLowerCase().includes(search.toLowerCase()) || l.status?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || l.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <>
      <ToastContainer />
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 min-h-[600px]">
        <div className="flex flex-wrap justify-between items-center gap-4 p-6 border-b border-gray-100">
          <h2 className="text-3xl font-serif text-navy">Leads</h2>
          <div className="flex flex-wrap gap-3 items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-mid-gray" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search leads..."
                className="border border-gray-200 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-gold w-56" />
            </div>
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className={selectCls + ' w-40'}>
              <option value="All">All Statuses</option>
              {LEAD_STATUSES.map(s => <option key={s}>{s}</option>)}
            </select>
            <button onClick={openAdd} className="flex items-center gap-2 bg-navy text-white px-5 py-2 rounded-xl font-bold hover:bg-navy/80 transition-colors">
              <Plus className="w-4 h-4" /> Add Lead
            </button>
          </div>
        </div>

        {loading ? <Spinner /> : (
          <TableWrap heads={['Actions', 'Lead ID', 'Name', 'Contact', 'Type', 'Status', 'Sum Insured', 'Date']}
            empty={filtered.length === 0 ? 'No leads found.' : undefined}>
            {filtered.map(lead => (
              <tr key={lead.id} onClick={() => pushView('lead-detail', lead)}
                className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer">
                <td className="p-4">
                  <div className="flex gap-2" onClick={e => e.stopPropagation()}>
                    <button onClick={e => openEdit(lead, e)} className="p-1.5 text-gold hover:bg-gold/10 rounded-lg transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={e => handleDelete(lead.id, e)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
                <td className="p-4 font-mono text-xs text-mid-gray">{lead.id}</td>
                <td className="p-4 font-bold text-navy">{lead.name}</td>
                <td className="p-4">
                  <div className="text-sm">{lead.phone}</div>
                  <div className="text-xs text-mid-gray">{lead.email}</div>
                </td>
                <td className="p-4 text-sm">{lead.type}</td>
                <td className="p-4"><StatusBadge status={lead.status} /></td>
                <td className="p-4 text-sm">{lead.sum_insured || '—'}</td>
                <td className="p-4 text-xs text-mid-gray">{fmtDate(lead.created_at)}</td>
              </tr>
            ))}
          </TableWrap>
        )}
      </div>

      {showModal && (
        <Modal title={editLead ? 'Edit Lead' : 'Add Lead'} onClose={() => setShowModal(false)}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Field label="Name" required>
                <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} className={inputCls} placeholder="Full name" />
              </Field>
              <Field label="Phone" required>
                <input value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} className={inputCls} placeholder="10-digit number" />
              </Field>
            </div>
            <Field label="Email">
              <input value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} className={inputCls} placeholder="email@example.com" type="email" />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Type">
                <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))} className={selectCls}>
                  {LEAD_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="Status">
                <select value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))} className={selectCls}>
                  {LEAD_STATUSES.map(s => <option key={s}>{s}</option>)}
                </select>
              </Field>
            </div>
            <Field label="Sum Insured">
              <input value={form.sum_insured} onChange={e => setForm(p => ({ ...p, sum_insured: e.target.value }))} className={inputCls} placeholder="e.g. 10 Lakhs" />
            </Field>
            <Field label="Notes">
              <textarea value={form.notes} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))} className={inputCls + ' h-24 resize-none'} placeholder="Internal notes..." />
            </Field>
          </div>
          <ModalActions onSave={handleSave} onClose={() => setShowModal(false)} saving={saving} />
        </Modal>
      )}
    </>
  );
};

// ─── LEAD DETAIL ──────────────────────────────────────────────────────────────

const LeadDetail = ({ lead: initialLead, pushView }) => {
  const [lead, setLead] = useState(initialLead);
  const [saving, setSaving] = useState(false);
  const [notes, setNotes] = useState(initialLead.notes || '');
  const { toast, ToastContainer } = useToast();

  const updateField = async (field, value) => {
    setSaving(true);
    try {
      const { data, error } = await supabase.from('leads').update({ [field]: value, updated_at: new Date().toISOString() }).eq('id', lead.id).select().single();
      if (error) throw error;
      setLead(data);
      toast('Saved.');
    } catch (e) { toast(e.message, 'error'); }
    finally { setSaving(false); }
  };

  const viewUser = async () => {
    if (!lead.user_id) return;
    const { data } = await supabase.from('users').select('*').eq('id', lead.user_id).single();
    if (data) pushView('user-detail', data);
  };

  return (
    <>
      <ToastContainer />
      <div className="space-y-6">
        <SectionCard title={`Lead: ${lead.name}`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
            <InfoRow label="Lead ID" value={lead.id} />
            <InfoRow label="Name" value={lead.name} />
            <InfoRow label="Phone" value={lead.phone} />
            <InfoRow label="Email" value={lead.email} />
            <InfoRow label="Type" value={lead.type} />
            <InfoRow label="Sum Insured" value={lead.sum_insured} />
            <InfoRow label="Created" value={fmtDate(lead.created_at)} />
            <InfoRow label="Updated" value={fmtDate(lead.updated_at)} />
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-bold text-mid-gray uppercase tracking-wider mb-2 block">Status</label>
              <select value={lead.status} onChange={e => updateField('status', e.target.value)} className={selectCls + ' max-w-xs'} disabled={saving}>
                {LEAD_STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-mid-gray uppercase tracking-wider mb-2 block">Notes</label>
              <textarea value={notes} onChange={e => setNotes(e.target.value)} className={inputCls + ' h-24 resize-none'} />
              <button onClick={() => updateField('notes', notes)} disabled={saving}
                className="mt-2 bg-navy text-white px-5 py-2 rounded-xl text-sm font-bold hover:bg-navy/80 transition-colors disabled:opacity-50">
                {saving ? 'Saving...' : 'Save Notes'}
              </button>
            </div>
          </div>

          {lead.user_id && (
            <div className="mt-6 pt-6 border-t border-gray-100">
              <button onClick={viewUser} className="flex items-center gap-2 text-sm font-bold text-gold hover:text-navy transition-colors">
                <Users className="w-4 h-4" /> View Customer Profile <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </SectionCard>
      </div>
    </>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// TAB: ORDERS (POLICIES)
// ═══════════════════════════════════════════════════════════════════════════════

const POLICY_STATUSES = ['Active', 'Pending', 'Payment Pending', 'Cancelled', 'Expired'];

const PLAN_TYPES = ['Health', 'Travel', 'Group'];
const emptyPolicy = () => ({ user_email: '', plan: '', company: '', cover: '', premium: '', status: 'Pending', plan_type: 'Health', start_date: '', renewal_date: '' });

const OrdersTab = ({ pushView }) => {
  const { updatePolicyStatus } = useAppStore();
  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [policyForm, setPolicyForm] = useState(emptyPolicy());
  const [saving, setSaving] = useState(false);
  const { toast, ToastContainer } = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.from('policies').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      setPolicies(data || []);
    } catch (e) { toast(e.message, 'error'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleStatusChange = async (policyId, newStatus) => {
    try {
      const { error } = await supabase.from('policies').update({ status: newStatus }).eq('id', policyId);
      if (error) throw error;
      updatePolicyStatus(policyId, newStatus);
      setPolicies(p => p.map(pol => pol.id === policyId ? { ...pol, status: newStatus } : pol));
      toast('Status updated.');
    } catch (e) { toast(e.message, 'error'); }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Delete this policy?')) return;
    try {
      const { error } = await supabase.from('policies').delete().eq('id', id);
      if (error) throw error;
      updatePolicyStatus(id, '__DELETED__');
      toast('Policy deleted.');
      load();
    } catch (e) { toast(e.message, 'error'); }
  };

  const handleAddPolicy = async () => {
    if (!policyForm.user_email || !policyForm.plan) return toast('User Email and Plan are required.', 'error');
    setSaving(true);
    try {
      const newId = 'MS' + Date.now().toString(36).toUpperCase().slice(-8);
      const { error } = await supabase.from('policies').insert({ id: newId, ...policyForm, created_at: new Date().toISOString() });
      if (error) throw error;
      toast('Policy created.');
      setShowAddModal(false);
      setPolicyForm(emptyPolicy());
      load();
    } catch (e) { toast(e.message, 'error'); }
    finally { setSaving(false); }
  };

  const filtered = policies.filter(p => {
    const matchSearch = p.user_name?.toLowerCase().includes(search.toLowerCase()) || p.id?.toLowerCase().includes(search.toLowerCase()) || p.plan?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || p.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <>
      <ToastContainer />
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 min-h-[600px]">
        <div className="flex flex-wrap justify-between items-center gap-4 p-6 border-b border-gray-100">
          <h2 className="text-3xl font-serif text-navy">Policies</h2>
          <div className="flex flex-wrap gap-3 items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-mid-gray" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search policies..."
                className="border border-gray-200 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-gold w-56" />
            </div>
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className={selectCls + ' w-40'}>
              <option value="All">All Statuses</option>
              {POLICY_STATUSES.map(s => <option key={s}>{s}</option>)}
            </select>
            <button onClick={() => { setPolicyForm(emptyPolicy()); setShowAddModal(true); }}
              className="flex items-center gap-2 bg-navy text-white px-5 py-2 rounded-xl font-bold hover:bg-navy/80 transition-colors">
              <Plus className="w-4 h-4" /> Add Policy
            </button>
          </div>
        </div>

        {loading ? <Spinner /> : (
          <TableWrap heads={['Actions', 'Policy ID', 'Customer', 'Plan', 'Company', 'Cover', 'Premium', 'Status']}
            empty={filtered.length === 0 ? 'No policies found.' : undefined}>
            {filtered.map(p => (
              <tr key={p.id} onClick={() => pushView('policy-detail', p)}
                className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer">
                <td className="p-4" onClick={e => e.stopPropagation()}>
                  <div className="flex gap-2 items-center">
                    <select value={p.status} onChange={e => handleStatusChange(p.id, e.target.value)}
                      className="border border-gray-200 rounded-lg p-1 text-xs outline-none focus:border-navy">
                      {POLICY_STATUSES.map(s => <option key={s}>{s}</option>)}
                    </select>
                    <button onClick={e => handleDelete(p.id, e)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
                <td className="p-4 font-mono text-xs text-mid-gray">{p.id}</td>
                <td className="p-4">
                  <button onClick={e => { e.stopPropagation(); pushView('user-detail', { id: p.user_id, name: p.user_name, email: p.user_email }); }}
                    className="font-bold text-navy hover:text-gold transition-colors text-left">{p.user_name || '—'}</button>
                  <div className="text-xs text-mid-gray">{p.user_email}</div>
                </td>
                <td className="p-4">
                  <div className="font-bold text-sm text-navy">{p.plan}</div>
                  <div className="text-xs text-mid-gray">{p.plan_type}</div>
                </td>
                <td className="p-4 text-sm">{p.company}</td>
                <td className="p-4 text-sm">{p.cover}</td>
                <td className="p-4 font-mono font-bold text-navy text-sm">{p.premium}</td>
                <td className="p-4"><StatusBadge status={p.status} /></td>
              </tr>
            ))}
          </TableWrap>
        )}
      </div>

      {showAddModal && (
        <Modal title="Add Policy" onClose={() => setShowAddModal(false)}>
          <div className="space-y-4">
            <Field label="User Email" required>
              <input value={policyForm.user_email} onChange={e => setPolicyForm(p => ({ ...p, user_email: e.target.value }))} className={inputCls} placeholder="user@example.com" type="email" />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Plan Name" required>
                <input value={policyForm.plan} onChange={e => setPolicyForm(p => ({ ...p, plan: e.target.value }))} className={inputCls} placeholder="e.g. Optima Secure" />
              </Field>
              <Field label="Company">
                <input value={policyForm.company} onChange={e => setPolicyForm(p => ({ ...p, company: e.target.value }))} className={inputCls} placeholder="e.g. HDFC ERGO" />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Cover">
                <input value={policyForm.cover} onChange={e => setPolicyForm(p => ({ ...p, cover: e.target.value }))} className={inputCls} placeholder="e.g. ₹10 Lakhs" />
              </Field>
              <Field label="Premium">
                <input value={policyForm.premium} onChange={e => setPolicyForm(p => ({ ...p, premium: e.target.value }))} className={inputCls} placeholder="e.g. ₹8,400/yr" />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Plan Type">
                <select value={policyForm.plan_type} onChange={e => setPolicyForm(p => ({ ...p, plan_type: e.target.value }))} className={selectCls}>
                  {PLAN_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="Status">
                <select value={policyForm.status} onChange={e => setPolicyForm(p => ({ ...p, status: e.target.value }))} className={selectCls}>
                  {POLICY_STATUSES.map(s => <option key={s}>{s}</option>)}
                </select>
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Start Date">
                <input type="date" value={policyForm.start_date} onChange={e => setPolicyForm(p => ({ ...p, start_date: e.target.value }))} className={inputCls} />
              </Field>
              <Field label="Renewal Date">
                <input type="date" value={policyForm.renewal_date} onChange={e => setPolicyForm(p => ({ ...p, renewal_date: e.target.value }))} className={inputCls} />
              </Field>
            </div>
          </div>
          <ModalActions onSave={handleAddPolicy} onClose={() => setShowAddModal(false)} saving={saving} />
        </Modal>
      )}
    </>
  );
};

// ─── POLICY DETAIL ────────────────────────────────────────────────────────────

const PolicyDetail = ({ policy: initialPolicy, pushView }) => {
  const [policy, setPolicy] = useState(initialPolicy);
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const { toast, ToastContainer } = useToast();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await supabase.from('claims').select('*').eq('policy_id', policy.id);
        setClaims(data || []);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    load();
  }, [policy.id]);

  return (
    <>
      <ToastContainer />
      <div className="space-y-6">
        <SectionCard title={`Policy: ${policy.plan}`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
            <InfoRow label="Policy ID" value={policy.id} />
            <InfoRow label="Plan" value={policy.plan} />
            <InfoRow label="Company" value={policy.company} />
            <InfoRow label="Cover" value={policy.cover} />
            <InfoRow label="Premium" value={policy.premium} />
            <InfoRow label="Plan Type" value={policy.plan_type} />
            <InfoRow label="Status" value={<StatusBadge status={policy.status} />} />
            <InfoRow label="Purchase Date" value={fmtDate(policy.purchase_date)} />
            <InfoRow label="Start Date" value={fmtDate(policy.start_date)} />
            <InfoRow label="Renewal Date" value={fmtDate(policy.renewal_date)} />
          </div>
        </SectionCard>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SectionCard title="Nominee Details">
            <InfoRow label="Nominee Name" value={policy.nominee_name} />
            <InfoRow label="Relation" value={policy.nominee_relation} />
            <InfoRow label="DOB" value={policy.nominee_dob} />
            <InfoRow label="Phone" value={policy.nominee_phone} />
          </SectionCard>

          <SectionCard title="Customer">
            <InfoRow label="Name" value={policy.user_name} />
            <InfoRow label="Email" value={policy.user_email} />
            {policy.user_id && (
              <div className="mt-4 pt-4 border-t border-gray-100">
                <button onClick={() => pushView('user-detail', { id: policy.user_id, name: policy.user_name, email: policy.user_email })}
                  className="flex items-center gap-2 text-sm font-bold text-gold hover:text-navy transition-colors">
                  <Users className="w-4 h-4" /> View Profile <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </SectionCard>
        </div>

        {loading ? <Spinner /> : (
          <SectionCard title="Claims" badge={claims.length}>
            <TableWrap heads={['Claim ID', 'Type', 'Hospital', 'Amount', 'Status', 'Filed']}
              empty={claims.length === 0 ? 'No claims for this policy.' : undefined}>
              {claims.map(c => (
                <tr key={c.id} onClick={() => pushView('claim-detail', c)}
                  className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer">
                  <td className="p-4 font-mono text-xs text-mid-gray">{c.id}</td>
                  <td className="p-4 text-sm">{c.claim_type}</td>
                  <td className="p-4 text-sm">{c.hospital_name}</td>
                  <td className="p-4 font-bold text-navy">{fmtCurrency(c.amount)}</td>
                  <td className="p-4"><StatusBadge status={c.status} /></td>
                  <td className="p-4 text-xs text-mid-gray">{fmtDate(c.created_at)}</td>
                </tr>
              ))}
            </TableWrap>
          </SectionCard>
        )}
      </div>
    </>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// TAB: COMPANIES
// ═══════════════════════════════════════════════════════════════════════════════

const EMPTY_COMPANY = { name: '', short: '', type: 'Private Health Insurer', claim_ratio: '', hospitals: '', cashless: '', rating: '', base_rate: '', status: 'Active' };

const CompaniesTab = ({ pushView }) => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editCompany, setEditCompany] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [addModal, setAddModal] = useState(false);
  const [newCompany, setNewCompany] = useState(EMPTY_COMPANY);
  const [saving, setSaving] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [search, setSearch] = useState('');
  const { toast, ToastContainer } = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data: existing } = await supabase.from('companies').select('id').limit(1);
      if (!existing || existing.length === 0) {
        const rows = COMPANIES.map(c => ({
          id: String(c.id),
          name: c.name,
          short: c.short,
          color: c.color,
          type: c.type,
          claim_ratio: c.claimRatio,
          hospitals: c.hospitals,
          cashless: c.cashless,
          rating: c.rating,
          base_rate: c.baseRate,
          status: 'Active',
        }));
        await supabase.from('companies').insert(rows);
      }
      const { data, error } = await supabase.from('companies').select('*').order('name');
      if (error) throw error;
      setCompanies(data || []);
    } catch (e) { toast(e.message, 'error'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const openEdit = (company, e) => {
    e?.stopPropagation();
    setEditCompany(company);
    setEditForm({
      claim_ratio: company.claim_ratio,
      hospitals: company.hospitals,
      cashless: company.cashless,
      rating: company.rating,
      base_rate: company.base_rate,
      status: company.status || 'Active',
    });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const { error } = await supabase.from('companies').update(editForm).eq('id', editCompany.id);
      if (error) throw error;
      toast('Company updated.');
      setEditCompany(null);
      load();
    } catch (e) { toast(e.message, 'error'); }
    finally { setSaving(false); }
  };

  const handleAddCompany = async () => {
    if (!newCompany.name.trim()) return toast('Company name is required.', 'error');
    setSaving(true);
    try {
      const row = {
        ...newCompany,
        claim_ratio: parseFloat(newCompany.claim_ratio) || 0,
        hospitals: parseInt(newCompany.hospitals) || 0,
        cashless: parseInt(newCompany.cashless) || 0,
        rating: parseFloat(newCompany.rating) || 0,
        base_rate: parseInt(newCompany.base_rate) || 0,
      };
      const { error } = await supabase.from('companies').insert(row);
      if (error) throw error;
      toast('Company added.');
      setAddModal(false);
      setNewCompany(EMPTY_COMPANY);
      load();
    } catch (e) { toast(e.message, 'error'); }
    finally { setSaving(false); }
  };

  const filtered = companies.filter(c =>
    c.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.type?.toLowerCase().includes(search.toLowerCase()) ||
    c.short?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Spinner />;

  return (
    <>
      <ToastContainer />
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 min-h-[600px]">
        <div className="p-6 border-b border-gray-100">
          <div className="flex flex-wrap justify-between items-start gap-4">
            <div>
              <h2 className="text-3xl font-serif text-navy">Companies</h2>
              <p className="text-sm text-mid-gray mt-1">{companies.length} insurers</p>
            </div>
            <div className="flex flex-wrap gap-2 items-center">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-mid-gray" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search companies..."
                  className="border border-gray-200 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-gold w-52" />
              </div>
              <button onClick={() => { setNewCompany(EMPTY_COMPANY); setAddModal(true); }}
                className="flex items-center gap-2 bg-gold text-navy px-4 py-2 rounded-xl font-bold text-sm hover:bg-gold/90 transition-colors shadow-sm">
                <Plus className="w-4 h-4" /> Add Company
              </button>
              <div className="flex items-center gap-2 border border-gray-200 rounded-xl p-1">
                <button onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-navy text-white' : 'text-mid-gray hover:text-navy'}`}>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>
                </button>
                <button onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-navy text-white' : 'text-mid-gray hover:text-navy'}`}>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
        {viewMode === 'grid' ? (
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(c => (
              <div key={c.id} onClick={() => pushView('company-detail', c)}
                className="border border-gray-100 rounded-xl p-6 bg-off-white hover:border-gold hover:shadow-lg transition-all group cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-navy leading-tight">{c.name}</h3>
                    <span className="text-xs text-mid-gray">{c.type}</span>
                  </div>
                  <StatusBadge status={c.status || 'Active'} />
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-xs">
                    <span className="text-mid-gray font-bold uppercase">Network Hospitals</span>
                    <span className="text-navy font-bold">{c.hospitals?.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-mid-gray font-bold uppercase">Claim Ratio</span>
                    <span className="text-teal font-bold">{c.claim_ratio}%</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-mid-gray font-bold uppercase">Rating</span>
                    <span className="text-gold font-bold flex items-center gap-1"><Star className="w-3 h-3 fill-current" />{c.rating}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-mid-gray font-bold uppercase">Base Rate</span>
                    <span className="text-navy font-bold">₹{c.base_rate}/mo</span>
                  </div>
                </div>
                <button onClick={e => openEdit(c, e)}
                  className="w-full py-2 border border-navy text-navy font-bold rounded-lg group-hover:bg-navy group-hover:text-white transition-colors text-sm">
                  Edit Rates
                </button>
              </div>
            ))}
          </div>
        ) : (
          <TableWrap heads={['Actions', 'Company', 'Type', 'Network Hospitals', 'Claim Ratio', 'Rating', 'Base Rate', 'Status']}>
            {filtered.map(c => (
              <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="p-4">
                  <button onClick={() => openEdit(c)} className="flex items-center gap-1 text-xs bg-navy text-white px-3 py-1.5 rounded-lg font-bold hover:bg-navy/80 transition-colors">
                    <Edit2 className="w-3 h-3" /> Edit
                  </button>
                </td>
                <td className="p-4">
                  <div className="font-bold text-navy">{c.name}</div>
                  <div className="text-xs text-mid-gray">{c.short}</div>
                </td>
                <td className="p-4 text-sm">{c.type}</td>
                <td className="p-4 font-bold text-navy">{c.hospitals?.toLocaleString()}</td>
                <td className="p-4 text-teal font-bold">{c.claim_ratio}%</td>
                <td className="p-4 font-bold">{c.rating} ⭐</td>
                <td className="p-4 font-mono text-navy">₹{c.base_rate}</td>
                <td className="p-4"><StatusBadge status={c.status || 'Active'} /></td>
              </tr>
            ))}
          </TableWrap>
        )}
      </div>

      {editCompany && (
        <Modal title={`Edit: ${editCompany.name}`} onClose={() => setEditCompany(null)}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Field label="Claim Ratio (%)">
                <input type="number" step="0.1" value={editForm.claim_ratio} onChange={e => setEditForm(p => ({ ...p, claim_ratio: parseFloat(e.target.value) }))} className={inputCls} />
              </Field>
              <Field label="Rating (0–5)">
                <input type="number" step="0.1" min="0" max="5" value={editForm.rating} onChange={e => setEditForm(p => ({ ...p, rating: parseFloat(e.target.value) }))} className={inputCls} />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Network Hospitals">
                <input type="number" value={editForm.hospitals} onChange={e => setEditForm(p => ({ ...p, hospitals: parseInt(e.target.value) }))} className={inputCls} />
              </Field>
              <Field label="Cashless Hospitals">
                <input type="number" value={editForm.cashless} onChange={e => setEditForm(p => ({ ...p, cashless: parseInt(e.target.value) }))} className={inputCls} />
              </Field>
            </div>
            <Field label="Base Rate (₹/mo)">
              <input type="number" value={editForm.base_rate} onChange={e => setEditForm(p => ({ ...p, base_rate: parseInt(e.target.value) }))} className={inputCls} />
            </Field>
            <Field label="Status">
              <select value={editForm.status} onChange={e => setEditForm(p => ({ ...p, status: e.target.value }))} className={selectCls}>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </Field>
          </div>
          <ModalActions onSave={handleSave} onClose={() => setEditCompany(null)} saving={saving} />
        </Modal>
      )}

      {addModal && (
        <Modal title="Add New Company" onClose={() => setAddModal(false)}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Field label="Company Name" required><input value={newCompany.name} onChange={e => setNewCompany(p => ({ ...p, name: e.target.value }))} className={inputCls} placeholder="e.g. Star Health" /></Field>
              <Field label="Short Code"><input value={newCompany.short} onChange={e => setNewCompany(p => ({ ...p, short: e.target.value.slice(0, 4).toUpperCase() }))} className={inputCls} placeholder="e.g. SH" maxLength={4} /></Field>
            </div>
            <Field label="Type">
              <select value={newCompany.type} onChange={e => setNewCompany(p => ({ ...p, type: e.target.value }))} className={selectCls}>
                <option>Private Health Insurer</option>
                <option>General Insurance</option>
                <option>Standalone Health Insurer</option>
                <option>Life Insurance</option>
              </select>
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Claim Ratio (%)"><input type="number" step="0.1" value={newCompany.claim_ratio} onChange={e => setNewCompany(p => ({ ...p, claim_ratio: e.target.value }))} className={inputCls} placeholder="e.g. 92.5" /></Field>
              <Field label="Rating (0–5)"><input type="number" step="0.1" min="0" max="5" value={newCompany.rating} onChange={e => setNewCompany(p => ({ ...p, rating: e.target.value }))} className={inputCls} placeholder="e.g. 4.5" /></Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Network Hospitals"><input type="number" value={newCompany.hospitals} onChange={e => setNewCompany(p => ({ ...p, hospitals: e.target.value }))} className={inputCls} placeholder="e.g. 10000" /></Field>
              <Field label="Cashless Hospitals"><input type="number" value={newCompany.cashless} onChange={e => setNewCompany(p => ({ ...p, cashless: e.target.value }))} className={inputCls} placeholder="e.g. 8000" /></Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Base Rate (₹/mo)"><input type="number" value={newCompany.base_rate} onChange={e => setNewCompany(p => ({ ...p, base_rate: e.target.value }))} className={inputCls} placeholder="e.g. 450" /></Field>
              <Field label="Status">
                <select value={newCompany.status} onChange={e => setNewCompany(p => ({ ...p, status: e.target.value }))} className={selectCls}>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </Field>
            </div>
          </div>
          <ModalActions onSave={handleAddCompany} onClose={() => setAddModal(false)} saving={saving} />
        </Modal>
      )}
    </>
  );
};

// ─── COMPANY DETAIL ───────────────────────────────────────────────────────────

const CompanyDetail = ({ company: initialCompany, pushView }) => {
  const [company, setCompany] = useState(initialCompany);
  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editOpen, setEditOpen] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [saving, setSaving] = useState(false);
  const { toast, ToastContainer } = useToast();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await supabase.from('policies').select('*').eq('company', company.name);
        setPolicies(data || []);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    load();
  }, [company.name]);

  const openEdit = () => {
    setEditForm({ claim_ratio: company.claim_ratio, hospitals: company.hospitals, cashless: company.cashless, rating: company.rating, base_rate: company.base_rate, status: company.status || 'Active' });
    setEditOpen(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data, error } = await supabase.from('companies').update(editForm).eq('id', company.id).select().single();
      if (error) throw error;
      setCompany(data);
      setEditOpen(false);
      toast('Company updated.');
    } catch (e) { toast(e.message, 'error'); }
    finally { setSaving(false); }
  };

  return (
    <>
      <ToastContainer />
      <div className="space-y-6">
        <SectionCard title={company.name}>
          <div className="flex justify-between items-start mb-4">
            <StatusBadge status={company.status || 'Active'} />
            <button onClick={openEdit} className="flex items-center gap-2 text-sm font-bold text-navy border border-navy px-4 py-2 rounded-xl hover:bg-navy hover:text-white transition-colors">
              <Edit2 className="w-4 h-4" /> Edit Rates
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
            <InfoRow label="Type" value={company.type} />
            <InfoRow label="Claim Ratio" value={`${company.claim_ratio}%`} />
            <InfoRow label="Network Hospitals" value={company.hospitals?.toLocaleString()} />
            <InfoRow label="Cashless Hospitals" value={company.cashless?.toLocaleString()} />
            <InfoRow label="Rating" value={company.rating} />
            <InfoRow label="Base Rate" value={`₹${company.base_rate}/mo`} />
          </div>
        </SectionCard>

        {loading ? <Spinner /> : (
          <SectionCard title="Active Policies" badge={policies.length}>
            <TableWrap heads={['Policy ID', 'Customer', 'Plan', 'Cover', 'Premium', 'Status']}
              empty={policies.length === 0 ? 'No policies for this company.' : undefined}>
              {policies.map(p => (
                <tr key={p.id} onClick={() => pushView('policy-detail', p)}
                  className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer">
                  <td className="p-4 font-mono text-xs text-mid-gray">{p.id}</td>
                  <td className="p-4 font-bold text-navy">{p.user_name}</td>
                  <td className="p-4 text-sm">{p.plan}</td>
                  <td className="p-4 text-sm">{p.cover}</td>
                  <td className="p-4 font-bold text-navy">{p.premium}</td>
                  <td className="p-4"><StatusBadge status={p.status} /></td>
                </tr>
              ))}
            </TableWrap>
          </SectionCard>
        )}
      </div>

      {editOpen && (
        <Modal title={`Edit: ${company.name}`} onClose={() => setEditOpen(false)}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Field label="Claim Ratio (%)">
                <input type="number" step="0.1" value={editForm.claim_ratio} onChange={e => setEditForm(p => ({ ...p, claim_ratio: parseFloat(e.target.value) }))} className={inputCls} />
              </Field>
              <Field label="Rating (0–5)">
                <input type="number" step="0.1" min="0" max="5" value={editForm.rating} onChange={e => setEditForm(p => ({ ...p, rating: parseFloat(e.target.value) }))} className={inputCls} />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Network Hospitals">
                <input type="number" value={editForm.hospitals} onChange={e => setEditForm(p => ({ ...p, hospitals: parseInt(e.target.value) }))} className={inputCls} />
              </Field>
              <Field label="Cashless Hospitals">
                <input type="number" value={editForm.cashless} onChange={e => setEditForm(p => ({ ...p, cashless: parseInt(e.target.value) }))} className={inputCls} />
              </Field>
            </div>
            <Field label="Base Rate (₹/mo)">
              <input type="number" value={editForm.base_rate} onChange={e => setEditForm(p => ({ ...p, base_rate: parseInt(e.target.value) }))} className={inputCls} />
            </Field>
            <Field label="Status">
              <select value={editForm.status} onChange={e => setEditForm(p => ({ ...p, status: e.target.value }))} className={selectCls}>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </Field>
          </div>
          <ModalActions onSave={handleSave} onClose={() => setEditOpen(false)} saving={saving} />
        </Modal>
      )}
    </>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// TAB: CLAIMS
// ═══════════════════════════════════════════════════════════════════════════════

const CLAIM_STATUSES = ['Pending', 'Under Review', 'Approved', 'Settled', 'Rejected'];

const ClaimsTab = ({ pushView }) => {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const { toast, ToastContainer } = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.from('claims').select('*, policies(plan, company)').order('created_at', { ascending: false });
      if (error) throw error;
      setClaims(data || []);
    } catch (e) { toast(e.message, 'error'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleStatusChange = async (claimId, newStatus) => {
    try {
      const { error } = await supabase.from('claims').update({ status: newStatus, updated_at: new Date().toISOString() }).eq('id', claimId);
      if (error) throw error;
      setClaims(c => c.map(cl => cl.id === claimId ? { ...cl, status: newStatus } : cl));
      toast('Status updated.');
    } catch (e) { toast(e.message, 'error'); }
  };

  const filtered = claims.filter(c => {
    const matchSearch = c.id?.toLowerCase().includes(search.toLowerCase()) || c.hospital_name?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <>
      <ToastContainer />
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 min-h-[600px]">
        <div className="flex flex-wrap justify-between items-center gap-4 p-6 border-b border-gray-100">
          <h2 className="text-3xl font-serif text-navy">Claims</h2>
          <div className="flex flex-wrap gap-3 items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-mid-gray" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search claims..."
                className="border border-gray-200 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-gold w-56" />
            </div>
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className={selectCls + ' w-40'}>
              <option value="All">All Statuses</option>
              {CLAIM_STATUSES.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        {loading ? <Spinner /> : (
          <TableWrap heads={['Actions', 'Claim ID', 'Policy', 'Type', 'Hospital', 'Amount', 'Status', 'Filed']}
            empty={filtered.length === 0 ? 'No claims found.' : undefined}>
            {filtered.map(c => (
              <tr key={c.id} onClick={() => pushView('claim-detail', c)}
                className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer">
                <td className="p-4" onClick={e => e.stopPropagation()}>
                  <div className="flex flex-col gap-1.5">
                    <div className="flex gap-1">
                      {c.status === 'Pending' || c.status === 'Under Review' ? (
                        <>
                          <button onClick={() => handleStatusChange(c.id, 'Approved')}
                            className="px-2 py-1 bg-teal/20 text-teal text-[10px] font-black rounded hover:bg-teal hover:text-white transition-colors">
                            Approve
                          </button>
                          <button onClick={() => handleStatusChange(c.id, 'Rejected')}
                            className="px-2 py-1 bg-red-100 text-red-600 text-[10px] font-black rounded hover:bg-red-500 hover:text-white transition-colors">
                            Reject
                          </button>
                        </>
                      ) : c.status === 'Approved' ? (
                        <button onClick={() => handleStatusChange(c.id, 'Settled')}
                          className="px-2 py-1 bg-navy text-white text-[10px] font-black rounded hover:bg-gold hover:text-navy transition-colors">
                          Mark Settled
                        </button>
                      ) : null}
                    </div>
                    <select value={c.status} onChange={e => handleStatusChange(c.id, e.target.value)}
                      className="border border-gray-200 rounded p-0.5 text-[10px] outline-none focus:border-navy w-28">
                      {CLAIM_STATUSES.map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                </td>
                <td className="p-4 font-mono text-xs text-mid-gray">{c.id}</td>
                <td className="p-4 text-sm">
                  <div>{c.policies?.plan || '—'}</div>
                  <div className="text-xs text-mid-gray">{c.policies?.company}</div>
                </td>
                <td className="p-4 text-sm">{c.claim_type}</td>
                <td className="p-4 text-sm">{c.hospital_name}</td>
                <td className="p-4 font-bold text-navy">{fmtCurrency(c.amount)}</td>
                <td className="p-4"><StatusBadge status={c.status} /></td>
                <td className="p-4 text-xs text-mid-gray">{fmtDate(c.created_at)}</td>
              </tr>
            ))}
          </TableWrap>
        )}
      </div>
    </>
  );
};

// ─── CLAIM DETAIL ─────────────────────────────────────────────────────────────

const CLAIM_TIMELINE = ['Pending', 'Under Review', 'Approved', 'Settled'];

const ClaimDetail = ({ claim: initialClaim, pushView }) => {
  const [claim, setClaim] = useState(initialClaim);
  const [saving, setSaving] = useState(false);
  const { toast, ToastContainer } = useToast();

  const updateStatus = async (newStatus) => {
    setSaving(true);
    try {
      const { error } = await supabase.from('claims').update({ status: newStatus, updated_at: new Date().toISOString() }).eq('id', claim.id);
      if (error) throw error;
      setClaim(prev => ({ ...prev, status: newStatus }));
      toast('Claim status updated.');
    } catch (e) { toast(e.message, 'error'); }
    finally { setSaving(false); }
  };

  const timelineSteps = claim.status === 'Rejected' ? ['Pending', 'Under Review', 'Rejected'] : CLAIM_TIMELINE;
  const activeIdx = timelineSteps.indexOf(claim.status);

  return (
    <>
      <ToastContainer />
      <div className="space-y-6">
        <SectionCard title={`Claim: ${claim.id}`}>
          {/* Claim Quick Actions */}
          <div className="flex gap-3 flex-wrap mb-4">
            {(claim.status === 'Pending' || claim.status === 'Under Review') && (
              <>
                <button onClick={() => updateStatus('Approved')}
                  className="flex items-center gap-2 px-5 py-2 bg-teal text-white font-bold rounded-xl hover:bg-teal/80 transition-colors text-sm">
                  <Check className="w-4 h-4" /> Approve Claim
                </button>
                <button onClick={() => updateStatus('Rejected')}
                  className="flex items-center gap-2 px-5 py-2 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition-colors text-sm">
                  <X className="w-4 h-4" /> Reject Claim
                </button>
              </>
            )}
            {claim.status === 'Approved' && (
              <button onClick={() => updateStatus('Settled')}
                className="flex items-center gap-2 px-5 py-2 bg-navy text-white font-bold rounded-xl hover:bg-gold hover:text-navy transition-colors text-sm">
                <Check className="w-4 h-4" /> Mark as Settled
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
            <InfoRow label="Claim ID" value={claim.id} />
            <InfoRow label="Type" value={claim.claim_type} />
            <InfoRow label="Hospital" value={claim.hospital_name} />
            <InfoRow label="Amount" value={fmtCurrency(claim.amount)} />
            <InfoRow label="Procedure" value={claim.procedure_name} />
            <InfoRow label="Filed" value={fmtDate(claim.created_at)} />
            <InfoRow label="Updated" value={fmtDate(claim.updated_at)} />
          </div>
          {claim.description && (
            <div className="mt-4 p-4 bg-gray-50 rounded-xl">
              <p className="text-xs font-bold text-mid-gray uppercase tracking-wider mb-2">Description</p>
              <p className="text-sm text-navy">{claim.description}</p>
            </div>
          )}
          <div className="mt-6">
            <div className="flex items-center gap-3 mb-4">
              <StatusBadge status={claim.status} />
              <select value={claim.status} onChange={e => updateStatus(e.target.value)}
                disabled={saving}
                className="border border-gray-200 rounded-lg p-1.5 text-xs outline-none focus:border-navy">
                {CLAIM_STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>

            {/* Timeline */}
            <div className="flex items-center gap-0 mt-4">
              {timelineSteps.map((step, i) => (
                <React.Fragment key={step}>
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-colors ${i <= activeIdx ? (claim.status === 'Rejected' && i === timelineSteps.length - 1 ? 'bg-red-500 text-white' : 'bg-teal text-white') : 'bg-gray-200 text-mid-gray'}`}>
                      {i <= activeIdx ? <Check className="w-4 h-4" /> : i + 1}
                    </div>
                    <span className="text-[10px] font-bold mt-1 text-mid-gray text-center whitespace-nowrap">{step}</span>
                  </div>
                  {i < timelineSteps.length - 1 && (
                    <div className={`flex-1 h-1 mx-1 rounded ${i < activeIdx ? 'bg-teal' : 'bg-gray-200'}`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </SectionCard>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {claim.policy_id && (
            <SectionCard title="Related Policy">
              <InfoRow label="Policy ID" value={claim.policy_id} />
              {claim.policies && (
                <>
                  <InfoRow label="Plan" value={claim.policies.plan} />
                  <InfoRow label="Company" value={claim.policies.company} />
                </>
              )}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <button onClick={() => pushView('policy-detail', { id: claim.policy_id, plan: claim.policies?.plan, company: claim.policies?.company })}
                  className="flex items-center gap-2 text-sm font-bold text-gold hover:text-navy transition-colors">
                  <ShieldCheck className="w-4 h-4" /> View Policy <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </SectionCard>
          )}

          {claim.user_id && (
            <SectionCard title="Policyholder">
              <InfoRow label="User ID" value={claim.user_id} />
              <div className="mt-4 pt-4 border-t border-gray-100">
                <button onClick={() => pushView('user-detail', { id: claim.user_id })}
                  className="flex items-center gap-2 text-sm font-bold text-gold hover:text-navy transition-colors">
                  <Users className="w-4 h-4" /> View Profile <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </SectionCard>
          )}
        </div>
      </div>
    </>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// TAB: BLOGS
// ═══════════════════════════════════════════════════════════════════════════════

const BLOG_CATEGORIES = ['Buying Guide', 'Senior Health', 'Tax & Finance', 'Claims Guide', 'Regulation', 'General'];
const BLOG_BADGES = ['None', 'Trending', 'Most Read', "Editor's Pick"];

const emptyBlog = () => ({ title: '', excerpt: '', content: '', category: 'Buying Guide', author: 'MehtaSecure Team', tags: '', read_time: '5 min read', badge: 'None', published: true });

const BlogsTab = ({ pushView }) => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editBlog, setEditBlog] = useState(null);
  const [form, setForm] = useState(emptyBlog());
  const [saving, setSaving] = useState(false);
  const { toast, ToastContainer } = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data: existing } = await supabase.from('blogs').select('id').limit(1);
      if (!existing || existing.length === 0) {
        const rows = SEED_BLOGS.map(b => ({
          id: crypto.randomUUID(),
          slug: titleToSlug(b.title),
          ...b,
          tags: b.tags,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }));
        await supabase.from('blogs').insert(rows);
      }
      const { data, error } = await supabase.from('blogs').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      setBlogs(data || []);
    } catch (e) { toast(e.message, 'error'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const openAdd = () => { setEditBlog(null); setForm(emptyBlog()); setShowModal(true); };
  const openEdit = (blog, e) => {
    e?.stopPropagation();
    setEditBlog(blog);
    setForm({ title: blog.title, excerpt: blog.excerpt, content: blog.content || '', category: blog.category, author: blog.author, tags: Array.isArray(blog.tags) ? blog.tags.join(', ') : blog.tags || '', read_time: blog.read_time, badge: blog.badge || 'None', published: blog.published });
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.title || !form.excerpt || !form.content) return toast('Title, Excerpt and Content are required.', 'error');
    setSaving(true);
    try {
      const tagsArr = form.tags.split(',').map(t => t.trim()).filter(Boolean);
      const slug = titleToSlug(form.title);
      if (editBlog) {
        const { error } = await supabase.from('blogs').update({ ...form, tags: tagsArr, slug, updated_at: new Date().toISOString() }).eq('id', editBlog.id);
        if (error) throw error;
        toast('Blog updated.');
      } else {
        const { error } = await supabase.from('blogs').insert({ id: crypto.randomUUID(), ...form, tags: tagsArr, slug, created_at: new Date().toISOString(), updated_at: new Date().toISOString() });
        if (error) throw error;
        toast('Blog created.');
      }
      setShowModal(false);
      load();
    } catch (e) { toast(e.message, 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Delete this blog post?')) return;
    try {
      const { error } = await supabase.from('blogs').delete().eq('id', id);
      if (error) throw error;
      toast('Blog deleted.');
      load();
    } catch (e) { toast(e.message, 'error'); }
  };

  const togglePublished = async (blog, e) => {
    e.stopPropagation();
    try {
      const { error } = await supabase.from('blogs').update({ published: !blog.published, updated_at: new Date().toISOString() }).eq('id', blog.id);
      if (error) throw error;
      setBlogs(prev => prev.map(b => b.id === blog.id ? { ...b, published: !b.published } : b));
    } catch (e) { toast(e.message, 'error'); }
  };

  if (loading) return <Spinner />;

  return (
    <>
      <ToastContainer />
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 min-h-[600px]">
        <div className="flex flex-wrap justify-between items-center gap-4 p-6 border-b border-gray-100">
          <h2 className="text-3xl font-serif text-navy">Blogs</h2>
          <button onClick={openAdd} className="flex items-center gap-2 bg-navy text-white px-5 py-2 rounded-xl font-bold hover:bg-navy/80 transition-colors">
            <Plus className="w-4 h-4" /> Add Blog
          </button>
        </div>
        <TableWrap heads={['Actions', 'Title', 'Category', 'Author', 'Badge', 'Published', 'Date']}
          empty={blogs.length === 0 ? 'No blogs yet.' : undefined}>
          {blogs.map(b => (
            <tr key={b.id} className="border-b border-gray-50 hover:bg-gray-50">
              <td className="p-4">
                <div className="flex gap-2">
                  <button onClick={e => openEdit(b, e)} className="p-1.5 text-gold hover:bg-gold/10 rounded-lg transition-colors">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={e => handleDelete(b.id, e)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <a href={`/blog/${b.id}`} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}
                    className="p-1.5 text-navy hover:bg-navy/10 rounded-lg transition-colors">
                    <Eye className="w-4 h-4" />
                  </a>
                </div>
              </td>
              <td className="p-4">
                <div className="font-bold text-navy">{b.title}</div>
                <div className="text-xs text-mid-gray mt-0.5">{b.slug}</div>
              </td>
              <td className="p-4 text-sm">{b.category}</td>
              <td className="p-4 text-sm">{b.author}</td>
              <td className="p-4">
                {b.badge && b.badge !== 'None' && <StatusBadge status={b.badge} />}
              </td>
              <td className="p-4">
                <button onClick={e => togglePublished(b, e)}
                  className={`relative w-11 h-6 rounded-full transition-colors ${b.published ? 'bg-teal' : 'bg-gray-300'}`}>
                  <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${b.published ? 'left-6' : 'left-1'}`} />
                </button>
              </td>
              <td className="p-4 text-xs text-mid-gray">{fmtDate(b.created_at)}</td>
            </tr>
          ))}
        </TableWrap>
      </div>

      {showModal && (
        <Modal title={editBlog ? 'Edit Blog' : 'Add Blog'} onClose={() => setShowModal(false)}>
          <div className="space-y-4">
            <Field label="Title" required>
              <input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} className={inputCls} placeholder="Blog title" />
            </Field>
            <Field label="Excerpt" required>
              <textarea value={form.excerpt} onChange={e => setForm(p => ({ ...p, excerpt: e.target.value }))} className={inputCls + ' h-20 resize-none'} placeholder="Short summary..." />
            </Field>
            <Field label="Content" required>
              <textarea value={form.content} onChange={e => setForm(p => ({ ...p, content: e.target.value }))} className={inputCls + ' h-36 resize-none'} placeholder="Full article content..." />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Category">
                <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))} className={selectCls}>
                  {BLOG_CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </Field>
              <Field label="Author">
                <input value={form.author} onChange={e => setForm(p => ({ ...p, author: e.target.value }))} className={inputCls} />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Badge">
                <select value={form.badge} onChange={e => setForm(p => ({ ...p, badge: e.target.value }))} className={selectCls}>
                  {BLOG_BADGES.map(b => <option key={b}>{b}</option>)}
                </select>
              </Field>
              <Field label="Read Time">
                <input value={form.read_time} onChange={e => setForm(p => ({ ...p, read_time: e.target.value }))} className={inputCls} placeholder="e.g. 5 min read" />
              </Field>
            </div>
            <Field label="Tags (comma-separated)">
              <input value={form.tags} onChange={e => setForm(p => ({ ...p, tags: e.target.value }))} className={inputCls} placeholder="tag1, tag2, tag3" />
            </Field>
            <div className="flex items-center gap-3">
              <button onClick={() => setForm(p => ({ ...p, published: !p.published }))}
                className={`relative w-11 h-6 rounded-full transition-colors ${form.published ? 'bg-teal' : 'bg-gray-300'}`}>
                <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.published ? 'left-6' : 'left-1'}`} />
              </button>
              <span className="text-sm font-bold text-navy">{form.published ? 'Published' : 'Draft'}</span>
            </div>
          </div>
          <ModalActions onSave={handleSave} onClose={() => setShowModal(false)} saving={saving} />
        </Modal>
      )}
    </>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// TAB: HOSPITALS
// ═══════════════════════════════════════════════════════════════════════════════

const HOSPITAL_TYPES = ['Multi-Specialty', 'Super Specialty', 'General', 'Government Super Specialty', 'Specialty'];
const emptyHospital = () => ({ name: '', type: 'Multi-Specialty', city: '', area: '', beds: '', rating: '', timing: '24/7 Emergency', phone: '', accepted_plans: '', cashless: true });

const HospitalsTab = () => {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cityFilter, setCityFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editHospital, setEditHospital] = useState(null);
  const [form, setForm] = useState(emptyHospital());
  const [saving, setSaving] = useState(false);
  const { toast, ToastContainer } = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data: existing } = await supabase.from('hospitals').select('id').limit(1);
      if (!existing || existing.length === 0) {
        const rows = SEED_HOSPITALS.map(h => ({ id: crypto.randomUUID(), ...h, created_at: new Date().toISOString() }));
        await supabase.from('hospitals').insert(rows);
      }
      const { data, error } = await supabase.from('hospitals').select('*').order('name');
      if (error) throw error;
      setHospitals(data || []);
    } catch (e) { toast(e.message, 'error'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const cities = ['All', ...new Set(hospitals.map(h => h.city).filter(Boolean))];

  const openAdd = () => { setEditHospital(null); setForm(emptyHospital()); setShowModal(true); };
  const openEdit = (h, e) => {
    e.stopPropagation();
    setEditHospital(h);
    setForm({ name: h.name, type: h.type, city: h.city, area: h.area, beds: h.beds, rating: h.rating, timing: h.timing, phone: h.phone || '', accepted_plans: Array.isArray(h.accepted_plans) ? h.accepted_plans.join(', ') : h.accepted_plans || '', cashless: h.cashless });
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.name || !form.city) return toast('Name and City are required.', 'error');
    setSaving(true);
    try {
      const plansArr = form.accepted_plans.split(',').map(p => p.trim()).filter(Boolean);
      const payload = { ...form, accepted_plans: plansArr, beds: parseInt(form.beds) || 0, rating: parseFloat(form.rating) || 0 };
      if (editHospital) {
        const { error } = await supabase.from('hospitals').update(payload).eq('id', editHospital.id);
        if (error) throw error;
        toast('Hospital updated.');
      } else {
        const { error } = await supabase.from('hospitals').insert({ id: crypto.randomUUID(), ...payload, created_at: new Date().toISOString() });
        if (error) throw error;
        toast('Hospital added.');
      }
      setShowModal(false);
      load();
    } catch (e) { toast(e.message, 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Delete this hospital?')) return;
    try {
      const { error } = await supabase.from('hospitals').delete().eq('id', id);
      if (error) throw error;
      toast('Hospital deleted.');
      load();
    } catch (e) { toast(e.message, 'error'); }
  };

  const filtered = hospitals.filter(h => cityFilter === 'All' || h.city === cityFilter);

  if (loading) return <Spinner />;

  return (
    <>
      <ToastContainer />
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 min-h-[600px]">
        <div className="flex flex-wrap justify-between items-center gap-4 p-6 border-b border-gray-100">
          <h2 className="text-3xl font-serif text-navy">Hospitals</h2>
          <div className="flex flex-wrap gap-3 items-center">
            <select value={cityFilter} onChange={e => setCityFilter(e.target.value)} className={selectCls + ' w-36'}>
              {cities.map(c => <option key={c}>{c}</option>)}
            </select>
            <button onClick={openAdd} className="flex items-center gap-2 bg-navy text-white px-5 py-2 rounded-xl font-bold hover:bg-navy/80 transition-colors">
              <Plus className="w-4 h-4" /> Add Hospital
            </button>
          </div>
        </div>
        <TableWrap heads={['Actions', 'Name', 'Type', 'City', 'Area', 'Beds', 'Rating', 'Cashless', 'Phone']}
          empty={filtered.length === 0 ? 'No hospitals found.' : undefined}>
          {filtered.map(h => (
            <tr key={h.id} className="border-b border-gray-50 hover:bg-gray-50">
              <td className="p-4">
                <div className="flex gap-2">
                  <button onClick={e => openEdit(h, e)} className="p-1.5 text-gold hover:bg-gold/10 rounded-lg transition-colors">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={e => handleDelete(h.id, e)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
              <td className="p-4 font-bold text-navy">{h.name}</td>
              <td className="p-4 text-sm">{h.type}</td>
              <td className="p-4 text-sm">{h.city}</td>
              <td className="p-4 text-sm">{h.area}</td>
              <td className="p-4 text-sm">{h.beds}</td>
              <td className="p-4">
                <span className="flex items-center gap-1 text-gold font-bold text-sm">
                  <Star className="w-3 h-3 fill-current" />{h.rating}
                </span>
              </td>
              <td className="p-4">
                {h.cashless ? <span className="text-teal font-black text-xs">YES</span> : <span className="text-mid-gray text-xs">NO</span>}
              </td>
              <td className="p-4 text-sm text-mid-gray">{h.phone || '—'}</td>
            </tr>
          ))}
        </TableWrap>
      </div>

      {showModal && (
        <Modal title={editHospital ? 'Edit Hospital' : 'Add Hospital'} onClose={() => setShowModal(false)}>
          <div className="space-y-4">
            <Field label="Hospital Name" required>
              <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} className={inputCls} placeholder="Full hospital name" />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Type" required>
                <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))} className={selectCls}>
                  {HOSPITAL_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="City" required>
                <input value={form.city} onChange={e => setForm(p => ({ ...p, city: e.target.value }))} className={inputCls} placeholder="e.g. Mumbai" />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Area">
                <input value={form.area} onChange={e => setForm(p => ({ ...p, area: e.target.value }))} className={inputCls} placeholder="e.g. Andheri West" />
              </Field>
              <Field label="Beds">
                <input type="number" value={form.beds} onChange={e => setForm(p => ({ ...p, beds: e.target.value }))} className={inputCls} placeholder="Number of beds" />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Rating (0–5)">
                <input type="number" step="0.1" min="0" max="5" value={form.rating} onChange={e => setForm(p => ({ ...p, rating: e.target.value }))} className={inputCls} />
              </Field>
              <Field label="Timing">
                <input value={form.timing} onChange={e => setForm(p => ({ ...p, timing: e.target.value }))} className={inputCls} placeholder="e.g. 24/7 Emergency" />
              </Field>
            </div>
            <Field label="Phone">
              <input value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} className={inputCls} placeholder="e.g. 022-12345678" />
            </Field>
            <Field label="Accepted Plans (comma-separated)">
              <input value={form.accepted_plans} onChange={e => setForm(p => ({ ...p, accepted_plans: e.target.value }))} className={inputCls} placeholder="HDFC ERGO, Star Health, ..." />
            </Field>
            <div className="flex items-center gap-3">
              <input type="checkbox" id="cashless" checked={form.cashless} onChange={e => setForm(p => ({ ...p, cashless: e.target.checked }))} className="w-4 h-4 accent-teal" />
              <label htmlFor="cashless" className="text-sm font-bold text-navy">Cashless Available</label>
            </div>
          </div>
          <ModalActions onSave={handleSave} onClose={() => setShowModal(false)} saving={saving} />
        </Modal>
      )}
    </>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN ADMIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════

const getViewLabel = (view) => {
  if (!view) return '';
  const { type, data } = view;
  switch (type) {
    case 'user-detail': return data.name || data.email || 'User';
    case 'policy-detail': return data.id || data.plan || 'Policy';
    case 'lead-detail': return data.name || data.id || 'Lead';
    case 'claim-detail': return data.id || 'Claim';
    case 'company-detail': return data.name || 'Company';
    default: return type;
  }
};

const Admin = () => {
  const { user } = useAppStore();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [viewStack, setViewStack] = useState([]);

  const currentView = viewStack[viewStack.length - 1] || null;
  const pushView = useCallback((type, data) => setViewStack(prev => [...prev, { type, data }]), []);
  const popView = useCallback(() => setViewStack(prev => prev.slice(0, -1)), []);
  const clearStack = useCallback(() => setViewStack([]), []);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'users', label: 'Users', icon: <Users className="w-5 h-5" /> },
    { id: 'leads', label: 'Leads', icon: <UserPlus className="w-5 h-5" /> },
    { id: 'policies', label: 'Policies', icon: <ShieldCheck className="w-5 h-5" /> },
    { id: 'companies', label: 'Companies', icon: <Briefcase className="w-5 h-5" /> },
    { id: 'claims', label: 'Claims', icon: <FileClock className="w-5 h-5" /> },
    { id: 'blogs', label: 'Blogs', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'hospitals', label: 'Hospitals', icon: <Building2 className="w-5 h-5" /> },
  ];

  const handleTabClick = (tabId) => {
    clearStack();
    setActiveTab(tabId);
  };

  // Render the current drill-down view content
  const renderDrillDown = (view) => {
    switch (view.type) {
      case 'user-detail': return <UserDetail user={view.data} pushView={pushView} />;
      case 'policy-detail': return <PolicyDetail policy={view.data} pushView={pushView} />;
      case 'lead-detail': return <LeadDetail lead={view.data} pushView={pushView} />;
      case 'claim-detail': return <ClaimDetail claim={view.data} pushView={pushView} />;
      case 'company-detail': return <CompanyDetail company={view.data} pushView={pushView} />;
      default: return null;
    }
  };

  // Render the main tab list view
  const renderTab = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardTab pushView={pushView} />;
      case 'users': return <UsersTab pushView={pushView} />;
      case 'leads': return <LeadsTab pushView={pushView} />;
      case 'policies': return <OrdersTab pushView={pushView} />;
      case 'companies': return <CompaniesTab pushView={pushView} />;
      case 'claims': return <ClaimsTab pushView={pushView} />;
      case 'blogs': return <BlogsTab pushView={pushView} />;
      case 'hospitals': return <HospitalsTab />;
      default: return null;
    }
  };

  const activeTabLabel = tabs.find(t => t.id === activeTab)?.label || '';

  return (
    <div className="bg-off-white min-h-[calc(100vh-80px)] flex flex-col md:flex-row pt-24 pb-12">
      {/* ── SIDEBAR (desktop) ── */}
      <div className="hidden md:flex w-64 bg-navy text-white flex-col h-[calc(100vh-96px)] sticky top-24 flex-shrink-0">
        <div className="p-6 border-b border-white/10 bg-crimson">
          <h2 className="font-bold text-lg mb-1 text-white">Admin Portal</h2>
          <p className="text-xs text-white/80 truncate">{user?.email}</p>
        </div>
        <nav className="flex-1 py-4 overflow-y-auto">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => handleTabClick(t.id)}
              className={`w-full flex items-center px-6 py-3.5 transition-colors text-sm ${activeTab === t.id ? 'bg-gold text-navy font-bold border-r-4 border-white' : 'text-gray-300 hover:bg-white/5 hover:text-white'}`}
            >
              <span className="mr-3 flex-shrink-0">{t.icon}</span>
              {t.label}
            </button>
          ))}
        </nav>
      </div>

      {/* ── MOBILE BOTTOM TAB BAR ── */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-navy text-white z-[2000] border-t-2 border-crimson overflow-x-auto">
        <div className="flex min-w-max">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => handleTabClick(t.id)}
              className={`flex flex-col items-center px-4 py-2 transition-colors flex-shrink-0 ${activeTab === t.id ? 'text-gold' : 'text-gray-400 hover:text-white'}`}
            >
              <div className="mb-0.5">{t.icon}</div>
              <span className="text-[9px] uppercase font-bold">{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="flex-1 p-4 md:p-8 mb-20 md:mb-0 min-w-0">

        {/* Breadcrumb */}
        {viewStack.length > 0 && (
          <div className="flex items-center gap-2 text-sm text-mid-gray mb-6 bg-white p-4 rounded-xl border border-gray-100 flex-wrap">
            <button onClick={clearStack} className="text-navy font-bold hover:text-gold transition-colors">Admin</button>
            <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" />
            <button onClick={clearStack} className="hover:text-gold transition-colors capitalize">{activeTabLabel}</button>
            {viewStack.map((view, i) => (
              <React.Fragment key={i}>
                <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" />
                <button
                  onClick={() => setViewStack(prev => prev.slice(0, i + 1))}
                  className={`hover:text-gold transition-colors truncate max-w-[120px] ${i === viewStack.length - 1 ? 'text-navy font-bold' : ''}`}
                >
                  {getViewLabel(view)}
                </button>
              </React.Fragment>
            ))}
            <button onClick={popView} className="ml-auto flex items-center gap-1 text-xs text-mid-gray hover:text-navy transition-colors border border-gray-200 px-3 py-1 rounded-lg">
              Back
            </button>
          </div>
        )}

        {/* Content */}
        <div className="animate-fade-in">
          {currentView ? renderDrillDown(currentView) : renderTab()}
        </div>
      </div>
    </div>
  );
};

export default Admin;
