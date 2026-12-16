import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  HeartHandshake,
  Globe,
  Compass,
  Linkedin,
  ArrowRight,
  Target,
} from 'lucide-react';
import { CORE_VALUES, ADVISORY_BOARD } from '../data/siteData.js';

const VALUE_ICONS = {
  ShieldCheck,
  HeartHandshake,
  Globe,
  Compass,
};

export default function AboutPage() {
  return (
    <div className="bg-sand-50">
      {/* Mission Statement Section */}
      <section
        id="mission"
        className="border-b border-sand-200 bg-gradient-to-b from-brand-50/80 to-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1.5 text-xs font-semibold text-brand-800 shadow-sm">
            <Target className="h-3.5 w-3.5 text-brand-600" />
            <span>Our Mission &amp; Story</span>
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Bridging purpose-driven talent with organizations changing the world
          </h1>

          <div className="mt-8 rounded-3xl border border-brand-200/80 bg-white p-8 shadow-sm sm:p-10">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-700">
              Organization Mission Statement
            </p>
            <blockquote className="mt-3 text-xl font-semibold leading-relaxed text-slate-900 sm:text-2xl">
              &ldquo;HireNGO exists to make social-impact careers accessible, transparent,
              and sustainable—empowering verified non-profits to recruit the builders,
              researchers, and volunteers they need to solve humanity&apos;s most urgent
              challenges.&rdquo;
            </blockquote>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              Founded by humanitarian operations leads and open-source technologists,
              HireNGO removes the friction between grassroots NGOs and global talent.
              Whether an organization needs a seasonal climate field coordinator or a
              remote data engineer, our verification-first network ensures every match is
              built on trust and shared accountability.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section id="values" className="border-b border-sand-200 bg-sand-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-700">
              What Guides Us
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Our Core Values
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Every partnership, product decision, and placement standard at HireNGO is
              anchored in four non-negotiable principles.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((value) => {
              const Icon = VALUE_ICONS[value.iconName] || ShieldCheck;
              return (
                <div
                  key={value.title}
                  className="rounded-3xl border border-sand-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Advisory Board Cards Section */}
      <section id="advisory-board" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-700">
                Leadership &amp; Governance
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Advisory Board
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Independent leaders across humanitarian logistics, public education, civic
                tech, and non-profit governance who guide our ethical standards.
              </p>
            </div>

            <Link
              to="/#opportunities"
              className="inline-flex items-center gap-1.5 self-start rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800 sm:self-auto"
            >
              Explore Open Roles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ADVISORY_BOARD.map((member) => (
              <article
                key={member.name}
                className="flex flex-col justify-between rounded-3xl border border-sand-200 bg-sand-50/50 p-6 transition-all hover:border-brand-300 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-extrabold ${member.badgeColor}`}
                    >
                      {member.initials}
                    </div>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.name} on LinkedIn`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-sand-200 bg-white text-slate-500 transition-colors hover:border-brand-300 hover:text-brand-700"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-900">{member.name}</h3>
                  <p className="mt-0.5 text-xs font-bold uppercase tracking-wide text-brand-700">
                    {member.role}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {member.organization}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
