import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HeroSection from '../components/HeroSection.jsx';
import PartnerMarquee from '../components/PartnerMarquee.jsx';
import ImpactMetrics from '../components/ImpactMetrics.jsx';
import OpportunitiesSection from '../components/OpportunitiesSection.jsx';

export default function HomePage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');

    const params = new URLSearchParams({ limit: '6', page: '1' });
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (selectedCategory !== 'All') params.set('cause', selectedCategory);

    fetch(`/api/jobs?${params.toString()}`, { signal: controller.signal })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || 'Unable to load NGO opportunities.');
        }
        return data;
      })
      .then((data) => {
        setJobs(Array.isArray(data.jobs) ? data.jobs : []);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setJobs([]);
        setError(
          err.message ||
            'Could not connect to the HireNGO API. Ensure the Express server and MongoDB Atlas are running.'
        );
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, [searchQuery, selectedCategory, reloadTick]);

  const handleSearchSubmit = () => {
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (selectedCategory !== 'All') params.set('cause', selectedCategory);
    const queryString = params.toString();
    navigate(queryString ? `/jobs?${queryString}` : '/jobs');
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
        opportunities={jobs}
        loading={loading}
        error={error}
        onRetry={() => setReloadTick((t) => t + 1)}
        selectedCategory={selectedCategory}
        searchQuery={searchQuery}
        onResetFilters={handleResetFilters}
      />
    </>
  );
}
