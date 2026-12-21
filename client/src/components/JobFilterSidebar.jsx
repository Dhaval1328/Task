import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, JOB_TYPES } from '../data/siteData.js';

function FilterGroup({ title, options, selectedValue, onSelect, allLabel = 'All' }) {
  return (
    <div className="border-b border-sand-200 pb-5 last:border-b-0 last:pb-0">
      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
        {title}
      </h3>
      <div className="mt-3 space-y-1.5">
        <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-sand-50">
          <input
            type="radio"
            name={`filter-${title}`}
            checked={!selectedValue || selectedValue === 'All'}
            onChange={() => onSelect('All')}
            className="h-4 w-4 border-slate-300 text-brand-700 focus:ring-brand-500"
          />
          <span
            className={
              !selectedValue || selectedValue === 'All'
                ? 'font-semibold text-brand-800'
                : 'text-slate-700'
            }
          >
            {allLabel}
          </span>
        </label>

        {options.map((option) => {
          const value = typeof option === 'string' ? option : option.id;
          const label = typeof option === 'string' ? option : option.label;
          if (value === 'All') return null;
          const active = selectedValue === value;

          return (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-sand-50"
            >
              <input
                type="radio"
                name={`filter-${title}`}
                checked={active}
                onChange={() => onSelect(value)}
                className="h-4 w-4 border-slate-300 text-brand-700 focus:ring-brand-500"
              />
              <span
                className={
                  active ? 'font-semibold text-brand-800' : 'text-slate-700'
                }
              >
                {label}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

export default function JobFilterSidebar({
  selectedCause,
  selectedCity,
  selectedJobType,
  availableCauses = [],
  availableCities = [],
  availableJobTypes = [],
  onCauseChange,
  onCityChange,
  onJobTypeChange,
  onResetFilters,
  onCloseMobile,
}) {
  const causeOptions =
    availableCauses.length > 0
      ? availableCauses
      : CATEGORIES.filter((c) => c.id !== 'All');
  const jobTypeOptions =
    availableJobTypes.length > 0 ? availableJobTypes : JOB_TYPES;

  const hasActiveFilter =
    selectedCause !== 'All' || selectedCity !== 'All' || selectedJobType !== 'All';

  return (
    <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between border-b border-sand-200 pb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-brand-700" />
          <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-900">
            Filter Jobs
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {hasActiveFilter && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:text-brand-800"
            >
              <RotateCcw className="h-3 w-3" />
              Clear
            </button>
          )}
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close filters"
              className="rounded-lg p-1 text-slate-500 hover:bg-sand-100 lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="space-y-5">
        <FilterGroup
          title="Cause"
          allLabel="All Causes"
          options={causeOptions}
          selectedValue={selectedCause}
          onSelect={onCauseChange}
        />

        <FilterGroup
          title="City"
          allLabel="All Cities"
          options={availableCities}
          selectedValue={selectedCity}
          onSelect={onCityChange}
        />

        <FilterGroup
          title="Job Type"
          allLabel="All Job Types"
          options={jobTypeOptions}
          selectedValue={selectedJobType}
          onSelect={onJobTypeChange}
        />
      </div>
    </div>
  );
}
