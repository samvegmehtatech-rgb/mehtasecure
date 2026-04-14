import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Clock, Tag, BookOpen, ChevronRight,
  CheckCircle2, Share2, BookmarkPlus, RefreshCw
} from 'lucide-react';
import { supabase } from '../lib/supabase';

const articles = [
  {
    id: 1,
    title: 'How to Choose the Right Health Insurance Plan in 2025',
    excerpt: 'With 25+ insurers competing for your attention, picking the right policy can feel overwhelming. Our expert guide breaks down the 7 key factors you must evaluate before committing.',
    category: 'Buying Guide',
    color: 'from-navy to-navy-light',
    tag: 'Most Read',
    tagColor: 'bg-gold text-navy',
    readTime: '8 min read',
    date: 'April 2, 2025',
    sections: ['Sum Insured vs Premium Trade-off', 'Network Hospital Coverage', 'Waiting Period Deep Dive', 'Claim Settlement Ratio Analysis'],
    keyTakeaways: [
      'Always choose sum insured at least 10x your monthly salary',
      'Prefer insurers with 95%+ claim settlement ratio',
      'Network hospitals should cover your nearest major hospital',
      'No-claim bonus can boost your cover by up to 150% over time'
    ],
    body: {
      'Sum Insured vs Premium Trade-off': `The most common mistake Indian policyholders make is choosing a low sum insured to save on premium. A ₹3 lakh policy may seem affordable, but a single cardiac surgery today can cost ₹5–8 lakhs. The extra ₹2,000–4,000 per year for ₹10 lakh cover is negligible compared to the financial safety it provides.\n\nA good rule of thumb: your sum insured should be at least 10 times your monthly take-home salary. For a family of four in a metro city, ₹15–25 lakhs is the recommended range. Family floater plans are cost-effective since the full amount is available to any member.\n\nAlso consider restoration benefit — top plans like HDFC ERGO Optima Restore and Niva Bupa Reassure 2.0 restore the full sum insured even within the same policy year if it gets exhausted. This is effectively doubling your coverage at minimal extra cost.`,
      'Network Hospital Coverage': `Network hospitals are where you can receive cashless treatment — the insurer pays the hospital directly, eliminating out-of-pocket expense at the time of hospitalization. Always verify that your preferred hospitals (especially in your city) are empanelled before buying.\n\nTop insurers like Star Health and HDFC ERGO have 14,000+ network hospitals across India. However, network quality matters more than quantity — confirm that the major multi-specialty hospitals in your city are included.\n\nFor tier-2 and tier-3 cities, government-run PSU insurers like New India Assurance often have broader government hospital networks. Premium private insurers focus more on metro hospitals but offer better digital claim processes.`,
      'Waiting Period Deep Dive': `Every health insurance policy has waiting periods — the time you must wait before certain conditions are covered. There are three types: initial waiting period (30–90 days for general illnesses), specific disease waiting period (2 years for listed conditions like hernia, cataract, kidney stones), and pre-existing disease (PED) waiting period (2–4 years for conditions you had before buying).\n\nThe IRDAI recently mandated that PED waiting periods cannot exceed 3 years for any insurer. Plans like Care Supreme and Niva Bupa have reduced PED waiting to just 1–2 years, making them ideal for people with diabetes or hypertension.\n\nDay-care procedures (over 500 procedures that don't require 24-hour hospitalization) should have zero waiting period. If a plan excludes day-care procedures, avoid it.`,
      'Claim Settlement Ratio Analysis': `The claim settlement ratio (CSR) is the percentage of claims an insurer pays out of total claims received. A CSR above 95% is excellent. HDFC ERGO leads with 97.1%, followed by Star Health at 96.5%.\n\nHowever, CSR alone is not enough. Also check the claim rejection reasons — some insurers reject claims on technicalities. Read customer reviews specifically about claim experience on platforms like Policybazaar and Google Reviews.\n\nThe incurred claim ratio (ICR) tells you how much of collected premium the insurer pays out as claims. An ICR of 60–80% is healthy — too low means the insurer is over-profitable by rejecting claims, too high means the insurer may face solvency issues.`
    }
  },
  {
    id: 2,
    title: 'Top 5 Health Insurance Plans for Senior Citizens in India',
    excerpt: 'After 60, insurance gets expensive and restrictive. We analyzed every senior-specific plan to find the 5 that actually offer value.',
    category: 'Senior Health',
    color: 'from-teal to-teal/70',
    tag: 'Trending',
    tagColor: 'bg-teal text-white',
    readTime: '6 min read',
    date: 'March 28, 2025',
    sections: ['Why Senior Plans Cost More', 'Top Plans Compared', 'OPD Benefits Breakdown', 'Pre-existing Disease Clauses'],
    keyTakeaways: [
      'Senior citizen premiums are 3–5x higher due to age-based loading',
      'Star Senior Citizen Red Carpet has no pre-medical test requirement',
      'Choose plans with OPD cover — senior citizens visit doctors frequently',
      'Co-payment clauses (10–20%) are common in senior plans — factor this in'
    ],
    body: {
      'Why Senior Plans Cost More': `Health insurance premiums for senior citizens (60+) are significantly higher due to age-based loading — insurers charge more because the probability of claims is much higher. A ₹10 lakh plan that costs ₹12,000/year for a 35-year-old can cost ₹45,000–65,000/year for a 65-year-old.\n\nAdditionally, many insurers impose co-payment clauses for senior citizens — meaning you pay 10–20% of every claim amount out of pocket. This keeps premiums manageable but means you still face some expense during hospitalization.\n\nMost standard health plans stop accepting new enrollments after age 65. Senior-specific plans like Star Senior Citizen Red Carpet, Care Senior, and New India Senior Mediclaim accept enrollment up to age 75–80.`,
      'Top Plans Compared': `Star Senior Citizen Red Carpet is the most popular senior plan, offering ₹1–25 lakh cover with no pre-medical tests required up to age 75. The co-payment is 30% for the first year, reducing to 10% from year 3 onward.\n\nCare Senior offers ₹3–10 lakh cover with an automatic restoration benefit. The premium for a 65-year-old for ₹5 lakh cover is approximately ₹28,000/year. It covers AYUSH treatments (Ayurveda, Yoga, Unani, Siddha, Homeopathy) — a major advantage for seniors.\n\nNiva Bupa Senior First is the premium option with coverage up to ₹25 lakhs, OPD benefits, and a 3-year PED waiting period. Ideal for seniors who want comprehensive coverage with minimal exclusions.`,
      'OPD Benefits Breakdown': `Outpatient Department (OPD) coverage is particularly valuable for senior citizens, who typically visit doctors 8–12 times per year for consultations, diagnostics, and prescription medications. Standard hospitalization plans don't cover these.\n\nCare Senior and Niva Bupa Senior First offer OPD benefits of ₹10,000–25,000 per year, covering doctor consultations, prescribed medicines, dental checkups, and diagnostic tests. This alone can save ₹8,000–15,000 annually.\n\nWhen evaluating OPD benefits, check the sublimits — some plans cap individual consultation reimbursements at ₹200–300, which is insufficient for specialist consultations that cost ₹500–1,500.`,
      'Pre-existing Disease Clauses': `Almost every senior citizen has at least one pre-existing condition — diabetes, hypertension, or orthopedic issues. How insurers handle these differs significantly.\n\nStar Senior Citizen Red Carpet covers pre-existing diseases after just 1 year (12 months) — among the shortest waiting periods for senior plans. Care Senior has a 2-year PED waiting period.\n\nFor diabetics specifically, Star Diabetes Safe and Care Freedom are specialized plans that cover diabetes-related complications from day one, including dialysis, retinopathy, and neuropathy. The premiums are higher, but the protection is comprehensive.`
    }
  },
  {
    id: 3,
    title: 'Section 80D Tax Benefits: Save Up to ₹75,000 on Health Insurance',
    excerpt: 'Most policy holders leave significant tax money on the table. This complete guide shows you exactly how to maximize your 80D deductions.',
    category: 'Tax & Finance',
    color: 'from-crimson to-crimson/70',
    tag: 'Tax Season',
    tagColor: 'bg-crimson text-white',
    readTime: '5 min read',
    date: 'March 20, 2025',
    sections: ['80D Limits for FY 2024-25', 'Self + Family Deductions', 'Senior Citizen Parent Benefits', 'Filing Process Step-by-Step'],
    keyTakeaways: [
      'Maximum 80D deduction is ₹75,000 if you have senior citizen parents',
      'You can claim deductions even if you pay premium for parents separately',
      'Health checkup costs (up to ₹5,000) are included within the 80D limit',
      'No GST rebate on premiums — but base premium is fully deductible'
    ],
    body: {
      '80D Limits for FY 2024-25': `Section 80D of the Income Tax Act allows deductions on health insurance premiums paid for self, spouse, children, and parents. For FY 2024-25, the maximum deduction is ₹25,000 for self + family (₹50,000 if you or your spouse is a senior citizen), plus ₹25,000 for parents (₹50,000 if parents are senior citizens).\n\nTotal maximum deduction: ₹75,000 per year (₹25,000 self/family + ₹50,000 senior citizen parents). At a 30% tax slab, this saves ₹22,500 in tax. At 20%, you save ₹15,000.\n\nPreventive health check-up costs (up to ₹5,000) are included within the overall 80D limit — not in addition to it. These can be claimed for cash payments too, unlike insurance premiums which require payment through banking channels.`,
      'Self + Family Deductions': `For a typical salaried individual aged 30–55 with a family floater plan, the 80D deduction works as follows: Premium paid for self, spouse, and dependent children qualifies for deduction up to ₹25,000 per year.\n\nIf your annual premium is ₹18,000, you can claim the full ₹18,000. If it's ₹32,000, you can only claim ₹25,000 — the limit is ₹25,000 regardless of actual premium. This is why splitting cover between a floater and individual top-up plans can maximize deductions.\n\nFor individuals/spouses above 60, the limit increases to ₹50,000. So if you're 62 with a ₹35,000 annual premium, you claim ₹35,000 fully.`,
      'Senior Citizen Parent Benefits': `This is where significant tax savings are often missed. If you pay health insurance premiums for your parents, you can claim an additional deduction — separate from your own. For parents below 60: up to ₹25,000. For parents above 60: up to ₹50,000.\n\nCritically, even if parents are not your legal dependents, you can still claim this deduction as long as you are paying their premiums. The premiums need not be part of a family floater — a separate senior citizen plan for parents qualifies.\n\nIf your parents don't have health insurance, you can claim up to ₹5,000 for preventive health checkups paid for them — even in cash. This small amount requires no documentation and is often overlooked.`,
      'Filing Process Step-by-Step': `To claim 80D, you need to fill in Section VI-A of your ITR form. Collect your insurance premium receipts for the financial year (April–March). Your insurer will provide Form 16A or a premium receipt.\n\nIn your ITR, under Chapter VIA deductions, enter the premium amounts for self/family and parents separately. Attach the premium receipt if filing offline. For online filing on the income tax portal, simply enter the amounts — no physical attachment is needed.\n\nImportant: Premiums paid in cash are not eligible for 80D (except preventive health checkups up to ₹5,000). Ensure you pay via NEFT, IMPS, debit/credit card, or UPI to maintain eligibility.`
    }
  },
  {
    id: 4,
    title: 'Cashless vs Reimbursement Claims: Which is Better?',
    excerpt: 'Understanding the two claim modes can save you thousands and hours of stress during a medical emergency.',
    category: 'Claims Guide',
    color: 'from-gold to-gold-light',
    tag: 'Essential Read',
    tagColor: 'bg-gold text-navy',
    readTime: '4 min read',
    date: 'March 15, 2025',
    sections: ['Cashless Claim Process', 'Reimbursement Timeline', 'Documents Required', 'Dos and Donts'],
    keyTakeaways: [
      'Always prefer cashless at network hospitals — faster and zero upfront payment',
      'Pre-authorization for planned hospitalization must be done 3 days in advance',
      'Keep all original bills and discharge summary — photocopies are rejected',
      'Reimbursement claims are typically settled within 7–15 working days'
    ],
    body: {
      'Cashless Claim Process': `In a cashless claim, the insurer settles the hospital bill directly with the hospital — you don't pay anything upfront (except for non-covered items). This is only available at network hospitals.\n\nFor planned hospitalization (surgery, procedures), submit a pre-authorization request at least 72 hours in advance. The hospital's insurance desk coordinates with your insurer's Third Party Administrator (TPA). For emergency hospitalization, notify the TPA within 24 hours of admission.\n\nThe cashless process: Admission → Insurance desk completes pre-auth form → TPA approves within 2–4 hours → Treatment proceeds → Discharge → TPA settles directly with hospital. You pay only for items not covered: personal care items, non-medical expenses, co-payment amount.`,
      'Reimbursement Timeline': `Reimbursement claims are filed after discharge when cashless was not available (non-network hospital or denied pre-auth). You pay the full bill and file for reimbursement later.\n\nTimeline: Claim filed within 30 days of discharge (most insurers) → Insurer reviews within 7 working days → If additional documents needed, 15 more days → Final settlement within 30 days of complete document submission.\n\nMost insurers aim to settle within 7–10 working days for straightforward claims. Complex cases involving surgeries and multiple departments can take 20–30 days. Star Health and HDFC ERGO consistently have the fastest reimbursement times according to IRDAI data.`,
      'Documents Required': `For cashless claims: Duly filled pre-authorization form, copy of insurance card/policy, valid photo ID of patient, treating doctor's prescription. The hospital handles most of this.\n\nFor reimbursement claims: Original hospital bills (itemized), discharge summary signed by treating doctor, prescriptions for all medicines, diagnostic reports with lab letterhead, attending physician's certificate, NEFT details for settlement.\n\nCritical: All bills must be originals. Insurers strictly reject photocopies. If you've lost originals, request certified copies from the hospital — insurers accept these. Never submit a claim without the discharge summary — it's the single most important document.`,
      'Dos and Donts': `DOs: Always carry your e-insurance card / health card to the hospital. Inform the insurer within 24 hours of emergency admission. Keep copies of all documents you submit. Take photos of all original bills before submission.\n\nDON'Ts: Don't get treated at a non-network hospital for planned procedures if you can avoid it — reimbursement is slower and more stressful. Don't let the hospital charge for items not received (common billing padding — check every line item). Don't delay filing the claim — most policies have a 30-day deadline post-discharge.\n\nSpecial tip: If a cashless request is denied, ask the TPA for the specific reason in writing. Many denials are due to administrative errors (wrong diagnosis code, missing stamp) and can be reversed with the right documents.`
    }
  },
  {
    id: 5,
    title: 'Family Floater vs Individual Plans: The Ultimate Comparison',
    excerpt: 'Should your whole family share one policy or have separate plans? The math might surprise you.',
    category: 'Buying Guide',
    color: 'from-navy-light to-teal',
    tag: 'Popular',
    tagColor: 'bg-navy-light text-white',
    readTime: '7 min read',
    date: 'March 10, 2025',
    sections: ['Premium Calculation Differences', 'Risk Pooling Explained', 'Best For: Young Families', 'Best For: Mixed Age Groups'],
    keyTakeaways: [
      'Family floater costs 30–50% less than individual plans for the same total cover',
      'Risk: if one member has a major claim, others share the same depleted cover',
      'If any member is 50+, family floater premium spikes — individual plan is better',
      'Restoration benefit in floaters reduces the "one major claim" risk significantly'
    ],
    body: {
      'Premium Calculation Differences': `In a family floater, one sum insured is shared among all members. A ₹10 lakh floater for a family of four (husband 35, wife 33, kids 8 and 5) costs approximately ₹18,000–22,000/year. Individual plans for each at similar coverage would cost ₹40,000–55,000/year.\n\nThe catch: floater premiums are based on the eldest member's age. If the eldest is 40+, premiums jump significantly. A floater with a 45-year-old eldest member at ₹10 lakh cover costs ₹28,000–35,000 — which may exceed individual plans for the younger members.\n\nA hybrid approach: family floater for the primary earning couple + individual plans for children (who are cheap to insure) often gives the best cost-coverage balance.`,
      'Risk Pooling Explained': `Family floater plans work on risk pooling — statistically, not all family members will have major hospitalizations in the same year. If ₹10 lakh is shared by 4 people, and each has a low probability of claiming, the insurer can offer lower premiums than 4 individual policies.\n\nThe downside: if one member exhausts the sum insured (say, ₹8 lakhs from the ₹10 lakh floater), only ₹2 lakhs remains for the other three members for the rest of the policy year. In individual plans, each person has their own full ₹10 lakh.\n\nRestoration benefit mitigates this — the ₹10 lakh floater is fully restored after a major claim, giving the remaining family members full cover again. This makes floaters with restoration nearly equivalent to individual plans.`,
      'Best For: Young Families': `For families where the eldest member is below 40, family floaters are almost always the better choice. Premium savings of 30–50% over individual plans are significant.\n\nKey considerations for young families: Choose a floater with unlimited restoration benefit. Opt for ₹15–25 lakhs cover (not ₹5–10 lakhs — this is a common mistake with young families who assume they won't need much). Include maternity benefit if family expansion is planned — most plans have a 2–4 year maternity waiting period, so buy early.\n\nBest plans for young families: HDFC ERGO Optima Restore, Niva Bupa Reassure 2.0, and Care Supreme — all have unlimited restoration and competitive premiums for sub-40 families.`,
      'Best For: Mixed Age Groups': `When the family includes parents or in-laws (60+), the calculation changes dramatically. A floater covering a 65-year-old parent alongside younger members has its premium based on the 65-year-old — making it extremely expensive.\n\nBetter approach: Individual plan for parents (Star Senior, Care Senior, or New India Senior Mediclaim) + separate family floater for the nuclear family. This optimizes premiums and avoids the age-based loading from the senior member affecting the whole family's cost.\n\nFor Section 80D tax benefits, this structure also allows separate deductions — ₹25,000 for self/family floater + ₹50,000 for senior citizen parent plans = maximum ₹75,000 annual deduction.`
    }
  },
  {
    id: 6,
    title: 'IRDAI New Rules 2025: What Policyholders Must Know',
    excerpt: 'The insurance regulator has introduced significant changes this year — from new minimum coverage mandates to updated claim rejection guidelines.',
    category: 'Regulation',
    color: 'from-teal to-navy',
    tag: 'Regulatory',
    tagColor: 'bg-teal text-white',
    readTime: '6 min read',
    date: 'March 5, 2025',
    sections: ['Key Rule Changes', 'Impact on Existing Policies', 'New Policyholder Rights', 'Compliance Deadlines'],
    keyTakeaways: [
      'PED waiting period capped at 3 years — no insurer can exceed this from 2025',
      'Insurers must settle cashless claims within 1 hour of discharge request',
      'New moratorium rule: after 8 continuous years, no claim can be rejected on grounds of non-disclosure',
      'Health insurance policies must now cover mental illness and HIV/AIDS treatment'
    ],
    body: {
      'Key Rule Changes': `The IRDAI (Insurance Regulatory and Development Authority of India) implemented sweeping reforms under the IRDAI (Health Insurance) Regulations, 2025. The most significant change: mandatory coverage for mental illness, HIV/AIDS, and genetic disorders — conditions previously excluded by most policies.\n\nPre-existing disease waiting periods are now capped at 3 years for all policies — previously some insurers had 4-year waiting periods. Specific disease waiting periods (for conditions like cataract, hernia) are capped at 2 years.\n\nNew requirement: all health policies must offer a "consumables cover" option — covering items like gloves, syringes, and PPE that were previously excluded. This can add 5–10% to premiums but significantly reduces out-of-pocket expenses during hospitalization.`,
      'Impact on Existing Policies': `If you have an existing policy purchased before 2025, your policy terms will be updated at renewal to comply with new regulations. This means:  Better coverage for mental health and HIV/AIDS automatically at renewal. Waiting periods reduced to 3 years for PED (if your current policy had 4 years). Cashless settlement now mandated within 1 hour of discharge — delays will attract penalties on insurers.\n\nPremiums may increase slightly (2–8%) at renewal due to expanded mandatory coverages. However, insurers are not allowed to reduce sum insured or withdraw benefits at renewal — the IRDAI prohibits this.\n\nIf your insurer tries to modify benefits unfavorably at renewal, you can file a complaint with the IRDAI's Bima Bharosa portal or the Insurance Ombudsman — both are free services.`,
      'New Policyholder Rights': `The 2025 regulations significantly strengthened consumer rights. Key new rights:\n\nRight to cashless at any hospital during emergency: Previously, cashless was restricted to network hospitals. For emergencies (life-threatening conditions), insurers must now process cashless even at non-network hospitals within the insured's city.\n\nRight to portability without waiting period reset: If you port your policy to a new insurer, your waiting periods carry over — you don't restart the clock. This was technically the rule before, but insurers often found ways around it. The 2025 rules close these loopholes.\n\nRight to a free annual health checkup: All health insurance policies now must include at least one free annual health checkup, regardless of whether you filed a claim.`,
      'Compliance Deadlines': `Insurers had until April 1, 2025 to comply with all new regulations. If you're renewing after this date and your insurer has not updated their policy terms to include mental health coverage, mandatory consumables option, or the 3-year PED cap — you can raise a complaint.\n\nFor new policies purchased after April 1, 2025: All IRDAI 2025 mandates apply from day one. Verify your policy document includes the new mandatory coverages. If your agent or insurer claims these aren't included, request written clarification and escalate to IRDAI if needed.\n\nIRDAI contact: irda.gov.in | Toll-free: 155255 | Bima Bharosa portal: bimabharosa.irdai.gov.in. The Integrated Grievance Management System (IGMS) allows you to track all complaints online.`
    }
  }
];

const BlogPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [readProgress, setReadProgress] = useState(0);
  const [starRating, setStarRating] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(0);
  const articleRef = useRef(null);
  const [fetchedArticle, setFetchedArticle] = useState(null);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [nextArticle, setNextArticle] = useState(null);

  // Try to fetch from Supabase first
  useEffect(() => {
    const fetchFromSupabase = async () => {
      setFetchLoading(true);
      try {
        // Try by UUID id first
        let { data, error } = await supabase.from('blogs').select('*').eq('id', id).single();
        if (error || !data) {
          // Try by slug
          const res = await supabase.from('blogs').select('*').eq('slug', id).single();
          data = res.data;
        }
        if (data) {
          // Normalize Supabase blog to match hardcoded article shape
          const normalized = {
            ...data,
            readTime: data.read_time,
            tag: data.badge,
            tagColor: 'bg-gold text-navy',
            color: 'from-navy to-navy-light',
            keyTakeaways: [],
            sections: [],
            body: {},
          };
          setFetchedArticle(normalized);
          // Fetch next article
          const { data: nextData } = await supabase
            .from('blogs')
            .select('id, title, category, badge, read_time, slug')
            .eq('published', true)
            .neq('id', data.id)
            .order('created_at', { ascending: false })
            .limit(1)
            .single();
          if (nextData) setNextArticle(nextData);
        }
      } catch {
        // Fall back to hardcoded below
      } finally {
        setFetchLoading(false);
      }
    };
    fetchFromSupabase();
  }, [id]);

  // Determine article: prefer Supabase result, fallback to hardcoded
  const hardcodedArticle = articles.find(a => a.id === parseInt(id, 10));
  const article = fetchedArticle || hardcodedArticle;

  // Related articles from hardcoded for rich content fallback
  const hardcodedRelated = articles.filter(a => a.id !== parseInt(id, 10)).slice(0, 2);
  const relatedArticles = nextArticle
    ? [{ id: nextArticle.id, title: nextArticle.title, category: nextArticle.category,
         tag: nextArticle.badge, tagColor: 'bg-gold text-navy', color: 'from-navy to-navy-light',
         readTime: nextArticle.read_time, slug: nextArticle.slug }, ...hardcodedRelated.slice(0, 1)]
    : hardcodedRelated;

  useEffect(() => {
    const handleScroll = () => {
      const el = articleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalHeight = el.offsetHeight;
      const scrolled = Math.max(0, -rect.top);
      const progress = Math.min(100, (scrolled / (totalHeight - window.innerHeight)) * 100);
      setReadProgress(isNaN(progress) ? 0 : progress);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (fetchLoading) {
    return (
      <div className="min-h-screen bg-off-white flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-10 h-10 animate-spin text-gold mx-auto mb-4" />
          <p className="text-mid-gray font-medium">Loading article...</p>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-off-white flex flex-col items-center justify-center text-center px-4">
        <div className="text-8xl mb-6">404</div>
        <h1 className="text-3xl font-serif text-navy mb-3">Article Not Found</h1>
        <p className="text-mid-gray mb-8">The article you're looking for doesn't exist or has been moved.</p>
        <button
          onClick={() => navigate('/blog')}
          className="bg-navy text-white px-8 py-3 rounded-full font-bold hover:bg-navy/90 transition"
        >
          Back to Blog
        </button>
      </div>
    );
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(shareUrl)}`;
  const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(article.title + ' ' + shareUrl)}`;

  return (
    <div className="bg-off-white min-h-screen" ref={articleRef}>
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-gray-200">
        <div
          className="h-full bg-gold transition-all duration-100 ease-linear"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* Hero Banner */}
      <div className={`bg-gradient-to-br ${article.color} pt-28 pb-16 relative overflow-hidden`}>
        <div className="absolute inset-0 bg-navy/60" />
        <div className="gradient-orb w-96 h-96 bg-gold/10 top-0 right-0" />
        <div className="gradient-orb w-64 h-64 bg-white/5 bottom-0 left-0" />

        <div className="max-w-4xl mx-auto px-4 relative z-10">
          {/* Back button */}
          <button
            onClick={() => navigate('/blog')}
            className="inline-flex items-center gap-2 text-white/70 hover:text-white transition mb-8 group text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Blog
          </button>

          {/* Category + Tag */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className={`text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider ${article.tagColor}`}>
              {article.tag}
            </span>
            <span className="inline-flex items-center gap-1.5 text-white/70 text-xs font-semibold uppercase tracking-widest">
              <Tag className="w-3 h-3" />
              {article.category}
            </span>
          </div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-3xl md:text-5xl font-serif text-white leading-tight mb-6"
          >
            {article.title}
          </motion.h1>

          {/* Meta row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="flex flex-wrap items-center gap-5 text-white/70 text-sm"
          >
            <span className="flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-gold" />
              {article.readTime}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-gold" />
              {article.date}
            </span>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-10">

          {/* Article Body */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
            className="flex-1 min-w-0"
          >
            {/* Author section */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 mb-8 flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-navy to-teal rounded-full flex items-center justify-center text-white font-black text-lg flex-shrink-0">
                M
              </div>
              <div>
                <p className="font-bold text-navy text-sm">By MehtaSecure Research Team</p>
                <p className="text-xs text-mid-gray">Certified Insurance Advisors · Updated {article.date}</p>
              </div>
              <div className="ml-auto flex items-center gap-3">
                <a
                  href={twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Share on Twitter"
                  className="p-2 rounded-full bg-gray-100 hover:bg-blue-100 text-mid-gray hover:text-blue-500 transition"
                >
                  <Share2 className="w-4 h-4" />
                </a>
                <a
                  href={linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Share on LinkedIn"
                  className="p-2 rounded-full bg-gray-100 hover:bg-blue-100 text-mid-gray hover:text-blue-700 transition"
                >
                  <BookmarkPlus className="w-4 h-4" />
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Share on WhatsApp"
                  className="p-2 rounded-full bg-gray-100 hover:bg-green-100 text-mid-gray hover:text-green-600 transition"
                >
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Excerpt */}
            <p className="text-lg text-mid-gray leading-relaxed mb-10 font-medium border-l-4 border-gold pl-5 py-1">
              {article.excerpt}
            </p>

            {/* Article Sections */}
            <div className="space-y-12">
              {article.sections.map((section, idx) => {
                const sectionBody = article.body[section];
                const paragraphs = sectionBody ? sectionBody.split('\n\n') : [];
                return (
                  <div key={idx}>
                    <h2 className="text-2xl font-serif text-navy mb-5 flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-gold/20 text-gold font-black text-sm flex items-center justify-center flex-shrink-0">
                        {idx + 1}
                      </span>
                      {section}
                    </h2>
                    <div className="space-y-4">
                      {paragraphs.map((para, pIdx) => (
                        <p key={pIdx} className="text-mid-gray leading-relaxed text-base">
                          {para}
                        </p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Social Share Strip */}
            <div className="mt-14 bg-white rounded-2xl border border-gray-100 shadow-md p-6 flex flex-col sm:flex-row items-center gap-4">
              <div className="flex-1">
                <p className="font-bold text-navy mb-1">Found this helpful?</p>
                <p className="text-sm text-mid-gray">Share it with someone who might benefit.</p>
              </div>
              <div className="flex gap-3">
                <a
                  href={twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1DA1F2]/10 text-[#1DA1F2] font-bold text-sm hover:bg-[#1DA1F2]/20 transition"
                >
                  <Share2 className="w-4 h-4" /> Twitter
                </a>
                <a
                  href={linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#0A66C2]/10 text-[#0A66C2] font-bold text-sm hover:bg-[#0A66C2]/20 transition"
                >
                  <BookmarkPlus className="w-4 h-4" /> LinkedIn
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366]/10 text-[#25D366] font-bold text-sm hover:bg-[#25D366]/20 transition"
                >
                  <ChevronRight className="w-4 h-4" /> WhatsApp
                </a>
              </div>
            </div>

            {/* Was this helpful? */}
            <div className="mt-8 bg-white rounded-2xl border border-gray-100 shadow-md p-6 text-center">
              <p className="font-bold text-navy mb-1 text-lg">Was this article helpful?</p>
              <p className="text-sm text-mid-gray mb-4">Your feedback helps us write better guides.</p>
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    onMouseEnter={() => setHoveredStar(star)}
                    onMouseLeave={() => setHoveredStar(0)}
                    onClick={() => setStarRating(star)}
                    className="text-3xl transition-transform hover:scale-125"
                    aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                  >
                    <span className={
                      star <= (hoveredStar || starRating)
                        ? 'text-gold'
                        : 'text-gray-300'
                    }>★</span>
                  </button>
                ))}
              </div>
              {starRating > 0 && (
                <p className="mt-3 text-sm font-semibold text-gold">
                  Thanks for your {starRating}-star rating!
                </p>
              )}
            </div>

            {/* Related Articles */}
            <div className="mt-14">
              <h3 className="text-2xl font-serif text-navy mb-6">Related Articles</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {relatedArticles.map(rel => (
                  <div
                    key={rel.id || rel.slug}
                    onClick={() => navigate(`/blog/${rel.id || rel.slug}`)}
                    className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden cursor-pointer group hover:shadow-xl transition-shadow"
                  >
                    <div className={`bg-gradient-to-br ${rel.color} h-24 relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-navy/40" />
                      <div className="absolute bottom-3 left-4">
                        <span className={`text-xs font-black px-2.5 py-1 rounded-full uppercase tracking-wider ${rel.tagColor}`}>
                          {rel.tag}
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-mid-gray font-semibold uppercase tracking-wider mb-2">{rel.category} · {rel.readTime}</p>
                      <h4 className="font-serif text-navy text-base leading-snug group-hover:text-gold transition-colors line-clamp-2">
                        {rel.title}
                      </h4>
                      <button className="mt-3 flex items-center gap-1 text-xs font-bold text-gold hover:gap-2 transition-all">
                        Read Article <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Sticky Sidebar */}
          <aside className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-28 space-y-6">

              {/* Table of Contents */}
              <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5">
                <p className="text-xs font-black uppercase tracking-widest text-mid-gray mb-4">In This Article</p>
                <ul className="space-y-2">
                  {article.sections.map((section, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-navy hover:text-gold transition-colors cursor-pointer">
                      <span className="w-5 h-5 rounded-full bg-gold/15 text-gold text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      {section}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Takeaways */}
              <div className="bg-white rounded-2xl shadow-md border-2 border-gold/40 p-5">
                <p className="text-xs font-black uppercase tracking-widest text-gold mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Key Takeaways
                </p>
                <ul className="space-y-3">
                  {article.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-navy leading-snug">
                      <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="bg-navy rounded-2xl shadow-xl p-6 text-center relative overflow-hidden">
                <div className="gradient-orb w-32 h-32 bg-gold/10 -top-8 -right-8" />
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <ChevronRight className="w-6 h-6 text-gold" />
                  </div>
                  <p className="font-serif text-white text-lg mb-1">Ready to buy?</p>
                  <p className="text-white/60 text-sm mb-5">Get expert advice matched to your needs — 100% free.</p>
                  <button
                    onClick={() => navigate('/get-quote')}
                    className="w-full bg-gold text-navy font-black py-3 rounded-full hover:bg-gold/90 transition shadow-lg shadow-gold/30 text-sm"
                  >
                    Get Free Quote →
                  </button>
                </div>
              </div>

            </div>
          </aside>
        </div>
      </div>

      {/* Mobile CTA sticky bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-navy border-t border-gold/20 p-3 flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-white text-xs font-bold truncate">Ready to buy the right plan?</p>
          <p className="text-white/50 text-xs">Free quote in 2 minutes</p>
        </div>
        <button
          onClick={() => navigate('/get-quote')}
          className="bg-gold text-navy px-5 py-2.5 rounded-full font-black text-sm whitespace-nowrap flex-shrink-0"
        >
          Get Free Quote →
        </button>
      </div>

      {/* Bottom padding for mobile sticky bar */}
      <div className="lg:hidden h-20" />
    </div>
  );
};

export default BlogPost;
