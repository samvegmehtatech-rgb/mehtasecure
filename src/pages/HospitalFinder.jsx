import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Search, Phone, Clock, Hospital, CheckCircle, Star } from 'lucide-react';
import { supabase } from '../lib/supabase';

const HARDCODED_HOSPITALS = [
  { name: 'Apollo Hospitals', city: 'Mumbai', area: 'Navi Mumbai', beds: 710, rating: 4.8, accepted_plans: ['HDFC ERGO', 'Star Health', 'ICICI Lombard', 'Niva Bupa'], type: 'Multi-Specialty', timing: '24/7 Emergency', cashless: true },
  { name: 'Kokilaben Dhirubhai Ambani Hospital', city: 'Mumbai', area: 'Andheri West', beds: 750, rating: 4.9, accepted_plans: ['HDFC ERGO', 'Star Health', 'ICICI Lombard'], type: 'Super Specialty', timing: '24/7 Emergency', cashless: true },
  { name: 'Fortis Hospital', city: 'Mumbai', area: 'Mulund', beds: 280, rating: 4.7, accepted_plans: ['Star Health', 'Niva Bupa', 'HDFC ERGO'], type: 'Multi-Specialty', timing: '24/7 Emergency', cashless: true },
  { name: 'Hinduja Hospital', city: 'Mumbai', area: 'Mahim', beds: 350, rating: 4.6, accepted_plans: ['ICICI Lombard', 'HDFC ERGO', 'Bajaj Allianz'], type: 'Multi-Specialty', timing: '8am – 10pm', cashless: true },
  { name: 'Manipal Hospital', city: 'Bangalore', area: 'Whitefield', beds: 600, rating: 4.8, accepted_plans: ['HDFC ERGO', 'ManipalCigna', 'Star Health'], type: 'Super Specialty', timing: '24/7 Emergency', cashless: true },
  { name: 'Narayana Health City', city: 'Bangalore', area: 'Electronic City', beds: 1800, rating: 4.9, accepted_plans: ['HDFC ERGO', 'Star Health', 'ICICI Lombard', 'Niva Bupa', 'ManipalCigna'], type: 'Super Specialty', timing: '24/7 Emergency', cashless: true },
  { name: 'Aster CMI Hospital', city: 'Bangalore', area: 'Hebbal', beds: 400, rating: 4.7, accepted_plans: ['Aster Health', 'HDFC ERGO', 'Star Health'], type: 'Multi-Specialty', timing: '24/7 Emergency', cashless: true },
  { name: 'AIIMS Delhi', city: 'Delhi', area: 'Ansari Nagar', beds: 2400, rating: 4.9, accepted_plans: ['Star Health', 'HDFC ERGO', 'ICICI Lombard', 'Niva Bupa'], type: 'Government Super Specialty', timing: '24/7 Emergency', cashless: true },
  { name: 'Max Super Specialty Hospital', city: 'Delhi', area: 'Saket', beds: 500, rating: 4.7, accepted_plans: ['HDFC ERGO', 'Star Health', 'ICICI Lombard', 'Bajaj Allianz'], type: 'Super Specialty', timing: '24/7 Emergency', cashless: true },
  { name: 'Medanta The Medicity', city: 'Delhi', area: 'Gurugram', beds: 1250, rating: 4.8, accepted_plans: ['HDFC ERGO', 'Star Health', 'ICICI Lombard', 'Niva Bupa', 'ManipalCigna'], type: 'Super Specialty', timing: '24/7 Emergency', cashless: true },
  { name: 'Lilavati Hospital', city: 'Mumbai', area: 'Bandra', beds: 323, rating: 4.7, accepted_plans: ['Star Health', 'ICICI Lombard', 'Bajaj Allianz'], type: 'Multi-Specialty', timing: '24/7 Emergency', cashless: true },
  { name: 'Jaslok Hospital', city: 'Mumbai', area: 'Pedder Road', beds: 325, rating: 4.6, accepted_plans: ['HDFC ERGO', 'Niva Bupa', 'ICICI Lombard'], type: 'Multi-Specialty', timing: '8am – 8pm', cashless: false },
];

const cities = ['All', 'Mumbai', 'Delhi', 'Bangalore'];

const HospitalFinder = () => {
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('All');
  const [hospitals, setHospitals] = useState(HARDCODED_HOSPITALS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHospitals = async () => {
      try {
        const { count } = await supabase
          .from('hospitals')
          .select('*', { count: 'exact', head: true });

        if (!count || count === 0) {
          // Seed Supabase with hardcoded data
          await supabase.from('hospitals').insert(HARDCODED_HOSPITALS);
        }

        const { data } = await supabase
          .from('hospitals')
          .select('*')
          .order('rating', { ascending: false });

        if (data && data.length > 0) {
          setHospitals(data);
        }
      } catch {
        // Fall back to hardcoded data silently
      } finally {
        setLoading(false);
      }
    };
    fetchHospitals();
  }, []);

  const filtered = hospitals.filter(h => {
    const matchCity = city === 'All' || h.city === city;
    const plans = h.accepted_plans || h.insurers || [];
    const matchSearch = !search
      || h.name.toLowerCase().includes(search.toLowerCase())
      || (h.area || '').toLowerCase().includes(search.toLowerCase())
      || plans.some(i => i.toLowerCase().includes(search.toLowerCase()));
    return matchCity && matchSearch;
  });

  return (
    <div className="bg-off-white min-h-screen">
      {/* Hero */}
      <div className="bg-navy pt-32 pb-16 relative overflow-hidden">
        <div className="gradient-orb w-80 h-80 bg-teal/20 -top-20 right-0"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 glassmorphism px-4 py-2 rounded-full mb-4">
            <Hospital className="w-4 h-4 text-gold"/>
            <span className="text-white text-xs font-bold uppercase tracking-widest">19,000+ Partners</span>
          </div>
          <h1 className="text-5xl font-serif text-white mb-4">Find <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal to-gold">Network Hospitals</span></h1>
          <p className="text-gray-300 text-lg mb-8">Locate cashless hospitals near you and check which plans are accepted.</p>
          <div className="max-w-2xl mx-auto flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-mid-gray"/>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search hospital, area, or insurer..."
                className="w-full pl-12 pr-4 py-4 rounded-xl text-navy focus:outline-none focus:ring-2 focus:ring-gold shadow-xl"
              />
            </div>
            <select value={city} onChange={e => setCity(e.target.value)} className="px-5 py-4 rounded-xl bg-white text-navy font-bold focus:outline-none focus:ring-2 focus:ring-gold shadow-xl cursor-pointer">
              {cities.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap gap-6 justify-center">
          {[
            { label: 'Total Network', val: '19,000+' },
            { label: 'Cities Covered', val: '500+' },
            { label: 'Live Results', val: filtered.length, suffix: ' hospitals' },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-xl font-mono font-black text-navy">{s.val}{s.suffix || ''}</div>
              <div className="text-xs text-mid-gray font-bold uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((h, i) => {
            const plans = h.accepted_plans || h.insurers || [];
            const openTime = h.timing || h.open || '';
            return (
              <motion.div
                key={h.id || i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="bg-gradient-to-br from-navy to-navy-light p-5 flex justify-between items-start">
                  <div>
                    <div className="text-xs font-bold text-gold uppercase tracking-widest mb-1">{h.type}</div>
                    <h3 className="font-serif text-white text-lg leading-tight">{h.name}</h3>
                    <div className="flex items-center gap-1 mt-1.5 text-gray-300 text-sm">
                      <MapPin className="w-3.5 h-3.5 text-gold"/>
                      {h.area}, {h.city}
                    </div>
                  </div>
                  <div className="bg-white/10 backdrop-blur rounded-xl px-3 py-2 text-center flex-shrink-0 ml-2">
                    <div className="flex items-center gap-1 text-gold font-mono font-black"><Star className="w-3.5 h-3.5 fill-gold"/> {h.rating}</div>
                    <div className="text-[10px] text-gray-400 mt-0.5">{h.beds} beds</div>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3 text-sm">
                    <Clock className="w-4 h-4 text-teal flex-shrink-0"/>
                    <span className={`font-bold ${openTime.includes('24/7') ? 'text-teal' : 'text-mid-gray'}`}>{openTime}</span>
                  </div>
                  <div className="mb-4">
                    <p className="text-[10px] font-bold text-mid-gray uppercase tracking-widest mb-2">Accepted Plans</p>
                    <div className="flex flex-wrap gap-1.5">
                      {plans.map(ins => (
                        <span key={ins} className="text-xs bg-teal/10 text-teal px-2 py-1 rounded-full font-bold flex items-center gap-1">
                          <CheckCircle className="w-3 h-3"/> {ins}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button className="flex-1 bg-navy text-white py-2.5 rounded-xl text-sm font-bold btn-hover shadow-md flex items-center justify-center gap-2">
                      <Phone className="w-4 h-4"/> Get Directions
                    </button>
                    <button className="flex-1 border-2 border-navy text-navy py-2.5 rounded-xl text-sm font-bold btn-hover">
                      Check Cashless
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        {filtered.length === 0 && !loading && (
          <div className="text-center py-20 text-mid-gray">
            <Hospital className="w-16 h-16 mx-auto mb-4 opacity-30"/>
            <p className="text-lg font-bold">No hospitals found for "{search}"</p>
            <p className="text-sm mt-2">Try searching by city name or insurer name</p>
          </div>
        )}
      </div>
    </div>
  );
};
export default HospitalFinder;
