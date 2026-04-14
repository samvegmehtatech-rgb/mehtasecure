import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/appStore';
import { supabase } from '../lib/supabase';
import toast from 'react-hot-toast';
import { User, Shield, FileText, Save, RefreshCw, ChevronLeft } from 'lucide-react';

const GENDERS = ['Male', 'Female', 'Other'];
const INCOMES = ['Below ₹3 LPA', '₹3–6 LPA', '₹6–10 LPA', '₹10–20 LPA', '₹20–50 LPA', 'Above ₹50 LPA'];

const Profile = () => {
  const navigate = useNavigate();
  const { user, supabaseUserId } = useAppStore();

  const [form, setForm] = useState({
    name: user?.name || user?.email?.split('@')[0] || '',
    phone: user?.phone || '',
    dob: '',
    gender: '',
    occupation: '',
    annual_income: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [stats, setStats] = useState({ policies: 0, claims: 0 });

  useEffect(() => {
    const fetchProfile = async () => {
      if (!supabaseUserId) return;
      setLoading(true);
      try {
        const { data } = await supabase
          .from('users')
          .select('*')
          .eq('id', supabaseUserId)
          .single();
        if (data) {
          setForm(prev => ({
            ...prev,
            name: data.name || prev.name,
            phone: data.phone || prev.phone,
            dob: data.dob || '',
            gender: data.gender || '',
            occupation: data.occupation || '',
            annual_income: data.annual_income || '',
            city: data.city || '',
            state: data.state || '',
            pincode: data.pincode || '',
          }));
        }
        const [policiesRes, claimsRes] = await Promise.all([
          supabase.from('policies').select('id', { count: 'exact', head: true }).eq('user_id', supabaseUserId),
          supabase.from('claims').select('id', { count: 'exact', head: true }).eq('user_id', supabaseUserId),
        ]);
        setStats({ policies: policiesRes.count || 0, claims: claimsRes.count || 0 });
      } catch {
        // silent fail
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [supabaseUserId]);

  const handleSave = async () => {
    if (!user?.email) { toast.error('Not logged in'); return; }
    setSaving(true);
    try {
      const { error } = await supabase.from('users').upsert(
        {
          email: user.email,
          name: form.name,
          phone: form.phone,
          dob: form.dob || null,
          gender: form.gender,
          occupation: form.occupation,
          annual_income: form.annual_income,
          city: form.city,
          state: form.state,
          pincode: form.pincode,
          role: user.role || 'user',
        },
        { onConflict: 'email' }
      );
      if (error) throw error;
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error('Failed to save profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const field = (label, key, type = 'text', options = null) => (
    <div>
      <label className="block text-xs font-bold text-mid-gray uppercase tracking-widest mb-1.5">{label}</label>
      {options ? (
        <select
          value={form[key]}
          onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
          className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 bg-white text-navy appearance-none cursor-pointer"
        >
          <option value="">Select {label}</option>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input
          type={type}
          value={form[key]}
          onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
          className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-navy"
          max={type === 'date' ? new Date().toISOString().split('T')[0] : undefined}
        />
      )}
    </div>
  );

  return (
    <div className="bg-off-white min-h-screen py-10">
      <div className="max-w-3xl mx-auto px-4">
        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-mid-gray hover:text-navy transition mb-6 text-sm font-medium"
        >
          <ChevronLeft className="w-4 h-4" /> Back
        </button>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-navy rounded-3xl p-8 mb-6 relative overflow-hidden">
          <div className="gradient-orb w-64 h-64 bg-gold/10 -top-16 right-0 absolute" />
          <div className="relative z-10 flex items-center gap-5">
            <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center font-black text-navy text-3xl shadow-lg shadow-gold/30 flex-shrink-0">
              {(form.name?.[0] || user?.email?.[0] || 'U').toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-serif text-white mb-1">{form.name || user?.email?.split('@')[0] || 'Your Profile'}</h1>
              <p className="text-gray-400 text-sm">{user?.email}</p>
              <span className="inline-block mt-2 text-xs bg-gold/20 text-gold px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                {user?.role || 'User'}
              </span>
            </div>
          </div>

          {/* Stats */}
          <div className="relative z-10 grid grid-cols-2 gap-4 mt-6">
            {[
              { label: 'Active Policies', val: stats.policies, icon: <Shield className="w-5 h-5" /> },
              { label: 'Claims Filed', val: stats.claims, icon: <FileText className="w-5 h-5" /> },
            ].map((s, i) => (
              <div key={i} className="bg-white/10 backdrop-blur rounded-2xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-gold/20 rounded-xl flex items-center justify-center text-gold">{s.icon}</div>
                <div>
                  <div className="text-2xl font-mono font-black text-white">{s.val}</div>
                  <div className="text-xs text-gray-400 font-medium">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Form */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center gap-3">
            <User className="w-5 h-5 text-gold" />
            <h2 className="text-xl font-serif text-navy font-bold">Edit Profile</h2>
          </div>

          {loading ? (
            <div className="p-12 text-center">
              <RefreshCw className="w-8 h-8 animate-spin text-gold mx-auto mb-3" />
              <p className="text-mid-gray text-sm">Loading profile...</p>
            </div>
          ) : (
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {field('Full Name', 'name')}
                {field('Phone Number', 'phone', 'tel')}
                {field('Date of Birth', 'dob', 'date')}
                {field('Gender', 'gender', 'text', GENDERS)}
                {field('Occupation', 'occupation')}
                {field('Annual Income', 'annual_income', 'text', INCOMES)}
                {field('City', 'city')}
                {field('State', 'state')}
                {field('Pincode', 'pincode')}
              </div>

              <div className="pt-4 border-t border-gray-100">
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="w-full bg-gradient-to-r from-gold to-gold-light text-navy font-black py-4 rounded-2xl btn-hover shadow-xl shadow-gold/20 flex items-center justify-center gap-3 text-lg disabled:opacity-70"
                >
                  {saving ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                  {saving ? 'Saving...' : 'Save Profile'}
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
