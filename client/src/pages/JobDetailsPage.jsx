import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Building2,
  MapPin,
  Briefcase,
  Banknote,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  Share2,
  Copy,
  Check,
  Globe,
  Users,
  ExternalLink,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import ApplyModal from '../components/ApplyModal.jsx';

export default function JobDetailsPage() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [applyOpen, setApplyOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');

    fetch(`/api/jobs/${id}`, { signal: controller.signal })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || 'Unable to load job details.');
        }
        return data;
      })
      .then((data) => {
        setJob(data.job || null);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Failed to load job details.');
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, [id]);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: job ? `${job.title} at ${job.organization} | HireNGO` : 'HireNGO Job',
      text: job ? `Check out this opportunity: ${job.title} at ${job.organization}` : '',
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or native share unsupported; fall back to copy
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  if (loading) {
    return (
      <section className="bg-sand-50 py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="h-6 w-40 animate-pulse rounded bg-sand-200" />
          <div className="mt-6 h-52 animate-pulse rounded-3xl border border-sand-200 bg-white" />
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="h-80 animate-pulse rounded-3xl border border-sand-200 bg-white lg:col-span-8" />
            <div className="h-80 animate-pulse rounded-3xl border border-sand-200 bg-white lg:col-span-4" />
          </div>
        </div>
      </section>
    );
  }

  if (error || !job) {
    return (
      <section className="bg-sand-50 py-20">
        <div className="mx-auto max-w-xl px-4 text-center">
          <div className="rounded-3xl border border-sand-200 bg-white p-8 shadow-sm">
            <AlertCircle className="mx-auto h-10 w-10 text-rose-600" />
            <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
              Job Posting Unavailable
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              {error || 'This opportunity could not be found.'}
            </p>
            <Link
              to="/jobs"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Job Directory
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const formattedDeadline = job.deadline
    ? new Date(job.deadline).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Rolling applications';

  const formattedPosted = job.createdAt
    ? new Date(job.createdAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Recently posted';

  const orgInfo = job.organizationInfo || {};

  return (
    <div className="bg-sand-50 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Back Breadcrumb */}
        <Link
          to="/jobs"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Job Directory
        </Link>

        {/* Job Header Card */}
        <header className="mt-5 rounded-3xl border border-sand-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-800">
                  {job.cause}
                </span>
                <span className="rounded-full border border-sand-200 bg-sand-50 px-3 py-1 text-xs font-semibold text-slate-700">
                  {job.jobType}
                </span>
                {job.workMode && (
                  <span className="rounded-full border border-sand-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600">
                    {job.workMode}
                  </span>
                )}
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {job.title}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                  <Building2 className="h-4 w-4 text-brand-700" />
                  {job.organization}
                  {orgInfo.verified !== false && (
                    <ShieldCheck
                      className="h-4 w-4 text-brand-600"
                      aria-label="Verified NGO"
                    />
                  )}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-slate-400" />
                  {job.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-slate-400" />
                  Posted {formattedPosted}
                </span>
              </div>
            </div>

            {/* Action Buttons: Apply Now & Share */}
            <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
              <button
                type="button"
                onClick={() => setApplyOpen(true)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-700 px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-800 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 sm:flex-none"
              >
                <Sparkles className="h-4 w-4" />
                Apply Now
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-sand-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-sand-50"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-brand-700" />
                    <span className="text-brand-700">Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4 text-slate-500" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Quick Key Metadata Strip */}
          <div className="mt-8 grid gap-4 border-t border-sand-200 pt-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl bg-sand-50 p-3.5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                City / Hub
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-slate-900">
                <MapPin className="h-4 w-4 text-brand-700" />
                {job.city}
              </p>
            </div>
            <div className="rounded-2xl bg-sand-50 p-3.5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Compensation
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-slate-900">
                <Banknote className="h-4 w-4 text-brand-700" />
                {job.compensation || 'Competitive'}
              </p>
            </div>
            <div className="rounded-2xl bg-sand-50 p-3.5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Experience
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-slate-900">
                <Briefcase className="h-4 w-4 text-brand-700" />
                {job.experienceLevel || 'Open to all'}
              </p>
            </div>
            <div className="rounded-2xl bg-sand-50 p-3.5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Application Deadline
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-slate-900">
                <Calendar className="h-4 w-4 text-brand-700" />
                {formattedDeadline}
              </p>
            </div>
          </div>
        </header>

        {/* Main Body + Sidebar */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Left: Role Overview, Responsibilities, Qualifications */}
          <div className="space-y-8 lg:col-span-8">
            <section className="rounded-3xl border border-sand-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-extrabold text-slate-900">Role Overview</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                {job.description}
              </p>

              <h3 className="mt-8 text-lg font-extrabold text-slate-900">
                Key Responsibilities
              </h3>
              <ul className="mt-4 space-y-3">
                {(job.responsibilities || []).map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 sm:text-base"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {job.qualifications?.length > 0 && (
                <>
                  <h3 className="mt-8 text-lg font-extrabold text-slate-900">
                    Qualifications &amp; Experience
                  </h3>
                  <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700 sm:text-base">
                    {job.qualifications.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </>
              )}

              {job.benefits?.length > 0 && (
                <>
                  <h3 className="mt-8 text-lg font-extrabold text-slate-900">
                    Benefits &amp; Support
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {job.benefits.map((benefit, idx) => (
                      <span
                        key={idx}
                        className="rounded-xl border border-brand-200 bg-brand-50/70 px-3.5 py-2 text-xs font-semibold text-brand-900 sm:text-sm"
                      >
                        {benefit}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </section>
          </div>

          {/* Right: Organization Information & Quick Share */}
          <aside className="space-y-6 lg:col-span-4">
            <section className="rounded-3xl border border-sand-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                  <Building2 className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
                    Organization Info
                  </p>
                  <h2 className="text-lg font-extrabold text-slate-900">
                    {job.organization}
                  </h2>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {orgInfo.about ||
                  `${job.organization} is a verified HireNGO partner working in ${job.cause}.`}
              </p>

              <dl className="mt-5 space-y-3 border-t border-sand-200 pt-5 text-sm">
                {orgInfo.headquarters && (
                  <div className="flex items-center justify-between gap-2">
                    <dt className="flex items-center gap-1.5 text-slate-500">
                      <MapPin className="h-4 w-4 text-slate-400" />
                      Headquarters
                    </dt>
                    <dd className="font-semibold text-slate-800">
                      {orgInfo.headquarters}
                    </dd>
                  </div>
                )}
                {orgInfo.size && (
                  <div className="flex items-center justify-between gap-2">
                    <dt className="flex items-center gap-1.5 text-slate-500">
                      <Users className="h-4 w-4 text-slate-400" />
                      Team Size
                    </dt>
                    <dd className="font-semibold text-slate-800">{orgInfo.size}</dd>
                  </div>
                )}
                {orgInfo.founded && (
                  <div className="flex items-center justify-between gap-2">
                    <dt className="flex items-center gap-1.5 text-slate-500">
                      <Calendar className="h-4 w-4 text-slate-400" />
                      Founded
                    </dt>
                    <dd className="font-semibold text-slate-800">{orgInfo.founded}</dd>
                  </div>
                )}
              </dl>

              {orgInfo.website && (
                <a
                  href={orgInfo.website}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-sand-200 bg-sand-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800"
                >
                  <Globe className="h-4 w-4" />
                  Visit NGO Website
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </section>

            {/* Share & Apply Card */}
            <section className="rounded-3xl border border-brand-200 bg-brand-50/60 p-6">
              <h3 className="text-base font-extrabold text-slate-900">
                Ready to make an impact?
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Submit your profile directly to {job.organization} or share this opening
                with your network.
              </p>

              <div className="mt-5 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => setApplyOpen(true)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-700 px-4 py-3 text-sm font-bold text-white shadow-sm hover:bg-brand-800"
                >
                  Apply Now
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(window.location.href);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2500);
                    } catch {
                      // Ignore clipboard restrictions
                    }
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-sand-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-sand-50"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-brand-700" />
                      Copied Job Link
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-slate-500" />
                      Copy Share Link
                    </>
                  )}
                </button>
              </div>
            </section>
          </aside>
        </div>
      </div>

      <ApplyModal job={job} isOpen={applyOpen} onClose={() => setApplyOpen(false)} />
    </div>
  );
}
