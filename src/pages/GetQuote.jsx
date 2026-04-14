import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  ShieldPlus, User, Phone, Mail, CalendarDays, MapPin, Briefcase, Hash,
  IndianRupee, Building2, Plane, Users, ChevronDown, Check, ArrowRight,
  Globe, Clock, UserPlus, Heart, CheckCircle2
} from 'lucide-react';
import { useQuoteStore } from '../store/quoteStore';
import { STATES, CITIES_BY_STATE } from '../data/states';

// ─── Zod Schema ───────────────────────────────────────────────────────────────
const step1Schema = z.object({
  name:    z.string().min(2, 'Full name is required'),
  phone:   z.string().length(10, 'Enter a valid 10-digit mobile number').regex(/^\d+$/, 'Numbers only'),
  email:   z.string().email('Enter a valid email address'),
  dob:     z.string().min(1, 'Date of birth is required'),
  gender:  z.enum(['Male', 'Female', 'Other']),
  state:   z.string().min(2, 'Please select a state'),
  city:    z.string().min(2, 'Please select a city'),
  pincode: z.string().length(6, 'Enter a valid 6-digit pincode').regex(/^\d+$/, 'Numbers only'),
});

// ─── Floating Label Input ─────────────────────────────────────────────────────
const FloatInput = ({ label, icon: Icon, error, className = '', ...rest }) => (
  <div className="relative">
    <input
      {...rest}
      placeholder=" "
      className={`peer w-full ${Icon ? 'pl-11' : 'pl-4'} pr-4 pt-6 pb-2.5 rounded-xl border-2 bg-white text-navy text-sm
        focus:outline-none transition-all duration-200
        ${error
          ? 'border-crimson bg-crimson/5'
          : 'border-gray-200 hover:border-gray-300 focus:border-gold focus:shadow-[0_0_0_3px_rgba(232,160,32,0.12)]'}
        ${className}`}
    />
    {Icon && (
      <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none
        peer-focus:text-gold peer-[:not(:placeholder-shown)]:text-gold transition-colors duration-200" />
    )}
    <label className={`absolute pointer-events-none transition-all duration-200 select-none
      ${Icon ? 'left-11' : 'left-4'}
      top-2.5 text-[10px] font-bold uppercase tracking-widest text-gold
      peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2
      peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal
      peer-placeholder-shown:text-gray-400 peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal
      peer-focus:top-2.5 peer-focus:-translate-y-0 peer-focus:text-[10px] peer-focus:font-bold
      peer-focus:text-gold peer-focus:uppercase peer-focus:tracking-widest`}>
      {label}
    </label>
    {error && <p className="text-crimson text-[11px] mt-1.5 font-semibold flex items-center gap-1">{error}</p>}
  </div>
);

// ─── Select Field (floating label, matches FloatInput height) ─────────────────
const SelectField = ({ label, icon: Icon, error, children, ...rest }) => (
  <div className="relative">
    {Icon && (
      <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none z-10" />
    )}
    <select
      {...rest}
      className={`w-full ${Icon ? 'pl-11' : 'pl-4'} pr-8 pt-6 pb-2 rounded-xl border-2 bg-white text-navy text-sm
        appearance-none cursor-pointer focus:outline-none transition-all duration-200
        ${error
          ? 'border-crimson'
          : 'border-gray-200 hover:border-gray-300 focus:border-gold focus:shadow-[0_0_0_3px_rgba(232,160,32,0.12)]'}`}
    >
      {children}
    </select>
    <label className={`absolute pointer-events-none top-2.5 text-[10px] font-bold uppercase tracking-widest text-gold select-none ${Icon ? 'left-11' : 'left-4'}`}>
      {label}
    </label>
    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
    {error && <p className="text-crimson text-[11px] mt-1.5 font-semibold">{error}</p>}
  </div>
);

// ─── Section Divider ──────────────────────────────────────────────────────────
const Section = ({ title, children }) => (
  <div className="space-y-4">
    <div className="flex items-center gap-3">
      <span className="text-[10px] font-black uppercase tracking-[0.15em] text-mid-gray">{title}</span>
      <div className="flex-1 h-px bg-gray-100" />
    </div>
    {children}
  </div>
);

// ─── Step Dot Indicator ───────────────────────────────────────────────────────
const StepIndicator = ({ steps, current }) => (
  <div className="flex items-center justify-center gap-0 w-full px-4">
    {steps.map((s, i) => (
      <React.Fragment key={i}>
        <div className="flex flex-col items-center">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-all duration-300
            ${i + 1 < current ? 'bg-gold text-navy' : i + 1 === current ? 'bg-navy text-white ring-2 ring-gold ring-offset-2' : 'bg-gray-100 text-gray-400'}`}>
            {i + 1 < current ? <Check className="w-4 h-4" /> : i + 1}
          </div>
          <span className={`text-[9px] font-bold uppercase tracking-wider mt-1 whitespace-nowrap transition-colors
            ${i + 1 === current ? 'text-navy' : i + 1 < current ? 'text-gold' : 'text-gray-300'}`}>
            {s}
          </span>
        </div>
        {i < steps.length - 1 && (
          <div className={`flex-1 h-0.5 mb-5 mx-1 transition-colors duration-500 ${i + 1 < current ? 'bg-gold' : 'bg-gray-100'}`} />
        )}
      </React.Fragment>
    ))}
  </div>
);

// ─── Insurance type definitions ───────────────────────────────────────────────
const INSURANCE_TYPES = [
  {
    id: 'individual',
    Icon: User,
    label: 'Individual Health',
    sublabel: 'Just for you',
    desc: 'Comprehensive hospitalisation cover tailored to your age, health profile and lifestyle.',
    accent: 'bg-navy',
    highlight: 'hover:border-navy',
    highlight2: 'group-hover:text-navy',
  },
  {
    id: 'family',
    Icon: Users,
    label: 'Family Floater',
    sublabel: 'For your family',
    desc: 'Single plan, shared sum insured — covering spouse, children and parents under one policy.',
    accent: 'bg-teal',
    highlight: 'hover:border-teal',
    highlight2: 'group-hover:text-teal',
  },
  {
    id: 'group',
    Icon: Building2,
    label: 'Corporate / Group',
    sublabel: 'For your team',
    desc: 'Employee group mediclaim with bulk pricing, dependents cover and wellness add-ons.',
    accent: 'bg-gold text-navy',
    highlight: 'hover:border-gold',
    highlight2: 'group-hover:text-gold',
  },
  {
    id: 'travel',
    Icon: Plane,
    label: 'Travel Insurance',
    sublabel: 'For your trip',
    desc: 'Overseas medical emergencies, trip cancellation, baggage loss, and flight delay cover.',
    accent: 'bg-crimson',
    highlight: 'hover:border-crimson',
    highlight2: 'group-hover:text-crimson',
  },
];

const memberOptions = [
  { lbl: 'Self Only',               m: 1, c: 'Individual' },
  { lbl: 'Me + Spouse',             m: 2, c: 'Family Floater' },
  { lbl: 'Me + 1 Kid',              m: 2, c: 'Family Floater' },
  { lbl: 'Me + 2 Kids',             m: 3, c: 'Family Floater' },
  { lbl: 'Me + Spouse + 1 Kid',     m: 3, c: 'Family Floater' },
  { lbl: 'Me + Spouse + 2 Kids',    m: 4, c: 'Family Floater' },
  { lbl: 'Both Parents',            m: 2, c: 'Family Floater' },
  { lbl: 'Self + Parents',          m: 3, c: 'Family Floater' },
  { lbl: 'Self + Spouse + Parents', m: 4, c: 'Family Floater' },
];

const HEALTH_CONDITIONS = [
  { id: 'smoker',           lbl: 'Smoking / Tobacco' },
  { id: 'alcohol',          lbl: 'Alcohol Consumption' },
  { id: 'diabetic',         lbl: 'Diabetes' },
  { id: 'hypertension',     lbl: 'Hypertension (High BP)' },
  { id: 'heartCondition',   lbl: 'Heart Disease / Bypass' },
  { id: 'thyroid',          lbl: 'Thyroid Disorder' },
  { id: 'cholesterol',      lbl: 'High Cholesterol' },
  { id: 'asthma',           lbl: 'Asthma / COPD' },
  { id: 'obesity',          lbl: 'Obesity (BMI ≥ 30)' },
  { id: 'cancer',           lbl: 'Cancer / Tumor History' },
  { id: 'kidneyIssue',      lbl: 'Kidney Disease / Stones' },
  { id: 'liverIssue',       lbl: 'Liver Disease' },
  { id: 'neurological',     lbl: 'Neurological Disorder' },
  { id: 'mentalHealth',     lbl: 'Mental Health Condition' },
  { id: 'arthritis',        lbl: 'Arthritis / Joint Issues' },
  { id: 'bloodDisorder',    lbl: 'Blood Disorder' },
  { id: 'recentSurgery',    lbl: 'Surgery in last 2 yrs' },
  { id: 'regularMedication',lbl: 'On Regular Medication' },
  { id: 'none',             lbl: 'No Pre-existing Conditions' },
];

const LOADING_MSGS = ['Checking 25 insurers...', 'Calculating your premium...', 'Applying health profile...', 'Finding the best deals...', 'Almost ready...'];

// ─── Main Component ───────────────────────────────────────────────────────────
const GetQuote = () => {
  const navigate = useNavigate();
  const { quoteData, setQuoteData } = useQuoteStore();

  const [step, setStep]     = useState(0);
  const [dir, setDir]       = useState(1);
  const [msgIdx, setMsgIdx] = useState(0);

  const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm({
    resolver: zodResolver(step1Schema),
    defaultValues: quoteData,
  });

  const selectedState = watch('state');
  const [cities, setCities] = useState(selectedState && CITIES_BY_STATE[selectedState] ? CITIES_BY_STATE[selectedState] : []);

  useEffect(() => {
    if (selectedState && CITIES_BY_STATE[selectedState]) {
      setCities(CITIES_BY_STATE[selectedState]);
      setValue('city', '');
    } else {
      setCities([]);
    }
  }, [selectedState, setValue]);

  const insType = quoteData.insuranceType || 'individual';

  // ── Per-member health state (family floater) ──
  const [activeMemberIdx, setActiveMemberIdx] = useState(0);
  const [membersHealthLocal, setMembersHealthLocal] = useState([]);

  const deriveMembersFromLabel = (lbl, selfName) => {
    if (!lbl) return [{ relation: 'Self', customName: selfName || 'Self', age: '' }];
    const members = [];
    members.push({ relation: 'Self', customName: selfName || 'Self', age: '' });
    if (lbl.includes('Spouse')) members.push({ relation: 'Spouse', customName: 'Spouse', age: '' });
    if (lbl.includes('2 Kid')) {
      members.push({ relation: 'Child', customName: 'Child 1', age: '' });
      members.push({ relation: 'Child', customName: 'Child 2', age: '' });
    } else if (lbl.includes('1 Kid') || lbl.includes('Kid')) {
      members.push({ relation: 'Child', customName: 'Child 1', age: '' });
    }
    if (lbl.includes('Both Parents')) {
      members.push({ relation: 'Parent', customName: 'Father', age: '' });
      members.push({ relation: 'Parent', customName: 'Mother', age: '' });
    } else if (lbl.includes('Parents') || lbl.includes('Parent')) {
      members.push({ relation: 'Parent', customName: 'Father', age: '' });
      members.push({ relation: 'Parent', customName: 'Mother', age: '' });
    }
    return members;
  };

  useEffect(() => {
    if (step === 3 && insType === 'family' && quoteData.members > 1) {
      const derived = deriveMembersFromLabel(quoteData.memberLabel, quoteData.name);
      const emptyConditions = { smoker:false, alcohol:false, diabetic:false, hypertension:false, heartCondition:false, thyroid:false, cholesterol:false, asthma:false, obesity:false, cancer:false, kidneyIssue:false, liverIssue:false, neurological:false, mentalHealth:false, arthritis:false, bloodDisorder:false, recentSurgery:false, regularMedication:false, none:false };
      if (membersHealthLocal.length !== derived.length) {
        setMembersHealthLocal(derived.map(m => ({ ...m, conditions: { ...emptyConditions } })));
      }
    }
  }, [step, insType, quoteData.members, quoteData.memberLabel]);

  // Step 4: loading screen → navigate based on insurance type
  useEffect(() => {
    if (step !== 4) return;
    const interval = setInterval(() => setMsgIdx(p => Math.min(p + 1, LOADING_MSGS.length - 1)), 700);
    const timeout  = setTimeout(() => {
      const pendingCheckout = sessionStorage.getItem('pendingCheckout');
      if (pendingCheckout) {
        sessionStorage.removeItem('pendingCheckout');
        navigate(`/checkout/${pendingCheckout}`);
      } else if (insType === 'travel') navigate('/plans/travel');
      else if (insType === 'group') navigate('/plans/group');
      else navigate('/plans');
    }, 3500);
    return () => { clearInterval(interval); clearTimeout(timeout); };
  }, [step, insType, navigate]);

  const next = (data) => { if (data) setQuoteData(data); setDir(1);  setStep(s => s + 1); };
  const back = ()      => { setDir(-1); setStep(s => s - 1); };

  const slide = {
    enter:  (d) => ({ x: d > 0 ? 40 : -40, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit:   (d) => ({ x: d < 0 ? 40 : -40, opacity: 0 }),
  };

  const toggleCondition = (id) => {
    const reset = { smoker:false,alcohol:false,diabetic:false,hypertension:false,heartCondition:false,thyroid:false,cholesterol:false,asthma:false,obesity:false,cancer:false,kidneyIssue:false,liverIssue:false,neurological:false,mentalHealth:false,arthritis:false,bloodDisorder:false,recentSurgery:false,regularMedication:false,none:false };
    if (id === 'none') setQuoteData({ ...reset, none: !quoteData.none });
    else               setQuoteData({ [id]: !quoteData[id], none: false });
  };

  const STEP_LABELS = {
    individual: ['Basic Info', 'Who to Cover', 'Health Check'],
    family:     ['Basic Info', 'Who to Cover', 'Health Check'],
    group:      ['Basic Info', 'Company Info', 'Coverage'],
    travel:     ['Basic Info', 'Trip Details', 'Health Check'],
  };
  const stepLabels = STEP_LABELS[insType] || STEP_LABELS.individual;

  // ── Container shared between all steps ──
  return (
    <div className="min-h-screen bg-[#F4F6FB] pt-24 pb-16 flex flex-col items-center px-4">

      {/* ── STEP 0: TYPE SELECTION ─────────────────────────── */}
      {step === 0 && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-3xl">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/30 text-gold px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
              <ShieldPlus className="w-3.5 h-3.5" /> IRDAI Approved Marketplace
            </div>
            <h1 className="text-3xl md:text-4xl font-serif text-navy mb-3">What are you looking to insure?</h1>
            <p className="text-mid-gray text-sm max-w-md mx-auto">Select the product that fits your need — we'll build a custom quote form from there.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {INSURANCE_TYPES.map(({ id, Icon, label, sublabel, desc, accent, highlight }) => (
              <motion.button
                key={id}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => { setQuoteData({ insuranceType: id }); next(); }}
                className={`group relative bg-white rounded-2xl border-2 border-gray-100 p-6 text-left shadow-sm hover:shadow-xl transition-all duration-300 ${highlight}`}
              >
                <div className={`w-12 h-12 rounded-xl ${accent} text-white flex items-center justify-center mb-5 shadow-md`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-[10px] font-black uppercase tracking-widest text-mid-gray mb-1">{sublabel}</div>
                <h3 className="text-lg font-bold text-navy mb-2 group-hover:text-gold transition-colors">{label}</h3>
                <p className="text-xs text-mid-gray leading-relaxed">{desc}</p>
                <div className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="w-4 h-4 text-gold" />
                </div>
              </motion.button>
            ))}
          </div>

          <p className="text-center text-xs text-mid-gray mt-8">
            Trusted by 1.2 Lakh+ customers &nbsp;·&nbsp; Comparing 25+ insurers &nbsp;·&nbsp; Free & no-spam
          </p>
        </motion.div>
      )}

      {/* ── STEPS 1–4: FORM CARD ───────────────────────────── */}
      {step >= 1 && (
        <div className="w-full max-w-2xl">

          {/* Type badge */}
          <div className="flex items-center justify-between mb-6">
            <button onClick={() => setStep(0)} className="flex items-center gap-2 text-sm font-bold text-mid-gray hover:text-navy transition-colors">
              ← Change type
            </button>
            <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold ${
              insType === 'travel' ? 'bg-crimson/10 text-crimson' :
              insType === 'group'  ? 'bg-gold/15 text-gold' :
              insType === 'family' ? 'bg-teal/10 text-teal' : 'bg-navy/10 text-navy'
            }`}>
              {insType === 'travel' && <Plane className="w-3.5 h-3.5" />}
              {insType === 'group'  && <Building2 className="w-3.5 h-3.5" />}
              {insType === 'family' && <Users className="w-3.5 h-3.5" />}
              {insType === 'individual' && <User className="w-3.5 h-3.5" />}
              {INSURANCE_TYPES.find(t => t.id === insType)?.label}
            </div>
          </div>

          {/* Card */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">

            {/* Step indicator (steps 1–3 only) */}
            {step <= 3 && (
              <div className="px-8 pt-8 pb-6 border-b border-gray-50">
                <StepIndicator steps={stepLabels} current={step} />
              </div>
            )}

            <div className="p-8 md:p-10">
              <AnimatePresence custom={dir} mode="wait">

                {/* ══ STEP 1: PERSONAL INFO ═══════════════════════════ */}
                {step === 1 && (
                  <motion.form key="s1" custom={dir} variants={slide} initial="enter" animate="center" exit="exit"
                    transition={{ duration: 0.25 }} onSubmit={handleSubmit(next)} className="space-y-7">

                    <div>
                      <h2 className="text-2xl font-serif text-navy mb-1">Tell us about yourself</h2>
                      <p className="text-sm text-mid-gray">Your information is encrypted and used only for your quote.</p>
                    </div>

                    {/* Personal */}
                    <Section title="Personal Details">
                      <div className="grid grid-cols-2 gap-4">
                        <FloatInput label="Full Name" icon={User} error={errors.name?.message} {...register('name')} />
                        <FloatInput label="Date of Birth" icon={CalendarDays} error={errors.dob?.message}
                          type="date" max={new Date().toISOString().split('T')[0]} {...register('dob')} />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <FloatInput label="Mobile Number (+91)" icon={Phone} error={errors.phone?.message}
                          inputMode="numeric" maxLength={10} {...register('phone')} />
                        <SelectField label="Gender" error={errors.gender?.message} {...register('gender')}>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other / Prefer not to say</option>
                        </SelectField>
                      </div>
                    </Section>

                    {/* Contact */}
                    <Section title="Contact Details">
                      <FloatInput label="Email Address" icon={Mail} type="email" error={errors.email?.message} {...register('email')} />
                      <div className="grid grid-cols-2 gap-4">
                        <SelectField label="Occupation" icon={Briefcase} {...register('occupation')}>
                          <option value="">Select Occupation</option>
                          <option>Salaried — Private Sector</option>
                          <option>Salaried — Government / PSU</option>
                          <option>Self-Employed / Business Owner</option>
                          <option>Freelancer / Consultant</option>
                          <option>Homemaker</option>
                          <option>Student</option>
                          <option>Retired</option>
                          <option>Other</option>
                        </SelectField>
                        <SelectField label="Annual Income" icon={IndianRupee} {...register('annualIncome')}>
                          <option value="">Select Range</option>
                          <option>Below ₹3 Lakhs</option>
                          <option>₹3 – 6 Lakhs</option>
                          <option>₹6 – 12 Lakhs</option>
                          <option>₹12 – 25 Lakhs</option>
                          <option>Above ₹25 Lakhs</option>
                        </SelectField>
                      </div>
                    </Section>

                    {/* Address */}
                    <Section title="Address Details">
                      <div className="grid grid-cols-3 gap-4">
                        <SelectField label="State" icon={MapPin} error={errors.state?.message} {...register('state')}>
                          <option value="">Select State</option>
                          {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                        </SelectField>
                        <SelectField label="City" icon={MapPin} error={errors.city?.message}
                          disabled={!selectedState} {...register('city')}>
                          <option value="">{selectedState ? 'Select City' : '— Select State —'}</option>
                          {cities.map(c => <option key={c} value={c}>{c}</option>)}
                          {selectedState && !cities.length && <option value="Other">Other City</option>}
                        </SelectField>
                        <FloatInput label="Pincode" icon={Hash} inputMode="numeric" maxLength={6}
                          error={errors.pincode?.message} {...register('pincode')} />
                      </div>
                    </Section>

                    <button type="submit"
                      className="w-full bg-navy text-white font-bold py-4 rounded-xl btn-hover shadow-lg
                        flex items-center justify-center gap-2 text-sm uppercase tracking-wider
                        hover:bg-gold hover:text-navy transition-colors duration-300">
                      Continue <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.form>
                )}

                {/* ══ STEP 2A: FAMILY MEMBERS ══════════════════════════ */}
                {step === 2 && (insType === 'individual' || insType === 'family') && (
                  <motion.div key="s2-fam" custom={dir} variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.25 }} className="space-y-7">
                    <div>
                      <h2 className="text-2xl font-serif text-navy mb-1">Who are we protecting?</h2>
                      <p className="text-sm text-mid-gray">Choose the family combination that fits your coverage need.</p>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {memberOptions.map((opt, i) => (
                        <button key={i}
                          onClick={() => { setQuoteData({ members: opt.m, coverType: opt.c, memberLabel: opt.lbl }); next(); }}
                          className="group border-2 border-gray-100 hover:border-navy rounded-xl p-4 text-center transition-all bg-gray-50 hover:bg-white hover:shadow-lg">
                          <div className="w-9 h-9 bg-navy text-white rounded-full flex items-center justify-center font-bold text-base mb-2 mx-auto group-hover:bg-gold group-hover:text-navy transition-colors shadow-sm">{opt.m}</div>
                          <div className="font-semibold text-navy text-xs leading-tight group-hover:text-gold transition-colors">{opt.lbl}</div>
                        </button>
                      ))}
                    </div>
                    <button onClick={back} className="text-sm font-bold text-mid-gray hover:text-navy underline w-full text-center transition-colors">← Back</button>
                  </motion.div>
                )}

                {/* ══ STEP 2B: CORPORATE / GROUP ═══════════════════════ */}
                {step === 2 && insType === 'group' && (
                  <motion.div key="s2-grp" custom={dir} variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.25 }} className="space-y-7">
                    <div>
                      <h2 className="text-2xl font-serif text-navy mb-1">Company & Team Details</h2>
                      <p className="text-sm text-mid-gray">We'll calculate the best group premium based on your team size and requirements.</p>
                    </div>

                    <Section title="Organisation">
                      <div className="relative">
                        <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        <input
                          value={quoteData.companyName || ''}
                          onChange={e => setQuoteData({ companyName: e.target.value })}
                          placeholder="Company / Organisation Name"
                          className="w-full pl-11 pr-4 py-3.5 rounded-xl border-2 border-gray-200 hover:border-gray-300 focus:border-gold focus:shadow-[0_0_0_3px_rgba(232,160,32,0.12)] focus:outline-none text-sm text-navy"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <SelectField label="Number of Employees" icon={Users}
                          value={quoteData.empCount || '10-50'}
                          onChange={e => setQuoteData({ empCount: e.target.value })}>
                          <option value="1-9">1–9 employees</option>
                          <option value="10-50">10–50 employees</option>
                          <option value="51-100">51–100 employees</option>
                          <option value="101-500">101–500 employees</option>
                          <option value="500+">500+ employees</option>
                        </SelectField>
                        <SelectField label="Cover per Employee" icon={IndianRupee}
                          value={quoteData.coverPerEmp || '5'}
                          onChange={e => setQuoteData({ coverPerEmp: e.target.value })}>
                          <option value="3">₹3 Lakhs / employee</option>
                          <option value="5">₹5 Lakhs / employee</option>
                          <option value="10">₹10 Lakhs / employee</option>
                          <option value="15">₹15 Lakhs / employee</option>
                          <option value="25">₹25 Lakhs / employee</option>
                        </SelectField>
                      </div>
                    </Section>

                    <Section title="Dependents Coverage (Optional)">
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { key: 'inclSpouse',   lbl: 'Spouse',   icon: '👫' },
                          { key: 'inclChildren', lbl: 'Children', icon: '👶' },
                          { key: 'inclParents',  lbl: 'Parents',  icon: '👴' },
                        ].map(({ key, lbl, icon }) => (
                          <button key={key}
                            onClick={() => setQuoteData({ [key]: !quoteData[key] })}
                            className={`p-4 rounded-xl border-2 text-center transition-all ${quoteData[key] ? 'border-navy bg-navy text-white' : 'border-gray-100 bg-gray-50 text-navy hover:border-navy hover:bg-white'}`}>
                            <div className="text-2xl mb-1">{icon}</div>
                            <div className="font-bold text-xs">{lbl}</div>
                            {quoteData[key] && <Check className="w-3 h-3 mx-auto mt-1" />}
                          </button>
                        ))}
                      </div>
                    </Section>

                    <Section title="Existing Policy">
                      <div className="grid grid-cols-2 gap-3">
                        {['No — Fresh Policy', 'Yes — Renewal / Portability'].map(opt => (
                          <button key={opt}
                            onClick={() => setQuoteData({ existingInsurance: opt.startsWith('Yes') })}
                            className={`py-3.5 rounded-xl border-2 text-sm font-bold transition-all ${(opt.startsWith('Yes') ? quoteData.existingInsurance : !quoteData.existingInsurance) ? 'bg-navy text-white border-navy' : 'border-gray-100 text-navy hover:border-navy bg-gray-50 hover:bg-white'}`}>
                            {opt}
                          </button>
                        ))}
                      </div>
                    </Section>

                    <div className="flex gap-3">
                      <button onClick={back} className="px-6 py-4 border-2 border-gray-200 text-navy rounded-xl font-bold hover:border-navy transition-colors">← Back</button>
                      <button onClick={() => next()} className="flex-1 bg-navy text-white font-bold py-4 rounded-xl btn-hover shadow-md flex items-center justify-center gap-2 text-sm uppercase tracking-wider hover:bg-gold hover:text-navy transition-colors">
                        Continue <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ══ STEP 2C: TRAVEL DETAILS ══════════════════════════ */}
                {step === 2 && insType === 'travel' && (
                  <motion.div key="s2-trv" custom={dir} variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.25 }} className="space-y-7">
                    <div>
                      <h2 className="text-2xl font-serif text-navy mb-1">Tell us about your trip</h2>
                      <p className="text-sm text-mid-gray">We'll match you with the best travel cover for your journey.</p>
                    </div>

                    <Section title="Destination">
                      <div className="grid grid-cols-2 gap-4">
                        <SelectField label="Destination Type" icon={Globe}
                          value={quoteData.destination || 'International'}
                          onChange={e => setQuoteData({ destination: e.target.value })}>
                          <option value="Domestic">Domestic (India)</option>
                          <option value="International">International (General)</option>
                          <option value="Schengen / Europe">Schengen / Europe</option>
                          <option value="USA / Canada">USA / Canada</option>
                          <option value="South-East Asia">South-East Asia</option>
                        </SelectField>
                        <SelectField label="Purpose of Travel" icon={Briefcase}
                          value={quoteData.tripPurpose || 'Leisure'}
                          onChange={e => setQuoteData({ tripPurpose: e.target.value })}>
                          <option value="Leisure">Leisure / Tourism</option>
                          <option value="Business">Business Trip</option>
                          <option value="Education">Study / Education Abroad</option>
                          <option value="Medical">Medical Treatment</option>
                          <option value="Pilgrimage">Pilgrimage</option>
                        </SelectField>
                      </div>
                    </Section>

                    <Section title="Trip Details">
                      <div className="grid grid-cols-2 gap-4">
                        <SelectField label="Trip Duration" icon={Clock}
                          value={quoteData.tripDuration || '8-15 days'}
                          onChange={e => setQuoteData({ tripDuration: e.target.value })}>
                          <option value="1-7 days">1–7 days</option>
                          <option value="8-15 days">8–15 days</option>
                          <option value="16-30 days">16–30 days</option>
                          <option value="31-60 days">31–60 days</option>
                          <option value="61-90 days">61–90 days</option>
                          <option value="Annual multi-trip">Annual Multi-Trip</option>
                        </SelectField>
                        <SelectField label="Number of Travellers" icon={UserPlus}
                          value={quoteData.travelMembers || 1}
                          onChange={e => setQuoteData({ travelMembers: Number(e.target.value) })}>
                          {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Traveller' : 'Travellers'}</option>)}
                        </SelectField>
                      </div>
                    </Section>

                    <Section title="Coverage Amount">
                      <div className="flex flex-wrap gap-2">
                        {quoteData.destination === 'Domestic'
                          ? [{ v: 5, l: '₹5 Lakhs' }, { v: 10, l: '₹10 Lakhs' }, { v: 20, l: '₹20 Lakhs' }].map(({ v, l }) => (
                              <button key={v} onClick={() => setQuoteData({ sumInsuredLakhs: v })}
                                className={`px-5 py-2.5 rounded-xl border-2 text-sm font-bold transition-all ${quoteData.sumInsuredLakhs === v ? 'bg-navy text-white border-navy' : 'border-gray-100 text-navy hover:border-navy bg-gray-50'}`}>{l}</button>
                            ))
                          : [{ v: '$50,000' }, { v: '$100,000' }, { v: '$250,000' }, { v: '$500,000' }, { v: '$1,000,000' }].map(({ v }) => (
                              <button key={v} onClick={() => setQuoteData({ sumInsuredUSD: v })}
                                className={`px-5 py-2.5 rounded-xl border-2 text-sm font-bold transition-all ${quoteData.sumInsuredUSD === v ? 'bg-navy text-white border-navy' : 'border-gray-100 text-navy hover:border-navy bg-gray-50'}`}>{v}</button>
                            ))
                        }
                      </div>
                    </Section>

                    <div className="flex gap-3">
                      <button onClick={back} className="px-6 py-4 border-2 border-gray-200 text-navy rounded-xl font-bold hover:border-navy transition-colors">← Back</button>
                      <button onClick={() => next()} className="flex-1 bg-navy text-white font-bold py-4 rounded-xl btn-hover shadow-md flex items-center justify-center gap-2 text-sm uppercase tracking-wider hover:bg-gold hover:text-navy transition-colors">
                        Continue <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ══ STEP 3: HEALTH DECLARATION — Individual / Single-member / Travel / Group ═══════════════════════ */}
                {step === 3 && (insType === 'individual' || insType === 'travel' || insType === 'group' || (insType === 'family' && (!quoteData.members || quoteData.members <= 1))) && (
                  <motion.div key="s3" custom={dir} variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.25 }} className="space-y-7">
                    <div>
                      <h2 className="text-2xl font-serif text-navy mb-1">Health Declaration</h2>
                      <p className="text-sm text-mid-gray">Select all conditions that apply. Accurate info ensures correct premium and smooth claims.</p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {HEALTH_CONDITIONS.map(({ id, lbl }) => {
                        const active = quoteData[id];
                        return (
                          <button key={id} onClick={() => toggleCondition(id)}
                            className={`p-3 rounded-xl border-2 text-left flex items-center gap-2.5 transition-all text-xs font-semibold
                              ${active
                                ? id === 'none'
                                  ? 'border-teal bg-teal/10 text-teal'
                                  : 'border-crimson bg-crimson/10 text-crimson'
                                : 'border-gray-100 bg-gray-50 text-gray-500 hover:border-gray-200 hover:bg-white'}`}>
                            <span className={`w-4 h-4 rounded-md border-2 flex-shrink-0 flex items-center justify-center transition-colors
                              ${active ? id === 'none' ? 'bg-teal border-teal' : 'bg-crimson border-crimson' : 'border-gray-300'}`}>
                              {active && <Check className="w-2.5 h-2.5 text-white" />}
                            </span>
                            <span className="leading-tight">{lbl}</span>
                          </button>
                        );
                      })}
                    </div>

                    {(insType === 'individual' || insType === 'family') && (
                      <Section title="Sum Insured">
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                          <div>
                            <div className="font-bold text-navy text-sm">Total Coverage Amount</div>
                            <div className="text-xs text-mid-gray mt-0.5">Applies to all insured members</div>
                          </div>
                          <div className="relative">
                            <select value={quoteData.sumInsuredLakhs} onChange={e => setQuoteData({ sumInsuredLakhs: Number(e.target.value) })}
                              className="pl-3 pr-8 py-2.5 rounded-xl border-2 border-gray-200 focus:border-gold focus:outline-none font-bold bg-white text-navy text-sm cursor-pointer appearance-none">
                              <option value="3">₹3 Lakhs</option>
                              <option value="5">₹5 Lakhs</option>
                              <option value="10">₹10 Lakhs</option>
                              <option value="25">₹25 Lakhs</option>
                              <option value="50">₹50 Lakhs</option>
                              <option value="100">₹1 Crore</option>
                              <option value="200">₹2 Crore</option>
                            </select>
                            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                          </div>
                        </div>
                      </Section>
                    )}

                    <div className="flex gap-3">
                      <button onClick={back} className="px-6 py-4 border-2 border-gray-200 text-navy rounded-xl font-bold hover:border-navy transition-colors">← Back</button>
                      <button onClick={() => next()}
                        className="flex-1 bg-gold text-navy font-black py-4 rounded-xl btn-hover shadow-lg shadow-gold/20 flex items-center justify-center gap-2 uppercase tracking-wider text-sm">
                        Generate Quotes <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ══ STEP 3: HEALTH DECLARATION — Family Floater (per-member) ═══════════════════════ */}
                {step === 3 && insType === 'family' && quoteData.members > 1 && (
                  <motion.div key="s3-family" custom={dir} variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.25 }} className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-serif text-navy mb-1">Health Profile — Each Member</h2>
                      <p className="text-sm text-mid-gray">Configure health conditions individually for accurate premium calculation.</p>
                    </div>

                    {/* Member Tabs */}
                    <div className="flex gap-2 flex-wrap">
                      {membersHealthLocal.map((m, i) => (
                        <button key={i} onClick={() => setActiveMemberIdx(i)}
                          className={`px-4 py-2 rounded-xl text-sm font-bold transition-all border-2 ${i === activeMemberIdx ? 'bg-navy text-white border-navy' : 'border-gray-200 text-navy hover:border-navy bg-white'}`}>
                          {m.customName}
                          {Object.values(m.conditions).some(Boolean) && m.conditions.none === false && (
                            <span className="ml-2 w-2 h-2 rounded-full bg-crimson inline-block align-middle" />
                          )}
                        </button>
                      ))}
                    </div>

                    {/* Active Member Card */}
                    {membersHealthLocal[activeMemberIdx] && (
                      <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                        {/* Member name & DOB */}
                        <div className="grid grid-cols-2 gap-4 mb-5">
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-navy/60 mb-2">Member Name</label>
                            <input
                              value={membersHealthLocal[activeMemberIdx].customName}
                              onChange={e => setMembersHealthLocal(prev => prev.map((m, i) => i === activeMemberIdx ? { ...m, customName: e.target.value } : m))}
                              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-gold focus:outline-none text-sm text-navy bg-white"
                              placeholder="e.g. Rahul"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-navy/60 mb-2">
                              Date of Birth
                              {membersHealthLocal[activeMemberIdx].dob && (() => {
                                const diff = Date.now() - new Date(membersHealthLocal[activeMemberIdx].dob).getTime();
                                const age = Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
                                return <span className="ml-2 text-gold normal-case tracking-normal font-bold">({age} yrs)</span>;
                              })()}
                            </label>
                            <input
                              type="date"
                              max={new Date().toISOString().split('T')[0]}
                              value={membersHealthLocal[activeMemberIdx].dob || ''}
                              onChange={e => {
                                const dob = e.target.value;
                                const age = dob
                                  ? Math.floor((Date.now() - new Date(dob).getTime()) / (365.25 * 24 * 60 * 60 * 1000))
                                  : '';
                                setMembersHealthLocal(prev => prev.map((m, i) => i === activeMemberIdx ? { ...m, dob, age } : m));
                              }}
                              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-gold focus:outline-none text-sm text-navy bg-white"
                            />
                          </div>
                        </div>

                        {/* Health Conditions for this member */}
                        <div className="text-[10px] font-bold uppercase tracking-widest text-mid-gray mb-3">Pre-existing Conditions</div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {HEALTH_CONDITIONS.map(({ id, lbl }) => {
                            const active = membersHealthLocal[activeMemberIdx].conditions[id];
                            return (
                              <button key={id}
                                onClick={() => {
                                  setMembersHealthLocal(prev => prev.map((m, i) => {
                                    if (i !== activeMemberIdx) return m;
                                    const emptyReset = { smoker:false, alcohol:false, diabetic:false, hypertension:false, heartCondition:false, thyroid:false, cholesterol:false, asthma:false, obesity:false, cancer:false, kidneyIssue:false, liverIssue:false, neurological:false, mentalHealth:false, arthritis:false, bloodDisorder:false, recentSurgery:false, regularMedication:false, none:false };
                                    if (id === 'none') return { ...m, conditions: { ...emptyReset, none: !m.conditions.none } };
                                    return { ...m, conditions: { ...m.conditions, [id]: !m.conditions[id], none: false } };
                                  }));
                                }}
                                className={`p-3 rounded-xl border-2 text-left flex items-center gap-2.5 transition-all text-xs font-semibold
                                  ${active
                                    ? id === 'none'
                                      ? 'border-teal bg-teal/10 text-teal'
                                      : 'border-crimson bg-crimson/10 text-crimson'
                                    : 'border-gray-100 bg-white text-gray-500 hover:border-gray-200'}`}>
                                <span className={`w-4 h-4 rounded-md border-2 flex-shrink-0 flex items-center justify-center transition-colors
                                  ${active ? id === 'none' ? 'bg-teal border-teal' : 'bg-crimson border-crimson' : 'border-gray-300'}`}>
                                  {active && <Check className="w-2.5 h-2.5 text-white" />}
                                </span>
                                <span className="leading-tight">{lbl}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Navigation between members */}
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-mid-gray">Member {activeMemberIdx + 1} of {membersHealthLocal.length}</span>
                      <div className="flex gap-2">
                        {activeMemberIdx > 0 && (
                          <button onClick={() => setActiveMemberIdx(i => i - 1)} className="px-4 py-2 border-2 border-gray-200 text-navy rounded-xl font-bold hover:border-navy transition-colors">
                            ← Previous
                          </button>
                        )}
                        {activeMemberIdx < membersHealthLocal.length - 1 && (
                          <button onClick={() => setActiveMemberIdx(i => i + 1)} className="px-5 py-2 bg-navy text-white rounded-xl font-bold hover:bg-navy/80 transition-colors">
                            Next Member →
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Sum Insured */}
                    <div className="flex items-center justify-between p-4 bg-white rounded-xl border-2 border-gray-100">
                      <div>
                        <div className="font-bold text-navy text-sm">Total Coverage Amount</div>
                        <div className="text-xs text-mid-gray mt-0.5">Shared sum insured across all members</div>
                      </div>
                      <div className="relative">
                        <select value={quoteData.sumInsuredLakhs} onChange={e => setQuoteData({ sumInsuredLakhs: Number(e.target.value) })}
                          className="pl-3 pr-8 py-2.5 rounded-xl border-2 border-gray-200 focus:border-gold focus:outline-none font-bold bg-white text-navy text-sm cursor-pointer appearance-none">
                          <option value="3">₹3 Lakhs</option>
                          <option value="5">₹5 Lakhs</option>
                          <option value="10">₹10 Lakhs</option>
                          <option value="25">₹25 Lakhs</option>
                          <option value="50">₹50 Lakhs</option>
                          <option value="100">₹1 Crore</option>
                          <option value="200">₹2 Crore</option>
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button onClick={back} className="px-6 py-4 border-2 border-gray-200 text-navy rounded-xl font-bold hover:border-navy transition-colors">← Back</button>
                      <button
                        onClick={() => {
                          setQuoteData({ membersHealth: membersHealthLocal });
                          next();
                        }}
                        className="flex-1 bg-gold text-navy font-black py-4 rounded-xl btn-hover shadow-lg shadow-gold/20 flex items-center justify-center gap-2 uppercase tracking-wider text-sm">
                        Generate Quotes <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ══ STEP 4: LOADING ════════════════════════════════════ */}
                {step === 4 && (
                  <motion.div key="s4" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center text-center py-10">
                    <div className="relative w-36 h-36 mb-10">
                      <div className="absolute inset-0 radar-sweep rounded-full opacity-60" />
                      <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-xl absolute inset-2">
                        <motion.div animate={{ scale: [1, 1.08, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
                          <ShieldPlus className="w-12 h-12 text-navy" />
                        </motion.div>
                      </div>
                      <motion.div animate={{ scale: [1, 1.8], opacity: [0.4, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}
                        className="absolute inset-0 bg-gold rounded-full pointer-events-none" />
                    </div>
                    <motion.h2 key={msgIdx} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                      className="text-xl font-serif text-navy mb-4 h-7">{LOADING_MSGS[msgIdx]}</motion.h2>
                    <div className="w-full max-w-xs h-2.5 bg-gray-100 rounded-full overflow-hidden shadow-inner">
                      <motion.div initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 3.5, ease: 'easeInOut' }}
                        className="h-full bg-gradient-to-r from-navy to-gold rounded-full" />
                    </div>
                    <p className="text-mid-gray mt-5 text-xs font-medium tracking-widest uppercase">Syncing with IRDAI databases</p>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default GetQuote;
