import {
  Search,
  Sparkles,
  Leaf,
  BookOpen,
  HeartPulse,
  Scale,
  LifeBuoy,
  Cpu,
  Layers,
  X,
} from 'lucide-react';
import { CATEGORIES } from '../data/siteData.js';

const CATEGORY_ICONS = {
  All: Layers,
  'Climate & Environment': Leaf,
  Education: BookOpen,
  Healthcare: HeartPulse,
  'Human Rights': Scale,
  'Disaster Relief': LifeBuoy,
  'Tech for Good': Cpu,
};

export default function HeroSection({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  onSearchSubmit,
}) {
  const handleFormSubmit = (e) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section className="relative overflow-hidden border-b border-sand-200 bg-gradient-to-b from-brand-50/70 via-sand-50 to-white py-16 sm:py-24">
      {/* Subtle decorative radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-brand-200/35 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        {/* Top Tag */}
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1.5 text-xs font-semibold text-brand-800 shadow-sm">
          <Sparkles className="h-3.5 w-3.5 text-brand-600" />
          <span>Trusted by 420+ verified NGOs &amp; humanitarian teams</span>
        </div>

        {/* Headline */}
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Build a career that{' '}
          <span className="bg-gradient-to-r from-brand-700 to-emerald-500 bg-clip-text text-transparent">
            moves humanity forward
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Discover full-time roles, paid fellowships, and high-impact volunteer placements
          at vetted non-governmental organizations around the globe.
        </p>

        {/* Search Input Box */}
        <form
          onSubmit={handleFormSubmit}
          className="mx-auto mt-9 max-w-3xl"
          role="search"
          aria-label="Search NGO opportunities"
        >
          <div className="flex flex-col gap-2.5 rounded-2xl border border-sand-200 bg-white p-2 shadow-lg shadow-slate-900/5 sm:flex-row sm:items-center">
            <div className="relative flex flex-1 items-center">
              <Search className="pointer-events-none absolute left-4 h-5 w-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search job titles, NGOs, skills, or locations..."
                aria-label="Search roles, NGOs, or locations"
                className="w-full rounded-xl bg-transparent py-3.5 pl-12 pr-10 text-sm text-slate-900 placeholder-slate-400 focus:outline-none sm:text-base"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search query"
                  className="absolute right-3 rounded-full p-1 text-slate-400 transition-colors hover:bg-sand-100 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-800 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 sm:px-7"
            >
              <Search className="h-4 w-4" />
              <span>Find Opportunities</span>
            </button>
          </div>
        </form>

        {/* Category Quick-Filter Tags */}
        <div className="mt-7">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Quick Filter by Cause
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category.id] || Layers;
              const isSelected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onSelectCategory(category.id)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    isSelected
                      ? 'border-brand-700 bg-brand-700 text-white shadow-sm'
                      : 'border-sand-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
