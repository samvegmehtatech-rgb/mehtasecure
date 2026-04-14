import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Check, Shield, TrendingUp, ArrowRight } from 'lucide-react';
import { useComparisonStore } from '../../store/comparisonStore';
import CompanyLogo from './CompanyLogo';

const TiltCard = ({ children, className }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-100, 100], [8, -8]), { stiffness: 400, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-8, 8]), { stiffness: 400, damping: 30 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const PlanCard = ({ plan, variant = 'list', payFreq = 'monthly' }) => {
  const navigate = useNavigate();
  const { compareList, toggleCompare } = useComparisonStore();
  const isCompared = compareList.some(p => p.companyId === plan.companyId);

  // Go to product detail first so user can review before buying
  const handleViewDetails = () => navigate(`/product/${plan.companyId}`);

  if (variant === 'featured') {
    return (
      <motion.div whileHover={{ y: -8 }} className={`bg-white dark:bg-[#1C2333] rounded-2xl border ${plan.isPopular ? 'border-gold shadow-lg shadow-gold/20 scale-105 z-10' : 'border-gray-200 dark:border-[#30363d]'} relative transition-shadow hover:shadow-xl dark:hover:shadow-black/30`}>
        {plan.isPopular && <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gold text-navy font-bold text-xs uppercase px-4 py-1 rounded-full whitespace-nowrap">Most Popular</div>}
        <div className="p-6 border-b border-gray-100 dark:border-[#30363d] flex items-center">
           <CompanyLogo company={plan} size="md" />
           <div className="ml-4">
             <h4 className="font-bold text-lg text-navy dark:text-[#E6EDF3] leading-tight">{plan.companyName}</h4>
             <p className="text-sm text-mid-gray dark:text-gray-400">{plan.name}</p>
           </div>
        </div>
        <div className="p-6 space-y-4 flex-grow">
          <div className="flex items-start"><Check className="text-teal mt-0.5 mr-2 w-4 h-4 shrink-0"/> <span className="text-sm dark:text-gray-300">Claim Ratio: <span className="font-bold">{plan.claimRatio}%</span></span></div>
          <div className="flex items-start"><Check className="text-teal mt-0.5 mr-2 w-4 h-4 shrink-0"/> <span className="text-sm dark:text-gray-300">Restore Benefit: {plan.restore ? 'Unlimited' : 'None'}</span></div>
          <div className="flex items-start"><Check className="text-teal mt-0.5 mr-2 w-4 h-4 shrink-0"/> <span className="text-sm dark:text-gray-300">Room Rent: {plan.roomRent}</span></div>
        </div>
        <div className="p-6 bg-off-white dark:bg-[#161B22] rounded-b-2xl flex flex-col justify-between items-center text-center">
           <div className="mb-4">
             <p className="text-xs text-mid-gray dark:text-gray-400 mb-1">Starting from</p>
             <p className="text-3xl font-bold text-navy dark:text-[#E6EDF3] mono">₹{Math.round(plan.baseRate * 5 / 12)}<span className="text-sm font-normal text-mid-gray dark:text-gray-400">/mo</span></p>
           </div>
           <button onClick={() => navigate('/get-quote')} className={`w-full py-3 rounded-full font-bold btn-hover ${plan.isPopular ? 'bg-navy dark:bg-gold dark:text-navy text-white shadow-lg' : 'border-2 border-navy dark:border-gold text-navy dark:text-gold'}`}>Get Quote</button>
        </div>
      </motion.div>
    );
  }

  // Simple sparkline path generator (fake 3-year trend)
  const claimTrend = [plan.claimRatio - 2.5, plan.claimRatio - 1.2, plan.claimRatio];
  const max = Math.max(...claimTrend);
  const min = Math.min(...claimTrend) - 1;
  const h = 24;
  const w = 60;
  const pts = claimTrend.map((v, i) => `${(i / 2) * w},${h - ((v - min) / (max - min + 1)) * h}`).join(' ');

  // List view (used in /plans)
  return (
    <TiltCard className="w-full">
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ type: 'spring', stiffness: 300 }}
        className="bg-white rounded-2xl border border-gray-200/80 p-6 flex flex-col sm:flex-row items-center sm:items-stretch gap-6 hover:shadow-2xl hover:shadow-navy/10 transition-shadow relative overflow-hidden group"
      >
        {/* Subtle gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

        <div className="flex-shrink-0 flex flex-col items-center justify-center sm:w-1/4 pb-4 sm:pb-0 sm:border-r border-gray-100 relative z-10">
          {plan.badge && (
            <div className={`text-[10px] font-black px-2 py-0.5 rounded-full mb-2 ${plan.badge.color}`}>{plan.badge.label}</div>
          )}
          <CompanyLogo company={plan} size="lg" />
          <div className="font-bold text-center text-navy mt-3">{plan.companyName}</div>
          <div className="text-[10px] uppercase font-bold tracking-wider text-mid-gray bg-off-white px-2 py-1 rounded mt-1">{plan.type}</div>
        </div>

        <div className="flex-grow space-y-3 relative z-10">
          <div className="flex items-start justify-between">
            <h3 className="font-serif text-xl pr-4">{plan.name}</h3>
            {plan.premium?.recommended && <Shield className="w-6 h-6 text-gold flex-shrink-0 drop-shadow-[0_0_6px_rgba(232,160,32,0.8)]" title="Recommended" />}
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-bold">
            <span className="bg-teal/10 text-teal px-3 py-1 rounded-full flex items-center">
              <TrendingUp className="w-3 h-3 mr-1"/> {plan.claimRatio}%
              <svg width={60} height={24} className="ml-2" viewBox={`0 0 ${60} ${24}`}>
                <polyline points={pts} fill="none" stroke="#0F8B6C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx={(60)} cy={24 - ((plan.claimRatio - min) / (max - min + 1)) * 24} r={3} fill="#0F8B6C"/>
              </svg>
            </span>
            {plan.restore && <span className="bg-gold/10 text-gold-light px-3 py-1 rounded-full">Unlimited Restore</span>}
            {plan.roomRent === 'No Limit' && <span className="bg-navy/5 text-navy px-3 py-1 rounded-full border border-navy/10">No Rent Cap</span>}
          </div>
          <ul className="text-sm text-mid-gray grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
             <li className="flex items-start"><Check className="text-teal w-4 h-4 mr-1 shrink-0"/> {plan.preExistingWait} yrs waiting period</li>
             <li className="flex items-start"><Check className="text-teal w-4 h-4 mr-1 shrink-0"/> {plan.hospitals.toLocaleString()} Network Hospitals</li>
             <li className="flex items-start"><Check className="text-teal w-4 h-4 mr-1 shrink-0"/> NCB: {plan.ncb}</li>
          </ul>
        </div>

        <div className="flex flex-col flex-shrink-0 sm:w-1/4 justify-between border-t sm:border-t-0 p-4 sm:p-0 bg-off-white sm:bg-transparent rounded sm:rounded-none w-full sm:w-auto relative z-10">
          <div className="text-center sm:text-right mb-4">
            {payFreq === 'annual' ? (
              <>
                <div className="text-3xl font-bold mono text-navy">₹{plan.premium?.totalAnnual || (plan.baseRate * 5)}<span className="text-sm font-normal text-mid-gray font-sans">/yr</span></div>
                <div className="text-xs text-teal font-bold mt-1">Annual — Incl. 18% GST</div>
              </>
            ) : (
              <>
                <div className="text-3xl font-bold mono text-navy">₹{plan.premium?.totalMonthly || Math.round(plan.baseRate * 5 / 12)}<span className="text-sm font-normal text-mid-gray font-sans">/mo</span></div>
                <div className="text-xs text-mid-gray">₹{plan.premium?.totalAnnual || (plan.baseRate * 5)}/yr</div>
              </>
            )}
            {plan.premium?.savingsVsMax > 0 && <div className="text-xs text-teal font-bold mt-1 text-right">Save ₹{plan.premium.savingsVsMax}</div>}
          </div>
          <div className="space-y-3">
             <button
               onClick={handleViewDetails}
               className="w-full bg-navy text-white py-3 px-4 rounded-xl font-bold btn-hover text-sm shadow-md hover:bg-gold hover:text-navy transition-colors flex items-center justify-center gap-2 min-h-[48px]"
             >
               View Details <ArrowRight className="w-4 h-4 flex-shrink-0" />
             </button>
             <button
               onClick={() => toggleCompare(plan)}
               className={`w-full py-3 px-4 rounded-xl font-bold text-sm btn-hover border-2 transition-all min-h-[48px] ${isCompared ? 'bg-gold border-gold text-navy shadow-md shadow-gold/30' : 'border-navy/30 text-navy hover:border-gold hover:bg-gold/5'}`}
             >
               {isCompared ? '✓ In Compare' : '+ Add to Compare'}
             </button>
          </div>
        </div>
      </motion.div>
    </TiltCard>
  );
};
export default PlanCard;
