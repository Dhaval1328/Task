import { Link } from 'react-router-dom';
import { RotateCcw, ArrowRight, AlertCircle, RefreshCw } from 'lucide-react';
import JobCard from './JobCard.jsx';

export default function OpportunitiesSection({
  opportunities,
  loading,
  error,
  onRetry,
  selectedCategory,
  searchQuery,
  onResetFilters,
}) {
  const hasFilters = selectedCategory !== 'All' || searchQuery.trim() !== '';

  const directoryParams = new URLSearchParams();
  if (searchQuery.trim()) directoryParams.set('q', searchQuery.trim());
  if (selectedCategory !== 'All') directoryParams.set('cause', selectedCategory);
  const directoryHref = directoryParams.toString()
    ? `/jobs?${directoryParams.toString()}`
    : '/jobs';

  return (
    <section
      id="opportunities"
      className="border-t border-sand-200 bg-white py-16 sm:py-20"
      aria-label="Open NGO Opportunities"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-700">
              Live from HireNGO Directory
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
              {selectedCategory === 'All'
                ? 'Featured NGO & Volunteer Roles'
                : `${selectedCategory} Opportunities`}
            </h2>
            {!error && (
              <p className="mt-2 text-sm text-slate-600">
                Showing {opportunities.length}{' '}
                {opportunities.length === 1 ? 'role' : 'roles'}
                {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ''}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
            {hasFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sand-200 bg-sand-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-sand-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset filters
              </button>
            )}
            <Link
              to={directoryHref}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-800 sm:text-sm"
            >
              View Full Directory
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {error ? (
          <div className="mt-10 rounded-3xl border border-rose-200 bg-rose-50/70 px-6 py-12 text-center">
            <AlertCircle className="mx-auto h-8 w-8 text-rose-600" />
            <p className="mt-3 text-base font-bold text-slate-900">
              Unable to load jobs from the API
            </p>
            <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">{error}</p>
            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
              >
                <RefreshCw className="h-4 w-4" />
                Retry
              </button>
            )}
          </div>
        ) : loading ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-60 animate-pulse rounded-2xl border border-sand-200 bg-sand-50 p-6"
              />
            ))}
          </div>
        ) : opportunities.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-sand-200 bg-sand-50 px-6 py-14 text-center">
            <p className="text-lg font-bold text-slate-900">
              No matching roles found
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Try broadening your search keyword or switching to another cause category.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {hasFilters && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
                >
                  View all opportunities
                </button>
              )}
              <Link
                to="/jobs"
                className="inline-flex items-center gap-2 rounded-xl border border-sand-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-sand-100"
              >
                Open Job Directory
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {opportunities.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
