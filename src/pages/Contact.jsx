import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase';
import toast from 'react-hot-toast';
import {
  Mail, Phone, MapPin, MessageSquare, Send, CheckCircle, RefreshCw, Map
} from 'lucide-react';

const SUBJECTS = [
  'General Inquiry',
  'Policy Support',
  'Claims Help',
  'Corporate/Group Plans',
  'Feedback',
];

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Valid email required';
    if (!form.subject) errs.subject = 'Please select a subject';
    if (!form.message.trim()) errs.message = 'Message is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const { error } = await supabase.from('leads').insert({
        id: 'L' + Date.now(),
        name: form.name,
        email: form.email,
        phone: form.phone,
        type: form.subject,
        status: 'In Consultation',
        notes: form.message,
        created_at: new Date().toISOString(),
      });
      if (error) throw error;
      setSubmitted(true);
      toast.success('Message sent! We\'ll respond within 24 hours.');
    } catch {
      toast.error('Failed to send message. Please try again or call us directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-off-white min-h-screen">
      {/* Hero */}
      <div className="bg-navy pt-32 pb-16 relative overflow-hidden">
        <div className="gradient-orb w-80 h-80 bg-gold/10 top-0 right-0 absolute" />
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 glassmorphism px-4 py-2 rounded-full mb-6">
            <MessageSquare className="w-4 h-4 text-gold" />
            <span className="text-white text-xs font-bold uppercase tracking-widest">Get in Touch</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl font-serif text-white mb-4">
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-gold-light">MehtaSecure</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg max-w-xl mx-auto">
            Our team of insurance experts is ready to help you find the perfect plan.
          </motion.p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Contact Info */}
          <div className="space-y-6">
            {[
              {
                icon: <MapPin className="w-6 h-6 text-gold" />,
                title: 'Office Address',
                lines: ['MehtaSecure Insurance Broking Pvt Ltd', 'Navrangpura, Ahmedabad - 380001', 'Gujarat, India'],
              },
              {
                icon: <Mail className="w-6 h-6 text-gold" />,
                title: 'Email Support',
                lines: ['support@mehtasecure.com', 'claims@mehtasecure.com'],
              },
              {
                icon: <Phone className="w-6 h-6 text-gold" />,
                title: 'Phone',
                lines: ['1800-123-4567 (Toll Free)', 'Mon–Sat, 9am–7pm IST'],
              },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex gap-4">
                <div className="w-12 h-12 bg-gold/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-navy mb-1">{item.title}</h3>
                  {item.lines.map((line, j) => (
                    <p key={j} className="text-sm text-mid-gray">{line}</p>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Map Placeholder */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 }}
              className="bg-navy rounded-2xl overflow-hidden shadow-sm h-40 relative flex items-center justify-center">
              <div className="gradient-orb w-32 h-32 bg-gold/10 top-0 right-0 absolute" />
              <div className="text-center relative z-10">
                <Map className="w-8 h-8 text-gold mx-auto mb-2" />
                <p className="text-white text-sm font-bold">View on Maps</p>
                <p className="text-gray-400 text-xs mt-1">Ahmedabad, Gujarat</p>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-3xl shadow-xl border border-gray-100 p-16 text-center">
                  <motion.div
                    initial={{ scale: 0 }} animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                    className="w-20 h-20 bg-teal rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-teal/30">
                    <CheckCircle className="w-10 h-10 text-white" />
                  </motion.div>
                  <h2 className="text-3xl font-serif text-navy mb-3">Message Received!</h2>
                  <p className="text-mid-gray mb-2">Thank you for reaching out to us.</p>
                  <p className="text-mid-gray mb-8">One of our advisors will contact you within <span className="font-bold text-navy">24 hours</span>.</p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }}
                    className="bg-navy text-white px-8 py-3 rounded-full font-bold btn-hover"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.div key="form"
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                  <div className="p-6 border-b border-gray-100 bg-navy">
                    <h2 className="text-xl font-serif text-white font-bold flex items-center gap-3">
                      <MessageSquare className="w-5 h-5 text-gold" /> Send Us a Message
                    </h2>
                    <p className="text-gray-400 text-sm mt-1">We typically respond within 2–4 business hours.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="p-8 space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold text-mid-gray uppercase tracking-widest mb-1.5">Full Name *</label>
                        <input
                          type="text"
                          value={form.name}
                          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                          placeholder="Your full name"
                          className={`w-full p-3.5 rounded-xl border focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 ${errors.name ? 'border-crimson' : 'border-gray-200'}`}
                        />
                        {errors.name && <p className="text-crimson text-xs mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-mid-gray uppercase tracking-widest mb-1.5">Email Address *</label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                          placeholder="you@example.com"
                          className={`w-full p-3.5 rounded-xl border focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 ${errors.email ? 'border-crimson' : 'border-gray-200'}`}
                        />
                        {errors.email && <p className="text-crimson text-xs mt-1">{errors.email}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold text-mid-gray uppercase tracking-widest mb-1.5">Phone Number</label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={e => setForm(f => ({ ...f, phone: e.target.value.replace(/\D/g, '').slice(0, 10) }))}
                          placeholder="10-digit mobile"
                          className="w-full p-3.5 rounded-xl border border-gray-200 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-mid-gray uppercase tracking-widest mb-1.5">Subject *</label>
                        <select
                          value={form.subject}
                          onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                          className={`w-full p-3.5 rounded-xl border focus:outline-none focus:border-gold appearance-none cursor-pointer ${errors.subject ? 'border-crimson' : 'border-gray-200'}`}
                        >
                          <option value="">Select a subject</option>
                          {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                        {errors.subject && <p className="text-crimson text-xs mt-1">{errors.subject}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-mid-gray uppercase tracking-widest mb-1.5">Message *</label>
                      <textarea
                        value={form.message}
                        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                        placeholder="Describe how we can help you..."
                        rows={5}
                        className={`w-full p-3.5 rounded-xl border focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 resize-none ${errors.message ? 'border-crimson' : 'border-gray-200'}`}
                      />
                      {errors.message && <p className="text-crimson text-xs mt-1">{errors.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-gold to-gold-light text-navy font-black py-4 rounded-2xl btn-hover shadow-xl shadow-gold/20 flex items-center justify-center gap-3 text-lg disabled:opacity-70"
                    >
                      {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                      {loading ? 'Sending...' : 'Send Message'}
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
