import { create } from 'zustand';
import { supabase } from '../lib/supabase';

const initDark = localStorage.getItem('mehtaDark') === 'true';
if (initDark) document.documentElement.classList.add('dark');

const getPersistedUser = () => {
  try { return JSON.parse(localStorage.getItem('mehtaUser')); } catch { return null; }
};

const getPersistedPolicies = (email) => {
  try {
    const all = JSON.parse(localStorage.getItem('mehtaPolicies') || '[]');
    // If stored policies have userId field, filter by current user; otherwise return all (legacy)
    if (!email) return all;
    const userPolicies = all.filter(p => p.userId === email);
    return userPolicies.length > 0 ? userPolicies : all.filter(p => !p.userId);
  } catch { return []; }
};

const persistedUser = getPersistedUser();

export const useAppStore = create((set, get) => ({
  user: persistedUser,
  isAuthenticated: !!persistedUser,
  isAdmin: persistedUser?.email === 'admin@mehtasecure.com',
  darkMode: initDark,
  purchasedPolicies: getPersistedPolicies(persistedUser?.email),
  supabaseUserId: localStorage.getItem('mehtaSupabaseUserId') || null,

  setUser: (userData) => {
    const prevUser = get().user;
    if (userData) {
      // Different user logging in — clear previous user's cached data
      if (prevUser && prevUser.email !== userData.email) {
        localStorage.removeItem('mehtaPolicies');
        localStorage.removeItem('mehtaClaims');
        set({ purchasedPolicies: [] });
      }
      localStorage.setItem('mehtaUser', JSON.stringify(userData));
    } else {
      localStorage.removeItem('mehtaUser');
    }
    set({
      user: userData,
      isAuthenticated: !!userData,
      isAdmin: userData?.email === 'admin@mehtasecure.com',
    });
  },

  setSupabaseUserId: (id) => {
    if (id) localStorage.setItem('mehtaSupabaseUserId', id);
    else localStorage.removeItem('mehtaSupabaseUserId');
    set({ supabaseUserId: id });
  },

  logout: () => {
    localStorage.removeItem('mehtaUser');
    localStorage.removeItem('mehtaPolicies');
    localStorage.removeItem('mehtaClaims');
    localStorage.removeItem('mehtaSupabaseUserId');
    set({ user: null, isAuthenticated: false, isAdmin: false, supabaseUserId: null, purchasedPolicies: [] });
  },

  addPolicy: (policy) => {
    const newPolicies = [...get().purchasedPolicies, { ...policy, id: 'MS' + Math.random().toString(36).substr(2, 9).toUpperCase() }];
    localStorage.setItem('mehtaPolicies', JSON.stringify(newPolicies));
    set({ purchasedPolicies: newPolicies });

    // Also save to Supabase (non-blocking, silent fail)
    const sid = get().supabaseUserId;
    if (sid) {
      const premAmt = parseInt(String(policy.premium).replace(/\D/g, '') || '0');
      supabase.from('policies').insert({
        id: newPolicies[newPolicies.length-1].id,
        user_id: sid,
        user_name: get().user?.name || '',
        user_email: get().user?.email || '',
        plan: policy.plan,
        company: policy.company,
        cover: policy.cover,
        premium: policy.premium,
        premium_amount: premAmt,
        status: policy.status || 'Active',
        nominee_name: policy.nomineeData?.name || '',
        nominee_relation: policy.nomineeData?.relation || '',
        nominee_phone: policy.nomineeData?.phone || '',
        purchase_date: new Date().toISOString().split('T')[0],
        start_date: new Date().toISOString().split('T')[0],
        renewal_date: new Date(Date.now() + 365*24*60*60*1000).toISOString().split('T')[0],
        plan_type: policy.planType || 'Health',
      }).then(() => {}).catch(() => {});
    }
  },

  updatePolicyStatus: (id, status) => {
    const newPolicies = get().purchasedPolicies.map(p => p.id === id ? { ...p, status } : p);
    localStorage.setItem('mehtaPolicies', JSON.stringify(newPolicies));
    set({ purchasedPolicies: newPolicies });
  },

  updatePolicyStatusSupabase: async (id, status) => {
    const newPolicies = get().purchasedPolicies.map(p => p.id === id ? { ...p, status } : p);
    localStorage.setItem('mehtaPolicies', JSON.stringify(newPolicies));
    set({ purchasedPolicies: newPolicies });
    try {
      await supabase.from('policies').update({ status }).eq('id', id);
    } catch {}
  },

  addClaimToSupabase: async (claimData) => {
    try {
      await supabase.from('claims').insert(claimData);
    } catch {}
  },

  toggleDarkMode: () => {
    const next = !get().darkMode;
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('mehtaDark', next);
    set({ darkMode: next });
  }
}));
