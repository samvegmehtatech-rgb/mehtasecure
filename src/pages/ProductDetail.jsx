import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuoteStore } from '../store/quoteStore';
import { useAppStore } from '../store/appStore';
import { PRODUCTS } from '../data/products';
import CompanyLogo from '../components/ui/CompanyLogo';
import PremiumCalculator from '../components/calculator/PremiumCalculator';
import { Check, X, ShieldCheck, Star, Hospital, Clock, Zap, Heart, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TABS = ['Overview', 'Coverage', 'Inclusions', 'Exclusions'];

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { quoteData } = useQuoteStore();
  const { isAuthenticated } = useAppStore();
  const [activeTab, setActiveTab] = useState('Overview');

  const handleBuyNow = () => {
    // If user hasn't filled GetQuote yet (no name means no quote), send them there first
    if (!quoteData.name) {
      sessionStorage.setItem('pendingCheckout', id);
      navigate('/get-quote');
    } else {
      navigate(`/checkout/${id}`);
    }
  };

  const product = PRODUCTS.find(p => p.companyId === Number(id));
  if (!product) return <div className="p-20 text-center text-3xl font-serif">Product Not Found</div>;

  return (
    <div className="bg-off-white min-h-screen pb-28">

      {/* HEADER BANNER */}
      <div className="bg-navy pt-20 pb-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="w-96 h-96 bg-gold rounded-full absolute -top-20 -right-20 filter blur-3xl" />
          <div className="w-64 h-64 bg-teal rounded-full absolute bottom-0 left-10 filter blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-8 items-center md:items-start relative z-10">
          <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-xl flex-shrink-0">
            <CompanyLogo company={product} size="lg" />
          </div>
          <div className="text-center md:text-left flex-grow">
            <div className="text-gold text-sm font-bold uppercase tracking-widest mb-2">{product.companyName}</div>
            <h1 className="text-3xl md:text-4xl font-serif mb-4">{product.name}</h1>
            <div className="flex flex-wrap gap-3 items-center justify-center md:justify-start">
              <div className="bg-white/10 px-3 py-1.5 rounded-full border border-white/20 text-sm font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-teal" /> Claim Ratio: {product.claimRatio}%
              </div>
              <div className="bg-white/10 px-3 py-1.5 rounded-full border border-white/20 text-sm font-bold flex items-center gap-1.5">
                <Hospital className="w-4 h-4 text-gold" /> {product.hospitals.toLocaleString()}+ Hospitals
              </div>
              <div className="bg-white/10 px-3 py-1.5 rounded-full border border-white/20 text-sm font-bold flex items-center gap-1.5">
                <Star className="w-4 h-4 text-gold" /> {product.rating}/5 Rating
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-12 flex flex-col lg:flex-row gap-8">

        {/* LEFT – TABS & CONTENT */}
        <div className="lg:w-2/3 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Tab bar */}
          <div className="flex overflow-x-auto border-b border-gray-100 no-scrollbar">
            {TABS.map(t => (
              <button key={t} onClick={() => setActiveTab(t)}
                className={`px-6 py-4 font-bold text-sm uppercase tracking-wider whitespace-nowrap transition flex-shrink-0 ${activeTab === t ? 'text-navy border-b-2 border-gold bg-off-white' : 'text-mid-gray hover:text-navy hover:bg-gray-50'}`}>
                {t}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className="p-8">

              {/* OVERVIEW */}
              {activeTab === 'Overview' && (
                <div>
                  <h3 className="text-2xl font-serif text-navy mb-6">Plan Overview</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    {[
                      { label: 'Room Rent',             val: product.roomRent,                  good: product.roomRent === 'No Limit' },
                      { label: 'Pre-Existing Wait',      val: `${product.preExistingWait} Years`, good: product.preExistingWait <= 2 },
                      { label: 'Restore Benefit',        val: product.restore ? 'Unlimited Restore' : 'Not Included', good: product.restore },
                      { label: 'No Claim Bonus (NCB)',   val: product.ncb,                       good: true },
                      { label: 'Maternity Cover',        val: product.maternity ? 'Included' : 'Not Covered', good: product.maternity },
                      { label: 'OPD Benefits',           val: product.opd ? 'Included' : 'Not Covered', good: product.opd },
                    ].map(({ label, val, good }) => (
                      <div key={label} className={`border rounded-xl p-4 ${good ? 'border-teal/30 bg-teal/5' : 'border-gray-100 bg-off-white/50'}`}>
                        <div className="text-xs text-mid-gray uppercase tracking-widest mb-1 font-bold">{label}</div>
                        <div className={`font-bold text-lg ${good ? 'text-teal' : 'text-navy'}`}>{val}</div>
                      </div>
                    ))}
                  </div>

                  <h3 className="text-2xl font-serif text-navy mb-4 border-t pt-8">About This Plan</h3>
                  <p className="text-mid-gray text-sm leading-relaxed mb-6">
                    {product.name} by {product.companyName} is a comprehensive health insurance plan with a claim settlement ratio of {product.claimRatio}%, covering over {product.hospitals.toLocaleString()} network hospitals across India.
                    {product.restore && ' It includes unlimited restoration of the sum insured, ensuring you\'re covered even after multiple claims in a year.'}
                    {product.maternity && ' Maternity benefits are included after the applicable waiting period.'}
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { icon: <Clock className="w-5 h-5" />, label: 'Pre-existing wait', val: `${product.preExistingWait} yrs` },
                      { icon: <Zap className="w-5 h-5" />, label: 'Cashless hospitals', val: `${Math.round(product.hospitals * 0.8).toLocaleString()}+` },
                      { icon: <ShieldCheck className="w-5 h-5" />, label: 'Claim ratio', val: `${product.claimRatio}%` },
                      { icon: <Star className="w-5 h-5" />, label: 'Customer rating', val: `${product.rating}/5` },
                    ].map(({ icon, label, val }) => (
                      <div key={label} className="text-center p-4 bg-navy/5 rounded-xl">
                        <div className="text-gold mb-2 flex justify-center">{icon}</div>
                        <div className="font-black text-navy text-xl mono">{val}</div>
                        <div className="text-xs text-mid-gray mt-1">{label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* COVERAGE */}
              {activeTab === 'Coverage' && (
                <div>
                  <h3 className="text-2xl font-serif text-navy mb-6">Coverage Details</h3>
                  <div className="space-y-4">
                    {[
                      { title: 'In-patient Hospitalisation',     detail: 'Full coverage for hospitalisation exceeding 24 hours. Covers room rent, surgeon fees, anaesthesia, OT charges, medicines, and diagnostics.' },
                      { title: 'Day Care Procedures',            detail: 'Over 200 day care treatments that require less than 24-hour admission are covered — including chemotherapy, dialysis, cataract, and more.' },
                      { title: 'Pre-Hospitalisation',            detail: '30 to 60 days of medical expenses incurred before hospitalisation related to the same illness.' },
                      { title: 'Post-Hospitalisation',           detail: '60 to 90 days of medical expenses incurred after discharge for the same illness.' },
                      { title: 'Emergency Ambulance',            detail: 'Road ambulance charges up to ₹5,000 per hospitalisation for emergency transportation.' },
                      { title: 'AYUSH Treatment',                detail: 'Covers Ayurveda, Yoga, Unani, Siddha, and Homeopathy treatments at registered hospitals.' },
                      { title: product.restore ? 'Unlimited Restore (Included)' : 'Restore Benefit (Not Available)', detail: product.restore ? 'Sum Insured is fully restored after each claim during the policy year at no extra cost — keeping your coverage intact.' : 'This plan does not include restoration benefit. Consider an upgrade for continuous coverage post-claim.' },
                      { title: `Pre-Existing Disease Cover (After ${product.preExistingWait} Years)`, detail: `Diseases diagnosed before policy purchase are covered after ${product.preExistingWait}-year waiting period as per IRDAI guidelines.` },
                    ].map(({ title, detail }) => (
                      <div key={title} className="border border-gray-100 rounded-xl p-5 hover:border-gold/30 transition-colors">
                        <div className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-teal flex-shrink-0 mt-0.5" />
                          <div>
                            <div className="font-bold text-navy mb-1">{title}</div>
                            <div className="text-sm text-mid-gray leading-relaxed">{detail}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* INCLUSIONS */}
              {activeTab === 'Inclusions' && (
                <div>
                  <h3 className="text-2xl font-serif text-navy mb-6">What's Included</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      'In-patient Hospitalisation', 'Day Care Treatments (200+)', 'Pre & Post Hospitalisation',
                      'Emergency Ambulance Cover', 'Organ Donor Expenses', 'AYUSH Treatments',
                      'Mental Illness Treatment', 'HIV / AIDS Treatment', 'Domiciliary Hospitalisation',
                      ...(product.restore ? ['Unlimited Sum Insured Restore'] : []),
                      ...(product.maternity ? ['Maternity & Newborn Cover'] : []),
                      ...(product.opd ? ['OPD Consultation Benefits'] : []),
                      'Vaccination Expenses (Newborn)', 'Second Medical Opinion',
                      `No Claim Bonus: ${product.ncb}`,
                    ].map(item => (
                      <div key={item} className="flex items-center gap-3 p-3 bg-teal/5 border border-teal/20 rounded-xl">
                        <Check className="w-4 h-4 text-teal flex-shrink-0" />
                        <span className="text-sm font-medium text-navy">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* EXCLUSIONS */}
              {activeTab === 'Exclusions' && (
                <div>
                  <h3 className="text-2xl font-serif text-navy mb-4">What's Not Covered</h3>
                  <div className="bg-red-50 text-crimson p-4 rounded-xl text-sm mb-6 flex items-start gap-3 border border-red-100">
                    <X className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <p>Standard IRDAI exclusions apply. The following are not covered unless specifically mentioned in the policy wording.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      'Cosmetic or Aesthetic Surgery', 'Self-Inflicted Injuries', 'War / Terrorism Injuries',
                      'Dental Treatment (without accident)', 'Vision Correction Surgery',
                      'Non-prescribed Vitamins & Supplements', `Pre-existing Diseases (first ${product.preExistingWait} yrs)`,
                      'Infertility / IVF Treatment', 'Experimental / Unproven Treatments',
                      'Obesity-related Treatment (standard)',
                      'Substance Abuse / Alcohol-induced conditions',
                      'Hazardous Sports Activities',
                    ].map(item => (
                      <div key={item} className="flex items-center gap-3 p-3 bg-red-50 border border-red-100 rounded-xl">
                        <X className="w-4 h-4 text-crimson flex-shrink-0" />
                        <span className="text-sm font-medium text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT – CALCULATOR */}
        <div className="lg:w-1/3">
          <div className="sticky top-24">
            <PremiumCalculator />
          </div>
        </div>
      </div>

      {/* ── STICKY BUY BAR ── */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t-2 border-gray-100 shadow-2xl z-50 px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div>
            <div className="text-xs text-mid-gray uppercase tracking-widest font-bold mb-0.5">Ready to get covered?</div>
            <div className="font-serif text-navy text-lg leading-tight">{product.name}</div>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <button onClick={() => navigate('/plans')} className="px-5 py-3 border-2 border-navy text-navy rounded-full font-bold text-sm btn-hover hidden sm:block">
              Back to Plans
            </button>
            <button onClick={handleBuyNow}
              className="bg-gold text-navy px-8 py-3 rounded-full font-bold btn-hover shadow-lg shadow-gold/30 flex items-center gap-2 text-sm">
              Buy Now <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};
export default ProductDetail;
