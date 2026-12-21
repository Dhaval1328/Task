import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { HeartHandshake, Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Jobs', to: '/jobs' },
  { label: 'Impact', to: '/#impact' },
  { label: 'About Us', to: '/about' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setMobileOpen(false);

  const isNavItemActive = (to) => {
    if (to === '/') {
      return location.pathname === '/' && !location.hash;
    }
    if (to === '/jobs') {
      return location.pathname.startsWith('/jobs');
    }
    if (to.startsWith('/#')) {
      return location.pathname === '/' && location.hash === to.slice(1);
    }
    return location.pathname === to;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-sand-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Logo Placeholder */}
        <Link
          to="/"
          onClick={closeMenu}
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="HireNGO Home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-700 text-white shadow-sm transition-transform group-hover:scale-105">
            <HeartHandshake className="h-5 w-5" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-lg font-extrabold tracking-tight text-slate-900">
              Hire<span className="text-brand-700">NGO</span>
            </span>
            <span className="text-[10px] font-medium uppercase tracking-widest text-slate-500">
              Impact Talent
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const active = isNavItemActive(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-brand-50 text-brand-800'
                    : 'text-slate-600 hover:bg-sand-100 hover:text-slate-900'
                }`}
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/about"
            className="text-sm font-semibold text-slate-600 transition-colors hover:text-brand-700"
          >
            Our Mission
          </Link>
          <Link
            to="/jobs"
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-800 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
          >
            Browse Roles
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-sand-200 p-2 text-slate-700 transition-colors hover:bg-sand-100 md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-t border-sand-200 bg-white px-4 pb-5 pt-3 shadow-lg md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => {
              const active = isNavItemActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={closeMenu}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-brand-50 text-brand-800'
                      : 'text-slate-700 hover:bg-sand-100'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 border-t border-sand-200 pt-3">
              <Link
                to="/jobs"
                onClick={closeMenu}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
              >
                Browse NGO Roles
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
