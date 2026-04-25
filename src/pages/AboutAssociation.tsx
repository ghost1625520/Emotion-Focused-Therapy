import { useState, useEffect } from 'react';
import { dataService, DynamicPage } from '../lib/dataService';
import { PageRenderer } from '../components/PageRenderer';
import { useRealtimeRefresh } from '../hooks/useRealtimeRefresh';

export function AboutAssociation() {
  const [page, setPage] = useState<DynamicPage | null>(null);

  const fetchPage = async () => {
    try {
      const aboutPage = await dataService.getPageBySlug('/about');
      if (aboutPage) setPage(aboutPage);
    } catch (err) {
      console.error('Failed to fetch about page:', err);
    }
  };

  useEffect(() => { fetchPage(); }, []);
  useRealtimeRefresh('pages', fetchPage);

  if (!page) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ivory pt-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <PageRenderer page={page} />
    </div>
  );
}
