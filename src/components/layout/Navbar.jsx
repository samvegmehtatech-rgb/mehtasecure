import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppStore } from '../../store/appStore';
import { Menu, X, ShieldPlus, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, isAdmin, logout, darkMode, toggleDarkMode } = useAppStore();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Plans', path: '/plans' },
    { name: 'Compare', path: '/compare' },
    { name: 'Tax Benefits', path: '/tax-benefits' },
    { name: 'Blog', path: '/blog' },
  ];

  if (isAuthenticated) {
    if (isAdmin) navLinks.push({ name: 'Admin', path: '/admin' });
    else navLinks.push({ name: 'Dashboard', path: '/dashboard' });
  }

  const isHeroPage = ['/', '/blog', '/hospitals'].includes(location.pathname);
  const navTextColor = scrolled 
    ? 'text-gray-300' 
    : (isHeroPage ? 'text-white/90' : 'text-navy');

  return (
    <>
      <nav className={`fixed top-0 w-full z-[1000] transition-all duration-500 ${scrolled ? 'bg-navy/90 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3' : (isHeroPage ? 'bg-navy/30 backdrop-blur-md py-6' : 'bg-white shadow-md py-4 text-navy')}`}>
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2 group">
            <ShieldPlus className={`w-8 h-8 ${scrolled || isHeroPage ? 'text-gold' : 'text-navy'} group-hover:rotate-12 transition-transform duration-300 drop-shadow-[0_0_8px_rgba(232,160,32,0.8)]`} />
            <span className={`font-serif text-2xl ${scrolled || isHeroPage ? 'text-gold' : 'text-navy'} drop-shadow-md`}>MehtaSecure</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm tracking-wider uppercase transition relative group overflow-hidden ${location.pathname === link.path ? (scrolled || isHeroPage ? 'text-gold font-black' : 'text-navy font-black underline underline-offset-4 decoration-gold decoration-2') : (navTextColor + ' hover:text-gold font-semibold')}`}
              >
                {link.name}
                {isHeroPage && <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-gold transform origin-left transition-transform duration-300 ${location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <button
              onClick={toggleDarkMode}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition border ${scrolled || isHeroPage ? 'bg-white/10 hover:bg-gold/30 text-white border-white/20' : 'bg-navy/5 hover:bg-navy/10 text-navy border-navy/10'}`}
              title={darkMode ? 'Light Mode' : 'Dark Mode'}
            >
              {darkMode ? <Sun className="w-4 h-4 text-gold"/> : <Moon className="w-4 h-4"/>}
            </button>
            {isAuthenticated ? (
              <button 
                onClick={logout} 
                className={`text-sm font-bold uppercase tracking-wider transition ${scrolled || isHeroPage ? 'text-white hover:text-gold' : 'text-navy hover:text-gold-light'}`}
              >
                Logout
              </button>
            ) : (
              <Link 
                to="/login" 
                className={`text-sm font-bold uppercase tracking-wider transition ${scrolled || isHeroPage ? 'text-white hover:text-gold' : 'text-navy hover:text-gold-light'}`}
              >
                Login
              </Link>
            )}
            <Link to="/get-quote" className="bg-gradient-to-r from-gold to-gold-light text-navy px-6 py-2.5 rounded-full font-black text-sm btn-hover shadow-xl shadow-gold/20 flex items-center gap-2">
              Get Free Quote
            </Link>
          </div>

          <button className={`md:hidden p-2 rounded-lg ${scrolled || isHeroPage ? 'text-white' : 'text-navy'}`} onClick={() => setMobileMenuOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>


      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-[2000] bg-navy text-white flex flex-col"
          >
            <div className="p-4 flex justify-between items-center border-b border-white/10">
              <span className="font-serif text-2xl text-gold">MehtaSecure</span>
              <button onClick={() => setMobileMenuOpen(false)}><X className="w-6 h-6" /></button>
            </div>
            <div className="flex flex-col p-6 space-y-6">
              {navLinks.map((link) => (
                <Link key={link.path} to={link.path} onClick={() => setMobileMenuOpen(false)} className="text-xl font-bold uppercase">
                  {link.name}
                </Link>
              ))}
              <div className="pt-6 border-t border-white/10 flex flex-col space-y-4">
                {isAuthenticated ? (
                  <button onClick={() => { logout(); setMobileMenuOpen(false); }} className="text-left text-xl font-bold uppercase text-red-400">Logout</button>
                ) : (
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="text-xl font-bold uppercase text-gray-300">Login</Link>
                )}
                <Link to="/get-quote" onClick={() => setMobileMenuOpen(false)} className="bg-gold text-navy text-center py-4 rounded-xl font-bold text-lg uppercase shadow-lg shadow-gold/20">
                  Get Free Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
export default Navbar;
