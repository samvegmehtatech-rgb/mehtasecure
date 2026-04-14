import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuoteStore } from '../store/quoteStore';
import { GROUP_COMPANIES, calculateGroupPremium } from '../data/groupPlans';
import {
  Building2, Users, IndianRupee, Check, X, ShieldCheck, TrendingUp,
  BadgePercent, ChevronRight, Star, Hospital
} from 'lucide-react';

const TrueIcon  = () => <Check className="w-5 h-5 text-teal" />;
const FalseIcon = () => <X className="w-5 h-5 text-gray-300" />;

const GroupPlans = () => {
  const navigate = useNavigate();
  const { quoteData } = useQuoteStore();
  const [sortBy, setSortBy] = useState('price');

  const empCount   = quoteData.empCount    || '10-50';
  const coverPerEmp = quoteData.coverPerEmp || '5';
  const inclSpouse   = quoteData.inclSpouse   || false;
  const inclChildren = quoteData.inclChildren || false;
  const inclParents  = quoteData.inclParents  || false;

  const plansWithPremium = useMemo(() =>
    GROUP_COMPANIES.map(plan => ({
      ...plan,
      ...calculateGroupPremium(plan, empCount, Number(coverPerEmp), inclSpouse, inclChildren, inclParents),
    })),
  [quoteData]);

  const sorted = useMemo(() => {
    if (sortBy === 'price')  return [...plansWithPremium].sort((a,b) => a.totalPerEmp - b.totalPerEmp);
    if (sortBy === 'claim')  return [...plansWithPremium].sort((a,b) => b.claimRatio - a.claimRatio);
    if (sortBy === 'rating') return [...plansWithPremium].sort((a,b) => b.rating - a.rating);
    return plansWithPremium;
  }, [plansWithPremium, sortBy]);

  const depLabel = [inclSpouse && 'Spouse', inclChildren && 'Children', inclParents && 'Parents'].filter(Boolean).join(', ') || 'None';

  return (
    <div className="bg-[#F4F6FB] min-h-screen">

      {/* ── INSURANCE TYPE TABS ── */}
      <div className="bg-navy border-b border-white/10 pt-24">
        <div className="max-w-6xl mx-auto px-4 flex gap-2">
          {[
            { to: '/plans',        label: 'Health Insurance'  },
            { to: '/plans/travel', label: 'Travel Insurance'  },
            { to: '/plans/group',  label: 'Corporate / Group', active: true, activeClass: 'bg-gold text-navy border-gold/40' },
          ].map(({ to, label, active, activeClass }) => (
            <button key={to} onClick={() => navigate(to)}
              className={`px-5 py-2.5 rounded-t-xl text-sm font-bold transition-all border-t border-x
                ${active
                  ? `${activeClass} border-white/20`
                  : 'text-gray-400 hover:text-white hover:bg-white/10 border-transparent'}`}>
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ── BANNER ── */}
      <div className="bg-navy text-white">
        <div className="max-w-6xl mx-auto px-4 py-6 pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-gold text-xs font-bold uppercase tracking-widest mb-2">
                <Building2 className="w-3.5 h-3.5" /> Corporate / Group Health Insurance
              </div>
              <h1 className="text-2xl font-serif mb-1">Group Plans for Your Team</h1>
              <div className="flex flex-wrap gap-3 text-xs mt-2">
                <span className="bg-white/10 px-3 py-1.5 rounded-full border border-white/20 flex items-center gap-1.5 font-medium">
                  <Users className="w-3.5 h-3.5 text-gold" /> {empCount} employees
                </span>
                <span className="bg-white/10 px-3 py-1.5 rounded-full border border-white/20 flex items-center gap-1.5 font-medium">
                  <IndianRupee className="w-3.5 h-3.5 text-gold" /> ₹{coverPerEmp} Lakhs / employee
                </span>
                <span className="bg-white/10 px-3 py-1.5 rounded-full border border-white/20 flex items-center gap-1.5 font-medium">
                  Dependents: {depLabel}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex bg-white/10 rounded-full p-1 border border-white/20">
                {[['price','Price'],['claim','Claim Ratio'],['rating','Rating']].map(([v,l]) => (
                  <button key={v} onClick={() => setSortBy(v)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition ${sortBy === v ? 'bg-gold text-navy shadow' : 'text-gray-300 hover:text-white'}`}>{l}</button>
                ))}
              </div>
              <button onClick={() => navigate('/get-quote')} className="text-xs bg-white/10 border border-white/20 text-white font-bold px-4 py-2 rounded-full hover:bg-gold hover:text-navy transition">
                Change Quote
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── PLANS ── */}
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-5">
        {sorted.map((plan, idx) => (
          <motion.div key={plan.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.07 }}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-shadow overflow-hidden">

            <div className="flex flex-col lg:flex-row">

              {/* Left: Company */}
              <div className="lg:w-52 p-6 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-gray-100 bg-gray-50 text-center">
                {plan.badge && (
                  <span className={`text-[10px] font-black px-3 py-0.5 rounded-full mb-3 ${plan.badge.color}`}>{plan.badge.label}</span>
                )}
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-md mb-3 text-white font-black text-lg"
                  style={{ backgroundColor: plan.color }}>{plan.short}</div>
                <div className="font-bold text-navy">{plan.company}</div>
                <div className="text-xs text-mid-gray mt-1">Group Mediclaim</div>
                <div className="flex items-center gap-1 mt-2 justify-center">
                  <TrendingUp className="w-3 h-3 text-teal" />
                  <span className="text-xs font-bold text-teal">{plan.claimRatio}% Claim</span>
                </div>
                <div className="flex items-center gap-1 mt-1 justify-center">
                  <Hospital className="w-3 h-3 text-navy" />
                  <span className="text-xs text-mid-gray">{plan.cashlessHospitals.toLocaleString()}+ Hospitals</span>
                </div>
              </div>

              {/* Center: Plan details */}
              <div className="flex-1 p-6">
                <h3 className="font-serif text-lg text-navy mb-1">{plan.name}</h3>
                <div className="flex items-center gap-2 mb-5">
                  <span className="text-[10px] px-2.5 py-1 bg-gold/10 text-gold rounded-full font-bold flex items-center gap-1">
                    <BadgePercent className="w-3 h-3" /> {plan.discount}% Group Discount Applied
                  </span>
                </div>

                {/* Feature grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs mb-5">
                  {[
                    { label: 'Hospitalisation',   val: plan.features.hospitalization },
                    { label: 'Maternity Cover',    val: plan.features.maternity },
                    { label: 'OPD Benefits',       val: plan.features.opd },
                    { label: 'Dental Cover',       val: plan.features.dental },
                    { label: 'Vision Benefits',    val: plan.features.vision },
                    { label: 'Mental Health',      val: plan.features.mentalHealth },
                    { label: 'Room Rent',          val: plan.features.roomRent, text: true },
                    { label: 'Co-payment',         val: plan.features.coPayment, text: true },
                  ].map(({ label, val, text }) => (
                    <div key={label} className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl border border-gray-100">
                      {text
                        ? <span className={`font-bold text-xs ${val === 'Nil' || val === 'No Limit' ? 'text-teal' : 'text-navy'}`}>{val}</span>
                        : (val ? <TrueIcon /> : <FalseIcon />)
                      }
                      <span className="text-gray-500 leading-tight">{label}</span>
                    </div>
                  ))}
                </div>

                {/* Add-ons */}
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-mid-gray mb-2">Available Add-ons</div>
                  <div className="flex flex-wrap gap-2">
                    {plan.addOns.map(a => (
                      <span key={a} className="text-[10px] px-2.5 py-1 bg-navy/5 text-navy rounded-full font-bold">+ {a}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Price + CTA */}
              <div className="lg:w-52 p-6 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-gray-100 bg-gray-50 text-center">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-mid-gray font-bold mb-1">Per Employee / Year</div>
                  <div className="text-3xl font-mono font-black text-navy">₹{plan.totalPerEmp.toLocaleString()}</div>
                  <div className="text-xs text-mid-gray mt-1">Incl. 18% GST</div>
                  <div className="text-[10px] text-teal font-bold mt-2 bg-teal/10 px-3 py-1.5 rounded-full inline-block">
                    Estimated Total: ₹{Math.round(plan.estimatedTotal / 1000)}K/yr
                  </div>
                  <div className="text-[10px] text-mid-gray mt-1">for ~{plan.numEmployees} employees</div>
                  <div className="flex justify-center mt-2">
                    {Array.from({ length: 5 }, (_, i) => (
                      <span key={i} className={i < Math.round(plan.rating) ? 'text-gold' : 'text-gray-200'}>★</span>
                    ))}
                  </div>
                </div>
                <div className="space-y-2 mt-4">
                  <button
                    onClick={() => navigate(`/checkout/group-${plan.id}`, { state: { plan, quoteData } })}
                    className="w-full bg-gold text-navy py-3 rounded-xl font-bold text-sm btn-hover shadow-md flex items-center justify-center gap-2">
                    Get Quote <ChevronRight className="w-4 h-4" />
                  </button>
                  <button className="w-full border-2 border-navy text-navy py-2.5 rounded-xl font-bold text-xs btn-hover hover:bg-navy hover:text-white transition-colors">
                    Talk to Advisor
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default GroupPlans;
