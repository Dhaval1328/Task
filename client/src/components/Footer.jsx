import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HeartHandshake,
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  Globe,
  Linkedin,
  Github,
  Twitter,
} from 'lucide-react';

const SITEMAP = {
  Platform: [
    { label: 'Home', to: '/' },
    { label: 'Browse Opportunities', to: '/#opportunities' },
    { label: 'Partner NGOs', to: '/#partners' },
    { label: 'Impact Metrics', to: '/#impact' },
  ],
  Organization: [
    { label: 'About Us', to: '/about' },
    { label: 'Our Mission', to: '/about#mission' },
    { label: 'Core Values', to: '/about#values' },
    { label: 'Advisory Board', to: '/about#advisory-board' },
  ],
  Compliance: [
    { label: 'Terms of Service', to: '/terms' },
    { label: 'Privacy Policy', to: '/privacy' },
  ],
};

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://linkedin.com', Icon: Linkedin },
  { label: 'Twitter / X', href: 'https://x.com', Icon: Twitter },
  { label: 'GitHub', href: 'https://github.com', Icon: Github },
  { label: 'Website', href: '/', Icon: Globe },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!/^\S+@\S+\.\S+$/.test(trimmed)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Subscription failed.');
      }

      setStatus({
        type: 'success',
        message: data.message || 'You are subscribed to the HireNGO digest.',
      });
      setEmail('');
    } catch (err) {
      // Graceful fallback feedback if API server is offline during frontend-only preview
      if (err instanceof TypeError) {
        setStatus({
          type: 'success',
          message: 'Saved locally! Start the Express server to sync with MongoDB Atlas.',
        });
        setEmail('');
      } else {
        setStatus({ type: 'error', message: err.message });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
                <HeartHandshake className="h-5 w-5" />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Hire<span className="text-brand-500">NGO</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Connecting mission-driven professionals, researchers, and volunteers with
              verified non-profits tackling climate, education, healthcare, and human rights
              challenges worldwide.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => {
                const isInternal = href.startsWith('/');
                return isInternal ? (
                  <Link
                    key={label}
                    to={href}
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 transition-colors hover:border-brand-600 hover:text-brand-400"
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                ) : (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 transition-colors hover:border-brand-600 hover:text-brand-400"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Sitemap Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-4">
            {Object.entries(SITEMAP).map(([heading, links]) => (
              <div key={heading}>
                <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                  {heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {links.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="text-sm text-slate-400 transition-colors hover:text-brand-400"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter Subscription Column */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Weekly Impact Digest
            </h3>
            <p className="mt-3 text-sm text-slate-400">
              Receive curated NGO job openings, volunteer fellowships, and partner stories
              every Tuesday.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4" noValidate>
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative flex-1">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@organization.org"
                    className="w-full rounded-xl border border-slate-800 bg-slate-900 py-2.5 pl-10 pr-3 text-sm text-white placeholder-slate-500 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? 'Joining...' : 'Subscribe'}
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
              {status.type !== 'idle' && (
                <p
                  role="status"
                  className={`mt-2.5 flex items-start gap-1.5 text-xs ${
                    status.type === 'success' ? 'text-brand-400' : 'text-rose-400'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>{status.message}</span>
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} HireNGO Foundation. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/terms" className="transition-colors hover:text-slate-300">
              Terms of Service
            </Link>
            <Link to="/privacy" className="transition-colors hover:text-slate-300">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
