import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SECTIONS = [
  {
    title: 'Acceptance of Terms',
    content: `By accessing or using MehtaSecure's website, mobile application, or any of its services ("Platform"), you agree to be bound by these Terms and Conditions ("Terms"). If you do not agree to these Terms, please do not use the Platform.

These Terms constitute a legally binding agreement between you ("User") and MehtaSecure Insurance Broking Pvt Ltd ("MehtaSecure", "we", "us", or "our"). We reserve the right to modify these Terms at any time — continued use of the Platform after changes constitutes acceptance of the revised Terms.

If you are accessing the Platform on behalf of an organization, you represent that you have the authority to bind that organization to these Terms.`,
  },
  {
    title: 'Our Services',
    content: `MehtaSecure is a licensed insurance broking company registered with the Insurance Regulatory and Development Authority of India (IRDAI). We provide:

Insurance Comparison: A platform to compare health, travel, and group insurance plans from multiple licensed insurers.

Quote Generation: Instant premium quotes based on user-provided information. Quotes are indicative and subject to insurer underwriting.

Policy Purchase Facilitation: We facilitate the purchase of insurance policies on behalf of users from partnered insurance companies.

Claim Support: Assistance with filing and tracking insurance claims. We do not guarantee claim approval — claim decisions are made exclusively by insurance companies.

Advisory Services: General insurance advice through our certified advisors. This does not constitute financial advice.

MehtaSecure acts as an intermediary and is not responsible for the insurance products offered by partner insurers. The insurance contract is between you and the insurer.`,
  },
  {
    title: 'User Obligations',
    content: `By using MehtaSecure, you agree to:

Provide Accurate Information: All information submitted (personal details, health data, nominee information) must be accurate and complete. Misrepresentation may result in policy cancellation or claim rejection by the insurer.

Account Security: Maintain the confidentiality of your login credentials. You are responsible for all activities under your account. Notify us immediately of unauthorized access at support@mehtasecure.com.

Lawful Use: Use the Platform only for lawful purposes. Prohibited activities include: attempting to breach security, using bots or automated tools, scraping data, and impersonating other users.

Age Requirement: You must be at least 18 years old to use the Platform. Insurance for minors must be purchased by a parent or legal guardian.

Not Resell Services: You may not resell, sublicense, or commercially exploit any part of the Platform without our explicit written consent.`,
  },
  {
    title: 'Insurance Products',
    content: `All insurance products available on MehtaSecure are provided by IRDAI-registered insurance companies ("Insurers"). The following applies to all insurance transactions:

Policy Contract: The insurance policy is a contract between you and the Insurer. MehtaSecure is not a party to this contract and is not liable for insurer decisions.

Premium Accuracy: Premiums displayed are calculated based on information provided. Final premiums are determined by insurers and may vary after underwriting.

Policy Documents: Read all policy documents carefully before purchase. Key exclusions, waiting periods, and sub-limits are disclosed in the policy wordings.

Free Look Period: As per IRDAI regulations, you have a 15-day free look period to review and cancel a newly purchased policy for a full refund (subject to proportional premium for days of coverage).

Renewals: Policy renewals are facilitated by MehtaSecure but are subject to insurer terms. We recommend renewing before expiry to avoid waiting period restarts.

Claims: Claim processing is conducted entirely by insurers. MehtaSecure provides assistance in documentation and follow-up but cannot influence claim decisions.`,
  },
  {
    title: 'Disclaimer of Warranties',
    content: `THE PLATFORM IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED.

MehtaSecure does not warrant that:
• The Platform will be uninterrupted, secure, or error-free
• Information on the Platform is always accurate, complete, or current
• Any specific insurance plan will be approved for you
• Claims filed through our Platform will be approved by insurers

Premium estimates, claim settlement ratios, and hospital network data are sourced from insurers and may not be real-time accurate. Always verify current data with the insurer directly before making purchase decisions.

Third-party links on the Platform are provided for convenience only. We are not responsible for the content or practices of third-party websites.`,
  },
  {
    title: 'Limitation of Liability',
    content: `TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, MEHTASECURE SHALL NOT BE LIABLE FOR:

• Indirect, incidental, special, consequential, or punitive damages
• Loss of profits, revenue, data, or business opportunities
• Claim rejections or policy cancellations by insurers
• Delays in claim processing due to insurer procedures
• Loss arising from reliance on information on the Platform
• Unauthorized access to your account due to your own negligence

In no event shall MehtaSecure's total liability to you for all claims related to the Platform exceed the amount of service fees paid by you to MehtaSecure in the 12 months preceding the claim.

These limitations apply even if MehtaSecure has been advised of the possibility of such damages.`,
  },
  {
    title: 'Governing Law & Disputes',
    content: `These Terms are governed by the laws of India. Any disputes arising out of or relating to these Terms or the Platform shall be subject to the exclusive jurisdiction of the courts of Ahmedabad, Gujarat, India.

Dispute Resolution: Before initiating legal proceedings, you agree to attempt resolution through: (1) Direct communication with our support team, (2) Mediation through a mutually agreed mediator, (3) If unresolved, arbitration under the Arbitration and Conciliation Act, 1996.

For insurance-specific disputes, you may also approach the Insurance Ombudsman in your region — a free, government-mandated dispute resolution body for insurance consumers.

IRDAI Grievance: For regulatory complaints against our broking practices, contact IRDAI at: irda.gov.in or Bima Bharosa Portal.

Contact for legal notices: legal@mehtasecure.com | MehtaSecure Insurance Broking Pvt Ltd, Ahmedabad - 380001, Gujarat.`,
  },
];

const Terms = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-off-white min-h-screen">
      {/* Hero */}
      <div className="bg-navy pt-32 pb-16 relative overflow-hidden">
        <div className="gradient-orb w-64 h-64 bg-gold/10 top-0 right-0 absolute" />
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-white transition mb-6 text-sm">
            <ChevronLeft className="w-4 h-4" /> Back
          </button>
          <div className="flex items-center gap-3 mb-4">
            <FileText className="w-8 h-8 text-gold" />
            <h1 className="text-4xl font-serif text-white">Terms & Conditions</h1>
          </div>
          <p className="text-gray-400 text-sm">Last updated: April 2025</p>
          <p className="text-gray-300 mt-3 max-w-2xl">
            Please read these terms carefully before using MehtaSecure. By accessing our platform, you agree to be bound by these terms.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="space-y-6">
          {SECTIONS.map((section, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
            >
              <div className="p-6 border-l-4 border-navy bg-navy/3">
                <h2 className="text-xl font-serif text-navy font-bold flex items-center gap-3">
                  <span className="w-7 h-7 bg-navy/10 text-navy rounded-full flex items-center justify-center text-sm font-black flex-shrink-0">
                    {i + 1}
                  </span>
                  {section.title}
                </h2>
              </div>
              <div className="p-6">
                <div className="text-mid-gray leading-relaxed text-sm whitespace-pre-line">
                  {section.content}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 bg-navy rounded-2xl p-6 text-center">
          <p className="text-gray-300 text-sm">
            These Terms were last updated in April 2025. By continuing to use MehtaSecure, you acknowledge that you have read, understood, and agreed to these Terms.
          </p>
          <p className="text-gray-400 text-xs mt-2">
            CIN: U66000GJ2024PLC000001 | IRDAI Reg. No. XXXXXX | MehtaSecure Insurance Broking Pvt Ltd, Ahmedabad - 380001
          </p>
        </div>
      </div>
    </div>
  );
};

export default Terms;
