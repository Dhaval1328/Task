import { useEffect, useMemo, useState } from 'react';
import HeroSection from '../components/HeroSection.jsx';
import PartnerMarquee from '../components/PartnerMarquee.jsx';
import ImpactMetrics from '../components/ImpactMetrics.jsx';
import OpportunitiesSection from '../components/OpportunitiesSection.jsx';
import { FALLBACK_OPPORTUNITIES } from '../data/siteData.js';

function filterOpportunitiesLocally(items, query, category) {
  const q = query.trim().toLowerCase();
  return items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    if (!matchesCategory) return false;
    if (!q) return true;

    return (
      item.title.toLowerCase().includes(q) ||
      item.organization.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q)
    );
  });
}

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [dbOpportunities, setDbOpportunities] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (selectedCategory !== 'All') params.set('category', selectedCategory);

    fetch(`/api/opportunities?${params.toString()}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.source === 'database' && Array.isArray(data.opportunities)) {
          setDbOpportunities(data.opportunities);
        } else {
          setDbOpportunities(null);
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setDbOpportunities(null);
        }
      });

    return () => controller.abort();
  }, [searchQuery, selectedCategory]);

  const displayedOpportunities = useMemo(() => {
    if (dbOpportunities !== null) {
      return dbOpportunities;
    }
    return filterOpportunitiesLocally(
      FALLBACK_OPPORTUNITIES,
      searchQuery,
      selectedCategory
    );
  }, [dbOpportunities, searchQuery, selectedCategory]);

  const handleSearchSubmit = () => {
    const el = document.getElementById('opportunities');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  return (
    <>
      <HeroSection
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onSearchSubmit={handleSearchSubmit}
      />
      <PartnerMarquee />
      <ImpactMetrics />
      <OpportunitiesSection
        opportunities={displayedOpportunities}
        loading={false}
        selectedCategory={selectedCategory}
        searchQuery={searchQuery}
        onResetFilters={handleResetFilters}
      />
    </>
  );
}
