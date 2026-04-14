import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldPlus, Mail, Phone, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const PRESS_LOGOS = [
  { name: 'Economic Times', abbr: 'ET' },
  { name: 'Mint', abbr: 'MINT' },
  { name: 'NDTV', abbr: 'NDTV' },
  { name: 'Business Standard', abbr: 'BS' },
  { name: 'The Hindu', abbr: 'TH' },
  { name: 'Forbes India', abbr: 'FORBES' },
];

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-navy text-white border-t-4 border-gold">

      {/* ── PRESS MENTIONS STRIP ── */}
      <div className="border-b border-white/10 py-5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-8">
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-gray-500 flex-shrink-0">As Seen In</span>
            {PRESS_LOGOS.map((p) => (
              <div key={p.name} className="text-gray-500 hover:text-gray-300 transition font-black text-sm tracking-wider opacity-60 hover:opacity-100 cursor-default select-none">
                {p.abbr}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── NEWSLETTER BANNER ── */}
      <div className="bg-gradient-to-r from-teal/20 to-gold/10 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-xl text-white mb-1">Stay Ahead on Health & Insurance</h3>
            <p className="text-gray-400 text-sm">Tax tips, claim guides, and new plan alerts — delivered weekly. No spam, unsubscribe anytime.</p>
          </div>
          {subscribed ? (
            <div className="flex items-center gap-2 bg-teal/20 border border-teal/30 px-6 py-3 rounded-full flex-shrink-0">
              <CheckCircle2 className="w-5 h-5 text-teal" />
              <span className="text-teal font-bold text-sm">You're subscribed!</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-0 flex-shrink-0 w-full md:w-auto">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="px-5 py-3 rounded-l-full bg-white/10 border border-white/20 text-white placeholder-gray-400 text-sm focus:outline-none focus:border-gold focus:bg-white/15 w-full md:w-64 transition"
              />
              <button type="submit"
                className="px-5 py-3 bg-gold text-navy font-bold rounded-r-full text-sm btn-hover flex items-center gap-2 flex-shrink-0">
                Subscribe <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* ── MAIN FOOTER LINKS ── */}
      <div className="pt-14 pb-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">

            {/* Brand col */}
            <div className="lg:col-span-2 space-y-5">
              <Link to="/" className="flex items-center gap-2">
                <ShieldPlus className="w-8 h-8 text-gold" />
                <span className="font-serif text-2xl text-gold">MehtaSecure</span>
              </Link>
              <p className="text-gray-400 text-sm leading-relaxed">
                India's trusted health insurance marketplace — helping 1 Crore+ families find the right cover at the right price since 2019.
              </p>

              {/* App download badges */}
              <div className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-3">Download the App</p>
                <div className="flex gap-3">
                  <a href="#" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2.5 rounded-xl transition group">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                    <div>
                      <div className="text-[8px] text-gray-400 leading-none">Download on the</div>
                      <div className="text-xs font-bold leading-tight">App Store</div>
                    </div>
                  </a>
                  <a href="#" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2.5 rounded-xl transition">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white"><path d="M3.18 23.76c.3.17.64.22.98.14l12.08-6.98-2.55-2.55L3.18 23.76zm-1.6-2.25c-.09-.22-.14-.47-.14-.73V3.22c0-.26.05-.5.14-.72l.09-.09 10.2 10.2v.23L1.67 22.6l-.09-.09zm14.13-4.18l-2.81-1.62-2.84 2.84 2.55 2.55 3.1-1.79zM21.03 10.5l-2.5 1.44-2.84-2.84 2.84-2.84 2.52 1.45c.72.41.72 1.37-.02 1.79zM3.18.24L14.69 7.22l-2.55 2.55L1.67 1.42A1.07 1.07 0 013.18.24z"/></svg>
                    <div>
                      <div className="text-[8px] text-gray-400 leading-none">Get it on</div>
                      <div className="text-xs font-bold leading-tight">Google Play</div>
                    </div>
                  </a>
                </div>
              </div>

              {/* Social */}
              <div className="flex gap-3 pt-1">
                {[
                  { href: '#', label: 'LinkedIn', icon: <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/> },
                  { href: '#', label: 'Twitter/X', icon: <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.849L1.254 2.25H8.08l4.26 5.633 5.904-5.633zm-1.161 17.52h1.833L7.084 4.126H5.117z"/> },
                  { href: '#', label: 'Facebook', icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/> },
                  { href: '#', label: 'Instagram', icon: <><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></> },
                ].map(({ href, label, icon }) => (
                  <a key={label} href={href} aria-label={label}
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold hover:text-navy transition flex items-center justify-center text-gray-400 hover:text-navy">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div>
              <h4 className="font-bold text-sm uppercase tracking-widest text-gray-400 mb-5 pb-2 border-b border-white/10">Products</h4>
              <ul className="space-y-3">
                {[
                  { to: '/plans', label: 'Health Insurance' },
                  { to: '/plans/travel', label: 'Travel Insurance' },
                  { to: '/plans/group', label: 'Corporate / Group' },
                  { to: '/compare', label: 'Compare Plans' },
                  { to: '/tax-benefits', label: 'Tax Benefits (80D)' },
                ].map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to} className="text-gray-400 hover:text-gold transition text-sm flex items-center gap-2 group">
                      <span className="w-1 h-1 bg-gold/40 rounded-full group-hover:bg-gold transition" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-bold text-sm uppercase tracking-widest text-gray-400 mb-5 pb-2 border-b border-white/10">Company</h4>
              <ul className="space-y-3">
                {[
                  { to: '/blog', label: 'Blog & Guides' },
                  { to: '/hospitals', label: 'Hospital Finder' },
                  { to: '/get-quote', label: 'Get Free Quote' },
                  { href: '#', label: 'About Us' },
                  { href: '#', label: 'Careers' },
                  { href: '#', label: 'Press & Media' },
                ].map(({ to, href, label }) => (
                  <li key={label}>
                    {to ? (
                      <Link to={to} className="text-gray-400 hover:text-gold transition text-sm flex items-center gap-2 group">
                        <span className="w-1 h-1 bg-gold/40 rounded-full group-hover:bg-gold transition" />
                        {label}
                      </Link>
                    ) : (
                      <a href={href} className="text-gray-400 hover:text-gold transition text-sm flex items-center gap-2 group">
                        <span className="w-1 h-1 bg-gold/40 rounded-full group-hover:bg-gold transition" />
                        {label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold text-sm uppercase tracking-widest text-gray-400 mb-5 pb-2 border-b border-white/10">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-white font-bold text-sm">1800 123 4567</div>
                    <div className="text-gray-500 text-[10px]">Toll-free · Mon–Sat 8am–8pm</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-white text-sm">support@mehtasecure.com</div>
                    <div className="text-gray-500 text-[10px]">24–48 hr response</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                  <div className="text-gray-400 text-sm leading-relaxed">
                    MehtaSecure Tower, 14th Flr,<br />
                    Cyber City, DLF Phase 2,<br />
                    Gurugram, Haryana 122002
                  </div>
                </li>
                {/* WhatsApp CTA */}
                <li>
                  <a href="https://wa.me/918001234567?text=Hi%20MehtaSecure%2C%20I%20need%20help"
                    target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366]/20 border border-[#25D366]/30 text-[#25D366] px-4 py-2 rounded-full text-sm font-bold hover:bg-[#25D366]/30 transition">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.138.562 4.144 1.542 5.878L.057 23.882a.5.5 0 0 0 .618.622l6.133-1.59A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/></svg>
                    WhatsApp Us
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ── TRUST BADGES STRIP ── */}
      <div className="border-t border-white/10 py-5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-500">
            {['🏛️ IRDAI Reg. DB 784/04', '🔒 ISO 27001 Certified', '💳 PCI DSS Compliant', '🛡️ 256-bit SSL', '🏦 RBI Compliant'].map(b => (
              <span key={b} className="hover:text-gray-300 transition cursor-default">{b}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── BOTTOM BAR ── */}
      <div className="border-t border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} MehtaSecure Insurance Brokers Pvt. Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'IRDAI Guidelines', 'Grievance Policy'].map(l => (
              <a key={l} href="#" className="hover:text-gold transition">{l}</a>
            ))}
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-4 text-[10px] text-gray-600 leading-relaxed text-center">
          Insurance is the subject matter of solicitation. Visitors are hereby informed that their information submitted on the website may be shared with insurers. Product information is authentic and solely based on the information received from the insurers. © MehtaSecure is a registered Insurance Broker under IRDAI Broker License No. DB 784/04. CIN: U66010HR2019PTC123456. Registered Office: MehtaSecure Tower, Gurugram, Haryana.
        </div>
      </div>
    </footer>
  );
};
export default Footer;
