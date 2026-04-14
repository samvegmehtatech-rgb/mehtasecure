import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, ArrowRight, Tag, TrendingUp, Heart, Shield, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const HARDCODED_ARTICLES = [
  {
    title: 'How to Choose the Right Health Insurance Plan in 2025',
    excerpt: 'With 25+ insurers competing for your attention, picking the right policy can feel overwhelming. Our expert guide breaks down the 7 key factors you must evaluate before committing.',
    category: 'Buying Guide',
    color: 'from-navy to-navy-light',
    tag: 'Most Read',
    badge: 'Most Read',
    read_time: '8 min read',
    slug: 'choose-right-health-insurance-2025',
    author: 'MehtaSecure Team',
    published: true,
    tags: ['health insurance', 'buying guide'],
  },
  {
    title: 'Top 5 Health Insurance Plans for Senior Citizens in India',
    excerpt: 'After 60, insurance gets expensive and restrictive. We analyzed every senior-specific plan to find the 5 that actually offer value — with low waiting periods and high claim ratios.',
    category: 'Senior Health',
    color: 'from-teal to-teal/70',
    tag: 'Trending',
    badge: 'Trending',
    read_time: '6 min read',
    slug: 'senior-citizen-health-insurance-plans',
    author: 'MehtaSecure Team',
    published: true,
    tags: ['senior citizen', 'health insurance'],
  },
  {
    title: 'Section 80D Tax Benefits: Save Up to ₹75,000 on Health Insurance',
    excerpt: 'Most policy holders leave significant tax money on the table. This complete guide shows you exactly how to maximize your 80D deductions for self, spouse, children and parents.',
    category: 'Tax & Finance',
    color: 'from-crimson to-crimson/70',
    tag: 'Tax Season',
    badge: 'Tax Season',
    read_time: '5 min read',
    slug: 'section-80d-tax-benefits-health-insurance',
    author: 'MehtaSecure Team',
    published: true,
    tags: ['80D', 'tax benefits'],
  },
  {
    title: 'Cashless vs Reimbursement Claims: Which is Better?',
    excerpt: 'Understanding the two claim modes can save you thousands and hours of stress during a medical emergency. Here\'s everything you need to know.',
    category: 'Claims Guide',
    color: 'from-gold to-gold-light',
    tag: 'Essential Read',
    badge: 'Essential Read',
    read_time: '4 min read',
    slug: 'cashless-vs-reimbursement-claims',
    author: 'MehtaSecure Team',
    published: true,
    tags: ['claims', 'cashless'],
  },
  {
    title: 'Family Floater vs Individual Plans: The Ultimate Comparison',
    excerpt: 'Should your whole family share one policy or have separate plans? The math might surprise you. We crunch the numbers for families of all sizes.',
    category: 'Buying Guide',
    color: 'from-navy-light to-teal',
    tag: 'Popular',
    badge: 'Popular',
    read_time: '7 min read',
    slug: 'family-floater-vs-individual-plans',
    author: 'MehtaSecure Team',
    published: true,
    tags: ['family floater', 'individual plan'],
  },
  {
    title: 'IRDAI New Rules 2025: What Policyholders Must Know',
    excerpt: 'The insurance regulator has introduced significant changes this year — from new minimum coverage mandates to updated claim rejection guidelines. Stay compliant and informed.',
    category: 'Regulation',
    color: 'from-teal to-navy',
    tag: 'Regulatory',
    badge: 'Regulatory',
    read_time: '6 min read',
    slug: 'irdai-new-rules-2025',
    author: 'MehtaSecure Team',
    published: true,
    tags: ['IRDAI', 'regulations'],
  },
];

// Color/icon map for display (Supabase blogs won't have JSX icons)
const CATEGORY_META = {
  'Buying Guide': { icon: <Shield className="w-6 h-6"/>, tagColor: 'bg-gold text-navy', color: 'from-navy to-navy-light' },
  'Senior Health': { icon: <Heart className="w-6 h-6"/>, tagColor: 'bg-teal text-white', color: 'from-teal to-teal/70' },
  'Tax & Finance': { icon: <TrendingUp className="w-6 h-6"/>, tagColor: 'bg-crimson text-white', color: 'from-crimson to-crimson/70' },
  'Claims Guide': { icon: <BookOpen className="w-6 h-6"/>, tagColor: 'bg-gold text-navy', color: 'from-gold to-gold-light' },
  'Regulation': { icon: <TrendingUp className="w-6 h-6"/>, tagColor: 'bg-teal text-white', color: 'from-teal to-navy' },
};

const getTagColor = (tag, category) => {
  const cm = CATEGORY_META[category];
  return cm?.tagColor || 'bg-gold text-navy';
};
const getColor = (category, fallbackColor) => {
  return CATEGORY_META[category]?.color || fallbackColor || 'from-navy to-navy-light';
};
const getIcon = (category) => {
  return CATEGORY_META[category]?.icon || <Shield className="w-6 h-6"/>;
};

const Blog = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('All');
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const categories = ['All', 'Buying Guide', 'Tax & Finance', 'Claims Guide', 'Senior Health', 'Regulation'];

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const { count } = await supabase
          .from('blogs')
          .select('*', { count: 'exact', head: true })
          .eq('published', true);

        if (!count || count === 0) {
          // Seed with hardcoded data
          const toInsert = HARDCODED_ARTICLES.map(a => ({
            title: a.title,
            slug: a.slug,
            excerpt: a.excerpt,
            content: '',
            author: a.author,
            category: a.category,
            tags: a.tags,
            read_time: a.read_time,
            badge: a.badge,
            published: true,
          }));
          await supabase.from('blogs').insert(toInsert);
        }

        const { data } = await supabase
          .from('blogs')
          .select('*')
          .eq('published', true)
          .order('created_at', { ascending: false });

        if (data && data.length > 0) {
          setArticles(data);
        } else {
          setArticles(HARDCODED_ARTICLES);
        }
      } catch {
        setArticles(HARDCODED_ARTICLES);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const filtered = activeCategory === 'All'
    ? articles
    : articles.filter(a => a.category === activeCategory);

  return (
    <div className="bg-off-white min-h-screen">
      {/* Hero */}
      <div className="bg-navy pt-32 pb-16 relative overflow-hidden">
        <div className="gradient-orb w-80 h-80 bg-gold/10 top-0 right-0"></div>
        <div className="gradient-orb w-64 h-64 bg-teal/10 bottom-0 left-0"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 glassmorphism px-4 py-2 rounded-full mb-4">
            <BookOpen className="w-4 h-4 text-gold"/>
            <span className="text-white text-xs font-bold uppercase tracking-widest">Resource Center</span>
          </div>
          <h1 className="text-5xl font-serif text-white mb-4">Health Insurance <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-gold-light">Insights</span></h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">Expert guides, tax tips, and claim advice — everything you need to make smarter insurance decisions.</p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white border-b border-gray-100 shadow-sm sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex gap-3 overflow-x-auto no-scrollbar">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-bold transition-all ${activeCategory === c ? 'bg-navy text-white shadow-md' : 'bg-gray-100 text-mid-gray hover:bg-navy/10 hover:text-navy'}`}
            >{c}</button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {loading ? (
          <div className="flex justify-center py-20">
            <RefreshCw className="w-8 h-8 animate-spin text-gold" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((article, i) => {
              const cardColor = getColor(article.category, article.color);
              const tagColor = getTagColor(article.tag || article.badge, article.category);
              const icon = getIcon(article.category);
              const navTarget = article.id ? `/blog/${article.id}` : (article.slug ? `/blog/${article.slug}` : `/blog/${i + 1}`);
              return (
                <motion.div
                  key={article.id || i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 cursor-pointer group"
                  onClick={() => navigate(navTarget)}
                >
                  {/* Card Header */}
                  <div className={`bg-gradient-to-br ${cardColor} p-8 relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-8 translate-x-8"></div>
                    <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-white mb-4">
                      {icon}
                    </div>
                    <span className={`text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider ${tagColor}`}>
                      {article.badge || article.tag}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Tag className="w-3 h-3 text-mid-gray"/>
                      <span className="text-xs font-bold text-mid-gray uppercase tracking-wider">{article.category}</span>
                      <span className="ml-auto flex items-center gap-1 text-xs text-mid-gray">
                        <Clock className="w-3 h-3"/> {article.read_time || article.readTime}
                      </span>
                    </div>
                    <h2 className="font-serif text-xl text-navy mb-3 leading-tight group-hover:text-gold transition-colors">{article.title}</h2>
                    <p className="text-sm text-mid-gray leading-relaxed mb-4 line-clamp-3">{article.excerpt}</p>

                    <button className="mt-5 w-full flex items-center justify-between text-sm font-bold text-navy hover:text-gold transition-colors group/btn">
                      <span>Read Full Article</span>
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform"/>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Expert CTA Banner */}
      <div className="bg-navy mx-4 md:mx-auto max-w-7xl rounded-3xl p-10 mb-12 relative overflow-hidden">
        <div className="gradient-orb w-64 h-64 bg-gold/10 top-0 right-0"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-3xl font-serif text-white mb-2">Still Confused? Talk to an Expert</h3>
            <p className="text-gray-300">Our certified insurance advisors will help you choose the right plan — <strong className="text-gold">100% free, no obligation.</strong></p>
          </div>
          <div className="flex gap-4 flex-shrink-0">
            <button onClick={() => navigate('/get-quote')} className="bg-gold text-navy px-8 py-4 rounded-full font-bold btn-hover shadow-lg shadow-gold/30 whitespace-nowrap">Get Free Quote</button>
            <a href="tel:18001234567" className="border-2 border-white text-white px-8 py-4 rounded-full font-bold btn-hover hover:bg-white hover:text-navy transition whitespace-nowrap">Call Us</a>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Blog;
