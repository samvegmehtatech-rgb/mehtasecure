import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { supabase } from '../lib/supabase';
import {
  ChevronLeft, FileText, Hospital, AlertTriangle, RefreshCw,
  CheckCircle2, Clock, Banknote, Shield
} from 'lucide-react';

const STATUS_TIMELINE = ['Pending', 'Under Review', 'Approved', 'Settled'];

const statusColors = {
  Pending:       { badge: 'bg-amber-50 text-amber-600 border-amber-200', dot: 'bg-amber-400' },
  'Under Review': { badge: 'bg-blue-50 text-blue-600 border-blue-200',   dot: 'bg-blue-400' },
  Approved:      { badge: 'bg-teal/10 text-teal border-teal/30',         dot: 'bg-teal' },
  Settled:       { badge: 'bg-teal/20 text-teal border-teal/50',         dot: 'bg-teal' },
  Rejected:      { badge: 'bg-crimson/10 text-crimson border-crimson/30', dot: 'bg-crimson' },
};

const ClaimDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [claim, setClaim] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchClaim = async () => {
      setLoading(true);
      try {
        const { data, error: err } = await supabase
          .from('claims')
          .select('*, policies(plan, company, cover)')
          .eq('id', id)
          .single();
        if (err) throw err;
        setClaim(data);
      } catch {
        setError('Claim not found.');
      } finally {
        setLoading(false);
      }
    };
    fetchClaim();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-off-white flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-10 h-10 animate-spin text-gold mx-auto mb-4" />
          <p className="text-mid-gray font-medium">Loading claim details...</p>
        </div>
      </div>
    );
  }

  if (error || !claim) {
    return (
      <div className="min-h-screen bg-off-white flex flex-col items-center justify-center text-center px-4">
        <AlertTriangle className="w-16 h-16 text-crimson mx-auto mb-4 opacity-60" />
        <h1 className="text-2xl font-serif text-navy mb-2">Claim Not Found</h1>
        <p className="text-mid-gray mb-6">{error || 'This claim does not exist.'}</p>
        <button onClick={() => navigate(-1)} className="bg-navy text-white px-8 py-3 rounded-full font-bold btn-hover">Go Back</button>
      </div>
    );
  }

  const sc = statusColors[claim.status] || statusColors['Pending'];
  const currentStep = STATUS_TIMELINE.indexOf(claim.status);

  return (
    <div className="bg-off-white min-h-screen py-10">
      <div className="max-w-3xl mx-auto px-4">
        {/* Back */}
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-mid-gray hover:text-navy transition mb-6 text-sm font-medium">
          <ChevronLeft className="w-4 h-4" /> Back
        </button>

        {/* Claim Header Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="bg-navy rounded-3xl p-8 mb-6 relative overflow-hidden shadow-2xl">
          <div className="gradient-orb w-48 h-48 bg-gold/10 -top-12 right-0 absolute" />
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Claim Reference</p>
                <h1 className="font-mono text-2xl font-black text-white">{claim.id}</h1>
              </div>
              <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider border ${sc.badge}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
                {claim.status}
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-5 pt-5 border-t border-white/10">
              {[
                { label: 'Claim Type', val: claim.claim_type, icon: <FileText className="w-3.5 h-3.5 text-gold" /> },
                { label: 'Hospital', val: claim.hospital_name, icon: <Hospital className="w-3.5 h-3.5 text-gold" /> },
                { label: 'Amount', val: `₹${(claim.amount || 0).toLocaleString()}`, icon: <Banknote className="w-3.5 h-3.5 text-gold" /> },
              ].map((item, i) => (
                <div key={i}>
                  <div className="text-[9px] text-white/40 uppercase tracking-widest mb-1 flex items-center gap-1">{item.icon}{item.label}</div>
                  <div className="font-bold text-white text-sm">{item.val}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Status Timeline */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
          <h2 className="text-lg font-serif text-navy font-bold mb-6 flex items-center gap-2">
            <Clock className="w-5 h-5 text-gold" /> Claim Status Timeline
          </h2>
          <div className="flex items-start gap-0">
            {STATUS_TIMELINE.map((step, i) => {
              const isDone = i <= currentStep && claim.status !== 'Rejected';
              const isCurrent = i === currentStep && claim.status !== 'Rejected';
              return (
                <div key={step} className="flex-1 flex flex-col items-center">
                  <div className="flex items-center w-full">
                    {i > 0 && <div className={`flex-1 h-0.5 ${isDone ? 'bg-teal' : 'bg-gray-200'}`} />}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                      isDone ? (isCurrent ? 'bg-gold shadow-lg shadow-gold/30' : 'bg-teal') : 'bg-gray-100'
                    }`}>
                      {isDone && !isCurrent ? (
                        <CheckCircle2 className="w-4 h-4 text-white" />
                      ) : (
                        <span className={`text-xs font-black ${isDone ? 'text-navy' : 'text-mid-gray'}`}>{i + 1}</span>
                      )}
                    </div>
                    {i < STATUS_TIMELINE.length - 1 && <div className={`flex-1 h-0.5 ${i < currentStep && claim.status !== 'Rejected' ? 'bg-teal' : 'bg-gray-200'}`} />}
                  </div>
                  <p className={`text-xs font-bold mt-2 text-center ${isDone ? (isCurrent ? 'text-gold' : 'text-teal') : 'text-mid-gray'}`}>{step}</p>
                </div>
              );
            })}
          </div>
          {claim.status === 'Rejected' && (
            <div className="mt-4 bg-crimson/5 border border-crimson/20 rounded-xl p-3 text-sm text-crimson font-medium">
              This claim has been rejected. Please contact support for more information.
            </div>
          )}
        </motion.div>

        {/* Description */}
        {claim.description && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
            <h2 className="text-lg font-serif text-navy font-bold mb-3">Description</h2>
            <p className="text-mid-gray leading-relaxed text-sm">{claim.description}</p>
          </motion.div>
        )}

        {/* Related Policy */}
        {claim.policies && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-serif text-navy font-bold flex items-center gap-2">
                <Shield className="w-5 h-5 text-gold" /> Related Policy
              </h2>
            </div>
            <div
              onClick={() => navigate(`/policy/${claim.policy_id}`)}
              className="p-6 flex items-center justify-between hover:bg-gold/5 cursor-pointer transition-colors group"
            >
              <div>
                <p className="font-bold text-navy group-hover:text-gold transition-colors">{claim.policies.plan}</p>
                <p className="text-sm text-mid-gray mt-0.5">{claim.policies.company} • {claim.policies.cover}</p>
              </div>
              <ChevronLeft className="w-5 h-5 text-mid-gray rotate-180 group-hover:text-gold transition-colors" />
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ClaimDetail;
