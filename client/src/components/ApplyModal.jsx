import { useState } from 'react';
import { X, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ApplyModal({ job, isOpen, onClose }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    portfolioUrl: '',
    coverNote: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  if (!isOpen || !job) return null;

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const res = await fetch(`/api/jobs/${job._id}/apply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Unable to submit your application.');
      }

      setStatus({
        type: 'success',
        message: data.message || 'Application submitted successfully!',
      });
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        portfolioUrl: '',
        coverNote: '',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Something went wrong while submitting.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
    >
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-sand-200 bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close application dialog"
          className="absolute right-4 top-4 rounded-xl p-2 text-slate-400 transition-colors hover:bg-sand-100 hover:text-slate-700"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-xs font-bold uppercase tracking-widest text-brand-700">
          Apply Now
        </p>
        <h2 id="apply-modal-title" className="mt-1 text-2xl font-extrabold text-slate-900">
          {job.title}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          {job.organization} &middot; {job.location}
        </p>

        {status.type === 'success' ? (
          <div className="mt-6 rounded-2xl border border-brand-200 bg-brand-50 p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-brand-700" />
            <h3 className="mt-3 text-lg font-bold text-slate-900">
              Application Received
            </h3>
            <p className="mt-2 text-sm text-slate-600">{status.message}</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="apply-fullName"
                className="block text-xs font-bold uppercase tracking-wide text-slate-700"
              >
                Full Name *
              </label>
              <input
                id="apply-fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={handleChange('fullName')}
                placeholder="Aarav Mehta"
                className="mt-1.5 w-full rounded-xl border border-sand-200 bg-sand-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="apply-email"
                  className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                >
                  Email Address *
                </label>
                <input
                  id="apply-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange('email')}
                  placeholder="you@example.org"
                  className="mt-1.5 w-full rounded-xl border border-sand-200 bg-sand-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="apply-phone"
                  className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                >
                  Phone (Optional)
                </label>
                <input
                  id="apply-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange('phone')}
                  placeholder="+91 98765 43210"
                  className="mt-1.5 w-full rounded-xl border border-sand-200 bg-sand-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="apply-portfolio"
                className="block text-xs font-bold uppercase tracking-wide text-slate-700"
              >
                LinkedIn / Portfolio / Resume Link
              </label>
              <input
                id="apply-portfolio"
                type="url"
                value={formData.portfolioUrl}
                onChange={handleChange('portfolioUrl')}
                placeholder="https://linkedin.com/in/your-profile"
                className="mt-1.5 w-full rounded-xl border border-sand-200 bg-sand-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="apply-coverNote"
                className="block text-xs font-bold uppercase tracking-wide text-slate-700"
              >
                Why this mission &amp; relevant experience *
              </label>
              <textarea
                id="apply-coverNote"
                rows={4}
                required
                value={formData.coverNote}
                onChange={handleChange('coverNote')}
                placeholder="Share a brief note about your experience and motivation..."
                className="mt-1.5 w-full rounded-xl border border-sand-200 bg-sand-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
              />
            </div>

            {status.type === 'error' && (
              <p className="flex items-start gap-2 rounded-xl bg-rose-50 p-3 text-xs font-medium text-rose-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{status.message}</span>
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-sand-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-sand-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800 disabled:opacity-60"
              >
                {submitting ? 'Submitting...' : 'Submit Application'}
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
