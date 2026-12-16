import { Link } from 'react-router-dom';
import { Shield, ArrowLeft } from 'lucide-react';

const PRIVACY_SECTIONS = [
  {
    title: '1. Information We Collect',
    body: 'We collect only the information necessary to operate HireNGO effectively. This includes email addresses submitted through our newsletter form, search queries entered to filter NGO opportunities, and standard server request metadata (such as browser type and timestamp) used for reliability and abuse prevention.',
  },
  {
    title: '2. How We Use Information',
    body: 'Submitted newsletter email addresses are used strictly to send our weekly curated NGO opportunities digest and important platform notices. Search terms and category selections are processed to return relevant job and volunteer listings.',
  },
  {
    title: '3. Data Storage & Security',
    body: 'Newsletter subscriptions and opportunity records are stored in MongoDB Atlas with encrypted transport (TLS) and restricted database access controls. While no internet transmission is 100% immune to risk, we apply industry-standard safeguards to protect stored records.',
  },
  {
    title: '4. Sharing & Third-Party Disclosures',
    body: 'HireNGO does not sell, rent, or trade your personal information to advertisers or data brokers. We share data only with essential infrastructure providers operating under confidentiality obligations or when legally compelled by valid governmental process.',
  },
  {
    title: '5. Cookies & Analytics',
    body: 'HireNGO minimizes tracking and avoids invasive third-party advertising cookies. Essential browser storage may be used solely to preserve interface state and improve accessibility.',
  },
  {
    title: '6. Your Rights & Choices',
    body: 'Depending on your jurisdiction (including GDPR and CCPA frameworks), you may request access to, correction of, or deletion of your personal data, or unsubscribe from our newsletter at any time. To exercise these rights, email privacy@hirengo.org.',
  },
  {
    title: '7. Policy Updates & Data Protection Contact',
    body: 'Material changes to this Privacy Policy will be posted on this page with an updated revision date. Questions regarding data stewardship may be directed to our Data Protection Officer at privacy@hirengo.org.',
  },
];

export default function PrivacyPage() {
  return (
    <section className="bg-sand-50 py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="mt-6 rounded-3xl border border-sand-200 bg-white p-8 shadow-sm sm:p-12">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
              <Shield className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">
                Data Stewardship
              </p>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                Privacy Policy
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm text-slate-500">
            Effective Date: January 1, 2026 &middot; Last Updated: December 2026
          </p>

          <div className="mt-8 space-y-8 border-t border-sand-200 pt-8">
            {PRIVACY_SECTIONS.map((section) => (
              <div key={section.title}>
                <h2 className="text-lg font-bold text-slate-900">{section.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-sand-200 pt-6 text-sm text-slate-600">
            <span>Review platform rules and responsibilities:</span>
            <Link to="/terms" className="font-semibold text-brand-700 hover:underline">
              Read our Terms of Service →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
