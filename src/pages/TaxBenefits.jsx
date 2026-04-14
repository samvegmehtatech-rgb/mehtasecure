import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { IndianRupee, ShieldCheck, TrendingUp, Users, Calculator, Info, CheckCircle2 } from 'lucide-react';

const TaxBenefits = () => {
  const navigate = useNavigate();

  const [selfPremium, setSelfPremium] = useState('');
  const [isSelfSenior, setIsSelfSenior] = useState(false);
  const [parentPremium, setParentPremium] = useState('');
  const [isParentSenior, setIsParentSenior] = useState(false);
  const [taxSlab, setTaxSlab] = useState('0.30');
  const [checkup, setCheckup] = useState('');

  // Calculation logic
  const selfCap = isSelfSenior ? 50000 : 25000;
  const parentCap = isParentSenior ? 50000 : 25000;
  const checkupCap = 5000;

  const selfVal = Math.min(Number(selfPremium) || 0, selfCap);
  const parentVal = Math.min(Number(parentPremium) || 0, parentCap);
  const checkupVal = Math.min(Number(checkup) || 0, checkupCap);

  const totalDeduction = selfVal + parentVal + checkupVal;
  const maxPossible = selfCap + parentCap + checkupCap;
  const taxSaved = Math.round(totalDeduction * Number(taxSlab));
  const claimedPercent = maxPossible > 0 ? Math.round((totalDeduction / maxPossible) * 100) : 0;

  const formatINR = (val) => `₹${val.toLocaleString('en-IN')}`;

  return (
    <div className="bg-off-white min-h-screen">
      {/* ── Hero Banner ── */}
      <div className="bg-navy pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-4 py-1.5 mb-6">
              <ShieldCheck className="w-4 h-4 text-gold" />
              <span className="text-gold text-sm font-bold tracking-wide">IRDAI Approved Deduction</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              Section 80D Tax Calculator
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Find out exactly how much tax you save on health insurance premiums
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── Calculator Card ── */}
      <div className="max-w-4xl mx-auto px-4 -mt-8 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="bg-white rounded-2xl shadow-xl p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Left: Inputs */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <Calculator className="w-5 h-5 text-gold" />
                <h2 className="text-xl font-bold text-navy">Enter Your Details</h2>
              </div>

              {/* Self Premium */}
              <div>
                <label className="block text-sm font-bold text-navy mb-2">
                  Your Health Insurance Premium <span className="font-normal text-mid-gray">(self + family)</span>
                </label>
                <div className="relative">
                  <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-mid-gray" />
                  <input
                    type="number"
                    min="0"
                    value={selfPremium}
                    onChange={e => setSelfPremium(e.target.value)}
                    placeholder="0"
                    className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-navy"
                  />
                </div>
              </div>

              {/* Self Senior Toggle */}
              <div>
                <label className="block text-sm font-bold text-navy mb-2">Are you a Senior Citizen (60+)?</label>
                <div className="flex gap-3">
                  {[{ label: 'Yes', val: true }, { label: 'No', val: false }].map(opt => (
                    <button
                      key={opt.label}
                      onClick={() => setIsSelfSenior(opt.val)}
                      className={`flex-1 py-2.5 rounded-xl font-bold text-sm border-2 transition ${isSelfSenior === opt.val ? 'bg-navy text-white border-navy' : 'bg-white text-navy border-gray-200 hover:border-navy'}`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Parents Premium */}
              <div>
                <label className="block text-sm font-bold text-navy mb-2">Parents' Health Insurance Premium</label>
                <div className="relative">
                  <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-mid-gray" />
                  <input
                    type="number"
                    min="0"
                    value={parentPremium}
                    onChange={e => setParentPremium(e.target.value)}
                    placeholder="0"
                    className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-navy"
                  />
                </div>
              </div>

              {/* Parents Senior Toggle */}
              <div>
                <label className="block text-sm font-bold text-navy mb-2">Are your Parents Senior Citizens (60+)?</label>
                <div className="flex gap-3">
                  {[{ label: 'Yes', val: true }, { label: 'No', val: false }].map(opt => (
                    <button
                      key={opt.label}
                      onClick={() => setIsParentSenior(opt.val)}
                      className={`flex-1 py-2.5 rounded-xl font-bold text-sm border-2 transition ${isParentSenior === opt.val ? 'bg-navy text-white border-navy' : 'bg-white text-navy border-gray-200 hover:border-navy'}`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tax Slab */}
              <div>
                <label className="block text-sm font-bold text-navy mb-2">Your Tax Slab</label>
                <select
                  value={taxSlab}
                  onChange={e => setTaxSlab(e.target.value)}
                  className="w-full py-3 px-4 rounded-xl border border-gray-200 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-navy appearance-none cursor-pointer"
                >
                  <option value="0">0% (No Tax)</option>
                  <option value="0.05">5%</option>
                  <option value="0.20">20%</option>
                  <option value="0.30">30%</option>
                </select>
              </div>

              {/* Preventive Checkup */}
              <div>
                <label className="block text-sm font-bold text-navy mb-2">
                  Preventive Health Checkup Amount <span className="font-normal text-mid-gray">(max ₹5,000)</span>
                </label>
                <div className="relative">
                  <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-mid-gray" />
                  <input
                    type="number"
                    min="0"
                    max="5000"
                    value={checkup}
                    onChange={e => setCheckup(e.target.value)}
                    placeholder="0"
                    className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-navy"
                  />
                </div>
              </div>
            </div>

            {/* Right: Results */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-gold" />
                <h2 className="text-xl font-bold text-navy">Your 80D Deduction Breakdown</h2>
              </div>

              {/* Self Deduction Card */}
              <div className="bg-teal/10 rounded-xl p-4 flex justify-between items-center">
                <div>
                  <p className="text-sm font-bold text-navy">Self + Family Deduction</p>
                  <p className="text-xs text-mid-gray mt-0.5">Cap: {formatINR(selfCap)}</p>
                </div>
                <p className="text-lg font-black text-teal">{formatINR(selfVal)}</p>
              </div>

              {/* Parents Deduction Card */}
              <div className="bg-teal/10 rounded-xl p-4 flex justify-between items-center">
                <div>
                  <p className="text-sm font-bold text-navy">Parents Deduction</p>
                  <p className="text-xs text-mid-gray mt-0.5">Cap: {formatINR(parentCap)}</p>
                </div>
                <p className="text-lg font-black text-teal">{formatINR(parentVal)}</p>
              </div>

              {/* Preventive Checkup Card */}
              <div className="bg-teal/10 rounded-xl p-4 flex justify-between items-center">
                <div>
                  <p className="text-sm font-bold text-navy">Preventive Checkup</p>
                  <p className="text-xs text-mid-gray mt-0.5">Cap: ₹5,000</p>
                </div>
                <p className="text-lg font-black text-teal">{formatINR(checkupVal)}</p>
              </div>

              {/* Total Deduction */}
              <div className="bg-navy rounded-xl p-4 flex justify-between items-center">
                <p className="text-sm font-black text-white">Total 80D Deduction</p>
                <p className="text-xl font-black text-gold">{formatINR(totalDeduction)}</p>
              </div>

              {/* Tax Saved */}
              <div className="bg-gold/10 border border-gold/30 rounded-xl p-4 flex justify-between items-center">
                <div>
                  <p className="text-sm font-black text-navy">Tax Saved</p>
                  <p className="text-xs text-mid-gray mt-0.5">At {Math.round(Number(taxSlab) * 100)}% slab</p>
                </div>
                <p className="text-2xl font-black text-gold">{formatINR(taxSaved)}</p>
              </div>

              {/* Progress Bar */}
              <div className="mt-4">
                <div className="flex justify-between text-xs text-mid-gray mb-1">
                  <span>You're claiming <span className="font-bold text-navy">{claimedPercent}%</span> of maximum available deduction</span>
                  <span>{formatINR(totalDeduction)} / {formatINR(maxPossible)}</span>
                </div>
                <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-teal to-gold rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${claimedPercent}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>

              {/* CTA */}
              <button
                onClick={() => navigate('/plans')}
                className="w-full mt-4 bg-gradient-to-r from-gold to-gold text-navy font-black py-4 rounded-2xl shadow-lg text-base flex items-center justify-center gap-2 hover:opacity-90 transition"
              >
                <ShieldCheck className="w-5 h-5" />
                Buy Health Insurance to Maximize Your Benefits
              </button>
            </div>
          </div>
        </motion.div>

        {/* ── Info Section ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {/* Card 1: FY Limits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <IndianRupee className="w-5 h-5 text-gold" />
              <h3 className="font-bold text-navy">FY 2024-25 Limits</h3>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-mid-gray font-semibold pb-2">Category</th>
                  <th className="text-right text-mid-gray font-semibold pb-2">Below 60</th>
                  <th className="text-right text-mid-gray font-semibold pb-2">60+</th>
                </tr>
              </thead>
              <tbody className="space-y-1">
                <tr className="border-b border-gray-50">
                  <td className="py-2 text-navy font-medium">Self + Family</td>
                  <td className="py-2 text-right font-bold text-teal">₹25,000</td>
                  <td className="py-2 text-right font-bold text-teal">₹50,000</td>
                </tr>
                <tr className="border-b border-gray-50">
                  <td className="py-2 text-navy font-medium">Parents</td>
                  <td className="py-2 text-right font-bold text-teal">₹25,000</td>
                  <td className="py-2 text-right font-bold text-teal">₹50,000</td>
                </tr>
                <tr>
                  <td className="py-2 text-navy font-medium">Max Total</td>
                  <td className="py-2 text-right font-bold text-gold">₹50,000</td>
                  <td className="py-2 text-right font-bold text-gold">₹1,00,000</td>
                </tr>
              </tbody>
            </table>
          </motion.div>

          {/* Card 2: Who Can You Claim For */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-gold" />
              <h3 className="font-bold text-navy">Who Can You Claim For</h3>
            </div>
            <ul className="space-y-2 text-sm text-navy">
              {['Yourself', 'Spouse', 'Dependent Children', 'Father', 'Mother'].map(person => (
                <li key={person} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal flex-shrink-0" />
                  <span>{person}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-mid-gray mt-4 leading-relaxed">
              Premiums paid for siblings or in-laws are <span className="font-bold text-crimson">not eligible</span> for 80D deduction.
            </p>
          </motion.div>

          {/* Card 3: Important Notes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Info className="w-5 h-5 text-gold" />
              <h3 className="font-bold text-navy">Important Notes</h3>
            </div>
            <ul className="space-y-3 text-sm text-navy">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal flex-shrink-0 mt-0.5" />
                <span>Premiums paid in <span className="font-bold text-crimson">cash are ineligible</span>. Only cheque/online payments qualify.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal flex-shrink-0 mt-0.5" />
                <span>Preventive health checkup (up to ₹5,000) is <span className="font-bold">included within</span> the 80D limit — not extra.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal flex-shrink-0 mt-0.5" />
                <span>Group health insurance premiums paid by employer are <span className="font-bold text-crimson">not deductible</span>.</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* ── 80D Limits Table ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl shadow-lg p-8 mt-6"
        >
          <h3 className="text-xl font-bold text-navy mb-6 flex items-center gap-2">
            <Calculator className="w-5 h-5 text-gold" />
            Section 80D Deduction Limits — Complete Reference
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="text-left px-4 py-3 rounded-tl-xl font-semibold">Category</th>
                  <th className="text-center px-4 py-3 font-semibold">Below 60 Years</th>
                  <th className="text-center px-4 py-3 rounded-tr-xl font-semibold">Senior Citizen 60+</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { cat: 'Self, Spouse & Dependent Children', below: '₹25,000', senior: '₹50,000' },
                  { cat: 'Parents (non-senior)', below: '₹25,000', senior: '—' },
                  { cat: 'Parents (senior citizen 60+)', below: '—', senior: '₹50,000' },
                  { cat: 'Preventive Health Checkup (within limit)', below: '₹5,000', senior: '₹5,000' },
                  { cat: 'Maximum 80D Deduction (Self below 60 + Senior Parents)', below: '₹75,000', senior: '—' },
                  { cat: 'Maximum 80D Deduction (Both Senior)', below: '—', senior: '₹1,00,000' },
                ].map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-off-white' : 'bg-white'}>
                    <td className="px-4 py-3 text-navy font-medium">{row.cat}</td>
                    <td className="px-4 py-3 text-center font-bold text-teal">{row.below}</td>
                    <td className="px-4 py-3 text-center font-bold text-teal">{row.senior}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TaxBenefits;
