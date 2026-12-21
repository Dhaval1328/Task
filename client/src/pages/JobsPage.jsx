import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  X,
  AlertCircle,
  RefreshCw,
  Briefcase,
} from 'lucide-react';
import JobFilterSidebar from '../components/JobFilterSidebar.jsx';
import JobCard from '../components/JobCard.jsx';
import Pagination from '../components/Pagination.jsx';

const PAGE_SIZE = 6;

export default function JobsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const qParam = searchParams.get('q') || '';
  const causeParam = searchParams.get('cause') || 'All';
  const cityParam = searchParams.get('city') || 'All';
  const jobTypeParam = searchParams.get('jobType') || 'All';
  const sortParam = searchParams.get('sort') || 'newest';
  const pageParam = Math.max(
    1,
    Number.parseInt(searchParams.get('page') || '1', 10) || 1
  );

  const [searchInput, setSearchInput] = useState(qParam);
  const [jobs, setJobs] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: PAGE_SIZE,
    total: 0,
    totalPages: 1,
    hasPrev: false,
    hasNext: false,
  });
  const [filterOptions, setFilterOptions] = useState({
    causes: [],
    cities: [],
    jobTypes: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    setSearchInput(qParam);
  }, [qParam]);

  const updateParams = useCallback(
    (updates, resetPage = true) => {
      const next = new URLSearchParams(searchParams);
      Object.entries(updates).forEach(([key, val]) => {
        if (!val || val === 'All') {
          next.delete(key);
        } else {
          next.set(key, String(val));
        }
      });

      if (resetPage) {
        next.delete('page');
      }
      setSearchParams(next);
    },
    [searchParams, setSearchParams]
  );

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');

    const apiParams = new URLSearchParams();
    if (qParam.trim()) apiParams.set('q', qParam.trim());
    if (causeParam !== 'All') apiParams.set('cause', causeParam);
    if (cityParam !== 'All') apiParams.set('city', cityParam);
    if (jobTypeParam !== 'All') apiParams.set('jobType', jobTypeParam);
    if (sortParam) apiParams.set('sort', sortParam);
    apiParams.set('page', String(pageParam));
    apiParams.set('limit', String(PAGE_SIZE));

    fetch(`/api/jobs?${apiParams.toString()}`, { signal: controller.signal })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || 'Unable to load NGO job listings.');
        }
        return data;
      })
      .then((data) => {
        setJobs(Array.isArray(data.jobs) ? data.jobs : []);
        if (data.pagination) setPagination(data.pagination);
        if (data.filters) setFilterOptions(data.filters);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setJobs([]);
        setError(
          err.message ||
            'Could not connect to the HireNGO API. Make sure the Express server and MongoDB Atlas are running.'
        );
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, [qParam, causeParam, cityParam, jobTypeParam, sortParam, pageParam, reloadTick]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateParams({ q: searchInput.trim() });
  };

  const handleResetAll = () => {
    setSearchInput('');
    setSearchParams({});
  };

  const handlePageChange = (newPage) => {
    updateParams({ page: newPage > 1 ? newPage : '' }, false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeFilterCount = [
    causeParam !== 'All',
    cityParam !== 'All',
    jobTypeParam !== 'All',
    qParam.trim() !== '',
  ].filter(Boolean).length;

  return (
    <div className="bg-sand-50 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Directory Header */}
        <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-700">
                <Briefcase className="h-3.5 w-3.5" />
                NGO Job Directory
              </span>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Explore Open Social-Impact Roles
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                Filter verified full-time careers, fellowships, internships, and
                volunteer placements by cause, city, and role type.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <label htmlFor="jobs-sort" className="text-xs font-semibold text-slate-500">
                Sort by
              </label>
              <select
                id="jobs-sort"
                value={sortParam}
                onChange={(e) => updateParams({ sort: e.target.value })}
                className="rounded-xl border border-sand-200 bg-sand-50 px-3.5 py-2 text-sm font-semibold text-slate-700 focus:border-brand-500 focus:outline-none"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="title">Title (A–Z)</option>
              </select>
            </div>
          </div>

          {/* Search Bar & Mobile Filter Toggle */}
          <form
            onSubmit={handleSearchSubmit}
            className="mt-6 flex flex-col gap-3 sm:flex-row"
            role="search"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search by job title, NGO, city, or keyword..."
                className="w-full rounded-xl border border-sand-200 bg-sand-50/70 py-3 pl-11 pr-10 text-sm text-slate-900 placeholder-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput('');
                    if (qParam) updateParams({ q: '' });
                  }}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-sand-200 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800 sm:flex-none"
              >
                <Search className="h-4 w-4" />
                Search
              </button>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-sand-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-sand-50 lg:hidden"
                aria-expanded={mobileFiltersOpen}
              >
                <SlidersHorizontal className="h-4 w-4 text-brand-700" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-700 text-[11px] font-bold text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>
          </form>

          {/* Active Filter Chips */}
          {activeFilterCount > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">Active:</span>
              {qParam && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput('');
                    updateParams({ q: '' });
                  }}
                  className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800 hover:bg-brand-100"
                >
                  Keyword: &ldquo;{qParam}&rdquo;
                  <X className="h-3 w-3" />
                </button>
              )}
              {causeParam !== 'All' && (
                <button
                  type="button"
                  onClick={() => updateParams({ cause: 'All' })}
                  className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800 hover:bg-brand-100"
                >
                  Cause: {causeParam}
                  <X className="h-3 w-3" />
                </button>
              )}
              {cityParam !== 'All' && (
                <button
                  type="button"
                  onClick={() => updateParams({ city: 'All' })}
                  className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800 hover:bg-brand-100"
                >
                  City: {cityParam}
                  <X className="h-3 w-3" />
                </button>
              )}
              {jobTypeParam !== 'All' && (
                <button
                  type="button"
                  onClick={() => updateParams({ jobType: 'All' })}
                  className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800 hover:bg-brand-100"
                >
                  Type: {jobTypeParam}
                  <X className="h-3 w-3" />
                </button>
              )}
              <button
                type="button"
                onClick={handleResetAll}
                className="text-xs font-semibold text-slate-500 underline hover:text-slate-800"
              >
                Reset all
              </button>
            </div>
          )}
        </div>

        {/* Main Directory Layout: Sidebar + Results Grid */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Desktop Sidebar & Mobile Expandable Drawer */}
          <aside
            className={`${
              mobileFiltersOpen ? 'block' : 'hidden'
            } lg:col-span-3 lg:block`}
          >
            <div className="lg:sticky lg:top-24">
              <JobFilterSidebar
                selectedCause={causeParam}
                selectedCity={cityParam}
                selectedJobType={jobTypeParam}
                availableCauses={filterOptions.causes}
                availableCities={filterOptions.cities}
                availableJobTypes={filterOptions.jobTypes}
                onCauseChange={(cause) => {
                  updateParams({ cause });
                  setMobileFiltersOpen(false);
                }}
                onCityChange={(city) => {
                  updateParams({ city });
                  setMobileFiltersOpen(false);
                }}
                onJobTypeChange={(jobType) => {
                  updateParams({ jobType });
                  setMobileFiltersOpen(false);
                }}
                onResetFilters={() => {
                  handleResetAll();
                  setMobileFiltersOpen(false);
                }}
                onCloseMobile={() => setMobileFiltersOpen(false)}
              />
            </div>
          </aside>

          {/* Results Column */}
          <div className="lg:col-span-9">
            {error ? (
              <div className="rounded-3xl border border-rose-200 bg-rose-50/70 p-8 text-center">
                <AlertCircle className="mx-auto h-8 w-8 text-rose-600" />
                <h2 className="mt-3 text-lg font-bold text-slate-900">
                  Unable to fetch jobs from API
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">{error}</p>
                <button
                  type="button"
                  onClick={() => setReloadTick((t) => t + 1)}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
                >
                  <RefreshCw className="h-4 w-4" />
                  Retry
                </button>
              </div>
            ) : loading ? (
              <div className="grid gap-6 md:grid-cols-2">
                {[1, 2, 3, 4, 5, 6].map((idx) => (
                  <div
                    key={idx}
                    className="h-64 animate-pulse rounded-2xl border border-sand-200 bg-white p-6"
                  >
                    <div className="h-5 w-28 rounded bg-sand-200" />
                    <div className="mt-4 h-6 w-3/4 rounded bg-sand-200" />
                    <div className="mt-2 h-4 w-1/2 rounded bg-sand-100" />
                    <div className="mt-6 h-16 w-full rounded bg-sand-100" />
                  </div>
                ))}
              </div>
            ) : jobs.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-sand-200 bg-white px-6 py-16 text-center">
                <p className="text-lg font-bold text-slate-900">
                  No jobs match your current filters
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  Try clearing one or more filters, or run{' '}
                  <code className="rounded bg-sand-100 px-1.5 py-0.5 text-xs">
                    npm run seed
                  </code>{' '}
                  if your database has not been seeded yet.
                </p>
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
                  >
                    Clear all filters
                  </button>
                )}
              </div>
            ) : (
              <>
                <div className="mb-4 flex items-center justify-between text-sm text-slate-600">
                  <span>
                    Found <strong className="text-slate-900">{pagination.total}</strong>{' '}
                    verified {pagination.total === 1 ? 'role' : 'roles'}
                  </span>
                  <span>
                    Page <strong className="text-slate-900">{pagination.page}</strong> of{' '}
                    <strong className="text-slate-900">{pagination.totalPages}</strong>
                  </span>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {jobs.map((job) => (
                    <JobCard key={job._id} job={job} />
                  ))}
                </div>

                <Pagination pagination={pagination} onPageChange={handlePageChange} />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
