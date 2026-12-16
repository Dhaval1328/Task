import { MapPin, Clock, Building2, ArrowRight, RotateCcw } from 'lucide-react';

const TYPE_BADGE_STYLES = {
  'Full-time': 'bg-brand-50 text-brand-800 border-brand-200',
  'Part-time': 'bg-sky-50 text-sky-800 border-sky-200',
  Volunteer: 'bg-amber-50 text-amber-800 border-amber-200',
  Fellowship: 'bg-violet-50 text-violet-800 border-violet-200',
};

export default function OpportunitiesSection({
  opportunities,
  loading,
  selectedCategory,
  searchQuery,
  onResetFilters,
}) {
  const hasFilters = selectedCategory !== 'All' || searchQuery.trim() !== '';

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
              Curated Openings
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
              {selectedCategory === 'All'
                ? 'Featured NGO & Volunteer Roles'
                : `${selectedCategory} Opportunities`}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Showing {opportunities.length}{' '}
              {opportunities.length === 1 ? 'role' : 'roles'}
              {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ''}
            </p>
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 self-start rounded-xl border border-sand-200 bg-sand-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-sand-100 sm:self-auto"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset filters
            </button>
          )}
        </div>

        {loading ? (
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
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
            >
              View all opportunities
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {opportunities.map((opp) => {
              const badgeStyle =
                TYPE_BADGE_STYLES[opp.type] || 'bg-slate-100 text-slate-700 border-slate-200';
              return (
                <article
                  key={opp._id}
                  className="flex flex-col justify-between rounded-2xl border border-sand-200 bg-sand-50/40 p-6 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-brand-700">
                        {opp.category}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeStyle}`}
                      >
                        {opp.type}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold leading-snug text-slate-900">
                      {opp.title}
                    </h3>

                    <div className="mt-2 flex items-center gap-1.5 text-sm font-medium text-slate-700">
                      <Building2 className="h-4 w-4 text-slate-400" />
                      <span>{opp.organization}</span>
                    </div>

                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">
                      {opp.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-sand-200 pt-4 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {opp.location}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-brand-700">
                      <Clock className="h-3.5 w-3.5" />
                      Open Now
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
