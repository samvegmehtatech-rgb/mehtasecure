import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Shield, Star, Users, TrendingUp, CheckCircle, HeartHandshake,
  Zap, Lock, Globe, Award, Phone, ArrowRight
} from 'lucide-react';

const STATS = [
  { val: '50,000+', label: 'Policies Issued', icon: <Shield className="w-6 h-6" /> },
  { val: '98%',     label: 'Claim Support Rate', icon: <CheckCircle className="w-6 h-6" /> },
  { val: '25+',     label: 'Insurer Partners', icon: <Globe className="w-6 h-6" /> },
  { val: '2024',    label: 'Established', icon: <Award className="w-6 h-6" /> },
];

const WHY_US = [
  { icon: <Shield className="w-7 h-7 text-gold" />, title: 'IRDAI Compliant', desc: 'Fully licensed insurance broking platform regulated by IRDAI for complete consumer protection.' },
  { icon: <Zap className="w-7 h-7 text-teal" />, title: 'Instant Quotes', desc: 'Get real-time quotes from 25+ insurers in under 2 minutes — no paperwork, no calls.' },
  { icon: <HeartHandshake className="w-7 h-7 text-gold" />, title: 'Claim Assistance', desc: 'Dedicated claims support team available to guide you through every step of your claim.' },
  { icon: <Lock className="w-7 h-7 text-teal" />, title: 'Data Security', desc: '256-bit SSL encryption and RBI-compliant payment processing to protect your information.' },
  { icon: <Users className="w-7 h-7 text-gold" />, title: 'Expert Advisors', desc: 'Certified insurance advisors with 10+ years of experience available for free consultation.' },
  { icon: <TrendingUp className="w-7 h-7 text-teal" />, title: 'Best Prices', desc: 'We negotiate directly with insurers to bring you the best premiums — guaranteed.' },
];

const TEAM = [
  { name: 'Rajesh Mehta', role: 'Founder & CEO', initials: 'RM', color: 'from-navy to-navy-light', bio: '20+ years in insurance sector. Ex-LIC and HDFC Life senior executive.' },
  { name: 'Priya Sharma', role: 'Head of Products', initials: 'PS', color: 'from-teal to-teal/70', bio: 'Certified actuary. Designed health products for 3 major insurers.' },
  { name: 'Arjun Patel', role: 'Chief Technology Officer', initials: 'AP', color: 'from-gold to-gold-light', bio: 'Built fintech platforms serving 5M+ users. IIT Bombay alumni.' },
  { name: 'Kavya Nair', role: 'Head of Claims', initials: 'KN', color: 'from-crimson to-crimson/70', bio: '15 years in health insurance claims. 98% customer satisfaction record.' },
];

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-off-white min-h-screen">
      {/* Hero */}
      <div className="bg-navy pt-32 pb-20 relative overflow-hidden">
        <div className="gradient-orb w-96 h-96 bg-gold/10 top-0 right-0 absolute" />
        <div className="gradient-orb w-64 h-64 bg-teal/10 bottom-0 left-0 absolute" />
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 glassmorphism px-4 py-2 rounded-full mb-6">
            <Shield className="w-4 h-4 text-gold" />
            <span className="text-white text-xs font-bold uppercase tracking-widest">About Us</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-serif text-white mb-6 leading-tight">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-gold-light">MehtaSecure</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            India's most trusted health insurance marketplace — helping families find the right coverage at the right price since 2024.
          </motion.p>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {[
            {
              title: 'Our Mission',
              icon: <Star className="w-8 h-8 text-gold" />,
              content: 'To democratize access to quality health insurance for every Indian family — regardless of income, location, or prior insurance experience. We make the complex simple.',
              color: 'border-gold',
              bg: 'bg-gold/5',
            },
            {
              title: 'Our Vision',
              icon: <Globe className="w-8 h-8 text-teal" />,
              content: 'A future where no Indian family faces financial ruin due to medical emergencies. We envision 100% health insurance penetration across India by 2030.',
              color: 'border-teal',
              bg: 'bg-teal/5',
            },
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className={`bg-white rounded-3xl p-8 shadow-lg border-l-4 ${item.color} ${item.bg}`}>
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${i === 0 ? 'bg-gold/10' : 'bg-teal/10'}`}>
                {item.icon}
              </div>
              <h2 className="text-2xl font-serif text-navy mb-4">{item.title}</h2>
              <p className="text-mid-gray leading-relaxed">{item.content}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats Bar */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="bg-navy rounded-3xl p-10 mb-20 relative overflow-hidden shadow-2xl">
          <div className="gradient-orb w-48 h-48 bg-gold/10 top-0 right-0 absolute" />
          <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((s, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 bg-gold/20 rounded-2xl flex items-center justify-center text-gold mx-auto mb-3">
                  {s.icon}
                </div>
                <div className="text-3xl font-mono font-black text-gold mb-1">{s.val}</div>
                <div className="text-gray-400 text-sm font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Why Choose Us */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif text-navy mb-4">Why Choose MehtaSecure?</h2>
            <p className="text-mid-gray max-w-xl mx-auto">We go beyond selling policies — we become your lifelong insurance partner.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_US.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.07 }} whileHover={{ y: -4 }}
                className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-xl transition-shadow">
                <div className="w-14 h-14 bg-navy/5 rounded-2xl flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-navy mb-2">{item.title}</h3>
                <p className="text-mid-gray text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif text-navy mb-4">Meet Our Team</h2>
            <p className="text-mid-gray max-w-xl mx-auto">Experienced professionals dedicated to simplifying insurance for you.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -4 }}
                className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow">
                <div className={`bg-gradient-to-br ${member.color} h-32 flex items-center justify-center relative`}>
                  <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                    <span className="text-2xl font-black text-white">{member.initials}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-navy text-base">{member.name}</h3>
                  <p className="text-xs text-gold font-bold uppercase tracking-wider mb-2">{member.role}</p>
                  <p className="text-mid-gray text-xs leading-relaxed">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="bg-navy rounded-3xl p-10 text-center relative overflow-hidden shadow-2xl">
          <div className="gradient-orb w-64 h-64 bg-gold/10 top-0 right-0 absolute" />
          <div className="relative z-10">
            <h3 className="text-3xl font-serif text-white mb-3">Ready to Get Protected?</h3>
            <p className="text-gray-300 mb-8 max-w-xl mx-auto">Join 50,000+ families who trust MehtaSecure for their health insurance needs.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => navigate('/get-quote')}
                className="bg-gold text-navy px-8 py-4 rounded-full font-black btn-hover shadow-lg shadow-gold/30 flex items-center gap-2 justify-center">
                Get Free Quote <ArrowRight className="w-5 h-5" />
              </button>
              <button onClick={() => navigate('/contact')}
                className="border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-navy transition flex items-center gap-2 justify-center">
                <Phone className="w-4 h-4" /> Talk to an Advisor
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
