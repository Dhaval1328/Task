import { Link } from 'react-router-dom';
import { FileText, ArrowLeft } from 'lucide-react';

const TERMS_SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: 'By accessing or using the HireNGO website, APIs, or services ("Platform"), you agree to be bound by these Terms of Service and our Privacy Policy. If you are accessing HireNGO on behalf of a non-governmental organization (NGO), charity, or legal entity, you represent that you have authority to bind that organization.',
  },
  {
    title: '2. Platform Eligibility & Verification',
    body: 'HireNGO connects individuals seeking paid roles, fellowships, or volunteer placements with registered non-profit and civil-society organizations. Partner NGOs must provide valid registration documentation upon request and maintain accurate organizational profiles.',
  },
  {
    title: '3. Job Postings & Volunteer Opportunities',
    body: 'Organizations are solely responsible for the accuracy, legality, and non-discriminatory nature of their listings. Listings must clearly indicate compensation status (paid full-time, part-time, stipend fellowship, or unpaid volunteer) and geographic requirements. HireNGO reserves the right to remove listings that violate safeguarding standards or applicable labor laws.',
  },
  {
    title: '4. Acceptable User Conduct',
    body: 'You agree not to submit fraudulent applications, scrape platform data without authorization, distribute unsolicited commercial promotions, or misrepresent affiliation with any partner NGO. Respectful communication is required across all interactions facilitated by the Platform.',
  },
  {
    title: '5. Intellectual Property',
    body: 'All trademarks, brand marks, interface designs, and original content created by HireNGO remain the property of the HireNGO Foundation or its licensors. Partner NGOs retain ownership of their respective logos and role descriptions displayed on the Platform.',
  },
  {
    title: '6. Disclaimers & Limitation of Liability',
    body: 'HireNGO serves as a discovery and matching venue and is not a party to employment contracts or volunteer agreements between candidates and NGOs. To the maximum extent permitted by law, HireNGO is provided "as is" without warranties of uninterrupted availability, and our aggregate liability is limited to amounts paid to us, if any, in the twelve months preceding a claim.',
  },
  {
    title: '7. Changes & Contact Information',
    body: 'We may update these Terms periodically to reflect legal or operational changes. Continued use of the Platform after updates take effect constitutes acceptance. For legal inquiries, contact legal@hirengo.org.',
  },
];

export default function TermsPage() {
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
              <FileText className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">
                Legal Compliance
              </p>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                Terms of Service
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm text-slate-500">
            Effective Date: January 1, 2026 &middot; Last Updated: December 2026
          </p>

          <div className="mt-8 space-y-8 border-t border-sand-200 pt-8">
            {TERMS_SECTIONS.map((section) => (
              <div key={section.title}>
                <h2 className="text-lg font-bold text-slate-900">{section.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-sand-200 pt-6 text-sm text-slate-600">
            <span>Looking for how we handle personal data?</span>
            <Link to="/privacy" className="font-semibold text-brand-700 hover:underline">
              Read our Privacy Policy →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
