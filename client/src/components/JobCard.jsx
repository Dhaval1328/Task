import { Link } from 'react-router-dom';
import {
  MapPin,
  Building2,
  ArrowRight,
  ShieldCheck,
  Briefcase,
  Banknote,
} from 'lucide-react';

const TYPE_BADGE_STYLES = {
  'Full-time': 'bg-brand-50 text-brand-800 border-brand-200',
  'Part-time': 'bg-sky-50 text-sky-800 border-sky-200',
  Volunteer: 'bg-amber-50 text-amber-800 border-amber-200',
  Fellowship: 'bg-violet-50 text-violet-800 border-violet-200',
  Internship: 'bg-rose-50 text-rose-800 border-rose-200',
};

export default function JobCard({ job }) {
  const jobType = job.jobType || job.type || 'Full-time';
  const cause = job.cause || job.category || 'Impact';
  const badgeStyle =
    TYPE_BADGE_STYLES[jobType] || 'bg-slate-100 text-slate-700 border-slate-200';

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-sand-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-md bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-800">
            {cause}
          </span>
          <div className="flex items-center gap-1.5">
            {job.workMode && (
              <span className="rounded-full border border-sand-200 bg-sand-50 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                {job.workMode}
              </span>
            )}
            <span
              className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeStyle}`}
            >
              {jobType}
            </span>
          </div>
        </div>

        <h3 className="mt-4 text-lg font-bold leading-snug text-slate-900">
          <Link
            to={`/jobs/${job._id}`}
            className="transition-colors group-hover:text-brand-700 focus:outline-none focus:underline"
          >
            {job.title}
          </Link>
        </h3>

        <div className="mt-2 flex items-center gap-1.5 text-sm font-medium text-slate-700">
          <Building2 className="h-4 w-4 shrink-0 text-slate-400" />
          <span>{job.organization}</span>
          {job.organizationInfo?.verified !== false && (
            <ShieldCheck
              className="h-4 w-4 shrink-0 text-brand-600"
              aria-label="Verified NGO"
            />
          )}
        </div>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {job.summary || job.description}
        </p>
      </div>

      <div className="mt-6 space-y-3 border-t border-sand-200 pt-4">
        <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-slate-400" />
            {job.location || job.city}
          </span>
          {job.compensation && (
            <span className="inline-flex items-center gap-1">
              <Banknote className="h-3.5 w-3.5 text-slate-400" />
              {job.compensation}
            </span>
          )}
          {job.experienceLevel && (
            <span className="inline-flex items-center gap-1">
              <Briefcase className="h-3.5 w-3.5 text-slate-400" />
              {job.experienceLevel}
            </span>
          )}
        </div>

        <div className="flex items-center justify-end">
          <Link
            to={`/jobs/${job._id}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700 transition-colors hover:text-brand-800"
          >
            <span>View Details</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
