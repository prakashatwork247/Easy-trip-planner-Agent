import React from 'react';
import type { Route } from '../types';
import PlaneIcon from './icons/PlaneIcon';
import TrainIcon from './icons/TrainIcon';
import CarIcon from './icons/CarIcon';
import BusIcon from './icons/BusIcon';
import SparklesIcon from './icons/SparklesIcon';

interface RouteCardProps {
  title: string;
  route: Route;
}

// FIX: Changed return type from `JSX.Element` to `React.ReactElement` to resolve TypeScript namespace error.
const getIconForMethod = (method: string): React.ReactElement => {
  const lowerMethod = method.toLowerCase();
  if (lowerMethod.includes('flight') || lowerMethod.includes('plane')) {
    return <PlaneIcon className="w-8 h-8 text-cyan-400" />;
  }
  if (lowerMethod.includes('train')) {
    return <TrainIcon className="w-8 h-8 text-lime-400" />;
  }
  if (lowerMethod.includes('car') || lowerMethod.includes('road')) {
    return <CarIcon className="w-8 h-8 text-amber-400" />;
  }
  if (lowerMethod.includes('bus')) {
    return <BusIcon className="w-8 h-8 text-orange-400" />;
  }
  return <SparklesIcon className="w-8 h-8 text-violet-400" />;
};

const RouteCard: React.FC<RouteCardProps> = ({ title, route }) => {
  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-violet-500 transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">{getIconForMethod(route.method)}</div>
        <div>
          <h3 className="text-xl font-bold text-violet-400">{title}</h3>
          <p className="text-lg font-semibold text-white mt-1">{route.method}</p>
          <div className="mt-4 space-y-2 text-gray-300">
            <p><span className="font-semibold text-gray-100">Duration:</span> {route.duration}</p>
            <p><span className="font-semibold text-gray-100">Estimated Cost:</span> {route.cost}</p>
            <p><span className="font-semibold text-gray-100">Details:</span> {route.details}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RouteCard;