import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { supabase } from '../lib/supabase';
import {
  ChevronLeft, Shield, Calendar, User, Phone, FileText, ClipboardList,
  Download, RefreshCw, AlertTriangle, CheckCircle, Clock, XCircle
} from 'lucide-react';

const statusColors = {
  Active:    { bg: 'bg-teal/10',    text: 'text-teal',    dot: 'bg-teal' },
  Expired:   { bg: 'bg-gray-100',   text: 'text-mid-gray', dot: 'bg-mid-gray' },
  Lapsed:    { bg: 'bg-crimson/10', text: 'text-crimson', dot: 'bg-crimson' },
  Cancelled: { bg: 'bg-crimson/10', text: 'text-crimson', dot: 'bg-crimson' },
};

const claimStatusColor = {
  Pending:      'bg-amber-50 text-amber-600',
  'Under Review': 'bg-blue-50 text-blue-600',
  Approved:     'bg-teal/10 text-teal',
  Settled:      'bg-teal/20 text-teal',
  Rejected:     'bg-crimson/10 text-crimson',
};

const PolicyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [policy, setPolicy] = useState(null);
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const { data: pol, error: polErr } = await supabase
          .from('policies')
          .select('*')
          .eq('id', id)
          .single();
        if (polErr) throw polErr;
        setPolicy(pol);

        const { data: cls } = await supabase
          .from('claims')
          .select('*')
          .eq('policy_id', id)
          .order('created_at', { ascending: false });
        setClaims(cls || []);
      } catch (err) {
        setError('Policy not found.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleDownload = () => {
    if (!policy) return;
    const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Policy – ${policy.id}</title>
<style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',Arial,sans-serif;background:#f4f6fb;color:#1a1a2e}
.page{max-width:794px;margin:0 auto;background:#fff;min-height:900px;padding-bottom:40px;box-shadow:0 4px 32px rgba(0,0,0,.1)}
.header{background:linear-gradient(135deg,#1a1a2e 0%,#16213e 100%);color:#fff;padding:36px 48px;display:flex;align-items:center;justify-content:space-between}
.logo{font-size:24px;font-weight:800;color:#e8a020}.header-right{text-align:right;font-size:12px;color:#aaa}
.content{padding:36px 48px}.grid2{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:28px}
.field{background:#f8f9fb;border-radius:10px;padding:14px 16px;border-left:3px solid #e8a020}
.field-label{font-size:10px;color:#888;text-transform:uppercase;letter-spacing:1px;font-weight:600;margin-bottom:4px}
.field-value{font-size:15px;color:#1a1a2e;font-weight:700}
.footer{margin-top:36px;padding:20px 48px;background:#f8f9fb;border-top:1px solid #e0e0e0;font-size:11px;color:#888;line-height:1.8}
@media print{body{background:#fff}.page{box-shadow:none;margin:0}}</style></head><body>
<div class="page"><div class="header"><div><div class="logo">&#128737; MehtaSecure</div>
<div style="color:#aaa;font-size:12px;margin-top:4px">Health Insurance Policy Document</div></div>
<div class="header-right"><div>Issued: ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}</div></div></div>
<div class="content"><div class="grid2">
<div class="field"><div class="field-label">Policy Number</div><div class="field-value">${policy.id}</div></div>
<div class="field"><div class="field-label">Status</div><div class="field-value">${policy.status}</div></div>
<div class="field"><div class="field-label">Plan</div><div class="field-value">${policy.plan}</div></div>
<div class="field"><div class="field-label">Company</div><div class="field-value">${policy.company}</div></div>
<div class="field"><div class="field-label">Sum Insured</div><div class="field-value">${policy.cover}</div></div>
<div class="field"><div class="field-label">Premium</div><div class="field-value">${policy.premium}</div></div>
<div class="field"><div class="field-label">Start Date</div><div class="field-value">${policy.start_date || ''}</div></div>
<div class="field"><div class="field-label">Renewal Date</div><div class="field-value">${policy.renewal_date || ''}</div></div></div></div>
<div class="footer"><p>MehtaSecure Insurance Broking Pvt Ltd, Ahmedabad – 380001 | support@mehtasecure.com</p></div>
</div><script>window.onload=function(){window.print();}<\/script></body></html>`;
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MehtaSecure_Policy_${policy.id}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-off-white flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-10 h-10 animate-spin text-gold mx-auto mb-4" />
          <p className="text-mid-gray font-medium">Loading policy details...</p>
        </div>
      </div>
    );
  }

  if (error || !policy) {
    return (
      <div className="min-h-screen bg-off-white flex flex-col items-center justify-center text-center px-4">
        <AlertTriangle className="w-16 h-16 text-crimson mx-auto mb-4 opacity-60" />
        <h1 className="text-2xl font-serif text-navy mb-2">Policy Not Found</h1>
        <p className="text-mid-gray mb-6">{error || 'We could not find this policy.'}</p>
        <button onClick={() => navigate(-1)} className="bg-navy text-white px-8 py-3 rounded-full font-bold btn-hover">
          Go Back
        </button>
      </div>
    );
  }

  const sc = statusColors[policy.status] || statusColors.Active;

  return (
    <div className="bg-off-white min-h-screen py-10">
      <div className="max-w-4xl mx-auto px-4">
        {/* Back */}
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-mid-gray hover:text-navy transition mb-6 text-sm font-medium">
          <ChevronLeft className="w-4 h-4" /> Back
        </button>

        {/* Policy Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="bg-navy rounded-3xl p-8 mb-6 relative overflow-hidden shadow-2xl">
          <div className="gradient-orb w-64 h-64 bg-gold/10 -top-16 right-0 absolute" />
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Shield className="w-5 h-5 text-gold" />
                  <span className="font-serif text-gold text-lg font-black">MehtaSecure</span>
                </div>
                <p className="text-gray-400 text-xs uppercase tracking-widest">Health Insurance Policy</p>
              </div>
              <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider ${sc.bg} ${sc.text}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${sc.dot} ${policy.status === 'Active' ? 'animate-pulse' : ''}`} />
                {policy.status}
              </span>
            </div>

            <div className="font-mono text-xl font-bold text-white/90 tracking-widest mb-6">
              {policy.id.match(/.{1,4}/g)?.join(' · ')}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Plan', val: policy.plan },
                { label: 'Company', val: policy.company },
                { label: 'Sum Insured', val: policy.cover },
                { label: 'Premium', val: policy.premium },
              ].map((item, i) => (
                <div key={i}>
                  <div className="text-[9px] text-white/40 uppercase tracking-widest mb-1">{item.label}</div>
                  <div className="font-bold text-white text-sm">{item.val}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 mt-5 pt-5 border-t border-white/10">
              <div>
                <div className="text-[9px] text-white/40 uppercase tracking-widest mb-1">Start Date</div>
                <div className="font-bold text-white text-sm flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-gold" /> {policy.start_date || '—'}
                </div>
              </div>
              <div>
                <div className="text-[9px] text-white/40 uppercase tracking-widest mb-1">Renewal Date</div>
                <div className="font-bold text-white text-sm flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-gold" /> {policy.renewal_date || '—'}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Nominee Section */}
        {(policy.nominee_name) && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
            <h2 className="text-lg font-serif text-navy font-bold mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-gold" /> Nominee Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { label: 'Full Name', val: policy.nominee_name },
                { label: 'Relationship', val: policy.nominee_relation },
                { label: 'Phone', val: policy.nominee_phone || '—' },
              ].map((item, i) => (
                <div key={i} className="bg-off-white rounded-xl p-4">
                  <p className="text-xs font-bold text-mid-gray uppercase tracking-widest mb-1">{item.label}</p>
                  <p className="text-navy font-bold">{item.val}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Claims Section */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-serif text-navy font-bold flex items-center gap-2">
              <FileText className="w-5 h-5 text-gold" /> Claims ({claims.length})
            </h2>
          </div>
          {claims.length === 0 ? (
            <div className="py-12 text-center text-mid-gray">
              <FileText className="w-12 h-12 mx-auto mb-3 opacity-25" />
              <p className="font-medium">No claims filed for this policy.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-off-white text-mid-gray text-xs uppercase tracking-widest">
                    <th className="p-4 text-left">Claim ID</th>
                    <th className="p-4 text-left">Type</th>
                    <th className="p-4 text-left">Hospital</th>
                    <th className="p-4 text-left">Amount</th>
                    <th className="p-4 text-left">Status</th>
                    <th className="p-4 text-left">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {claims.map((claim, i) => (
                    <tr
                      key={i}
                      onClick={() => navigate(`/claim/${claim.id}`)}
                      className="border-t border-gray-50 hover:bg-gold/5 cursor-pointer transition-colors"
                    >
                      <td className="p-4 font-mono font-bold text-navy text-xs">{claim.id}</td>
                      <td className="p-4 font-medium">{claim.claim_type}</td>
                      <td className="p-4 text-mid-gray">{claim.hospital_name}</td>
                      <td className="p-4 font-bold text-navy">₹{(claim.amount || 0).toLocaleString()}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${claimStatusColor[claim.status] || 'bg-gray-100 text-mid-gray'}`}>
                          {claim.status}
                        </span>
                      </td>
                      <td className="p-4 text-mid-gray text-xs">
                        {new Date(claim.created_at).toLocaleDateString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>

        {/* Action Buttons */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-3">
          <button onClick={handleDownload}
            className="bg-navy text-white px-6 py-3 rounded-full font-bold btn-hover shadow-md flex items-center gap-2 text-sm">
            <Download className="w-4 h-4" /> Download Policy
          </button>
          <button onClick={() => navigate('/dashboard?tab=claims')}
            className="border-2 border-navy text-navy px-6 py-3 rounded-full font-bold btn-hover flex items-center gap-2 text-sm">
            <ClipboardList className="w-4 h-4" /> File a Claim
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default PolicyDetail;
