
import React from 'react';
import type { TripResult } from '../types';
import RouteCard from './RouteCard';

const ResultsDisplay: React.FC<{ results: TripResult }> = ({ results }) => {
  const { tripPlan, architecturePlan, destinationImage } = results;

  return (
    <div className="space-y-12 mt-12">
      {/* Destination Image */}
      <div>
        <h2 className="text-3xl font-bold text-center mb-6 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-cyan-400">
          Your Destination Awaits
        </h2>
        <img
          src={destinationImage}
          alt="Generated destination"
          className="w-full h-auto object-cover rounded-xl shadow-2xl shadow-violet-900/20 border-2 border-gray-700"
        />
      </div>

      {/* Route Options */}
      <div>
        <h2 className="text-3xl font-bold text-center mb-6 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-cyan-400">
          Travel Options
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <RouteCard title="Fastest Route" route={tripPlan.fastestRoute} />
          <RouteCard title="Cheapest Route" route={tripPlan.cheapestRoute} />
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Packing List */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <h3 className="text-2xl font-bold mb-4 text-violet-400">Packing Checklist</h3>
          <ul className="space-y-2">
            {tripPlan.packingList.map((item, index) => (
              <li key={index} className="flex items-center gap-3">
                <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-300">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* High-Level Design */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <h3 className="text-2xl font-bold mb-4 text-violet-400">Agent High-Level Design</h3>
            <div className="prose prose-invert prose-sm text-gray-300 whitespace-pre-wrap max-w-none">
                {architecturePlan}
            </div>
        </div>
      </div>

    </div>
  );
};

export default ResultsDisplay;
