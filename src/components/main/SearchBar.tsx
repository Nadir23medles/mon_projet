'use client';

import { useState, useEffect, useCallback } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { getPredictedIntent } from '@/actions/predict-intent';
import type { SearchIntentPredictionOutput } from '@/ai/flows/search-intent-prediction';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export default function SearchBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [prediction, setPrediction] = useState<SearchIntentPredictionOutput | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    if (query) {
      params.set('q', query);
    } else {
      params.delete('q');
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  const debounce = <F extends (...args: any[]) => any>(func: F, delay: number) => {
    let timeoutId: ReturnType<typeof setTimeout>;
    return (...args: Parameters<F>): void => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func(...args), delay);
    };
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const fetchPrediction = useCallback(
    debounce(async (searchQuery: string) => {
      if (searchQuery.length > 2) {
        setLoading(true);
        const result = await getPredictedIntent(searchQuery);
        setPrediction(result);
        setLoading(false);
      } else {
        setPrediction(null);
      }
    }, 500),
    []
  );

  useEffect(() => {
    fetchPrediction(query);
  }, [query, fetchPrediction]);

  return (
    <div className="relative w-full max-w-md">
      <form onSubmit={handleSearch}>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search for products..."
            className="w-full rounded-full bg-background pl-10"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
           {loading && <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-muted-foreground" />}
        </div>
      </form>
      {prediction && prediction.confidence > 0.7 && (
        <div className="absolute top-full mt-2 w-full rounded-md border bg-card p-2 text-sm text-muted-foreground shadow-lg">
          Are you looking for: <button onClick={() => setQuery(prediction.predictedIntent)} className="font-semibold text-foreground underline">{prediction.predictedIntent}</button>?
        </div>
      )}
    </div>
  );
}
