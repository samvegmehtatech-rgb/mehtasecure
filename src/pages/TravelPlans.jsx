import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuoteStore } from '../store/quoteStore';
import { TRAVEL_COMPANIES, calculateTravelPremium } from '../data/travelPlans';
import {
  Plane, Globe, Clock, Users, Check, X, ShieldCheck, TrendingUp,
  Stethoscope, Luggage, AlertTriangle, Shield, ChevronRight, SlidersHorizontal, ArrowRight
} from 'lucide-react';

const BoolCell = ({ val }) => val
  ? <Check className="w-5 h-5 text-teal mx-auto" />
  : <X className="w-5 h-5 text-gray-300 mx-auto" />;

const TravelPlans = () => {
  const navigate = useNavigate();
  const { quoteData } = useQuoteStore();
  const [sortBy, setSortBy] = useState('price');

  const isDomestic  = quoteData.destination === 'Domestic';
  const destination = quoteData.destination || 'International';
  const duration    = quoteData.tripDuration || '8-15 days';
  const members     = quoteData.travelMembers || 1;

  const plansWithPremium = useMemo(() =>
    TRAVEL_COMPANIES.map(plan => ({
      ...plan,
      ...calculateTravelPremium(plan, quoteData),
    })),
  [quoteData]);

  const sorted = useMemo(() => {
    if (sortBy === 'price')  return [...plansWithPremium].sort((a,b) => a.total - b.total);
    if (sortBy === 'claim')  return [...plansWithPremium].sort((a,b) => b.claimRatio - a.claimRatio);
    if (sortBy === 'rating') return [...plansWithPremium].sort((a,b) => b.rating - a.rating);
    return plansWithPremium;
  }, [plansWithPremium, sortBy]);

  return (
    <div className="bg-[#F4F6FB] min-h-screen">

      {/* ── INSURANCE TYPE TABS ── */}
      <div className="bg-navy border-b border-white/10 pt-24">
        <div className="max-w-6xl mx-auto px-4 flex gap-2">
          {[
            { to: '/plans',        label: 'Health Insurance'  },
            { to: '/plans/travel', label: 'Travel Insurance', active: true, activeClass: 'bg-crimson text-white border-crimson/40' },
            { to: '/plans/group',  label: 'Corporate / Group' },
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
                <Plane className="w-3.5 h-3.5" /> Travel Insurance
              </div>
              <h1 className="text-2xl font-serif mb-1">Plans for Your Trip</h1>
              <div className="flex flex-wrap gap-3 text-xs mt-2">
                <span className="bg-white/10 px-3 py-1.5 rounded-full border border-white/20 flex items-center gap-1.5 font-medium">
                  <Globe className="w-3.5 h-3.5 text-gold" /> {destination}
                </span>
                <span className="bg-white/10 px-3 py-1.5 rounded-full border border-white/20 flex items-center gap-1.5 font-medium">
                  <Clock className="w-3.5 h-3.5 text-gold" /> {duration}
                </span>
                <span className="bg-white/10 px-3 py-1.5 rounded-full border border-white/20 flex items-center gap-1.5 font-medium">
                  <Users className="w-3.5 h-3.5 text-gold" /> {members} Traveller{members > 1 ? 's' : ''}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-[10px] text-gray-400 uppercase tracking-widest">Sort by</div>
              <div className="flex bg-white/10 rounded-full p-1 border border-white/20">
                {[['price','Price'],['claim','Claim Ratio'],['rating','Rating']].map(([v,l]) => (
                  <button key={v} onClick={() => setSortBy(v)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition ${sortBy === v ? 'bg-gold text-navy shadow' : 'text-gray-300 hover:text-white'}`}>{l}</button>
                ))}
              </div>
              <button onClick={() => navigate('/get-quote')}
                className="text-xs bg-white/10 border border-white/20 text-white font-bold px-4 py-2 rounded-full hover:bg-gold hover:text-navy transition">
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

            <div className="flex flex-col md:flex-row">

              {/* Left: Company */}
              <div className="md:w-56 p-6 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-gray-100 bg-gray-50 text-center">
                {plan.badge && (
                  <span className={`text-[10px] font-black px-3 py-0.5 rounded-full mb-3 ${plan.badge.color}`}>{plan.badge.label}</span>
                )}
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-md mb-3 text-white font-black text-lg"
                  style={{ backgroundColor: plan.color }}>{plan.short}</div>
                <div className="font-bold text-navy">{plan.company}</div>
                <div className="text-xs text-mid-gray mt-1">Travel Insurance</div>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className="w-3 h-3 text-teal" />
                  <span className="text-xs font-bold text-teal">{plan.claimRatio}% Claim Ratio</span>
                </div>
              </div>

              {/* Center: Plan name + features */}
              <div className="flex-1 p-6">
                <h3 className="font-serif text-lg text-navy mb-4">{plan.name}</h3>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                  <div className="flex items-start gap-2 p-3 bg-teal/5 border border-teal/20 rounded-xl">
                    <Stethoscope className="w-4 h-4 text-teal flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-navy">Medical Cover</div>
                      <div className="text-mid-gray mt-0.5">
                        {isDomestic ? `₹${plan.medicalCoverINR.toLocaleString()}` : `$${plan.medicalCoverUSD.toLocaleString()}`}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 p-3 bg-off-white border border-gray-100 rounded-xl">
                    <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-navy">Trip Cancellation</div>
                      <div className="text-mid-gray mt-0.5">{plan.tripCancellation ? 'Covered' : 'Not Covered'}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 p-3 bg-off-white border border-gray-100 rounded-xl">
                    <Luggage className="w-4 h-4 text-navy flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-navy">Baggage Loss</div>
                      <div className="text-mid-gray mt-0.5">₹{plan.baggageLoss.toLocaleString()}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 p-3 bg-off-white border border-gray-100 rounded-xl">
                    <Plane className="w-4 h-4 text-navy flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-navy">Flight Delay</div>
                      <div className="text-mid-gray mt-0.5">₹{plan.flightDelay.toLocaleString()}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 p-3 bg-off-white border border-gray-100 rounded-xl">
                    <Shield className="w-4 h-4 text-navy flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-navy">Personal Accident</div>
                      <div className="text-mid-gray mt-0.5">₹{plan.personalAccident.toLocaleString()}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 p-3 bg-off-white border border-gray-100 rounded-xl">
                    <ShieldCheck className="w-4 h-4 text-navy flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-navy">Adventure Sports</div>
                      <div className={`mt-0.5 font-bold ${plan.adventureSports ? 'text-teal' : 'text-mid-gray'}`}>
                        {plan.adventureSports ? 'Covered' : 'Not Covered'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                  {plan.preExistingEmergency && <span className="text-[10px] px-2.5 py-1 bg-teal/10 text-teal rounded-full font-bold">Pre-existing Emergency</span>}
                  {plan.passportLoss         && <span className="text-[10px] px-2.5 py-1 bg-navy/5 text-navy rounded-full font-bold">Passport Loss</span>}
                  {plan.homeBreakIn          && <span className="text-[10px] px-2.5 py-1 bg-navy/5 text-navy rounded-full font-bold">Home Break-In</span>}
                  <span className="text-[10px] px-2.5 py-1 bg-navy/5 text-navy rounded-full font-bold">{plan.cashlessHospitals.toLocaleString()}+ Cashless Hospitals</span>
                </div>
              </div>

              {/* Right: Price + CTA */}
              <div className="md:w-48 p-6 flex flex-col justify-between border-t md:border-t-0 md:border-l border-gray-100 bg-gray-50 text-center">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-mid-gray font-bold mb-1">Total Premium</div>
                  <div className="text-3xl font-mono font-black text-navy">₹{plan.total.toLocaleString()}</div>
                  <div className="text-xs text-mid-gray mt-1">for {members} traveller{members>1?'s':''} · {duration}</div>
                  <div className="text-[10px] text-mid-gray mt-0.5">Incl. 18% GST</div>
                  <div className="flex items-center justify-center mt-2">
                    {'★'.repeat(Math.round(plan.rating)).padEnd(5,'☆').split('').map((s,i) => (
                      <span key={i} className={s === '★' ? 'text-gold text-sm' : 'text-gray-200 text-sm'}>{s}</span>
                    ))}
                  </div>
                </div>
                <div className="space-y-2 mt-4">
                  <button
                    onClick={() => navigate(`/checkout/travel-${plan.id}`, { state: { plan, quoteData } })}
                    className="w-full bg-gold text-navy py-3 rounded-xl font-bold text-sm btn-hover shadow-md hover:shadow-gold/30 flex items-center justify-center gap-2">
                    Buy Now <ChevronRight className="w-4 h-4" />
                  </button>
                  <div className="text-[10px] text-teal font-bold flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> Instant Policy Issuance
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TravelPlans;
