// src/app/search-result/page.tsx
"use client";

import React, { useEffect, useState, useRef, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CommonFlight } from '../types';
import FlightCard from '../components/FlightCard';

const SearchResultContent: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const didFetch = useRef(false);

  // Parse origins from comma-separated string
  const originsParam = searchParams.get('origins');
  const origins = originsParam ? originsParam.split(',') : [];

  const departureDays = searchParams.get('departureDays') ? JSON.parse(searchParams.get('departureDays')!) : [];
  const returnDays = searchParams.get('returnDays') ? JSON.parse(searchParams.get('returnDays')!) : [];
  const dateFrom = searchParams.get('dateFrom') ? new Date(searchParams.get('dateFrom')!) : undefined;
  const dateTo = searchParams.get('dateTo') ? new Date(searchParams.get('dateTo')!) : undefined;

  const [commonFlights, setCommonFlights] = useState<CommonFlight[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (didFetch.current) return;
    didFetch.current = true;

    const getFlights = async () => {
      if (origins.length < 2 || departureDays.length === 0 || returnDays.length === 0 || !dateFrom || !dateTo) {
        setError('Missing query parameters');
        setLoading(false);
        return;
      }

      try {
        const response = await fetch('/api/search', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            origins,
            dateFrom: dateFrom.toISOString(),
            dateTo: dateTo.toISOString(),
            departureDays,
            returnDays,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to fetch results');
        }

        const data = await response.json();
        setCommonFlights(data);
        setLoading(false);
      } catch (err: any) {
        setError(err.message || 'An error occurred');
        setLoading(false);
      }
    };

    getFlights();
  }, [originsParam, departureDays, returnDays, dateFrom, dateTo]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center space-y-4">
        <div className="w-16 h-16 border-4 border-sky-200 border-t-sky-500 rounded-full animate-spin"></div>
        <p className="text-xl font-semibold text-gray-600 animate-pulse">Searching for the best meeting point...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="bg-red-50 p-8 rounded-xl border border-red-100 text-center">
          <p className="text-red-500 font-bold text-lg mb-2">Oops! Something went wrong.</p>
          <p className="text-red-400">{error}</p>
          <button
            onClick={() => router.push('/')}
            className="mt-4 px-6 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (commonFlights.length === 0) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center text-center p-4">
        <div className="text-6xl mb-4">🏜️</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">No flights found</h2>
        <p className="text-gray-600 mb-6">We couldn't find a common destination for everyone on these dates.</p>
        <button
          onClick={() => router.push('/')}
          className="px-8 py-3 bg-sky-500 text-white rounded-full font-bold shadow-lg hover:bg-sky-600 transition-transform hover:scale-105"
        >
          Try Different Dates
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 max-w-5xl">
      <header className="mb-12 text-center pt-8">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-2">
          Top 5 Meeting Points 🌍
        </h1>
        <p className="text-gray-600">
          Best options for{' '}
          {origins.map((city, index) => (
            <span key={city}>
              <span className="font-bold text-sky-600">{city}</span>
              {index < origins.length - 1 ? ', ' : ''}
            </span>
          ))}
        </p>
        <button
          onClick={() => router.push('/')}
          className="mt-4 text-sm text-gray-400 hover:text-gray-600 underline"
        >
          &larr; Start New Search
        </button>
      </header>

      <div className="space-y-6">
        {commonFlights.map((flight, index) => (
          <FlightCard
            key={index}
            flight={flight}
            index={index}
            origins={origins}
          />
        ))}
      </div>
    </div>
  );
};

const SearchResultPage: React.FC = () => {
  return (
    <Suspense fallback={<div className="flex justify-center items-center h-screen">Loading...</div>}>
      <SearchResultContent />
    </Suspense>
  );
};

export default SearchResultPage;
