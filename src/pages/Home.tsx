import { useState, useEffect } from 'react';
import { dataService, DynamicPage } from '../lib/dataService';
import { PageRenderer } from '../components/PageRenderer';
import { useRealtimeRefresh } from '../hooks/useRealtimeRefresh';

export function Home() {
  const [page, setPage] = useState<DynamicPage | null>(null);

  const fetchPage = async () => {
    try {
      const homePage = await dataService.getPageBySlug('/');
      setPage(homePage);
    } catch (err) {
      console.error('Failed to fetch home page:', err);
    }
  };

  useEffect(() => { fetchPage(); }, []);
  useRealtimeRefresh('pages', fetchPage);

  if (!page) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ivory">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return <PageRenderer page={page} />;
}
