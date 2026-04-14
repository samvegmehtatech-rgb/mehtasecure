import React, { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/appStore';
import { useQuoteStore } from '../store/quoteStore';
import { supabase } from '../lib/supabase';
import {
  LayoutDashboard, FileText, Shield, User, FileClock, ShieldPlus, Upload, Folder,
  AlertTriangle, CheckCircle, FolderOpen, Trash2, Bell, X, Download, ClipboardList,
  ChevronRight, Clock, CheckCircle2, Banknote, Send, ArrowRight, Camera
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const MOCK_POLICY = {
  id: 'MS' + Date.now().toString().slice(-8),
  plan: 'STAR Health Shield',
  company: 'Star Health and Allied Insurance',
  cover: '₹10 Lakhs',
  premium: '₹3,504/yr',
  startDate: '2024-04-05',
  renewalDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  status: 'Active',
};

const daysUntil = (dateStr) => {
  if (!dateStr) return 0;
  const diff = new Date(dateStr) - new Date();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
};

const generatePolicyHTML = (policy) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Policy – ${policy.id}</title>
  <style>
    *{margin:0;padding:0;box-sizing:border-box}
    body{font-family:'Segoe UI',Arial,sans-serif;background:#f4f6fb;color:#1a1a2e}
    .page{max-width:794px;margin:0 auto;background:#fff;min-height:1000px;padding-bottom:40px;box-shadow:0 4px 32px rgba(0,0,0,.1)}
    .header{background:linear-gradient(135deg,#1a1a2e 0%,#16213e 100%);color:#fff;padding:36px 48px;display:flex;align-items:center;justify-content:space-between}
    .logo{font-size:24px;font-weight:800;color:#e8a020}
    .logo span{color:#fff}
    .header-right{text-align:right;font-size:12px;color:#aaa}
    .verified-badge{display:inline-block;background:#e8a020;color:#1a1a2e;padding:5px 14px;border-radius:20px;font-weight:700;font-size:11px;margin-top:8px}
    .irdai-bar{padding:10px 48px;background:#e8f8f0;color:#2e7d52;font-size:12px;font-weight:600;border-left:4px solid #2e7d52}
    .content{padding:36px 48px}
    h2{font-size:18px;color:#1a1a2e;margin-bottom:18px;padding-bottom:10px;border-bottom:2px solid #e8a020;font-family:Georgia,serif}
    .grid2{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:28px}
    .field{background:#f8f9fb;border-radius:10px;padding:14px 16px;border-left:3px solid #e8a020}
    .field-label{font-size:10px;color:#888;text-transform:uppercase;letter-spacing:1px;font-weight:600;margin-bottom:4px}
    .field-value{font-size:15px;color:#1a1a2e;font-weight:700}
    .section{margin-bottom:28px}
    .benefits{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
    .benefit{background:#f0f4ff;border-radius:8px;padding:12px;text-align:center;font-size:12px;color:#1a1a2e;font-weight:600}
    .active-badge{background:#e8f8f0;color:#2e7d52;padding:4px 12px;border-radius:20px;font-weight:700;font-size:12px;display:inline-block}
    .footer{margin-top:36px;padding:20px 48px;background:#f8f9fb;border-top:1px solid #e0e0e0;font-size:11px;color:#888;line-height:1.8}
    @media print{body{background:#fff}.page{box-shadow:none;margin:0}}
  </style>
</head>
<body>
<div class="page">
  <div class="header">
    <div>
      <div class="logo">&#128737; Mehta<span>Secure</span></div>
      <div style="color:#aaa;font-size:12px;margin-top:4px">India's Trusted Insurance Marketplace</div>
    </div>
    <div class="header-right">
      <div>Health Insurance Policy Document</div>
      <div style="margin-top:4px">Issued: ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}</div>
      <span class="verified-badge">&#10003; Digitally Verified</span>
    </div>
  </div>
  <div class="irdai-bar">&#10003; IRDAI Compliant Policy &nbsp;|&nbsp; Ref: IRDAI/HLT/2024/MEHTA-${policy.id}</div>
  <div class="content">
    <div class="section">
      <h2>Policy Overview</h2>
      <div class="grid2">
        <div class="field"><div class="field-label">Policy Number</div><div class="field-value">${policy.id}</div></div>
        <div class="field"><div class="field-label">Policy Status</div><div class="field-value"><span class="active-badge">&#9679; ${policy.status}</span></div></div>
        <div class="field"><div class="field-label">Plan Name</div><div class="field-value">${policy.plan}</div></div>
        <div class="field"><div class="field-label">Insurance Company</div><div class="field-value">${policy.company}</div></div>
        <div class="field"><div class="field-label">Sum Insured</div><div class="field-value">${policy.cover}</div></div>
        <div class="field"><div class="field-label">Annual Premium (incl. GST)</div><div class="field-value">${policy.premium}</div></div>
        <div class="field"><div class="field-label">Policy Start Date</div><div class="field-value">${policy.startDate}</div></div>
        <div class="field"><div class="field-label">Renewal Due Date</div><div class="field-value">${policy.renewalDate}</div></div>
      </div>
    </div>
    <div class="section">
      <h2>Key Benefits Covered</h2>
      <div class="benefits">
        <div class="benefit">&#127973; Hospitalisation Cover</div>
        <div class="benefit">&#128657; Emergency Ambulance</div>
        <div class="benefit">&#128138; Day Care Procedures</div>
        <div class="benefit">&#128260; Restore Benefit</div>
        <div class="benefit">&#129658; Pre &amp; Post Hospitalisation</div>
        <div class="benefit">&#128139; Cashless at 14,000+ Hospitals</div>
      </div>
    </div>
    <div class="section">
      <h2>How to File a Claim</h2>
      <p style="font-size:13px;color:#555;line-height:1.8">
        <strong>Cashless Claim:</strong> Present this policy number at any network hospital. The insurer will settle directly.<br>
        <strong>Reimbursement Claim:</strong> Pay hospital bills &amp; submit originals within 15 days of discharge via MehtaSecure portal.<br>
        <strong>24×7 Claims Helpline:</strong> 1800-XXX-XXXX &nbsp;|&nbsp; <strong>Email:</strong> claims@mehtasecure.com
      </p>
    </div>
  </div>
  <div class="footer">
    <p>This is a digitally issued policy schedule. The insurance coverage is subject to full policy terms &amp; conditions available at mehtasecure.com/terms</p>
    <p>CIN: U66000GJ2024PLC000001 &nbsp;|&nbsp; IRDAI Reg. No. XXXXXX &nbsp;|&nbsp; MehtaSecure Insurance Broking Pvt Ltd, Ahmedabad – 380001</p>
  </div>
</div>
<script>window.onload = function(){ window.print(); }<\/script>
</body>
</html>`;

const CLAIM_TYPES = [
  'Hospitalisation (Planned)',
  'Emergency / Accident',
  'Day Care Procedure',
  'OPD Consultation',
  'Pre-Hospitalisation',
  'Post-Hospitalisation',
  'Maternity',
  'Ambulance Charges',
];

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, purchasedPolicies, addPolicy } = useAppStore();
  const { quoteData } = useQuoteStore();

  const [activeTab, setActiveTab]       = useState('overview');
  const [documents, setDocuments]       = useState([]);
  const [dragOver, setDragOver]         = useState(false);

  // Claim wizard (tab-based, replaces modal)
  const [claimWizardStep, setClaimWizardStep] = useState(null); // null = history view
  const [claimForm, setClaimForm] = useState({ type: CLAIM_TYPES[0], hospital: '', date: '', amount: '', desc: '' });
  const [claimRef, setClaimRef] = useState('');
  const [claimErrors, setClaimErrors] = useState({});
  // Claims — loaded from Supabase on mount (localStorage is not used as source of truth to prevent cross-user leaks)
  const [filedClaims, setFiledClaims] = useState([]);
  // Keep modal state for "File Claim" buttons in other tabs
  const [showClaimModal, setShowClaimModal] = useState(false);
  const [claimSubmitted, setClaimSubmitted] = useState(false);

  // Renew modal (too-early guard)
  const [showRenewModal, setShowRenewModal] = useState(false);

  const activePolicy = purchasedPolicies.find(p => p.status === 'Active') || purchasedPolicies[0];
  const renewalDays  = activePolicy ? daysUntil(activePolicy.renewalDate) : 0;

  const displayPolicy = activePolicy || MOCK_POLICY;

  const tabs = [
    { id: 'overview', label: 'Overview',    icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'quotes',   label: 'My Quotes',   icon: <FileText className="w-5 h-5" /> },
    { id: 'policies', label: 'My Policies', icon: <Shield className="w-5 h-5" /> },
    { id: 'vault',    label: 'Doc Vault',   icon: <Folder className="w-5 h-5" /> },
    { id: 'claims',   label: 'Claims',      icon: <FileClock className="w-5 h-5" /> },
    { id: 'profile',  label: 'Profile',     icon: <User className="w-5 h-5" /> },
  ];

  // ── Download Policy ──────────────────────────────────────────────────────
  const downloadPolicy = (policy) => {
    const html = generatePolicyHTML(policy);
    const blob = new Blob([html], { type: 'text/html' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `MehtaSecure_Policy_${policy.id}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Policy document downloaded! Open in browser to view / print as PDF.');
  };

  // ── Renew Now (with 30-day guard) ────────────────────────────────────────
  const handleRenewClick = () => {
    if (renewalDays > 30) {
      setShowRenewModal(true);
    } else {
      toast.success('Redirecting to renewal plans...');
      navigate('/plans');
    }
  };

  // ── Submit Claim (wizard) ────────────────────────────────────────────────
  const validateClaimStep = (step) => {
    const errs = {};
    if (step === 1 && !claimForm.hospital.trim()) errs.hospital = 'Hospital name required';
    if (step === 1 && !claimForm.date) errs.date = 'Treatment date required';
    if (step === 1 && !claimForm.amount) errs.amount = 'Claim amount required';
    setClaimErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submitClaim = (fromModal = false) => {
    if (!claimForm.hospital.trim() || !claimForm.date || !claimForm.amount) {
      toast.error('Please fill hospital name, date and claim amount');
      return;
    }
    const ref = 'CLM' + Date.now().toString().slice(-8);
    const newClaim = { ref, ...claimForm, policy: displayPolicy.id, filedOn: new Date().toLocaleDateString('en-IN'), status: 'Under Review', statusHistory: [
      { status: 'Submitted', date: new Date().toLocaleDateString('en-IN'), note: 'Claim received and logged' },
      { status: 'Under Review', date: new Date().toLocaleDateString('en-IN'), note: 'Documents being verified by claims team' },
    ]};
    setFiledClaims(prev => [newClaim, ...prev]);
    const sid = useAppStore.getState().supabaseUserId;
    const pid = displayPolicy?.id;
    if (sid && pid) {
      supabase.from('claims').insert({
        id: ref,
        policy_id: pid,
        user_id: sid,
        claim_type: claimForm.type,
        hospital_name: claimForm.hospital,
        amount: parseFloat(claimForm.amount) || 0,
        description: claimForm.desc,
        status: 'Pending',
        procedure_name: claimForm.type,
      }).then(()=>{}).catch(()=>{});
    }
    setClaimRef(ref);
    if (fromModal) {
      setClaimSubmitted(true);
    } else {
      setClaimWizardStep('success');
    }
  };

  const resetClaimModal = () => {
    setShowClaimModal(false);
    setClaimSubmitted(false);
    setClaimForm({ type: CLAIM_TYPES[0], hospital: '', date: '', amount: '', desc: '' });
  };

  const resetClaimWizard = () => {
    setClaimWizardStep(null);
    setClaimForm({ type: CLAIM_TYPES[0], hospital: '', date: '', amount: '', desc: '' });
    setClaimErrors({});
    setClaimRef('');
  };

  const CLAIM_STATUS_STEPS = ['Submitted', 'Under Review', 'Approved', 'Settled'];

  // ── Load policies + claims from Supabase on mount ────────────────────────
  useEffect(() => {
    const sid = useAppStore.getState().supabaseUserId;
    const currentUser = useAppStore.getState().user;
    if (!sid && !currentUser?.email) return;

    // Load policies: by user_id and by email, merge deduped
    const policyPromises = [
      sid ? supabase.from('policies').select('*').eq('user_id', sid) : Promise.resolve({ data: [] }),
      currentUser?.email ? supabase.from('policies').select('*').eq('user_email', currentUser.email) : Promise.resolve({ data: [] }),
    ];

    Promise.all(policyPromises).then(([byId, byEmail]) => {
      const seen = new Set();
      const merged = [];
      for (const p of [...(byId.data || []), ...(byEmail.data || [])]) {
        if (!seen.has(p.id)) {
          seen.add(p.id);
          merged.push(p);
        }
      }
      if (merged.length > 0) {
        // Sync to localStorage so the store reflects Supabase state
        const localPolicies = useAppStore.getState().purchasedPolicies;
        const localIds = new Set(localPolicies.map(p => p.id));
        const newFromServer = merged.filter(p => !localIds.has(p.id)).map(p => ({
          id: p.id,
          plan: p.plan,
          company: p.company,
          cover: p.cover,
          premium: p.premium,
          startDate: p.start_date,
          renewalDate: p.renewal_date,
          status: p.status,
          userId: p.user_email || currentUser?.email,
          planType: p.plan_type,
          nomineeData: { name: p.nominee_name, relation: p.nominee_relation, phone: p.nominee_phone },
        }));
        if (newFromServer.length > 0) {
          const combined = [...localPolicies, ...newFromServer];
          localStorage.setItem('mehtaPolicies', JSON.stringify(combined));
          useAppStore.setState({ purchasedPolicies: combined });
        }
      }
    }).catch(() => {});

    // Load claims
    if (sid) {
      supabase.from('claims').select('*').eq('user_id', sid).order('created_at', { ascending: false })
        .then(({ data }) => {
          if (data && data.length > 0) {
            const mapped = data.map(c => ({
              ref: c.id, type: c.claim_type, hospital: c.hospital_name,
              amount: c.amount, desc: c.description, policy: c.policy_id,
              filedOn: new Date(c.created_at).toLocaleDateString('en-IN'),
              status: c.status, statusHistory: [{ status: c.status, date: new Date(c.created_at).toLocaleDateString('en-IN'), note: 'Synced from server' }]
            }));
            setFiledClaims(mapped);
          }
        }).catch(() => {});
    }
  }, []);

  // ── File drop ────────────────────────────────────────────────────────────
  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    setDocuments(prev => [...prev, ...files.map(f => ({
      name: f.name,
      size: `${(f.size / 1024).toFixed(1)} KB`,
      type: f.type,
      date: new Date().toLocaleDateString('en-IN'),
    }))]);
  }, []);

  return (
    <div className="bg-off-white min-h-[calc(100vh-80px)] pt-24 flex flex-col md:flex-row">

      {/* ── SIDEBAR ── */}
      <div className="hidden md:flex w-64 bg-navy text-white flex-col h-[calc(100vh-100px)] sticky top-24">
        <div className="p-6 border-b border-white/10">
          <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center font-black text-navy text-xl mb-3">
            {(user?.email?.[0] || 'U').toUpperCase()}
          </div>
          <h2 className="font-bold text-lg mb-1">{user?.email?.split('@')[0] || 'User'}</h2>
          <p className="text-xs text-mid-gray truncate">{user?.email}</p>
        </div>
        <nav className="flex-1 py-4">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              className={`w-full flex items-center px-6 py-4 transition-all ${activeTab === t.id ? 'bg-gold text-navy font-bold border-r-4 border-white' : 'text-gray-300 hover:bg-white/5 hover:text-white'}`}>
              <span className="mr-4">{t.icon}</span> {t.label}
            </button>
          ))}
        </nav>
        {renewalDays <= 30 && (
          <div className="p-4 m-4 bg-crimson/20 border border-crimson/40 rounded-xl flex items-start gap-2">
            <Bell className="w-4 h-4 text-crimson flex-shrink-0 mt-0.5" />
            <div className="text-xs">
              <div className="font-bold text-white">Renewal Alert!</div>
              <div className="text-gray-300 mt-0.5">Policy renews in {renewalDays} days.</div>
            </div>
          </div>
        )}
      </div>

      {/* ── MOBILE BOTTOM TAB BAR ── */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-navy text-white flex justify-around p-2 z-[2000] border-t-2 border-gold">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)}
            className={`flex flex-col items-center p-2 rounded-lg transition-colors ${activeTab === t.id ? 'text-gold' : 'text-gray-400 hover:text-white'}`}>
            <div className="mb-1">{t.icon}</div>
            <span className="text-[10px] uppercase font-bold">{t.label}</span>
          </button>
        ))}
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="flex-1 p-6 md:p-10 mb-20 md:mb-0">

        {/* Renewal banner */}
        {activePolicy && renewalDays <= 30 && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="bg-amber-50 border-l-4 border-amber-400 rounded-xl p-5 mb-6 flex items-start gap-4 shadow-sm">
            <AlertTriangle className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5" />
            <div className="flex-grow">
              <div className="font-bold text-amber-800">Policy Renewal Reminder</div>
              <p className="text-amber-700 text-sm mt-1">Your <span className="font-bold">{activePolicy.plan}</span> policy is due on <span className="font-bold">{activePolicy.renewalDate}</span> ({renewalDays} days remaining).</p>
            </div>
            <button onClick={handleRenewClick} className="text-sm font-bold text-amber-800 bg-amber-200 px-4 py-2 rounded-full btn-hover whitespace-nowrap">Renew Now</button>
          </motion.div>
        )}

        <AnimatePresence mode="wait">

          {/* ── OVERVIEW ── */}
          {activeTab === 'overview' && (
            <motion.div key="overview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <h1 className="text-3xl font-serif text-navy">Welcome back,<br /><span className="text-gold">{user?.email?.split('@')[0] || 'User'}</span> 👋</h1>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Active Policies', val: purchasedPolicies.length || 1, icon: <Shield className="w-6 h-6" />, color: 'text-teal', bg: 'bg-teal/10' },
                  { label: 'Saved Quotes',    val: quoteData.name ? '1' : '0', icon: <FileText className="w-6 h-6" />, color: 'text-gold', bg: 'bg-gold/10' },
                  { label: 'Total Coverage',  val: displayPolicy.cover, icon: <ShieldPlus className="w-6 h-6" />, color: 'text-navy', bg: 'bg-navy/10' },
                  { label: 'Renewal Days',    val: `${renewalDays}d`, icon: <Bell className="w-6 h-6" />, color: renewalDays <= 30 ? 'text-crimson' : 'text-mid-gray', bg: renewalDays <= 30 ? 'bg-crimson/10' : 'bg-gray-100' },
                ].map((s, i) => (
                  <motion.div key={i} whileHover={{ scale: 1.03 }} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                    <div className={`w-10 h-10 rounded-xl ${s.bg} ${s.color} flex items-center justify-center mb-3`}>{s.icon}</div>
                    <p className="text-xs text-mid-gray font-bold uppercase tracking-wider">{s.label}</p>
                    <p className={`text-2xl font-mono font-black mt-1 ${s.color}`}>{s.val}</p>
                  </motion.div>
                ))}
              </div>

              {/* ── PHYSICAL INSURANCE CARD ── */}
              <div className="space-y-4">
                <h3 className="font-serif text-xl text-navy">Active Policy</h3>
                {/* The card itself */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{ background: 'linear-gradient(135deg, #0B1F3A 0%, #1a3a5c 45%, #0F8B6C 100%)' }}>
                  {/* Decorative circles */}
                  <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/5 rounded-full pointer-events-none" />
                  <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-gold/10 rounded-full pointer-events-none" />
                  <div className="absolute top-1/2 right-1/3 w-32 h-32 bg-teal/10 rounded-full -translate-y-1/2 pointer-events-none" />

                  <div className="relative z-10 p-7">
                    {/* Top row */}
                    <div className="flex items-start justify-between mb-8">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <ShieldPlus className="w-5 h-5 text-gold" />
                          <span className="font-serif text-gold text-lg font-black tracking-wide">MehtaSecure</span>
                        </div>
                        <div className="text-[10px] text-white/50 uppercase tracking-[0.2em]">Health Insurance Policy</div>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex items-center gap-1.5 bg-teal/20 border border-teal/30 text-teal text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest">
                          <span className="w-1.5 h-1.5 bg-teal rounded-full animate-pulse" />
                          {displayPolicy.status}
                        </span>
                      </div>
                    </div>

                    {/* Policy Number (card-number style) */}
                    <div className="font-mono text-xl font-bold text-white/90 tracking-[0.25em] mb-6 drop-shadow">
                      {displayPolicy.id.match(/.{1,4}/g)?.join(' · ')}
                    </div>

                    {/* Mid row — holder + coverage */}
                    <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
                      <div>
                        <div className="text-[9px] text-white/40 uppercase tracking-[0.2em] mb-1">Policyholder</div>
                        <div className="font-bold text-white text-base uppercase tracking-wider">
                          {user?.email?.split('@')[0]?.replace(/\./g, ' ') || 'POLICY HOLDER'}
                        </div>
                      </div>
                      <div>
                        <div className="text-[9px] text-white/40 uppercase tracking-[0.2em] mb-1">Sum Insured</div>
                        <div className="font-mono font-black text-gold text-2xl">{displayPolicy.cover}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-[9px] text-white/40 uppercase tracking-[0.2em] mb-1">Valid Until</div>
                        <div className="font-bold text-white">{displayPolicy.renewalDate}</div>
                      </div>
                    </div>

                    {/* Bottom row */}
                    <div className="flex items-end justify-between border-t border-white/10 pt-4">
                      <div>
                        <div className="text-[9px] text-white/40 uppercase tracking-[0.2em] mb-0.5">Plan</div>
                        <div className="text-sm font-bold text-white/90">{displayPolicy.plan}</div>
                        <div className="text-[10px] text-white/50">{displayPolicy.company}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-[9px] text-white/40 uppercase tracking-[0.2em] mb-0.5">Annual Premium</div>
                        <div className="font-mono font-black text-white text-lg">{displayPolicy.premium}</div>
                      </div>
                    </div>
                  </div>

                  {/* Chip effect */}
                  <div className="absolute top-7 right-24 w-10 h-8 bg-gold/30 rounded-md border border-gold/50 backdrop-blur-sm" />
                </div>

                {/* Action buttons below the card */}
                <div className="flex flex-wrap gap-3 pt-2">
                  <button onClick={() => downloadPolicy(displayPolicy)}
                    className="bg-navy text-white px-5 py-2.5 rounded-full text-sm font-bold btn-hover shadow-md flex items-center gap-2">
                    <Download className="w-4 h-4" /> Download Policy
                  </button>
                  <button onClick={() => setShowClaimModal(true)}
                    className="border-2 border-navy text-navy px-5 py-2.5 rounded-full text-sm font-bold btn-hover flex items-center gap-2">
                    <ClipboardList className="w-4 h-4" /> File a Claim
                  </button>
                  <button onClick={handleRenewClick}
                    className="border-2 border-gold text-gold px-5 py-2.5 rounded-full text-sm font-bold btn-hover ml-auto flex items-center gap-2">
                    <Bell className="w-4 h-4" /> Renew Now
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── QUOTES ── */}
          {activeTab === 'quotes' && (
            <motion.div key="quotes" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 min-h-[500px]">
              <h2 className="text-3xl font-serif text-navy mb-6">My Saved Quotes</h2>
              {!quoteData.name ? (
                <div className="text-center py-20 text-mid-gray"><FileText className="w-16 h-16 mx-auto mb-4 opacity-30" />No quotes saved yet.</div>
              ) : (
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-off-white text-mid-gray uppercase tracking-widest text-[10px]">
                      <th className="p-4">Type</th><th className="p-4">Sum Insured</th><th className="p-4">Members</th><th className="p-4">Date</th><th className="p-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-gray-50 hover:bg-gray-50">
                      <td className="p-4 font-bold text-navy">{quoteData.coverType}</td>
                      <td className="p-4">₹{quoteData.sumInsuredLakhs} Lakhs</td>
                      <td className="p-4">{quoteData.members}</td>
                      <td className="p-4 text-mid-gray">Today</td>
                      <td className="p-4"><span className="bg-gold/20 text-gold px-2 py-1 rounded text-xs font-bold">Pending</span></td>
                    </tr>
                  </tbody>
                </table>
              )}
              <button onClick={() => navigate('/plans')} className="mt-6 bg-navy text-white px-6 py-3 rounded-full font-bold btn-hover shadow-md">Browse Plans</button>
            </motion.div>
          )}

          {/* ── POLICIES ── */}
          {activeTab === 'policies' && (
            <motion.div key="policies" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 min-h-[500px]">
              <h2 className="text-3xl font-serif text-navy mb-6">My Policies</h2>
              <div className="space-y-4">
                {[displayPolicy, ...(purchasedPolicies.filter(p => p.id !== displayPolicy.id))].map((p, idx) => (
                  <div key={idx} className="bg-navy/5 border border-navy/10 rounded-2xl p-6 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-navy text-lg">{p.plan}</div>
                      <div className="text-sm text-mid-gray mt-1">{p.company} • {p.cover}</div>
                      <div className="flex gap-2 mt-3">
                        <span className={`text-xs px-3 py-1 rounded-full font-bold flex items-center gap-1 ${p.status === 'Active' ? 'bg-teal/20 text-teal' : 'bg-gray-100 text-mid-gray'}`}>
                          {p.status === 'Active' && <CheckCircle className="w-3 h-3" />} {p.status}
                        </span>
                        <span className="bg-amber-50 text-amber-600 text-xs px-3 py-1 rounded-full font-bold">Expires: {p.renewalDate}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-mono font-black text-navy">{p.premium}</div>
                      <div className="flex gap-2 mt-2 justify-end">
                        <button onClick={() => downloadPolicy(p)} className="bg-gold text-navy px-3 py-1.5 rounded-full text-xs font-bold btn-hover flex items-center gap-1">
                          <Download className="w-3 h-3" /> Download
                        </button>
                        <button onClick={() => setShowClaimModal(true)} className="border border-navy text-navy px-3 py-1.5 rounded-full text-xs font-bold btn-hover">
                          File Claim
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ── DOCUMENT VAULT ── */}
          {activeTab === 'vault' && (
            <motion.div key="vault" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div>
                <h2 className="text-3xl font-serif text-navy mb-1">Document Vault</h2>
                <p className="text-mid-gray text-sm">Securely store your medical records, prescriptions, and policy documents.</p>
              </div>
              <div
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all cursor-pointer ${dragOver ? 'border-gold bg-gold/5 scale-[1.01]' : 'border-gray-300 bg-white hover:border-navy hover:bg-navy/5'}`}
              >
                <input type="file" multiple className="absolute inset-0 opacity-0 cursor-pointer" onChange={e => {
                  const files = Array.from(e.target.files);
                  setDocuments(prev => [...prev, ...files.map(f => ({ name: f.name, size: `${(f.size / 1024).toFixed(1)} KB`, type: f.type, date: new Date().toLocaleDateString('en-IN') }))]);
                }} />
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-colors ${dragOver ? 'bg-gold text-navy' : 'bg-navy/10 text-navy'}`}>
                  <Upload className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-navy text-xl mb-2">{dragOver ? 'Release to Upload' : 'Drag & Drop Files Here'}</h3>
                <p className="text-mid-gray text-sm">Or <span className="text-gold font-bold underline">click to browse</span> — PDF, JPEG, PNG supported</p>
              </div>

              {documents.length > 0 && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
                    <FolderOpen className="w-5 h-5 text-gold" />
                    <h3 className="font-bold text-navy">{documents.length} Document{documents.length > 1 ? 's' : ''} Stored</h3>
                  </div>
                  <div className="divide-y divide-gray-50">
                    {documents.map((doc, i) => (
                      <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="px-6 py-4 flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-navy/10 flex items-center justify-center text-navy">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div className="flex-grow">
                          <div className="font-bold text-navy text-sm">{doc.name}</div>
                          <div className="text-xs text-mid-gray">{doc.size} • Uploaded {doc.date}</div>
                        </div>
                        <button onClick={() => setDocuments(d => d.filter((_, idx) => idx !== i))}
                          className="text-gray-400 hover:text-crimson transition p-2 rounded-lg hover:bg-crimson/10">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
              {documents.length === 0 && (
                <p className="text-center text-sm text-mid-gray">Your vault is empty. Upload prescriptions, lab reports, or old policy documents above.</p>
              )}
            </motion.div>
          )}

          {/* ── CLAIMS ── */}
          {activeTab === 'claims' && (
            <motion.div key="claims" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">

              <AnimatePresence mode="wait">

                {/* ── HISTORY VIEW ── */}
                {claimWizardStep === null && (
                  <motion.div key="history" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h2 className="text-3xl font-serif text-navy">Claims</h2>
                        <p className="text-sm text-mid-gray mt-1">Track status, view history, file new claims</p>
                      </div>
                      <button onClick={() => setClaimWizardStep(0)}
                        className="bg-navy text-white px-5 py-2.5 rounded-full text-sm font-bold btn-hover shadow-md flex items-center gap-2">
                        <ClipboardList className="w-4 h-4" /> File New Claim
                      </button>
                    </div>

                    {filedClaims.length === 0 ? (
                      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm text-center py-20 text-mid-gray">
                        <FileClock className="w-16 h-16 mx-auto mb-4 opacity-20" />
                        <p className="font-semibold text-navy mb-1">No claims filed yet</p>
                        <p className="text-sm mb-6">Your coverage is active and claim-free.</p>
                        <button onClick={() => setClaimWizardStep(0)} className="bg-gold text-navy px-6 py-2.5 rounded-full font-bold text-sm btn-hover">
                          File Your First Claim
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {filedClaims.map((claim, i) => {
                          const statusIdx = CLAIM_STATUS_STEPS.indexOf(claim.status);
                          const currentStep = statusIdx >= 0 ? statusIdx : 1;
                          return (
                            <motion.div key={claim.ref} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.06 }}
                              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                              {/* Claim header */}
                              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-50">
                                <div className="flex items-start gap-4">
                                  <div className="w-11 h-11 bg-navy/5 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <ClipboardList className="w-5 h-5 text-navy" />
                                  </div>
                                  <div>
                                    <div className="font-bold text-navy">{claim.type}</div>
                                    <div className="text-sm text-mid-gray mt-0.5">{claim.hospital} · {claim.date}</div>
                                    <div className="text-xs text-mid-gray mt-1 font-mono">{claim.ref}</div>
                                  </div>
                                </div>
                                <div className="text-right flex-shrink-0">
                                  <div className="font-mono font-black text-navy text-xl">₹{Number(claim.amount).toLocaleString()}</div>
                                  <div className="text-xs text-mid-gray">Claim Amount</div>
                                </div>
                              </div>

                              {/* Status tracker (delivery-tracker style) */}
                              <div className="px-6 py-5">
                                <div className="flex items-center justify-between relative">
                                  {/* connecting line */}
                                  <div className="absolute top-4 left-4 right-4 h-0.5 bg-gray-100 z-0" />
                                  <div
                                    className="absolute top-4 left-4 h-0.5 bg-teal z-0 transition-all duration-700"
                                    style={{ width: `${(currentStep / (CLAIM_STATUS_STEPS.length - 1)) * 100}%` }}
                                  />
                                  {CLAIM_STATUS_STEPS.map((s, idx) => {
                                    const done = idx <= currentStep;
                                    const active = idx === currentStep;
                                    return (
                                      <div key={s} className="flex flex-col items-center gap-2 relative z-10">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
                                          done ? 'bg-teal border-teal text-white' : 'bg-white border-gray-200 text-gray-300'
                                        } ${active ? 'ring-4 ring-teal/20 scale-110' : ''}`}>
                                          {done ? <CheckCircle2 className="w-4 h-4" /> : <div className="w-2 h-2 rounded-full bg-gray-200" />}
                                        </div>
                                        <div className={`text-[10px] font-bold text-center whitespace-nowrap ${done ? 'text-teal' : 'text-gray-300'}`}>{s}</div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>

                              {/* Timeline */}
                              {claim.statusHistory && claim.statusHistory.length > 0 && (
                                <div className="px-6 pb-5 border-t border-gray-50">
                                  <p className="text-[10px] uppercase font-bold tracking-widest text-mid-gray mt-4 mb-3">Activity Timeline</p>
                                  <div className="space-y-3">
                                    {claim.statusHistory.map((ev, j) => (
                                      <div key={j} className="flex items-start gap-3">
                                        <div className="w-6 h-6 rounded-full bg-teal/10 border border-teal/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                          <Clock className="w-3 h-3 text-teal" />
                                        </div>
                                        <div>
                                          <div className="text-xs font-bold text-navy">{ev.status}</div>
                                          <div className="text-xs text-mid-gray">{ev.note}</div>
                                          <div className="text-[10px] text-mid-gray mt-0.5">{ev.date}</div>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </motion.div>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* ── WIZARD STEP 0: Claim Type ── */}
                {claimWizardStep === 0 && (
                  <motion.div key="step0" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                    {/* Progress */}
                    <div className="flex items-center gap-2 mb-8">
                      {['Claim Type', 'Details', 'Documents', 'Review'].map((s, i) => (
                        <React.Fragment key={s}>
                          <div className={`flex items-center gap-1.5 text-xs font-bold ${i === 0 ? 'text-navy' : 'text-gray-300'}`}>
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black ${i === 0 ? 'bg-navy text-white' : 'bg-gray-100 text-gray-400'}`}>{i + 1}</div>
                            {s}
                          </div>
                          {i < 3 && <ChevronRight className="w-3 h-3 text-gray-300 flex-shrink-0" />}
                        </React.Fragment>
                      ))}
                    </div>
                    <h3 className="text-xl font-serif text-navy mb-2">What type of claim are you filing?</h3>
                    <p className="text-sm text-mid-gray mb-6">Select the category that best describes your medical situation.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                      {CLAIM_TYPES.map(t => (
                        <button key={t} onClick={() => setClaimForm(f => ({ ...f, type: t }))}
                          className={`p-4 rounded-xl border-2 text-left transition-all ${claimForm.type === t ? 'border-gold bg-gold/5 text-navy font-bold' : 'border-gray-100 hover:border-gold/40 text-mid-gray'}`}>
                          {t}
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <button onClick={resetClaimWizard} className="py-3 px-6 border-2 border-gray-200 text-navy rounded-xl font-bold hover:border-navy transition">Cancel</button>
                      <button onClick={() => setClaimWizardStep(1)} className="py-3 px-8 bg-navy text-white rounded-xl font-bold btn-hover shadow-md flex items-center gap-2">
                        Next <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ── WIZARD STEP 1: Details ── */}
                {claimWizardStep === 1 && (
                  <motion.div key="step1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                    <div className="flex items-center gap-2 mb-8">
                      {['Claim Type', 'Details', 'Documents', 'Review'].map((s, i) => (
                        <React.Fragment key={s}>
                          <div className={`flex items-center gap-1.5 text-xs font-bold ${i === 1 ? 'text-navy' : i < 1 ? 'text-teal' : 'text-gray-300'}`}>
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black ${i === 1 ? 'bg-navy text-white' : i < 1 ? 'bg-teal text-white' : 'bg-gray-100 text-gray-400'}`}>
                              {i < 1 ? '✓' : i + 1}
                            </div>
                            {s}
                          </div>
                          {i < 3 && <ChevronRight className="w-3 h-3 text-gray-300 flex-shrink-0" />}
                        </React.Fragment>
                      ))}
                    </div>
                    <h3 className="text-xl font-serif text-navy mb-6">Treatment Details</h3>
                    <div className="space-y-4 mb-8">
                      <div>
                        <label className="text-sm font-bold text-navy mb-1.5 block">Hospital / Clinic Name <span className="text-crimson">*</span></label>
                        <input value={claimForm.hospital} onChange={e => setClaimForm(f => ({ ...f, hospital: e.target.value }))}
                          className={`w-full p-3 border rounded-xl focus:outline-none focus:border-gold ${claimErrors.hospital ? 'border-crimson' : 'border-gray-200'}`}
                          placeholder="e.g. Apollo Hospital, Ahmedabad" />
                        {claimErrors.hospital && <p className="text-crimson text-xs mt-1">{claimErrors.hospital}</p>}
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-bold text-navy mb-1.5 block">Date of Treatment <span className="text-crimson">*</span></label>
                          <input type="date" value={claimForm.date} max={new Date().toISOString().split('T')[0]}
                            onChange={e => setClaimForm(f => ({ ...f, date: e.target.value }))}
                            className={`w-full p-3 border rounded-xl focus:outline-none focus:border-gold ${claimErrors.date ? 'border-crimson' : 'border-gray-200'}`} />
                          {claimErrors.date && <p className="text-crimson text-xs mt-1">{claimErrors.date}</p>}
                        </div>
                        <div>
                          <label className="text-sm font-bold text-navy mb-1.5 block">Claim Amount (₹) <span className="text-crimson">*</span></label>
                          <input type="number" min="1" value={claimForm.amount}
                            onChange={e => setClaimForm(f => ({ ...f, amount: e.target.value }))}
                            className={`w-full p-3 border rounded-xl focus:outline-none focus:border-gold ${claimErrors.amount ? 'border-crimson' : 'border-gray-200'}`}
                            placeholder="e.g. 45000" />
                          {claimErrors.amount && <p className="text-crimson text-xs mt-1">{claimErrors.amount}</p>}
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-bold text-navy mb-1.5 block">Brief Description <span className="text-xs text-mid-gray font-normal">(optional)</span></label>
                        <textarea value={claimForm.desc} onChange={e => setClaimForm(f => ({ ...f, desc: e.target.value }))}
                          rows={3} className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-gold resize-none"
                          placeholder="Briefly describe the medical condition or procedure..." />
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button onClick={() => setClaimWizardStep(0)} className="py-3 px-6 border-2 border-gray-200 text-navy rounded-xl font-bold hover:border-navy transition">Back</button>
                      <button onClick={() => { if (validateClaimStep(1)) setClaimWizardStep(2); }}
                        className="py-3 px-8 bg-navy text-white rounded-xl font-bold btn-hover shadow-md flex items-center gap-2">
                        Next <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ── WIZARD STEP 2: Documents ── */}
                {claimWizardStep === 2 && (
                  <motion.div key="step2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                    <div className="flex items-center gap-2 mb-8">
                      {['Claim Type', 'Details', 'Documents', 'Review'].map((s, i) => (
                        <React.Fragment key={s}>
                          <div className={`flex items-center gap-1.5 text-xs font-bold ${i === 2 ? 'text-navy' : i < 2 ? 'text-teal' : 'text-gray-300'}`}>
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black ${i === 2 ? 'bg-navy text-white' : i < 2 ? 'bg-teal text-white' : 'bg-gray-100 text-gray-400'}`}>
                              {i < 2 ? '✓' : i + 1}
                            </div>
                            {s}
                          </div>
                          {i < 3 && <ChevronRight className="w-3 h-3 text-gray-300 flex-shrink-0" />}
                        </React.Fragment>
                      ))}
                    </div>
                    <h3 className="text-xl font-serif text-navy mb-2">Upload Supporting Documents</h3>
                    <p className="text-sm text-mid-gray mb-6">Attach hospital bills, discharge summary, and prescriptions.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                      {['Hospital Bill', 'Discharge Summary', 'Prescriptions'].map(doc => (
                        <div key={doc} className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-gold hover:bg-gold/5 transition cursor-pointer group">
                          <Camera className="w-8 h-8 text-gray-300 group-hover:text-gold mx-auto mb-2 transition" />
                          <p className="text-xs font-bold text-mid-gray group-hover:text-navy">{doc}</p>
                          <p className="text-[10px] text-gray-300 mt-1">Click or drag PDF / JPG</p>
                        </div>
                      ))}
                    </div>
                    <div className="bg-gold/5 border border-gold/20 rounded-xl p-4 flex items-start gap-3 mb-8">
                      <Send className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-mid-gray">You can also email documents to <span className="font-bold text-navy">claims@mehtasecure.com</span> quoting your reference number after submission.</p>
                    </div>
                    <div className="flex gap-3">
                      <button onClick={() => setClaimWizardStep(1)} className="py-3 px-6 border-2 border-gray-200 text-navy rounded-xl font-bold hover:border-navy transition">Back</button>
                      <button onClick={() => setClaimWizardStep(3)} className="py-3 px-8 bg-navy text-white rounded-xl font-bold btn-hover shadow-md flex items-center gap-2">
                        Review &amp; Submit <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ── WIZARD STEP 3: Review ── */}
                {claimWizardStep === 3 && (
                  <motion.div key="step3" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                    <div className="flex items-center gap-2 mb-8">
                      {['Claim Type', 'Details', 'Documents', 'Review'].map((s, i) => (
                        <React.Fragment key={s}>
                          <div className={`flex items-center gap-1.5 text-xs font-bold ${i === 3 ? 'text-navy' : 'text-teal'}`}>
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black ${i === 3 ? 'bg-navy text-white' : 'bg-teal text-white'}`}>
                              {i < 3 ? '✓' : i + 1}
                            </div>
                            {s}
                          </div>
                          {i < 3 && <ChevronRight className="w-3 h-3 text-teal flex-shrink-0" />}
                        </React.Fragment>
                      ))}
                    </div>
                    <h3 className="text-xl font-serif text-navy mb-6">Review Your Claim</h3>
                    <div className="bg-off-white rounded-2xl p-6 space-y-3 mb-6">
                      {[
                        { label: 'Claim Type', val: claimForm.type },
                        { label: 'Hospital', val: claimForm.hospital },
                        { label: 'Date of Treatment', val: claimForm.date },
                        { label: 'Claim Amount', val: `₹${Number(claimForm.amount || 0).toLocaleString()}` },
                        { label: 'Policy', val: displayPolicy.id },
                        { label: 'Description', val: claimForm.desc || '—' },
                      ].map(row => (
                        <div key={row.label} className="flex justify-between text-sm border-b border-gray-200 last:border-0 pb-2 last:pb-0">
                          <span className="text-mid-gray">{row.label}</span>
                          <span className="font-bold text-navy">{row.val}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-mid-gray bg-navy/5 p-3 rounded-xl mb-6">
                      By submitting, you confirm all details are accurate. Our team will review within <strong>24–48 hours</strong> and notify you via SMS and email.
                    </p>
                    <div className="flex gap-3">
                      <button onClick={() => setClaimWizardStep(2)} className="py-3 px-6 border-2 border-gray-200 text-navy rounded-xl font-bold hover:border-navy transition">Back</button>
                      <button onClick={() => submitClaim(false)} className="py-3 px-8 bg-gold text-navy rounded-xl font-bold btn-hover shadow-md shadow-gold/20 flex items-center gap-2">
                        <Banknote className="w-4 h-4" /> Submit Claim
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ── WIZARD SUCCESS ── */}
                {claimWizardStep === 'success' && (
                  <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm p-10 text-center">
                    <div className="w-20 h-20 bg-teal/10 rounded-full flex items-center justify-center mx-auto mb-5">
                      <CheckCircle className="w-10 h-10 text-teal" />
                    </div>
                    <h3 className="text-2xl font-serif text-navy mb-2">Claim Submitted!</h3>
                    <p className="text-mid-gray mb-2">Your reference number is</p>
                    <p className="font-mono font-black text-navy text-2xl bg-off-white px-6 py-3 rounded-xl inline-block mb-4">{claimRef}</p>
                    <p className="text-sm text-mid-gray mb-6">Our team will review your claim within 24–48 hours.<br />You'll receive updates via SMS and email.</p>
                    <button onClick={resetClaimWizard} className="bg-gold text-navy px-8 py-3 rounded-full font-bold btn-hover shadow-lg">
                      View Claims History
                    </button>
                  </motion.div>
                )}

              </AnimatePresence>
            </motion.div>
          )}

          {/* ── PROFILE ── */}
          {activeTab === 'profile' && (
            <motion.div key="profile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 min-h-[500px]">
              <h2 className="text-3xl font-serif text-navy mb-6">Profile Settings</h2>
              <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-100">
                <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center font-black text-navy text-3xl shadow-xl">
                  {(user?.email?.[0] || 'U').toUpperCase()}
                </div>
                <div>
                  <div className="font-bold text-navy text-xl">{user?.email?.split('@')[0] || 'User'}</div>
                  <div className="text-mid-gray">{user?.email}</div>
                </div>
              </div>
              <p className="text-mid-gray text-sm">Profile management with KYC verification, address update, and nominee details would be accessible here in the full version.</p>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* ══════════════════════════════════════
          CLAIM FILING MODAL
      ══════════════════════════════════════ */}
      <AnimatePresence>
        {showClaimModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-[3000] p-4 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">

              {!claimSubmitted ? (
                <>
                  <div className="bg-navy px-8 py-5 flex items-center justify-between">
                    <h3 className="font-serif text-white text-xl flex items-center gap-2">
                      <ClipboardList className="w-5 h-5 text-gold" /> File a Claim
                    </h3>
                    <button onClick={resetClaimModal} className="text-white/60 hover:text-white transition">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="p-8 space-y-4">
                    <div>
                      <label className="text-sm font-bold text-navy mb-1.5 block">Claim Type <span className="text-crimson">*</span></label>
                      <select value={claimForm.type} onChange={e => setClaimForm(f => ({ ...f, type: e.target.value }))}
                        className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-gold bg-white cursor-pointer">
                        {CLAIM_TYPES.map(t => <option key={t}>{t}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="text-sm font-bold text-navy mb-1.5 block">Hospital / Clinic Name <span className="text-crimson">*</span></label>
                      <input value={claimForm.hospital} onChange={e => setClaimForm(f => ({ ...f, hospital: e.target.value }))}
                        className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-gold"
                        placeholder="e.g. Apollo Hospital, Ahmedabad" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-bold text-navy mb-1.5 block">Date of Treatment <span className="text-crimson">*</span></label>
                        <input type="date" value={claimForm.date} max={new Date().toISOString().split('T')[0]}
                          onChange={e => setClaimForm(f => ({ ...f, date: e.target.value }))}
                          className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-gold" />
                      </div>
                      <div>
                        <label className="text-sm font-bold text-navy mb-1.5 block">Claim Amount (₹) <span className="text-crimson">*</span></label>
                        <input type="number" min="1" value={claimForm.amount}
                          onChange={e => setClaimForm(f => ({ ...f, amount: e.target.value }))}
                          className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-gold"
                          placeholder="e.g. 45000" />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-bold text-navy mb-1.5 block">Brief Description <span className="text-xs text-mid-gray font-normal">(optional)</span></label>
                      <textarea value={claimForm.desc} onChange={e => setClaimForm(f => ({ ...f, desc: e.target.value }))}
                        rows={3} className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-gold resize-none"
                        placeholder="Briefly describe the medical condition or procedure..." />
                    </div>

                    <p className="text-xs text-mid-gray bg-off-white p-3 rounded-lg">
                      After submission, upload your original bills and discharge summary in the Document Vault. Our team will contact you within 24–48 hours.
                    </p>

                    <div className="flex gap-3 pt-1">
                      <button onClick={resetClaimModal} className="flex-1 py-3 border-2 border-gray-200 text-navy rounded-xl font-bold hover:border-navy transition">Cancel</button>
                      <button onClick={submitClaim} className="flex-1 py-3 bg-navy text-white rounded-xl font-bold btn-hover shadow-md">Submit Claim</button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="p-10 text-center">
                  <div className="w-20 h-20 bg-teal/10 rounded-full flex items-center justify-center mx-auto mb-5">
                    <CheckCircle className="w-10 h-10 text-teal" />
                  </div>
                  <h3 className="text-2xl font-serif text-navy mb-2">Claim Submitted!</h3>
                  <p className="text-mid-gray mb-2">Your reference number is</p>
                  <p className="font-mono font-black text-navy text-2xl bg-off-white px-6 py-3 rounded-xl inline-block mb-4">{claimRef}</p>
                  <p className="text-sm text-mid-gray mb-6">Our team will review your claim within 24–48 hours.<br />You'll receive updates via SMS and email.</p>
                  <div className="flex gap-3 justify-center">
                    <button onClick={() => { resetClaimModal(); setActiveTab('claims'); }}
                      className="bg-gold text-navy px-8 py-3 rounded-full font-bold btn-hover shadow-lg">
                      View Claims History
                    </button>
                    <button onClick={resetClaimModal} className="border-2 border-gray-200 text-navy px-6 py-3 rounded-full font-bold hover:border-navy transition">Close</button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══════════════════════════════════════
          RENEW TOO EARLY MODAL
      ══════════════════════════════════════ */}
      <AnimatePresence>
        {showRenewModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-[3000] p-4 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-10 text-center">
              <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-5">
                <AlertTriangle className="w-10 h-10 text-amber-500" />
              </div>
              <h3 className="text-2xl font-serif text-navy mb-3">Too Early to Renew</h3>
              <p className="text-mid-gray mb-2">
                Your policy still has <strong className="text-navy">{renewalDays} days</strong> remaining.
              </p>
              <p className="text-mid-gray text-sm mb-6">
                Renewals are only accepted within <strong>30 days before expiry</strong>.
                Please return on or after{' '}
                <strong className="text-navy">
                  {new Date(new Date(displayPolicy.renewalDate) - 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}
                </strong>.
              </p>
              <button onClick={() => setShowRenewModal(false)}
                className="bg-navy text-white px-10 py-3 rounded-full font-bold btn-hover shadow-md">
                Got it
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Dashboard;
