import React from 'react';
import { motion } from 'framer-motion';
import { Shield, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SECTIONS = [
  {
    title: 'Information We Collect',
    content: `We collect the following types of information when you use MehtaSecure:

Personal Identification Information: Your full name, date of birth, gender, email address, phone number, and residential address. This is collected during account registration and quote generation.

Health & Insurance Information: Medical history relevant to insurance underwriting, existing policy details, nominee information, and claim-related data. We collect only what is necessary for providing insurance services.

Financial Information: Annual income, occupation, and payment details (processed securely through RBI-compliant payment gateways — we do not store card numbers).

Usage Data: Pages visited, features used, time spent, device type, IP address, and browser type to improve our platform.

Communications: Messages sent via contact forms, chat, or email support are stored to improve service quality.`,
  },
  {
    title: 'How We Use Your Information',
    content: `Your information is used exclusively for the following purposes:

Insurance Services: To generate quotes, process policy applications, and facilitate claim filings with insurance companies.

Account Management: To create and maintain your account, authenticate identity, and personalize your dashboard experience.

Communication: To send policy documents, renewal reminders, claim updates, and important regulatory notifications.

Regulatory Compliance: IRDAI mandates collection of certain data for insurance broking activities. We comply with all applicable regulations.

Platform Improvement: Anonymized, aggregated data helps us improve our recommendation algorithms and user experience.

Legal Obligations: We may use your data to comply with court orders, government requests, or audit requirements.`,
  },
  {
    title: 'Data Sharing',
    content: `We share your data only in the following circumstances:

Insurance Partners: We share relevant information with insurance companies when you request a quote or purchase a policy. Only the minimum required data is shared.

Third-Party Service Providers: Payment processors, SMS providers, and email services operate under strict data processing agreements. They process data only as instructed by us.

Regulatory Bodies: IRDAI, IRDA, tax authorities, and law enforcement agencies may receive data as required by law.

Business Transfers: In the event of a merger, acquisition, or sale of company assets, customer data may be transferred with appropriate privacy safeguards.

We Never Sell Your Data: MehtaSecure does not sell, rent, or trade your personal information to any third party for marketing purposes.`,
  },
  {
    title: 'Cookies & Tracking',
    content: `We use cookies and similar tracking technologies to:

Essential Cookies: Maintain your login session and remember preferences. These cannot be disabled without affecting platform functionality.

Analytics Cookies: Understand how users interact with our platform using anonymized data. You can opt out via your browser settings.

Preference Cookies: Remember your city, coverage preferences, and comparison selections for a better experience.

You can control cookie settings through your browser. Disabling non-essential cookies will not prevent you from using core insurance services.`,
  },
  {
    title: 'Data Security',
    content: `MehtaSecure implements industry-standard security measures to protect your data:

Encryption: All data is encrypted in transit using TLS 1.3 (256-bit SSL) and at rest using AES-256 encryption.

Access Controls: Employee access to personal data is role-based and logged. Only authorized personnel can access your information.

Payment Security: We use RBI-compliant payment processing. Card details are tokenized and never stored on our servers.

Data Minimization: We collect only what is necessary and retain it only as long as required by law or for service delivery.

Incident Response: In the event of a data breach, we will notify affected users within 72 hours as required by applicable regulations.

Despite these measures, no system is 100% secure. We encourage you to use strong passwords and report any suspicious activity to support@mehtasecure.com.`,
  },
  {
    title: 'Your Rights',
    content: `As a user of MehtaSecure, you have the following rights regarding your personal data:

Right to Access: Request a copy of all personal data we hold about you. Requests are fulfilled within 30 days.

Right to Correction: Update inaccurate or incomplete data via your Profile page or by contacting support.

Right to Deletion: Request deletion of your account and associated data, subject to legal retention requirements.

Right to Portability: Request your data in a machine-readable format (CSV/JSON) for transfer to another service.

Right to Object: Object to certain types of data processing, including marketing communications.

Right to Withdraw Consent: Where processing is based on consent, you may withdraw it at any time without affecting prior processing.

To exercise any of these rights, contact us at support@mehtasecure.com with your registered email address.`,
  },
  {
    title: 'Contact Us',
    content: `For privacy-related inquiries, please contact our Data Protection Officer:

Email: privacy@mehtasecure.com
Phone: 1800-123-4567 (Toll Free)
Address: Data Protection Officer, MehtaSecure Insurance Broking Pvt Ltd, Navrangpura, Ahmedabad - 380001, Gujarat, India

For complaints about how we handle your data, you may also contact the relevant data protection authority in your jurisdiction.

We will respond to all privacy inquiries within 10 business days.`,
  },
];

const PrivacyPolicy = () => {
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
            <Shield className="w-8 h-8 text-gold" />
            <h1 className="text-4xl font-serif text-white">Privacy Policy</h1>
          </div>
          <p className="text-gray-400 text-sm">Last updated: April 2025</p>
          <p className="text-gray-300 mt-3 max-w-2xl">
            MehtaSecure Insurance Broking Pvt Ltd is committed to protecting your privacy. This policy explains how we collect, use, and safeguard your personal information.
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
              <div className="p-6 border-l-4 border-gold bg-gold/3">
                <h2 className="text-xl font-serif text-navy font-bold flex items-center gap-3">
                  <span className="w-7 h-7 bg-gold/20 text-gold rounded-full flex items-center justify-center text-sm font-black flex-shrink-0">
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
            By using MehtaSecure, you agree to this Privacy Policy. We may update this policy periodically — significant changes will be communicated via email.
          </p>
          <p className="text-gray-400 text-xs mt-2">
            CIN: U66000GJ2024PLC000001 | IRDAI Reg. No. XXXXXX | MehtaSecure Insurance Broking Pvt Ltd
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
