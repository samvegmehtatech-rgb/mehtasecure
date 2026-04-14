import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore } from './store/appStore';

import Layout from './components/layout/Layout';
import AppLayout from './components/layout/AppLayout';
import Home from './pages/Home';
import GetQuote from './pages/GetQuote';
import Plans from './pages/Plans';
import TravelPlans from './pages/TravelPlans';
import GroupPlans from './pages/GroupPlans';
import Compare from './pages/Compare';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import TaxBenefits from './pages/TaxBenefits';
import HospitalFinder from './pages/HospitalFinder';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import Profile from './pages/Profile';
import PolicyDetail from './pages/PolicyDetail';
import ClaimDetail from './pages/ClaimDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';

const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -12 }}
    transition={{ duration: 0.25, ease: 'easeInOut' }}
  >
    {children}
  </motion.div>
);

const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { isAuthenticated, isAdmin } = useAppStore();
  const location = useLocation();
  if (!isAuthenticated) return <Navigate to={`/login?returnTo=${encodeURIComponent(location.pathname)}`} replace />;
  if (requireAdmin && !isAdmin) return <Navigate to="/dashboard" replace />;
  return children;
};

const App = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Layout />}>
          <Route index element={<PageTransition><Home /></PageTransition>} />
          <Route path="get-quote" element={
            <ProtectedRoute>
              <PageTransition><GetQuote /></PageTransition>
            </ProtectedRoute>
          } />
          <Route path="plans" element={<PageTransition><Plans /></PageTransition>} />
          <Route path="plans/travel" element={<PageTransition><TravelPlans /></PageTransition>} />
          <Route path="plans/group" element={<PageTransition><GroupPlans /></PageTransition>} />
          <Route path="compare" element={<PageTransition><Compare /></PageTransition>} />
          <Route path="product/:id" element={<PageTransition><ProductDetail /></PageTransition>} />
          <Route path="checkout/:id" element={<PageTransition><Checkout /></PageTransition>} />
          <Route path="blog" element={<PageTransition><Blog /></PageTransition>} />
          <Route path="blog/:id" element={<PageTransition><BlogPost /></PageTransition>} />
          <Route path="tax-benefits" element={<PageTransition><TaxBenefits /></PageTransition>} />
          <Route path="hospitals" element={<PageTransition><HospitalFinder /></PageTransition>} />
          <Route path="login" element={<PageTransition><Login /></PageTransition>} />


          <Route path="about" element={<PageTransition><About /></PageTransition>} />
          <Route path="contact" element={<PageTransition><Contact /></PageTransition>} />
          <Route path="privacy-policy" element={<PageTransition><PrivacyPolicy /></PageTransition>} />
          <Route path="terms" element={<PageTransition><Terms /></PageTransition>} />

          <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
        </Route>

        {/* App pages — Navbar only, no Footer */}
        <Route path="/" element={<AppLayout />}>
          <Route path="dashboard" element={
            <ProtectedRoute>
              <PageTransition><Dashboard /></PageTransition>
            </ProtectedRoute>
          } />
          <Route path="admin" element={
            <ProtectedRoute requireAdmin={true}>
              <PageTransition><Admin /></PageTransition>
            </ProtectedRoute>
          } />
          <Route path="profile" element={
            <ProtectedRoute>
              <PageTransition><Profile /></PageTransition>
            </ProtectedRoute>
          } />
          <Route path="policy/:id" element={
            <ProtectedRoute>
              <PageTransition><PolicyDetail /></PageTransition>
            </ProtectedRoute>
          } />
          <Route path="claim/:id" element={
            <ProtectedRoute>
              <PageTransition><ClaimDetail /></PageTransition>
            </ProtectedRoute>
          } />
        </Route>
      </Routes>
    </AnimatePresence>
  );
};

export default App;
