import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useComparisonStore } from '../store/comparisonStore';
import CompanyLogo from '../components/ui/CompanyLogo';
import { X, CheckCircle2, XCircle, ArrowLeft, Crown } from 'lucide-react';
import { motion } from 'framer-motion';

const Compare = () => {
  const navigate = useNavigate();
  const { compareList, removeFromCompare } = useComparisonStore();

  if (compareList.length === 0) {
    return (
      <div className="bg-off-white min-h-[calc(100vh-80px)] flex items-center justify-center p-4">
        <div className="bg-white p-12 rounded-2xl shadow-xl text-center max-w-lg border border-gray-100">
           <h2 className="text-3xl font-serif text-navy mb-4">No plans selected</h2>
           <p className="text-mid-gray mb-8">You need to select at least 2 plans to compare them side by side.</p>
           <button onClick={() => navigate('/plans')} className="bg-navy text-white px-8 py-3 rounded-full font-bold btn-hover shadow-lg">Browse Plans</button>
        </div>
      </div>
    );
  }

  // Find cheapest
  const sortedByPrice = [...compareList].sort((a,b) => a.premium.totalAnnual - b.premium.totalAnnual);
  const cheapestId = sortedByPrice[0].companyId;
  const bestValueId = sortedByPrice[0].companyId; // Simplified logic, can be based on claim ratio + price later

  return (
    <div className="bg-off-white min-h-screen pt-32 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-serif text-navy">Compare Plans</h2>
          <button onClick={() => navigate('/plans')} className="text-navy font-bold flex items-center bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition">
            <ArrowLeft className="w-5 h-5 mr-2" /> Back
          </button>
        </div>
        
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden mb-12">
          <div className="overflow-x-auto no-scrollbar">
           <table className="w-full text-left border-collapse min-w-[800px]">
             <thead>
                <tr>
                  <th className="p-6 border-b border-gray-200 bg-off-white w-1/5 shadow-sm min-w-[200px] border-r align-bottom">
                     <div className="text-sm uppercase tracking-widest text-mid-gray font-bold">Features</div>
                  </th>
                  {compareList.map(p => (
                    <th key={p.companyId} className={`p-8 pt-14 border-b border-gray-200 min-w-[250px] text-center border-r align-top relative transition-colors ${p.companyId === bestValueId ? 'bg-gold/5' : 'bg-white'}`}>
                       <button onClick={() => removeFromCompare(p.companyId)} className="absolute top-4 right-4 text-gray-400 hover:text-crimson bg-gray-50 rounded-full p-1 transition-colors z-20"><X className="w-5 h-5"/></button>
                       {p.companyId === bestValueId && (
                         <div className="absolute top-3 left-1/2 -translate-x-1/2 z-10">
                            <div className="bg-gold text-navy font-black text-[10px] uppercase px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 whitespace-nowrap ring-2 ring-white">
                              <Crown className="w-3.5 h-3.5 animate-pulse"/> Best Value
                            </div>
                         </div>
                       )}
                       
                       <div className="flex justify-center mb-6 mt-4">
                         <CompanyLogo company={p} size="lg" />
                       </div>
                       <h3 className="font-bold text-navy text-lg line-clamp-2 h-14 leading-tight">{p.name}</h3>
                       
                       <div className="mt-4 pb-6 border-b border-gray-100 flex flex-col items-center">
                         <div className="text-3xl font-mono text-navy font-black leading-none">₹{p.premium.totalMonthly}</div>
                         <div className="text-[10px] uppercase tracking-widest text-mid-gray mt-1 font-bold">per month</div>
                       </div>
                       
                       <div className="flex flex-col gap-2 mt-6">
                         <button onClick={() => navigate(`/checkout/${p.companyId}`)} className={`w-full py-3 rounded-xl font-bold btn-hover shadow-md ${p.companyId === bestValueId ? 'bg-gold text-navy' : 'bg-navy text-white'}`}>
                           Buy Now →
                         </button>
                         <button onClick={() => navigate(`/product/${p.companyId}`)} className="text-sm text-mid-gray hover:text-navy underline text-center w-full transition-colors">
                           View Full Details
                         </button>
                       </div>
                    </th>
                  ))}
                </tr>
             </thead>
             <tbody className="text-sm">
                
                {/* PRICING */}
                <tr className="bg-navy/5 text-navy font-bold uppercase tracking-widest text-xs">
                  <td colSpan={compareList.length + 1} className="py-3 px-6 border-y">Pricing Details</td>
                </tr>
                <tr className="hover:bg-off-white/50 transition">
                   <td className="p-4 px-6 border-b border-r bg-off-white font-medium text-navy">Base Premium</td>
                   {compareList.map(p => <td key={p.companyId} className="p-4 border-b border-r text-center mono">₹{p.premium.basePremium}</td>)}
                </tr>
                <tr className="hover:bg-off-white/50 transition">
                   <td className="p-4 px-6 border-b border-r bg-off-white font-medium text-navy">Health Loading</td>
                   {compareList.map(p => <td key={p.companyId} className="p-4 border-b border-r text-center mono text-crimson">{p.premium.loadingAmount > 0 ? `+ ₹${p.premium.loadingAmount}` : 'Nil'}</td>)}
                </tr>
                <tr className="hover:bg-off-white/50 transition">
                   <td className="p-4 px-6 border-b border-r bg-off-white font-medium text-navy">18% GST</td>
                   {compareList.map(p => <td key={p.companyId} className="p-4 border-b border-r text-center mono">₹{Math.round(p.premium.gstAmount)}</td>)}
                </tr>
                <tr className="hover:bg-off-white/50 transition">
                   <td className="p-4 px-6 border-b border-r bg-off-white font-bold text-navy">Total Annual</td>
                   {compareList.map(p => <td key={p.companyId} className={`p-4 border-b border-r text-center font-bold mono text-lg ${p.companyId===cheapestId ? 'text-teal bg-teal/5' : 'text-navy'}`}>₹{p.premium.totalAnnual}</td>)}
                </tr>
                
                {/* COVERAGE & NETWORK */}
                <tr className="bg-navy/5 text-navy font-bold uppercase tracking-widest text-xs">
                  <td colSpan={compareList.length + 1} className="py-3 px-6 border-y">Coverage & Network</td>
                </tr>
                <tr className="hover:bg-off-white/50 transition">
                   <td className="p-4 px-6 border-b border-r bg-off-white font-medium text-navy">Network Hospitals</td>
                   {compareList.map(p => <td key={p.companyId} className="p-4 border-b border-r text-center font-bold text-teal">{p.hospitals.toLocaleString()}</td>)}
                </tr>
                <tr className="hover:bg-off-white/50 transition">
                   <td className="p-4 px-6 border-b border-r bg-off-white font-medium text-navy">Claim Settlement Ratio</td>
                   {compareList.map((p, index) => (
                     <td key={p.companyId} className="p-6 border-b border-r text-center">
                        <div className="flex flex-col items-center">
                           <div className="font-black text-xl text-navy mb-2">{p.claimRatio}%</div>
                           <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden shadow-inner flex justify-start">
                             <motion.div 
                               initial={{ width: 0 }} 
                               animate={{ width: `${p.claimRatio}%` }} 
                               transition={{ duration: 1, delay: 0.2 * index, ease: "easeOut" }}
                               className={`h-full rounded-full ${p.claimRatio >= 96 ? 'bg-teal' : (p.claimRatio >= 94 ? 'bg-gold' : 'bg-crimson')}`}
                             />
                           </div>
                        </div>
                     </td>
                   ))}
                </tr>
                <tr className="hover:bg-off-white/50 transition">
                   <td className="p-4 px-6 border-b border-r bg-off-white font-medium text-navy">Room Rent Cap</td>
                   {compareList.map(p => <td key={p.companyId} className={`p-4 border-b border-r text-center ${p.roomRent === 'No Limit' ? 'font-bold text-teal' : 'text-gray-600'}`}>{p.roomRent}</td>)}
                </tr>
                
                {/* BENEFITS */}
                <tr className="bg-navy/5 text-navy font-bold uppercase tracking-widest text-xs">
                  <td colSpan={compareList.length + 1} className="py-3 px-6 border-y">Benefits</td>
                </tr>
                <tr className="hover:bg-off-white/50 transition">
                   <td className="p-4 px-6 border-b border-r bg-off-white font-medium text-navy">Unlimited Restore</td>
                   {compareList.map(p => <td key={p.companyId} className="p-4 border-b border-r text-center">{p.restore ? <CheckCircle2 className="w-6 h-6 text-teal mx-auto"/> : <XCircle className="w-6 h-6 text-crimson/50 mx-auto"/>}</td>)}
                </tr>
                <tr className="hover:bg-off-white/50 transition">
                   <td className="p-4 px-6 border-b border-r bg-off-white font-medium text-navy">Maternity Cover</td>
                   {compareList.map(p => <td key={p.companyId} className="p-4 border-b border-r text-center">{p.maternity ? <CheckCircle2 className="w-6 h-6 text-teal mx-auto"/> : <XCircle className="w-6 h-6 text-crimson/50 mx-auto"/>}</td>)}
                </tr>
                <tr className="hover:bg-off-white/50 transition">
                   <td className="p-4 px-6 border-b border-r bg-off-white font-medium text-navy">OPD Benefits</td>
                   {compareList.map(p => <td key={p.companyId} className="p-4 border-b border-r text-center">{p.opd ? <CheckCircle2 className="w-6 h-6 text-teal mx-auto"/> : <XCircle className="w-6 h-6 text-crimson/50 mx-auto"/>}</td>)}
                </tr>
                <tr className="hover:bg-off-white/50 transition">
                   <td className="p-4 px-6 border-b border-r bg-off-white font-medium text-navy">Pre-Existing Wait Time</td>
                   {compareList.map(p => <td key={p.companyId} className={`p-4 border-b border-r text-center font-bold ${p.preExistingWait <= 2 ? 'text-teal' : 'text-gray-700'}`}>{p.preExistingWait} Years</td>)}
                </tr>
                <tr className="hover:bg-off-white/50 transition">
                   <td className="p-4 px-6 border-b border-r bg-off-white font-medium text-navy">No-Claim Bonus</td>
                   {compareList.map(p => <td key={p.companyId} className="p-4 border-b border-r text-center">{p.ncb}</td>)}
                </tr>

             </tbody>
           </table>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Compare;
