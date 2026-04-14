import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight, CheckCircle2, ChevronRight, PlayCircle, Star, Phone, Quote, BadgeCheck, MapPin } from 'lucide-react';
import PlanCard from '../components/ui/PlanCard';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import AccordionFAQ from '../components/ui/AccordionFAQ';
import PremiumCalculator from '../components/calculator/PremiumCalculator';
import { PRODUCTS } from '../data/products';
import { COMPANIES } from '../data/companies';
import { FAQS } from '../data/faqs';

const TESTIMONIALS = [
  { name: 'Priya Sharma', city: 'Mumbai', plan: 'HDFC ERGO Optima Restore', rating: 5, review: 'MehtaSecure helped me find the perfect family floater in under 10 minutes. The comparison tool is incredible and claim settlement was cashless and hassle-free!', avatar: 'PS', claimAmt: '₹2.3 Lakhs', procedure: 'Cardiac Surgery' },
  { name: 'Rahul Verma', city: 'Delhi', plan: 'Star Health Comprehensive', rating: 5, review: 'As a senior citizen, finding affordable coverage was impossible. MehtaSecure found me a ₹5L plan at just ₹892/mo. The advisor explained everything patiently.', avatar: 'RV', claimAmt: '₹85,000', procedure: 'Hip Replacement' },
  { name: 'Ananya Iyer', city: 'Bangalore', plan: 'Niva Bupa Reassure 2.0', rating: 5, review: 'The chatbot helped me understand Room Rent Cap and OPD benefits instantly! Compared 3 plans side-by-side and made a confident decision. Highly recommend.', avatar: 'AI', claimAmt: '₹1.1 Lakhs', procedure: 'Appendix Surgery' },
  { name: 'Karan Mehta', city: 'Pune', plan: 'Care Plus Health', rating: 5, review: 'Switched from a terrible claim experience to Care Health via MehtaSecure. The transparency in showing claim ratios is what sets this platform apart.', avatar: 'KM', claimAmt: '₹3.8 Lakhs', procedure: 'Cancer Treatment' },
  { name: 'Neha Gupta', city: 'Chennai', plan: 'ICICI Lombard Complete', rating: 5, review: 'My employer insurance only covered ₹2L. MehtaSecure helped me top it up to ₹15L. The premium calculator was spot on and the checkout was incredibly smooth.', avatar: 'NG', claimAmt: '₹4.2 Lakhs', procedure: 'Maternity + NICU' },
  { name: 'Amit Singh', city: 'Hyderabad', plan: 'Aditya Birla Activ One', rating: 5, review: 'Being diabetic, I was worried no insurer would cover me. MehtaSecure found 4 plans that covered pre-existing conditions after a 2-year waiting period. Brilliant!', avatar: 'AS', claimAmt: '₹67,500', procedure: 'Dialysis Treatment' },
];

const TRUST_BADGES = [
  { label: 'IRDAI Approved', icon: '🏛️', sub: 'Reg. No. DB 784/04' },
  { label: 'ISO 27001', icon: '🔒', sub: 'Data Security Certified' },
  { label: 'PCI DSS', icon: '💳', sub: 'Payment Security' },
  { label: 'SSL Encrypted', icon: '🛡️', sub: '256-bit Encryption' },
  { label: 'RBI Compliant', icon: '🏦', sub: 'Payment Guidelines' },
  { label: 'IRDAI Broker', icon: '📋', sub: 'License No. 784' },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-off-white dark:bg-[#0D1117] min-h-screen">
      {/* SECTION 1: HERO */}
      <section className="relative pt-32 pb-32 overflow-hidden bg-navy">
        <div className="absolute inset-0 z-0 overflow-hidden">
           {/* Animated Gradient Orbs */}
           <div className="gradient-orb w-[600px] h-[600px] bg-teal/30 top-[-100px] left-[-200px]"></div>
           <div className="gradient-orb w-[500px] h-[500px] bg-gold/20 bottom-[-100px] right-[-100px]" style={{ animationDelay: '-5s' }}></div>
           <div className="gradient-orb w-[400px] h-[400px] bg-crimson/20 top-[20%] left-[60%]" style={{ animationDelay: '-10s' }}></div>
           
           <div className="absolute top-10 left-10 w-64 h-64 border border-white/5 rotate-45"></div>
           <div className="absolute bottom-10 right-20 w-96 h-96 rounded-full border border-white/5"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
             initial="hidden" animate="visible"
             variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
             className="w-full lg:w-3/5 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }} className="inline-flex flex-row items-center glassmorphism px-4 py-2 rounded-full mb-6">
               <span className="w-2.5 h-2.5 rounded-full bg-teal animate-pulse mr-2 shadow-[0_0_8px_#0F8B6C]"></span>
               <span className="text-xs font-bold text-white uppercase tracking-widest">IRDAI Approved</span>
            </motion.div>
            
            <motion.h1 variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }} className="text-5xl md:text-6xl lg:text-7xl text-white font-serif leading-tight mb-6 drop-shadow-lg">
              Health Insurance That Actually <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-gold-light italic">Cares</span> For You.
            </motion.h1>
            
            <motion.p variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }} className="text-lg md:text-xl text-gray-300 max-w-xl mb-10 leading-relaxed font-light">
              Compare 25+ top insurers. Transparent prices, no hidden terms, and instant policy issuance for your family's safety.
            </motion.p>
            
            <motion.div variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } }} className="flex flex-col sm:flex-row gap-6 mb-12 w-full sm:w-auto">
              <button onClick={() => navigate('/get-quote')} className="glow-border bg-gold text-navy px-8 py-4 rounded-full font-bold text-lg btn-hover shadow-[0_0_20px_rgba(232,160,32,0.4)] flex items-center justify-center">
                Get Free Quote <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              <button onClick={() => navigate('/plans')} className="glassmorphism text-white px-8 py-4 rounded-full font-bold text-lg btn-hover flex items-center justify-center transition-colors hover:bg-white/20">
                Explore Plans
              </button>
            </motion.div>
            
            <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }} transition={{ duration: 1, delay: 0.8 }} className="flex gap-10 items-center border-t border-white/10 pt-8 w-full justify-center lg:justify-start">
               <div><div className="text-3xl font-bold text-white"><AnimatedCounter end={19000} suffix="+" /></div><div className="text-xs text-gold uppercase tracking-widest font-bold mt-1">Network Hospitals</div></div>
               <div><div className="text-3xl font-bold text-white"><AnimatedCounter end={98} suffix="%" /></div><div className="text-xs text-gold uppercase tracking-widest font-bold mt-1">Claim Settlement</div></div>
            </motion.div>
          </motion.div>
          
          <motion.div 
             initial={{ opacity: 0, rotateY: 15, x: 50 }} 
             animate={{ opacity: 1, rotateY: 0, x: 0 }} 
             transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
             className="w-full lg:w-2/5 hidden lg:block perspective-1000"
          >
             <div className="glassmorphism rounded-3xl p-8 shadow-2xl relative transform preserve-3d group hover:rotate-2 transition-transform duration-500">
               <div className="absolute -top-5 -right-5 bg-gradient-to-r from-gold to-gold-light text-navy font-black px-6 py-2 rounded-full text-sm -rotate-6 shadow-[0_10px_20px_rgba(232,160,32,0.3)] z-20 tracker-widest uppercase">Live Rates</div>
               <div className="space-y-5 relative z-10">
                  {PRODUCTS.filter(p => [2, 4, 7].includes(p.companyId)).map((p, i) => (
                    <motion.div 
                      key={p.companyId} 
                      whileHover={{ scale: 1.05, x: 10 }}
                      className="bg-white/80 dark:bg-white/10 backdrop-blur-md rounded-2xl p-4 flex items-center gap-4 cursor-pointer border border-white/40 shadow-lg"
                    >
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white flex-shrink-0 shadow-inner" style={{backgroundColor: p.color}}>{p.short}</div>
                      <div className="flex-grow">
                        <div className="font-bold text-navy">{p.companyName}</div>
                        <div className="text-xs text-mid-gray bg-white/50 inline-block px-2 py-0.5 rounded mt-1">{p.name}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono text-navy font-black text-xl">₹{Math.round(p.baseRate*5/12)}<span className="text-[10px] text-mid-gray block -mt-1 font-sans font-normal">/mo</span></div>
                      </div>
                    </motion.div>
                  ))}
               </div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: INSURER MARQUEE */}
      <section className="bg-navy-light py-6 border-y border-white/10 overflow-hidden relative group">
        <div className="flex whitespace-nowrap animate-marquee group-hover:[animation-play-state:paused]">
           {COMPANIES.concat(COMPANIES).map((c, i) => (
             <div key={i} className="inline-flex items-center space-x-3 px-8 text-white opacity-60 hover:opacity-100 transition grayscale hover:grayscale-0 cursor-pointer">
                <span className="font-bold tracking-wider text-xl">{c.name}</span>
                <span className="text-gold">•</span>
             </div>
           ))}
        </div>
      </section>

      {/* LIVE STATS BAR */}
      <section className="bg-teal/10 dark:bg-teal/5 border-b border-teal/20 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
            {[
              { label: 'policies sold in last 24 hours', value: 47, prefix: '', suffix: '', live: true },
              { label: 'claims settled today', value: 2.3, prefix: '₹', suffix: 'Cr', live: true },
              { label: 'families covered this week', value: 1247, prefix: '', suffix: '+', live: false },
              { label: 'average savings vs direct', value: 18, prefix: '', suffix: '%', live: false },
            ].map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                className="flex items-center gap-2 text-sm">
                {stat.live && (
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-teal"></span>
                  </span>
                )}
                <span className="font-mono font-black text-teal text-lg">{stat.prefix}{stat.value.toLocaleString()}{stat.suffix}</span>
                <span className="text-mid-gray dark:text-gray-400">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRESS / AS SEEN IN */}
      <section className="py-10 bg-white dark:bg-[#161B22] border-b border-gray-100 dark:border-[#30363d]">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-xs uppercase tracking-widest font-bold text-mid-gray dark:text-gray-500 mb-8">As seen in</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
            {[
              { name: 'Economic Times', abbr: 'ET', style: 'font-black text-2xl italic' },
              { name: 'Mint', abbr: 'mint', style: 'font-serif text-2xl font-bold' },
              { name: 'NDTV', abbr: 'NDTV', style: 'font-black text-xl tracking-widest' },
              { name: 'Business Standard', abbr: 'BS', style: 'font-bold text-xl tracking-wide' },
              { name: 'The Hindu', abbr: 'The Hindu', style: 'font-serif text-lg font-bold' },
              { name: 'Forbes India', abbr: 'Forbes', style: 'font-black text-xl tracking-wider' },
            ].map((pub, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.1, filter: 'grayscale(0)' }}
                className="text-gray-300 dark:text-gray-600 hover:text-gray-500 dark:hover:text-gray-400 transition-all cursor-default select-none"
                style={{ filter: 'grayscale(1)' }}
                title={pub.name}>
                <span className={pub.style}>{pub.abbr}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: HOW IT WORKS */}
      <section className="py-24 bg-off-white dark:bg-[#0D1117]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mt-2 font-serif text-navy dark:text-[#E6EDF3]">Simplifying Health Insurance</h2>
            <p className="text-mid-gray dark:text-gray-400 mt-4 max-w-xl mx-auto">Get covered in less than 5 minutes. No paperwork, no hidden clauses, just peace of mind.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
             <div className="hidden lg:block absolute top-[60px] left-[15%] right-[15%] h-0.5 bg-gray-200 dark:bg-[#30363d] z-0"></div>
             {[ { n: 1, title: 'Share Details', desc: 'Tell us a bit about your family and health.' },
                { n: 2, title: 'Compare Plans', desc: 'Review top quotes sorted by value.' },
                { n: 3, title: 'Choose Coverage', desc: 'Customize features and add-ons.' },
                { n: 4, title: 'Get Insured', desc: 'Pay securely and get policy instantly.' }
             ].map((step) => (
                <motion.div whileHover={{ y: -5 }} key={step.n} className="bg-white dark:bg-[#1C2333] rounded-2xl p-8 border-l-4 border-transparent hover:border-gold shadow-lg hover:shadow-xl dark:shadow-black/30 transition relative z-10 group dark:border-l-[#30363d]">
                   <div className="absolute top-4 right-4 text-7xl font-sans font-black text-gray-50 dark:text-[#30363d] opacity-50 group-hover:text-gold/10 transition">{step.n}</div>
                   <div className="w-14 h-14 bg-navy dark:bg-gold text-white dark:text-navy rounded-full flex items-center justify-center font-serif text-2xl mb-6 shadow-md">{step.n}</div>
                   <h3 className="text-xl font-bold text-navy dark:text-[#E6EDF3] mb-2 relative z-10">{step.title}</h3>
                   <p className="text-sm text-mid-gray dark:text-gray-400 relative z-10">{step.desc}</p>
                </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURED PLANS */}
      <section className="py-24 bg-white dark:bg-[#161B22]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl mt-2 font-serif text-navy dark:text-[#E6EDF3]">Handpicked For You</h2>
              <p className="text-mid-gray dark:text-gray-400 mt-2">Based on claim settlement ratios and customer reviews.</p>
            </div>
            <button onClick={() => navigate('/plans')} className="text-gold font-bold hover:text-navy dark:hover:text-white transition flex items-center mt-4 md:mt-0">View All 25+ Plans <ChevronRight className="w-5 h-5 ml-1"/></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {PRODUCTS.filter(p => [2, 3, 6].includes(p.companyId)).map((p, i) => (
                <PlanCard key={p.companyId} plan={p} variant="featured" />
             ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: PREMIUM CALCULATOR */}
      <section className="py-24 bg-navy text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-16 items-center">
           <div className="w-full lg:w-1/2">
             <h2 className="text-3xl md:text-5xl font-serif mb-6 text-white leading-tight">Get An Exact Quote In Seconds</h2>
             <p className="text-gray-300 text-lg mb-8 leading-relaxed">Stop guessing. Use our exact premium engine to find out exactly how much you're going to pay, down to the last rupee.</p>
             <ul className="space-y-4 mb-8">
               <li className="flex items-center"><CheckCircle2 className="text-teal mr-3" /> Includes 18% GST Calculation</li>
               <li className="flex items-center"><CheckCircle2 className="text-teal mr-3" /> Real-time factor loading</li>
               <li className="flex items-center"><CheckCircle2 className="text-teal mr-3" /> Immediate access to detailed break-ups</li>
             </ul>
           </div>
           <div className="w-full lg:w-1/2">
             <PremiumCalculator />
           </div>
        </div>
      </section>

      {/* SECTION 6: WHY MEHTASECURE */}
      <section className="py-24 bg-off-white dark:bg-[#0D1117]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mt-2 font-serif text-navy dark:text-[#E6EDF3]">The MehtaSecure Advantage</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
               { title: "IRDAI Approved", icon: <ShieldCheck className="w-6 h-6"/> },
               { title: "19000+ Hospitals", icon: <CheckCircle2 className="w-6 h-6"/> },
               { title: "24/7 Expert Support", icon: <Phone className="w-6 h-6"/> },
               { title: "Instant Policy", icon: <PlayCircle className="w-6 h-6"/> },
               { title: "Best Price Guarantee", icon: <Star className="w-6 h-6"/> },
               { title: "100% Secure", icon: <ShieldCheck className="w-6 h-6"/> }
            ].map((feature, i) => (
              <motion.div whileHover={{ scale: 1.03 }} key={i} className="bg-white dark:bg-[#1C2333] p-6 rounded-xl border border-gray-100 dark:border-[#30363d] flex items-center space-x-4 shadow-sm hover:shadow-md dark:hover:shadow-black/40 transition group">
                 <div className="w-12 h-12 bg-navy/5 dark:bg-gold/10 text-navy dark:text-gold group-hover:bg-gold group-hover:text-white dark:group-hover:bg-gold dark:group-hover:text-navy rounded-full flex items-center justify-center transition">
                    {feature.icon}
                 </div>
                 <h4 className="font-bold text-navy dark:text-[#E6EDF3] text-lg">{feature.title}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: TRUST STRIP */}
      <section className="bg-navy py-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-gray-400 mb-6">Certified &amp; Compliant — Your Data &amp; Money is Fully Protected</p>
          <div className="flex flex-wrap justify-center gap-4">
            {TRUST_BADGES.map((b, i) => (
              <motion.div key={i} whileHover={{ y: -3 }} className="flex items-center gap-3 glassmorphism px-5 py-3 rounded-full">
                <span className="text-2xl">{b.icon}</span>
                <div>
                  <div className="text-white font-bold text-sm">{b.label}</div>
                  <div className="text-gray-400 text-[10px]">{b.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: TESTIMONIALS */}
      <section className="py-24 bg-off-white dark:bg-[#0D1117] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-gold/10 text-gold px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
              <Star className="w-3.5 h-3.5 fill-gold"/> 4.9 Average Rating
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-navy dark:text-[#E6EDF3] mb-4">Trusted by <span className="text-gold">1 Crore+</span> Families</h2>
            <p className="text-mid-gray dark:text-gray-400 text-lg max-w-xl mx-auto">Real customers, real claims, real success stories from across India.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} whileHover={{ y: -6 }} className="bg-white dark:bg-[#1C2333] rounded-2xl p-6 shadow-lg dark:shadow-black/30 border border-gray-100 dark:border-[#30363d] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-full -translate-y-8 translate-x-8"></div>
                <Quote className="w-8 h-8 text-gold/20 mb-4"/>
                <div className="flex gap-1 mb-3">{Array(t.rating).fill(0).map((_, j) => <Star key={j} className="w-4 h-4 text-gold fill-gold"/>)}</div>
                <p className="text-navy dark:text-[#C9D1D9] text-sm leading-relaxed mb-5 font-medium">{t.review}</p>
                <div className="bg-teal/5 dark:bg-teal/10 border border-teal/20 rounded-xl p-3 mb-4">
                  <div className="text-xs text-mid-gray dark:text-gray-400">Claim Settled</div>
                  <div className="font-mono font-black text-teal text-lg">{t.claimAmt}</div>
                  <div className="text-xs text-mid-gray dark:text-gray-400">{t.procedure}</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center font-bold text-gold text-sm">{t.avatar}</div>
                  <div><div className="font-bold text-navy dark:text-[#E6EDF3] text-sm">{t.name}</div><div className="text-xs text-mid-gray dark:text-gray-400">{t.city} • {t.plan}</div></div>
                  <BadgeCheck className="w-5 h-5 text-teal ml-auto flex-shrink-0" title="Verified Customer"/>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: EXPERT CTA BANNER */}
      <section className="py-6 bg-gradient-to-r from-teal to-navy">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="hidden md:flex -space-x-3">
              {['SK', 'RG', 'MP', 'AS'].map((av, i) => (<div key={i} className="w-12 h-12 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center text-white font-bold text-sm">{av}</div>))}
            </div>
            <div>
              <div className="text-white font-serif text-2xl font-bold">Still Confused? Talk to our Experts</div>
              <div className="text-teal-100 text-sm">Our IRDAI-certified advisors guide you — <strong className="text-gold">100% free, no obligation.</strong></div>
            </div>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <button onClick={() => navigate('/get-quote')} className="bg-white text-navy px-6 py-3 rounded-full font-bold btn-hover shadow-lg">Get Free Quote</button>
            <button onClick={() => navigate('/hospitals')} className="border-2 border-white text-white px-6 py-3 rounded-full font-bold btn-hover hover:bg-white hover:text-navy transition flex items-center gap-2">
              <MapPin className="w-4 h-4"/> Find Hospitals
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 10: FAQ */}
      <section className="py-24 bg-white dark:bg-[#161B22]">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mt-2 font-serif text-navy dark:text-[#E6EDF3]">Frequently Asked Questions</h2>
            <p className="text-mid-gray dark:text-gray-400 mt-4">Everything you need to know about purchasing health insurance.</p>
          </div>
          <AccordionFAQ faqs={FAQS.slice(0, 6)} />
        </div>
      </section>
      
    </div>
  );
};
export default Home;
