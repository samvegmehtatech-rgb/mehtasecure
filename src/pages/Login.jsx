import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppStore } from '../store/appStore';
import { supabase } from '../lib/supabase';
import { ShieldPlus, Mail, Lock, Smartphone, ArrowRight, CheckCircle, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setUser } = useAppStore();

  const returnTo = new URLSearchParams(location.search).get('returnTo') || '/dashboard';

  const [mode, setMode] = useState('email'); // 'email' | 'otp'
  const [otpStep, setOtpStep] = useState('phone'); // 'phone' | 'verify'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const startCountdown = () => {
    setCountdown(30);
    const t = setInterval(() => {
      setCountdown(c => { if (c <= 1) { clearInterval(t); return 0; } return c - 1; });
    }, 1000);
  };

  const sendOTP = (e) => {
    e.preventDefault();
    if (phone.replace(/\D/g, '').length < 10) { toast.error('Enter a valid 10-digit mobile number'); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOtpSent(true);
      setOtpStep('verify');
      startCountdown();
      toast.success('OTP sent to +91 ' + phone.slice(-10));
    }, 1200);
  };

  const verifyOTP = (e) => {
    e.preventDefault();
    const code = otp.join('');
    if (code.length < 6) { toast.error('Enter the 6-digit OTP'); return; }
    setLoading(true);
    setTimeout(async () => {
      setLoading(false);
      // Accept any 6-digit OTP for demo
      const userObj = { email: `user+${phone.slice(-4)}@mobile.in`, phone, role: 'user' };
      setUser(userObj);
      toast.success('Welcome to MehtaSecure!');
      // Sync user to Supabase (silent, non-breaking)
      try {
        const { data } = await supabase.from('users').upsert(
          { email: userObj.email, name: userObj.name || '', phone: userObj.phone || '', role: userObj.role || 'user' },
          { onConflict: 'email' }
        ).select('id').single();
        if (data?.id) useAppStore.getState().setSupabaseUserId(data.id);
      } catch {}
      navigate(returnTo);
    }, 1000);
  };

  const handleEmailLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(async () => {
      setLoading(false);
      if (email === 'admin@mehtasecure.com') {
        const userObj = { email, role: 'admin' };
        setUser(userObj);
        toast.success('Admin access granted!');
        // Sync user to Supabase (silent, non-breaking)
        try {
          const { data } = await supabase.from('users').upsert(
            { email: userObj.email, name: userObj.name || '', phone: userObj.phone || '', role: userObj.role || 'user' },
            { onConflict: 'email' }
          ).select('id').single();
          if (data?.id) useAppStore.getState().setSupabaseUserId(data.id);
        } catch {}
        navigate('/admin');
      } else if (email) {
        const userObj = { email, role: 'user' };
        setUser(userObj);
        toast.success('Welcome back!');
        // Sync user to Supabase (silent, non-breaking)
        try {
          const { data } = await supabase.from('users').upsert(
            { email: userObj.email, name: userObj.name || '', phone: userObj.phone || '', role: userObj.role || 'user' },
            { onConflict: 'email' }
          ).select('id').single();
          if (data?.id) useAppStore.getState().setSupabaseUserId(data.id);
        } catch {}
        navigate(returnTo);
      } else {
        toast.error('Enter your email and password');
      }
    }, 900);
  };

  const handleOtpInput = (val, i) => {
    const newOtp = [...otp];
    newOtp[i] = val.slice(-1);
    setOtp(newOtp);
    if (val && i < 5) document.getElementById(`otp-${i + 1}`)?.focus();
  };

  const handleKeyDown = (e, i) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0) document.getElementById(`otp-${i - 1}`)?.focus();
  };

  return (
    <div className="min-h-screen bg-navy flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background orbs */}
      <div className="gradient-orb w-96 h-96 bg-gold/10 top-0 left-0"></div>
      <div className="gradient-orb w-64 h-64 bg-teal/20 bottom-0 right-0"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <ShieldPlus className="w-10 h-10 text-gold drop-shadow-[0_0_8px_rgba(232,160,32,0.8)]" />
            <span className="font-serif text-3xl text-gold">MehtaSecure</span>
          </div>
          <p className="text-gray-300 text-sm">India's most trusted health insurance marketplace</p>
        </div>

        <div className="glassmorphism rounded-3xl p-8 shadow-2xl border border-white/10">
          <h1 className="text-2xl font-serif text-white mb-2 text-center">Welcome Back</h1>
          <p className="text-gray-400 text-sm text-center mb-6">Sign in to access your policy dashboard</p>

          {/* Mode Toggle */}
          <div className="flex bg-white/10 rounded-full p-1 mb-8">
            <button
              onClick={() => setMode('email')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-bold transition ${mode === 'email' ? 'bg-white text-navy shadow' : 'text-gray-300 hover:text-white'}`}
            >
              <Mail className="w-4 h-4"/> Email
            </button>
            <button
              onClick={() => { setMode('otp'); setOtpStep('phone'); setOtpSent(false); setOtp(['','','','','','']); }}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-bold transition ${mode === 'otp' ? 'bg-white text-navy shadow' : 'text-gray-300 hover:text-white'}`}
            >
              <Smartphone className="w-4 h-4"/> OTP Login
            </button>
          </div>

          <AnimatePresence mode="wait">
            {/* EMAIL LOGIN */}
            {mode === 'email' && (
              <motion.form key="email" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} onSubmit={handleEmailLogin} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-mid-gray" />
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-mid-gray" />
                    <input
                      type="password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
                    />
                  </div>
                </div>
                <p className="text-xs text-gray-400 text-center">Demo: admin@mehtasecure.com (any password)</p>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-gold to-gold-light text-navy font-black py-4 rounded-xl btn-hover shadow-xl shadow-gold/30 flex items-center justify-center gap-3 text-lg disabled:opacity-70"
                >
                  {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <><ArrowRight className="w-5 h-5"/> Login to Portal</>}
                </button>
              </motion.form>
            )}

            {/* OTP: PHONE */}
            {mode === 'otp' && otpStep === 'phone' && (
              <motion.form key="otp-phone" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} onSubmit={sendOTP} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Mobile Number</label>
                  <div className="flex gap-3">
                    <div className="bg-white/10 border border-white/20 rounded-xl px-4 py-4 text-white font-bold text-sm w-20 text-center flex-shrink-0">🇮🇳 +91</div>
                    <div className="relative flex-1">
                      <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-mid-gray" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        placeholder="9876543210"
                        className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 font-mono tracking-widest text-lg"
                      />
                    </div>
                  </div>
                </div>
                <p className="text-xs text-gray-400 text-center">A 6-digit OTP will be sent via SMS. Any 6 digits work for demo.</p>
                <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-gold to-gold-light text-navy font-black py-4 rounded-xl btn-hover shadow-xl shadow-gold/30 flex items-center justify-center gap-3 text-lg disabled:opacity-70">
                  {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <><Smartphone className="w-5 h-5"/> Send OTP</>}
                </button>
              </motion.form>
            )}

            {/* OTP: VERIFY */}
            {mode === 'otp' && otpStep === 'verify' && (
              <motion.form key="otp-verify" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} onSubmit={verifyOTP} className="space-y-6">
                <div className="text-center">
                  <div className="w-14 h-14 bg-teal rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg shadow-teal/30">
                    <Smartphone className="w-7 h-7 text-white"/>
                  </div>
                  <p className="text-white font-bold">OTP sent to +91 {phone}</p>
                  <p className="text-gray-400 text-sm mt-1">Enter the 6-digit code</p>
                </div>

                {/* OTP Boxes */}
                <div className="flex justify-center gap-3">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      id={`otp-${i}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={e => handleOtpInput(e.target.value, i)}
                      onKeyDown={e => handleKeyDown(e, i)}
                      className="w-12 h-14 text-center text-2xl font-mono font-black bg-white/10 border-2 border-white/20 rounded-xl text-gold focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 transition"
                    />
                  ))}
                </div>

                <div className="text-center text-sm text-gray-400">
                  {countdown > 0
                    ? <span>Resend in <span className="text-gold font-bold">{countdown}s</span></span>
                    : <button type="button" onClick={() => { startCountdown(); toast('OTP resent!'); }} className="text-gold font-bold hover:underline flex items-center gap-1 mx-auto"><RefreshCw className="w-3 h-3"/> Resend OTP</button>
                  }
                </div>

                <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-gold to-gold-light text-navy font-black py-4 rounded-xl btn-hover shadow-xl shadow-gold/30 flex items-center justify-center gap-3 text-lg disabled:opacity-70">
                  {loading ? <RefreshCw className="w-5 h-5 animate-spin"/> : <><CheckCircle className="w-5 h-5"/> Verify & Login</>}
                </button>
                <button type="button" onClick={() => setOtpStep('phone')} className="w-full text-gray-400 hover:text-white text-sm transition">← Change number</button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <p className="text-center text-gray-400 text-xs mt-6">By signing in, you agree to our Terms of Service and Privacy Policy</p>
      </motion.div>
    </div>
  );
};
export default Login;
