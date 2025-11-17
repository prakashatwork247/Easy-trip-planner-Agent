
import React, { useState, useCallback } from 'react';
import { generateTripPlan } from './services/geminiService';
import type { TripResult } from './types';
import SparklesIcon from './components/icons/SparklesIcon';
import ResultsDisplay from './components/ResultsDisplay';

const App: React.FC = () => {
  const [startLocation, setStartLocation] = useState<string>('');
  const [endLocation, setEndLocation] = useState<string>('Tokyo');
  const [results, setResults] = useState<TripResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handlePlanTrip = useCallback(async () => {
    if (!startLocation || !endLocation) {
      setError('Please enter both a start and end location.');
      return;
    }
    setError(null);
    setIsLoading(true);
    setResults(null);
    try {
      const tripData = await generateTripPlan(startLocation, endLocation);
      setResults(tripData);
    } catch (err) {
      const e = err as Error;
      setError(e.message);
    } finally {
      setIsLoading(false);
    }
  }, [startLocation, endLocation]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <div className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(#3730a3_1px,transparent_1px)] [background-size:16px_16px]"></div>
         <div className="absolute top-0 left-0 -z-10 h-full w-full bg-[radial-gradient(circle_500px_at_50%_200px,#1e1b4b,transparent)]"></div>

        <main className="container mx-auto px-4 py-8 md:py-16">
          <header className="text-center mb-12">
            <div className="inline-flex items-center gap-3 mb-4">
              <SparklesIcon className="w-8 h-8 text-violet-400" />
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-cyan-400">
                Easy Trip Planner Agent
              </h1>
            </div>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Your AI-powered travel assistant for the safest, fastest, and most cost-effective trip planning.
            </p>
          </header>

          <div className="bg-gray-800/30 backdrop-blur-md rounded-2xl shadow-2xl shadow-violet-900/20 border border-gray-700 p-6 md:p-8 max-w-3xl mx-auto">
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div>
                <label htmlFor="start" className="block text-sm font-medium text-gray-300 mb-2">From</label>
                <input
                  id="start"
                  type="text"
                  value={startLocation}
                  onChange={(e) => setStartLocation(e.target.value)}
                  placeholder="e.g., San Francisco"
                  className="w-full bg-gray-900/50 border border-gray-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all duration-300"
                />
              </div>
              <div>
                <label htmlFor="end" className="block text-sm font-medium text-gray-300 mb-2">To</label>
                <input
                  id="end"
                  type="text"
                  value={endLocation}
                  onChange={(e) => setEndLocation(e.target.value)}
                  placeholder="e.g., Tokyo"
                  className="w-full bg-gray-900/50 border border-gray-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all duration-300"
                />
              </div>
            </div>
            <button
              onClick={handlePlanTrip}
              disabled={isLoading || !startLocation || !endLocation}
              className="w-full flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 disabled:bg-violet-900 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 text-lg shadow-lg shadow-violet-500/30"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Planning Your Adventure...
                </>
              ) : (
                <>
                  <SparklesIcon className="w-5 h-5" />
                  Plan My Trip
                </>
              )}
            </button>
          </div>
          
          {error && (
            <div className="mt-8 max-w-3xl mx-auto bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center">
              <p>{error}</p>
            </div>
          )}

          {isLoading && (
             <div className="text-center mt-12 text-gray-400">
                <p className="text-lg">AI is analyzing routes, checking the weather, and packing your bags...</p>
                <p className="text-sm">This may take a moment.</p>
             </div>
          )}

          {results && <ResultsDisplay results={results} />}

        </main>
      </div>
    </div>
  );
};

export default App;
