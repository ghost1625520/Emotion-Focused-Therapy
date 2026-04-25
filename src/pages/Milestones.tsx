import { useState, useEffect } from 'react';
import { dataService, DynamicPage } from '../lib/dataService';
import { PageRenderer } from '../components/PageRenderer';
import { useRealtimeRefresh } from '../hooks/useRealtimeRefresh';

export function Milestones() {
  const [page, setPage] = useState<DynamicPage | null>(null);

  const fetchPage = async () => {
    try {
      const milestonesPage = await dataService.getPageBySlug('/milestones');
      if (milestonesPage) setPage(milestonesPage);
    } catch (err) {
      console.error(err);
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
