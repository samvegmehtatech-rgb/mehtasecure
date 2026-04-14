import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuoteStore } from '../store/quoteStore';
import { useComparisonStore } from '../store/comparisonStore';
import { calculatePremium } from '../lib/calculator';
import PlanCard from '../components/ui/PlanCard';
import PlanSkeleton from '../components/ui/PlanSkeleton';
import { COMPANIES } from '../data/companies';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X, User, Users, ShieldCheck, TrendingUp, ArrowRight } from 'lucide-react';

const Plans = () => {
  const navigate = useNavigate();
  const { quoteData } = useQuoteStore();
  const { compareList, clearCompare } = useComparisonStore();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('price_asc');
  const [payFreq, setPayFreq] = useState('monthly'); // 'monthly' | 'annual'

  // NEW FILTER STATES
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [companyType, setCompanyType] = useState('all'); // 'all' | 'Private' | 'Govt/PSU'
  const [selectedInsurers, setSelectedInsurers] = useState([]);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => {
      const computed = calculatePremium(quoteData);
      setPlans(computed);
      setLoading(false);
    }, 1200);
    return () => clearTimeout(t);
  }, [quoteData]);

  const filteredPlans = useMemo(() => {
    return plans.filter(plan => {
      // Feature Filter (Simulated logic based on plan attributes)
      if (selectedFeatures.length > 0) {
        const pFeatures = [];
        // Simulated feature assignment logic
        if (plan.premium.totalAnnual < 15000) pFeatures.push('No Room Rent Cap');
        if (plan.claimRatio > 95) pFeatures.push('Unlimited Restore');
        if (plan.companyName.includes('HDFC') || plan.companyName.includes('Star') || plan.companyName.includes('Care')) pFeatures.push('Maternity Cover');
        if (plan.companyName.includes('Niva') || plan.companyName.includes('ICICI') || plan.companyName.includes('Bajaj')) pFeatures.push('OPD Benefits');
        
        if (!selectedFeatures.every(f => pFeatures.includes(f))) return false;
      }

      // Company Type Filter
      if (companyType !== 'all') {
        const isGovt = plan.companyName.includes('United') || plan.companyName.includes('New India') || plan.companyName.includes('National') || plan.companyName.includes('Oriental') || plan.companyName.includes('Agriculture');
        const type = isGovt ? 'Govt/PSU' : 'Private';
        if (type !== companyType) return false;
      }

      // Insurer Filter
      if (selectedInsurers.length > 0) {
        if (!selectedInsurers.includes(plan.companyName)) return false;
      }

      return true;
    });
  }, [plans, selectedFeatures, companyType, selectedInsurers]);

  const sortedPlans = useMemo(() => {
    return [...filteredPlans].sort((a, b) => {
      if (sortBy === 'price_asc') return a.premium.totalAnnual - b.premium.totalAnnual;
      if (sortBy === 'price_desc') return b.premium.totalAnnual - a.premium.totalAnnual;
      if (sortBy === 'claim') return b.claimRatio - a.claimRatio;
      return 0;
    });
  }, [filteredPlans, sortBy]);

  const toggleFeature = (feature) => {
    setSelectedFeatures(prev => 
      prev.includes(feature) ? prev.filter(f => f !== feature) : [...prev, feature]
    );
  };

  const toggleInsurer = (name) => {
    setSelectedInsurers(prev => 
      prev.includes(name) ? prev.filter(n => n !== name) : [...prev, name]
    );
  };

  const resetFilters = () => {
    setSelectedFeatures([]);
    setCompanyType('all');
    setSelectedInsurers([]);
  };

  const cheapestPlan = sortedPlans[0] || plans[0];
  const coverLabel = quoteData.coverType === 'Family Floater' ? `Family of ${quoteData.members}` : 'Individual';

  return (
    <div className="bg-off-white min-h-screen pb-8">

      {/* ─── INSURANCE TYPE TABS ─── */}
      <div className="bg-navy border-b border-white/10 pt-24">
        <div className="max-w-7xl mx-auto px-4 pt-4 flex gap-2">
          {[
            { to: '/plans',        label: 'Health Insurance',   activeClass: 'bg-white text-navy' },
            { to: '/plans/travel', label: 'Travel Insurance',   activeClass: 'bg-crimson text-white' },
            { to: '/plans/group',  label: 'Corporate / Group',  activeClass: 'bg-gold text-navy' },
          ].map(({ to, label, activeClass }) => (
            <button key={to} onClick={() => navigate(to)}
              className={`px-5 py-2.5 rounded-t-xl text-sm font-bold transition-all border-t border-x border-transparent
                ${to === '/plans'
                  ? `${activeClass} border-white/20`
                  : 'text-gray-400 hover:text-white hover:bg-white/10'}`}>
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ─── PERSONALIZED CONTEXT BANNER ─── */}
      <div className="bg-navy text-white mb-6">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm border border-white/20">
              {quoteData.members > 1 ? <Users className="w-4 h-4 text-gold"/> : <User className="w-4 h-4 text-gold"/>}
              <span className="font-bold">{coverLabel}</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm border border-white/20">
              <ShieldCheck className="w-4 h-4 text-gold"/>
              <span className="font-bold">₹{quoteData.sumInsuredLakhs} Lakhs Cover</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm border border-white/20">
              <TrendingUp className="w-4 h-4 text-gold"/>
              <span className="font-bold">Age {quoteData.age}</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {/* Annual / Monthly Toggle */}
            <div className="flex bg-white/10 rounded-full p-1 border border-white/20">
              <button onClick={() => setPayFreq('monthly')} className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${payFreq === 'monthly' ? 'bg-gold text-navy shadow' : 'text-gray-300 hover:text-white'}`}>Monthly</button>
              <button onClick={() => setPayFreq('annual')} className={`px-4 py-1.5 rounded-full text-xs font-bold transition flex items-center gap-1 ${payFreq === 'annual' ? 'bg-gold text-navy shadow' : 'text-gray-300 hover:text-white'}`}>Annual <span className="bg-teal text-white px-1.5 rounded-full text-[9px]">Save 15%</span></button>
            </div>
            {!loading && cheapestPlan && (
              <div className="text-right">
                <div className="text-xs text-gray-400 uppercase tracking-widest">Starts from</div>
                {payFreq === 'annual'
                  ? <div className="text-2xl font-mono font-black text-gold">₹{cheapestPlan.premium.totalAnnual}<span className="text-sm font-sans font-normal text-gray-300">/yr</span></div>
                  : <div className="text-2xl font-mono font-black text-gold">₹{cheapestPlan.premium.totalMonthly}<span className="text-sm font-sans font-normal text-gray-300">/mo</span></div>
                }
              </div>
            )}
            <button onClick={() => navigate('/get-quote')} className="text-xs bg-gold text-navy font-bold px-4 py-2 rounded-full hover:scale-105 transition flex items-center gap-1">
              Change <ArrowRight className="w-3 h-3"/>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-8 items-start relative">

        {/* MOBILE FILTER TRIGGER */}
        <div className="lg:hidden w-full flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-4">
           <div className="font-bold text-navy">{loading ? 'Loading...' : `${sortedPlans.length} Plans Found`}</div>
           <button onClick={() => setMobileFilterOpen(true)} className="flex items-center text-sm font-bold text-gold bg-gold/10 px-4 py-2 rounded-full">
              <SlidersHorizontal className="w-4 h-4 mr-2" /> Filters
           </button>
        </div>

        {/* SIDEBAR FILTER */}
        <div className={`fixed inset-0 z-[2000] lg:static lg:block lg:w-72 flex-shrink-0 ${mobileFilterOpen ? 'block' : 'hidden'}`}>
           <div className="absolute inset-0 bg-navy/60 lg:hidden" onClick={() => setMobileFilterOpen(false)}></div>
           <div className="relative h-full lg:h-[calc(100vh-120px)] w-[85%] max-w-sm lg:w-full bg-white lg:bg-white lg:rounded-2xl lg:border lg:border-gray-200 shadow-2xl lg:shadow-sm p-0 overflow-y-auto no-scrollbar flex flex-col lg:sticky lg:top-24">
              <div className="flex justify-between items-center p-6 border-b border-gray-100">
                 <h3 className="font-bold text-navy font-serif text-xl">Filters</h3>
                 <button onClick={() => setMobileFilterOpen(false)} className="lg:hidden"><X /></button>
                 <button onClick={resetFilters} className="text-sm text-mid-gray hover:text-navy underline font-medium">Reset</button>
              </div>
              <div className="p-6 space-y-8">
                <div>
                   <h4 className="text-xs font-bold mb-3 uppercase tracking-widest text-mid-gray">Key Features</h4>
                   <ul className="space-y-3">
                      {['No Room Rent Cap', 'Unlimited Restore', 'Maternity Cover', 'OPD Benefits'].map(f => (
                        <li key={f}><label className="flex items-center space-x-3 text-sm cursor-pointer group">
                            <input 
                              type="checkbox" 
                              checked={selectedFeatures.includes(f)}
                              onChange={() => toggleFeature(f)}
                              className="form-checkbox text-gold w-4 h-4 rounded border-gray-300 focus:ring-gold cursor-pointer" 
                            />
                            <span className={`font-medium transition ${selectedFeatures.includes(f) ? 'text-gold' : 'text-navy group-hover:text-gold'}`}>{f}</span>
                        </label></li>
                      ))}
                   </ul>
                </div>
                <div>
                   <h4 className="text-xs font-bold mb-3 uppercase tracking-widest text-mid-gray">Company Type</h4>
                   <div className="flex bg-off-white rounded-lg p-1">
                      <button 
                        onClick={() => setCompanyType('Private')}
                        className={`flex-1 py-1.5 text-xs font-bold rounded transition ${companyType === 'Private' ? 'bg-white text-navy shadow-sm' : 'text-mid-gray hover:text-navy'}`}
                      >
                        Private
                      </button>
                      <button 
                        onClick={() => setCompanyType('Govt/PSU')}
                        className={`flex-1 py-1.5 text-xs font-bold rounded transition ${companyType === 'Govt/PSU' ? 'bg-white text-navy shadow-sm' : 'text-mid-gray hover:text-navy'}`}
                      >
                        Govt/PSU
                      </button>
                   </div>
                </div>
                <div>
                   <h4 className="text-xs font-bold mb-3 uppercase tracking-widest text-mid-gray">Insurers ({COMPANIES.length})</h4>
                   <ul className="max-h-64 overflow-y-auto pr-2 space-y-3 no-scrollbar border border-gray-100 rounded-lg p-3 bg-off-white">
                      {COMPANIES.map(c => (
                        <li key={c.id}><label className="flex items-center space-x-3 text-sm cursor-pointer group">
                            <input 
                              type="checkbox" 
                              checked={selectedInsurers.includes(c.name)}
                              onChange={() => toggleInsurer(c.name)}
                              className="form-checkbox text-gold w-4 h-4 rounded border-gray-300 cursor-pointer" 
                            />
                            <span className={`font-medium truncate flex-grow transition ${selectedInsurers.includes(c.name) ? 'text-gold' : 'text-navy group-hover:text-gold'}`}>{c.name}</span>
                        </label></li>
                      ))}
                   </ul>
                </div>
              </div>
           </div>
        </div>

        {/* MAIN RESULTS */}
        <div className="flex-grow space-y-4">
           <div className="hidden lg:flex bg-white p-4 rounded-xl border border-gray-200 justify-between items-center shadow-sm">
              <div className="text-sm font-medium">
                {loading ? (
                  <span className="text-mid-gray">Searching best plans...</span>
                ) : (
                  <>Showing <span className="font-bold text-navy">{sortedPlans.length}</span> deals for <span className="font-bold">{coverLabel} • ₹{quoteData.sumInsuredLakhs}L Cover • Age {quoteData.age}</span></>
                )}
              </div>
              <div className="flex items-center space-x-2">
                 <span className="text-xs text-mid-gray uppercase tracking-wider font-bold">Sort by</span>
                 <select
                   value={sortBy}
                   onChange={e => setSortBy(e.target.value)}
                   className="border border-gray-200 rounded-lg p-2 text-sm font-bold text-navy focus:outline-none focus:border-gold bg-off-white cursor-pointer"
                 >
                   <option value="price_asc">Premium (Low to High)</option>
                   <option value="price_desc">Premium (High to Low)</option>
                   <option value="claim">Claim Ratio (High to Low)</option>
                 </select>
              </div>
           </div>

           <div className="space-y-6">
             {loading
               ? Array(5).fill(0).map((_, i) => <PlanSkeleton key={i} />)
               : sortedPlans.length > 0 
                  ? sortedPlans.map(p => <PlanCard key={p.companyId} plan={p} variant="list" payFreq={payFreq} />)
                  : (
                    <div className="bg-white rounded-2xl p-20 text-center border-2 border-dashed border-gray-100">
                      <ShieldCheck className="w-16 h-16 text-gray-200 mx-auto mb-4"/>
                      <h3 className="text-xl font-serif text-navy mb-2">No matching plans found</h3>
                      <p className="text-mid-gray mb-6 text-sm">Try resetting filters or broadening your search criteria.</p>
                      <button onClick={resetFilters} className="bg-gold text-navy px-8 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition">Clear All Filters</button>
                    </div>
                  )
             }
           </div>
        </div>
      </div>

      {/* COMPARE BAR BOTTOM */}
      <AnimatePresence>
        {compareList.length > 0 && (
           <motion.div
             initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }} transition={{ type: 'spring', stiffness: 300, damping: 30 }}
             className="fixed bottom-0 left-0 w-full bg-navy text-white p-4 shadow-2xl z-50 border-t-4 border-gold"
           >
              <div className="max-w-7xl mx-auto flex items-center justify-between">
                 <div className="flex items-center space-x-4">
                    <div className="font-bold font-serif md:text-xl">Compare ({compareList.length}/4)</div>
                    <div className="hidden sm:flex space-x-2">
                      {compareList.map(c => (
                        <div key={c.companyId} className="bg-white/10 px-3 py-1.5 rounded-lg flex items-center text-sm font-medium border border-white/20">
                          {c.short} <button onClick={() => {}} className="ml-2 text-gold hover:text-white"><X className="w-3 h-3"/></button>
                        </div>
                      ))}
                    </div>
                 </div>
                 <div className="flex space-x-4 items-center">
                    <button onClick={clearCompare} className="text-gray-400 text-sm hover:text-white hidden sm:block font-medium">Clear All</button>
                    <button
                      onClick={() => navigate('/compare')}
                      disabled={compareList.length < 2}
                      className={`px-6 py-3 rounded-full font-bold transition-all shadow-md ${compareList.length < 2 ? 'bg-navy-light text-gray-400 cursor-not-allowed' : 'bg-gold text-navy shadow-gold/30 hover:scale-105'}`}
                    >
                      {compareList.length < 2 ? `Select ${2 - compareList.length} more` : 'Compare Now →'}
                    </button>
                 </div>
              </div>
           </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default Plans;
