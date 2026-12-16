import { useEffect, useRef, useState } from 'react';
import { Building2, Briefcase, Users, TrendingUp } from 'lucide-react';
import { DEFAULT_METRICS } from '../data/siteData.js';

function useCountUp(target, shouldAnimate, duration = 1200) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!shouldAnimate) return undefined;

    let frameId;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Ease-out cubic curve
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [target, shouldAnimate, duration]);

  return shouldAnimate ? value : 0;
}

function MetricCard({ icon: Icon, label, target, suffix, badge, animate }) {
  const count = useCountUp(target, animate);

  return (
    <div className="group relative overflow-hidden rounded-3xl border border-sand-200 bg-white p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-700 group-hover:text-white">
          <Icon className="h-6 w-6" />
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
          <TrendingUp className="h-3 w-3" />
          {badge}
        </span>
      </div>

      <p className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
        {count.toLocaleString()}
        <span className="text-brand-600">{suffix}</span>
      </p>
      <p className="mt-2 text-base font-bold text-slate-800">{label}</p>
      <p className="mt-1 text-sm text-slate-500">
        Verified across global humanitarian &amp; civic impact partners
      </p>
    </div>
  );
}

export default function ImpactMetrics() {
  const [metrics, setMetrics] = useState(DEFAULT_METRICS);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    let active = true;
    fetch('/api/metrics')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.metrics) {
          setMetrics(data.metrics);
        }
      })
      .catch(() => {
        // Keep DEFAULT_METRICS fallback if backend is offline
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const items = [
    {
      icon: Building2,
      label: 'NGOs Joined',
      target: metrics.ngosJoined,
      suffix: '+',
      badge: 'Verified Partners',
    },
    {
      icon: Briefcase,
      label: 'Jobs Posted',
      target: metrics.jobsPosted,
      suffix: '+',
      badge: 'Active & Filled',
    },
    {
      icon: Users,
      label: 'Volunteers Placed',
      target: metrics.volunteersPlaced,
      suffix: '+',
      badge: '64 Countries',
    },
  ];

  return (
    <section
      id="impact"
      ref={sectionRef}
      className="bg-sand-50 py-16 sm:py-20"
      aria-label="Key Impact Metrics"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-700">
            Measurable Social Impact
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Real people powering frontline missions
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Every placement strengthens local NGO capacity and accelerates community-led
            progress.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <MetricCard key={item.label} {...item} animate={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}
