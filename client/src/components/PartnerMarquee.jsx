import { ShieldCheck } from 'lucide-react';
import { PARTNER_NGOS } from '../data/siteData.js';

function PartnerLogoCard({ partner }) {
  return (
    <div className="mx-3 flex w-64 shrink-0 items-center gap-3.5 rounded-2xl border border-sand-200 bg-white px-4 py-3.5 shadow-sm transition-colors hover:border-brand-300">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold tracking-tight ${partner.accent}`}
      >
        {partner.badge}
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-1.5">
          <p className="truncate text-sm font-bold text-slate-900">{partner.name}</p>
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-brand-600" aria-hidden="true" />
        </div>
        <p className="truncate text-xs font-medium text-slate-500">{partner.focus}</p>
      </div>
    </div>
  );
}

export default function PartnerMarquee() {
  // Duplicate array to create a seamless infinite CSS marquee track
  const trackItems = [...PARTNER_NGOS, ...PARTNER_NGOS];

  return (
    <section
      id="partners"
      className="border-b border-sand-200 bg-white py-12"
      aria-label="Partner NGOs"
    >
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
          Verified NGO Partner Network
        </p>
        <h2 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">
          Organizations actively hiring and welcoming volunteers
        </h2>
      </div>

      {/* Marquee Track with Edge Fade Gradients */}
      <div className="marquee-wrapper relative mt-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-28"
        />

        <div className="animate-marquee py-1">
          {trackItems.map((partner, idx) => (
            <PartnerLogoCard key={`${partner.name}-${idx}`} partner={partner} />
          ))}
        </div>
      </div>
    </section>
  );
}
