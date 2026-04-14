import React, { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuoteStore } from '../store/quoteStore';
import { useAppStore } from '../store/appStore';
import { PRODUCTS } from '../data/products';
import { CreditCard, Smartphone, Building, CheckCircle, Lock, ShieldCheck, X, ChevronRight, Users } from 'lucide-react';
import CompanyLogo from '../components/ui/CompanyLogo';

const Checkout = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { quoteData } = useQuoteStore();
  const { addPolicy, user } = useAppStore();

  const [step, setStep] = useState('nominee'); // 'nominee' | 'payment' | 'processing' | 'success'
  const [payTab, setPayTab] = useState('card');
  const [cardData, setCardData] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [upiId, setUpiId] = useState('');
  const [errors, setErrors] = useState({});
  const [nomineeData, setNomineeData] = useState({ name: '', relation: '', dob: '', phone: '' });
  const [nomineeErrors, setNomineeErrors] = useState({});

  // Determine plan type
  const isGroupPlan  = id.startsWith('group-');
  const isTravelPlan = id.startsWith('travel-');
  const isSpecial    = isGroupPlan || isTravelPlan;

  // For group/travel plans, data comes via router state; for health plans, look up PRODUCTS
  const statePlan = location.state?.plan;
  const product   = isSpecial ? null : PRODUCTS.find(p => p.companyId === Number(id));

  if (!product && !statePlan) {
    return (
      <div className="p-20 text-center">
        <p className="text-xl font-serif text-navy mb-4">Plan not found.</p>
        <button onClick={() => navigate('/plans')} className="text-gold underline font-bold">Back to Plans</button>
      </div>
    );
  }

  // Normalised plan info — works for all three types
  const planInfo = isSpecial
    ? { name: statePlan.name, companyName: statePlan.company, claimRatio: statePlan.claimRatio,
        hospitals: statePlan.cashlessHospitals, color: statePlan.color, short: statePlan.short }
    : { name: product.name, companyName: product.companyName, claimRatio: product.claimRatio,
        hospitals: product.hospitals, color: product.color, short: product.short };

  // Cover description for order summary
  const coverLabel = isGroupPlan
    ? `₹${quoteData.coverPerEmp || statePlan?.coverPerEmp || '5'} L / Employee`
    : isTravelPlan
    ? `${quoteData.destination || 'International'} · ${quoteData.tripDuration || ''}`
    : `₹${quoteData.sumInsuredLakhs} Lakhs`;

  const coverType = isGroupPlan
    ? `${quoteData.empCount || '10-50'} Employees`
    : isTravelPlan
    ? `${quoteData.travelMembers || 1} Traveller${(quoteData.travelMembers || 1) > 1 ? 's' : ''}`
    : (quoteData.coverType || 'Individual');

  // Premium calculation
  const annual = isSpecial
    ? (isGroupPlan ? (statePlan?.estimatedTotal || 0) : (statePlan?.total || 0))
    : (quoteData.sumInsuredLakhs ? Math.round(product.baseRate * (quoteData.sumInsuredLakhs / 5) * 12 * 1.18) : product.baseRate * 12);
  const monthly = Math.round(annual / 12);
  const gst = Math.round(annual - annual / 1.18);
  const base = annual - gst;

  const formatCard = (val) => val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  const formatExpiry = (val) => {
    const v = val.replace(/\D/g, '').slice(0, 4);
    return v.length >= 3 ? `${v.slice(0, 2)}/${v.slice(2)}` : v;
  };

  const validateNominee = () => {
    const errs = {};
    if (!nomineeData.name.trim()) errs.name = 'Nominee name required';
    if (!nomineeData.relation) errs.relation = 'Please select relationship';
    if (!nomineeData.dob) errs.dob = 'Date of birth required';
    setNomineeErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validate = () => {
    const errs = {};
    if (payTab === 'card') {
      if (cardData.number.replace(/\s/g, '').length < 16) errs.number = 'Enter valid 16-digit card number';
      if (!cardData.name.trim()) errs.name = 'Cardholder name required';
      if (cardData.expiry.length < 5) errs.expiry = 'Enter valid expiry';
      if (cardData.cvv.length < 3) errs.cvv = 'Enter valid CVV';
    } else if (payTab === 'upi') {
      if (!upiId.includes('@')) errs.upi = 'Enter a valid UPI ID (e.g. 9876543210@paytm)';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePay = () => {
    if (!validate()) return;
    setStep('processing');

    // Simulate payment process and save policy
    setTimeout(() => {
      addPolicy({
        plan: planInfo.name,
        company: planInfo.companyName,
        cover: coverLabel,
        premium: `₹${annual.toLocaleString()}/yr`,
        startDate: new Date().toISOString().split('T')[0],
        renewalDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'Active',
        userId: user?.email || quoteData.email || 'Guest',
        userName: quoteData.name || user?.email?.split('@')[0] || 'Anonymous',
        nomineeData: nomineeData,
        membersHealth: quoteData.membersHealth,
        planType: isGroupPlan ? 'Group' : isTravelPlan ? 'Travel' : 'Health',
      });
      setStep('success');
    }, 3000);
  };

  return (
    <div className="bg-off-white min-h-screen py-10">
      <div className="max-w-5xl mx-auto px-4">
        {/* Breadcrumb */}
        <div className="flex items-center text-sm text-mid-gray mb-8 gap-2">
          <button onClick={() => navigate('/plans')} className="hover:text-navy transition">Plans</button>
          <ChevronRight className="w-4 h-4"/>
          <span className="text-navy font-bold">Checkout</span>
        </div>

        <AnimatePresence mode="wait">
          {step === 'nominee' && (
            <motion.div key="nominee" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-20}} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left: Nominee Form */}
              <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="bg-navy p-6 flex items-center gap-3">
                  <Users className="w-5 h-5 text-gold"/>
                  <div>
                    <h2 className="text-xl font-bold text-white">Nominee Details</h2>
                    <p className="text-gray-400 text-xs mt-0.5">The person who will receive the claim benefit in case of policyholder's unfortunate demise.</p>
                  </div>
                </div>
                <div className="p-8 space-y-6">
                  {/* Progress indicator */}
                  <div className="flex items-center gap-2 mb-6">
                    {['Nominee', 'Payment', 'Confirm'].map((s, i) => (
                      <React.Fragment key={s}>
                        <div className={`flex items-center gap-1.5 ${i === 0 ? 'text-gold font-bold' : 'text-gray-300'}`}>
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${i === 0 ? 'bg-gold text-navy' : 'bg-gray-100 text-gray-400'}`}>{i + 1}</div>
                          <span className="text-xs hidden sm:inline">{s}</span>
                        </div>
                        {i < 2 && <div className="flex-1 h-0.5 bg-gray-100"/>}
                      </React.Fragment>
                    ))}
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-navy mb-2">Nominee Full Name *</label>
                    <input value={nomineeData.name} onChange={e => setNomineeData(d => ({...d, name: e.target.value}))}
                      placeholder="Enter nominee's full name"
                      className={`w-full p-4 rounded-xl border focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 ${nomineeErrors.name ? 'border-crimson' : 'border-gray-200'}`}/>
                    {nomineeErrors.name && <p className="text-crimson text-xs mt-1">{nomineeErrors.name}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-navy mb-2">Relationship *</label>
                      <select value={nomineeData.relation} onChange={e => setNomineeData(d => ({...d, relation: e.target.value}))}
                        className={`w-full p-4 rounded-xl border focus:outline-none focus:border-gold appearance-none cursor-pointer ${nomineeErrors.relation ? 'border-crimson' : 'border-gray-200'}`}>
                        <option value="">Select Relationship</option>
                        {['Spouse','Father','Mother','Son','Daughter','Brother','Sister','Grandfather','Grandmother','Other'].map(r => <option key={r}>{r}</option>)}
                      </select>
                      {nomineeErrors.relation && <p className="text-crimson text-xs mt-1">{nomineeErrors.relation}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-navy mb-2">Date of Birth *</label>
                      <input type="date" value={nomineeData.dob} onChange={e => setNomineeData(d => ({...d, dob: e.target.value}))}
                        max={new Date().toISOString().split('T')[0]}
                        className={`w-full p-4 rounded-xl border focus:outline-none focus:border-gold ${nomineeErrors.dob ? 'border-crimson' : 'border-gray-200'}`}/>
                      {nomineeErrors.dob && <p className="text-crimson text-xs mt-1">{nomineeErrors.dob}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-navy mb-2">Nominee Phone Number (Optional)</label>
                    <input type="tel" value={nomineeData.phone} onChange={e => setNomineeData(d => ({...d, phone: e.target.value.replace(/\D/g,'').slice(0,10)}))}
                      placeholder="10-digit mobile number"
                      className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"/>
                  </div>

                  <div className="bg-teal/5 border border-teal/20 rounded-xl p-4 flex gap-3">
                    <ShieldCheck className="w-5 h-5 text-teal flex-shrink-0 mt-0.5"/>
                    <div className="text-sm text-teal">
                      <p className="font-bold mb-1">Why do we need nominee details?</p>
                      <p className="text-teal/80 text-xs leading-relaxed">In case of an unfortunate event, the nominee receives the claim amount or policy benefits. You can update the nominee anytime from your dashboard.</p>
                    </div>
                  </div>

                  <button onClick={() => { if (validateNominee()) setStep('payment'); }}
                    className="w-full bg-gradient-to-r from-navy to-navy-light text-white font-black py-5 rounded-2xl btn-hover shadow-xl text-lg flex items-center justify-center gap-3">
                    Continue to Payment <ChevronRight className="w-5 h-5"/>
                  </button>
                </div>
              </div>

              {/* Right: Order Summary - same as payment step */}
              <div className="space-y-4">
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                  <div className="p-6 border-b border-gray-100">
                    <h3 className="font-serif text-xl text-navy font-bold mb-4">Order Summary</h3>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white text-sm shadow-md" style={{backgroundColor: planInfo.color || '#1a1a2e'}}>{planInfo.short}</div>
                      <div>
                        <div className="font-bold text-navy">{planInfo.companyName}</div>
                        <div className="text-sm text-mid-gray">{planInfo.name}</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 space-y-3 text-sm">
                    <div className="flex justify-between"><span className="text-mid-gray">Cover</span><span className="font-bold">{coverLabel}</span></div>
                    <div className="flex justify-between font-black text-navy text-lg border-t pt-3 mt-2">
                      <span>Total (Annual)</span><span>₹{annual.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                <div className="bg-gold/10 border border-gold/30 rounded-xl p-4 text-sm text-gold font-medium flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 flex-shrink-0 mt-0.5"/>
                  <span>Your nominee details are encrypted and stored securely as per IRDAI guidelines.</span>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'payment' && (
            <motion.div key="payment" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="grid grid-cols-1 lg:grid-cols-3 gap-8">

              {/* ─── LEFT: Payment Form ─── */}
              <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="bg-navy p-6 flex items-center gap-3">
                  <Lock className="w-5 h-5 text-gold"/>
                  <h2 className="text-xl font-bold text-white">Secure Payment</h2>
                  <div className="ml-auto flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-teal"/> <span className="text-teal text-sm font-bold">256-bit SSL</span>
                  </div>
                </div>

                {/* Progress indicator */}
                <div className="flex items-center gap-2 px-8 pt-6 pb-2">
                  {['Nominee', 'Payment', 'Confirm'].map((s, i) => (
                    <React.Fragment key={s}>
                      <div className={`flex items-center gap-1.5 ${i === 1 ? 'text-gold font-bold' : i < 1 ? 'text-teal font-bold' : 'text-gray-300'}`}>
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${i === 1 ? 'bg-gold text-navy' : i < 1 ? 'bg-teal text-white' : 'bg-gray-100 text-gray-400'}`}>
                          {i < 1 ? '✓' : i + 1}
                        </div>
                        <span className="text-xs hidden sm:inline">{s}</span>
                      </div>
                      {i < 2 && <div className={`flex-1 h-0.5 ${i < 1 ? 'bg-teal' : 'bg-gray-100'}`}/>}
                    </React.Fragment>
                  ))}
                </div>

                {/* Payment Tabs */}
                <div className="flex border-b border-gray-100 mt-4">
                  {[
                    { id: 'card', label: 'Debit/Credit Card', icon: <CreditCard className="w-4 h-4"/> },
                    { id: 'upi', label: 'UPI', icon: <Smartphone className="w-4 h-4"/> },
                    { id: 'netbanking', label: 'Net Banking', icon: <Building className="w-4 h-4"/> },
                  ].map(t => (
                    <button
                      key={t.id}
                      onClick={() => setPayTab(t.id)}
                      className={`flex-1 flex flex-col items-center gap-1 py-4 text-xs font-bold uppercase tracking-wider transition border-b-2 ${payTab === t.id ? 'border-gold text-gold bg-gold/5' : 'border-transparent text-mid-gray hover:text-navy'}`}
                    >
                      {t.icon} {t.label}
                    </button>
                  ))}
                </div>

                <div className="p-8">
                  {payTab === 'card' && (
                    <div className="space-y-5">
                      {/* Card preview */}
                      <div className="bg-gradient-to-br from-navy to-navy-light rounded-2xl p-6 text-white shadow-xl mb-8 relative overflow-hidden h-44">
                        <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/4 translate-x-1/4"></div>
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold/10 rounded-full translate-y-1/4 -translate-x-1/4"></div>
                        <div className="font-mono text-xl font-bold tracking-widest mb-4 mt-2 relative z-10">
                          {cardData.number || '•••• •••• •••• ••••'}
                        </div>
                        <div className="flex justify-between items-end relative z-10">
                          <div>
                            <div className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Cardholder</div>
                            <div className="font-bold uppercase">{cardData.name || 'YOUR NAME'}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Expires</div>
                            <div className="font-bold">{cardData.expiry || 'MM/YY'}</div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-navy mb-2">Card Number</label>
                        <input
                          value={cardData.number}
                          onChange={e => setCardData(d => ({ ...d, number: formatCard(e.target.value) }))}
                          placeholder="1234 5678 9012 3456"
                          className={`w-full p-4 rounded-xl border font-mono text-lg tracking-widest focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 ${errors.number ? 'border-crimson' : 'border-gray-200'}`}
                        />
                        {errors.number && <p className="text-crimson text-xs mt-1">{errors.number}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-navy mb-2">Cardholder Name</label>
                        <input
                          value={cardData.name}
                          onChange={e => setCardData(d => ({ ...d, name: e.target.value.toUpperCase() }))}
                          placeholder="AS ON CARD"
                          className={`w-full p-4 rounded-xl border uppercase focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 ${errors.name ? 'border-crimson' : 'border-gray-200'}`}
                        />
                        {errors.name && <p className="text-crimson text-xs mt-1">{errors.name}</p>}
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-bold text-navy mb-2">Expiry Date</label>
                          <input
                            value={cardData.expiry}
                            onChange={e => setCardData(d => ({ ...d, expiry: formatExpiry(e.target.value) }))}
                            placeholder="MM/YY"
                            className={`w-full p-4 rounded-xl border font-mono focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 ${errors.expiry ? 'border-crimson' : 'border-gray-200'}`}
                          />
                          {errors.expiry && <p className="text-crimson text-xs mt-1">{errors.expiry}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-navy mb-2">CVV</label>
                          <input
                            value={cardData.cvv}
                            onChange={e => setCardData(d => ({ ...d, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) }))}
                            placeholder="•••"
                            type="password"
                            className={`w-full p-4 rounded-xl border font-mono focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 ${errors.cvv ? 'border-crimson' : 'border-gray-200'}`}
                          />
                          {errors.cvv && <p className="text-crimson text-xs mt-1">{errors.cvv}</p>}
                        </div>
                      </div>
                    </div>
                  )}

                  {payTab === 'upi' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-3 gap-3 mb-4">
                        {['@paytm', '@gpay', '@ybl', '@ibl', '@oksbi', '@airtel'].map(app => (
                          <button key={app} onClick={() => setUpiId(p => (p.split('@')[0] || '') + app)} className="border-2 border-gray-200 hover:border-gold rounded-xl p-3 text-center text-sm font-bold text-navy transition">{app}</button>
                        ))}
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-navy mb-2">Enter UPI ID</label>
                        <input
                          value={upiId}
                          onChange={e => setUpiId(e.target.value)}
                          placeholder="e.g. 9876543210@paytm"
                          className={`w-full p-4 rounded-xl border focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 ${errors.upi ? 'border-crimson' : 'border-gray-200'}`}
                        />
                        {errors.upi && <p className="text-crimson text-xs mt-1">{errors.upi}</p>}
                      </div>
                    </div>
                  )}

                  {payTab === 'netbanking' && (
                    <div>
                      <p className="text-sm text-mid-gray mb-4">Select your bank to proceed:</p>
                      <div className="grid grid-cols-2 gap-3">
                        {['SBI', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Bank', 'Yes Bank', 'Punjab National Bank', 'Bank of Baroda'].map(b => (
                          <button key={b} className="border-2 border-gray-200 hover:border-gold rounded-xl p-4 text-left text-sm font-bold text-navy transition hover:bg-gold/5">{b}</button>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    onClick={handlePay}
                    className="w-full mt-8 bg-gradient-to-r from-gold to-gold-light text-navy font-black py-5 rounded-2xl btn-hover shadow-xl shadow-gold/30 text-lg flex items-center justify-center gap-3"
                  >
                    <Lock className="w-5 h-5"/>
                    Pay ₹{annual.toLocaleString()} Securely
                  </button>
                  <p className="text-center text-xs text-mid-gray mt-4 flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-teal"/> Protected by RBI-compliant 256-bit encryption
                  </p>
                </div>
              </div>

              {/* ─── RIGHT: Order Summary ─── */}
              <div className="space-y-4">
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                  <div className="p-6 border-b border-gray-100">
                    <h3 className="font-serif text-xl text-navy font-bold mb-4">Order Summary</h3>
                    <div className="flex items-center gap-4">
                      <CompanyLogo company={planInfo} size="md"/>
                      <div>
                        <div className="font-bold text-navy">{planInfo.companyName}</div>
                        <div className="text-sm text-mid-gray">{planInfo.name}</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 space-y-3 text-sm">
                    <div className="flex justify-between"><span className="text-mid-gray">Cover</span><span className="font-bold">{coverLabel}</span></div>
                    <div className="flex justify-between"><span className="text-mid-gray">Cover Type</span><span className="font-bold">{coverType}</span></div>
                    <div className="flex justify-between"><span className="text-mid-gray">Claim Ratio</span><span className="font-bold text-teal">{planInfo.claimRatio}%</span></div>
                    <div className="flex justify-between"><span className="text-mid-gray">Network Hospitals</span><span className="font-bold">{(planInfo.hospitals || 0).toLocaleString()}</span></div>
                    <div className="border-t pt-3 mt-3 space-y-2">
                      <div className="flex justify-between text-xs text-mid-gray"><span>Base Premium</span><span>₹{base.toLocaleString()}</span></div>
                      <div className="flex justify-between text-xs text-mid-gray"><span>GST (18%)</span><span>₹{gst.toLocaleString()}</span></div>
                      <div className="flex justify-between font-black text-navy text-lg border-t pt-2 mt-2">
                        <span>Total (Annual)</span><span>₹{annual.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-teal/10 border border-teal/30 rounded-xl p-4 text-sm text-teal font-medium flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 flex-shrink-0 mt-0.5"/>
                  <span>Policy document will be emailed within 2 hours of payment confirmation.</span>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'processing' && (
            <motion.div key="processing" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center min-h-[500px] text-center py-20">
              <div className="relative w-40 h-40 mb-10">
                <div className="radar-sweep w-40 h-40 absolute inset-0 rounded-full"></div>
                <div className="w-36 h-36 bg-white rounded-full flex items-center justify-center shadow-2xl absolute inset-2 z-10">
                  <Lock className="w-14 h-14 text-navy"/>
                </div>
                <motion.div animate={{ scale: [1, 2], opacity: [0.4, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} className="absolute inset-0 bg-gold rounded-full pointer-events-none"/>
              </div>
              <h2 className="text-3xl font-serif text-navy mb-3">Processing Payment...</h2>
              <p className="text-mid-gray mb-8">Please do not close this window.</p>
              <div className="w-64 h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 3, ease: 'easeInOut' }} className="h-full bg-gradient-to-r from-navy to-gold rounded-full"/>
              </div>
            </motion.div>
          )}

          {step === 'success' && (
            <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring' }} className="flex flex-col items-center justify-center min-h-[500px] text-center py-20">
              <motion.div
                initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="w-28 h-28 bg-teal rounded-full flex items-center justify-center shadow-2xl shadow-teal/30 mb-8"
              >
                <CheckCircle className="w-16 h-16 text-white"/>
              </motion.div>
              <h2 className="text-4xl font-serif text-navy mb-3">Payment Successful!</h2>
              <p className="text-mid-gray text-lg mb-2">Welcome to <span className="font-bold text-navy">{planInfo.companyName}</span></p>
              <p className="text-mid-gray mb-10">Your policy document has been sent to your email address.</p>
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 mb-8 text-left w-full max-w-sm">
                <div className="text-xs uppercase tracking-widest text-mid-gray mb-3 font-bold">Policy Confirmation</div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-mid-gray">Policy No.</span><span className="font-mono font-bold">MS{Date.now().toString().slice(-8)}</span></div>
                  <div className="flex justify-between"><span className="text-mid-gray">Plan</span><span className="font-bold">{planInfo.name}</span></div>
                  <div className="flex justify-between"><span className="text-mid-gray">Cover</span><span className="font-bold">{coverLabel}</span></div>
                  <div className="flex justify-between"><span className="text-mid-gray">Amount Paid</span><span className="font-bold text-teal">₹{annual.toLocaleString()}</span></div>
                </div>
              </div>
              <div className="flex gap-4">
                <button onClick={() => navigate('/dashboard')} className="bg-navy text-white px-8 py-3 rounded-full font-bold btn-hover shadow-lg">Go to Dashboard</button>
                <button onClick={() => navigate('/')} className="border-2 border-navy text-navy px-8 py-3 rounded-full font-bold btn-hover">Back to Home</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
export default Checkout;
