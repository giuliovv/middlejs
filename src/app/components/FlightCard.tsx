// src/app/components/FlightCard.tsx
import React from 'react';
import { CommonFlight } from '../types';
import { formatDuration } from '../utils/helpers';
import { getCityName } from '../constants/cities';

interface FlightCardProps {
  flight: CommonFlight;
  index: number;
  origins: string[];
}

const FlightCard: React.FC<FlightCardProps> = ({ flight, index, origins }) => {
  const totalPrice = flight.combinedPrice;
  const cityName = getCityName(flight.cityCodeTo);

  // Determine grid columns based on number of travelers
  const gridCols = origins.length === 2 ? 'md:grid-cols-2' :
    origins.length === 3 ? 'md:grid-cols-3' :
      'md:grid-cols-2 lg:grid-cols-4';

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 border border-gray-100 mb-8">
      {/* Card Header */}
      <div className="bg-gradient-to-r from-sky-50 to-indigo-50 p-6 flex justify-between items-center border-b border-gray-100">
        <div className="flex items-center space-x-4">
          <div className="bg-sky-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow-md">
            {index + 1}
          </div>
          <div>
            <p className="text-sm text-gray-500 uppercase tracking-wide font-semibold">Destination</p>
            <h2 className="text-3xl font-extrabold text-gray-800">{cityName} <span className="text-lg text-gray-500 font-normal">({flight.cityCodeTo})</span></h2>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500 uppercase tracking-wide font-semibold">Total Price</p>
          <p className="text-3xl font-extrabold text-green-600">{totalPrice}€</p>
        </div>
      </div>

      {/* Flight Details Grid */}
      <div className={`grid grid-cols-1 ${gridCols} divide-y md:divide-y-0 md:divide-x divide-gray-100`}>
        {flight.flights.map((f, i) => (
          <div key={i} className="p-6 space-y-4">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-lg text-gray-700 flex items-center">
                <span className="mr-2">🛫</span> From {origins[i]}
              </h3>
              <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                {f.price}€
              </span>
            </div>

            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Departure</span>
                <span className="font-mono font-semibold">
                  {new Date(f.route[0].utc_departure).toLocaleString([], { weekday: 'short', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Duration</span>
                <span className="font-mono">{formatDuration(f.duration.departure)}</span>
              </div>
              <div className="w-full h-px bg-gray-100 my-2"></div>
              <div className="flex justify-between">
                <span>Return</span>
                <span className="font-mono font-semibold">
                  {new Date(f.route[1].utc_departure).toLocaleString([], { weekday: 'short', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 text-center">
                <a
                  href={f.deep_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-sky-500 text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-sky-600 transition-colors shadow-sm"
                >
                  Book Flight &rarr;
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlightCard;
