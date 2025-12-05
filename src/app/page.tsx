// src/app/page.tsx
"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DayPicker, DateRange } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import CitySelect from './components/CitySelect';

import { cities } from './constants/cities';

const HomePage: React.FC = () => {
  const router = useRouter();

  const [origins, setOrigins] = useState<string[]>(['', '']);
  const [isSelectedDeparture, setIsSelectedDeparture] = useState<boolean[]>(Array(7).fill(false));
  const [isSelectedReturn, setIsSelectedReturn] = useState<boolean[]>(Array(7).fill(false));
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);

  const handleDayToggle = (
    index: number,
    isSelected: boolean[],
    setIsSelected: React.Dispatch<React.SetStateAction<boolean[]>>
  ) => {
    const updated = [...isSelected];
    updated[index] = !updated[index];
    setIsSelected(updated);
  };

  const addOrigin = () => {
    if (origins.length < 4) {
      setOrigins([...origins, '']);
    }
  };

  const removeOrigin = (index: number) => {
    if (origins.length > 2) {
      const newOrigins = [...origins];
      newOrigins.splice(index, 1);
      setOrigins(newOrigins);
    }
  };

  const updateOrigin = (index: number, value: string) => {
    const newOrigins = [...origins];
    newOrigins[index] = value;
    setOrigins(newOrigins);
  };

  const handleSearch = () => {
    if (origins.some(origin => !origin) || !dateRange?.from || !dateRange.to) {
      alert("Please select all cities and a date range.");
      return;
    }

    const query = new URLSearchParams({
      origins: origins.join(','),
      departureDays: JSON.stringify(isSelectedDeparture),
      returnDays: JSON.stringify(isSelectedReturn),
      dateFrom: dateRange.from.toISOString(),
      dateTo: dateRange.to.toISOString(),
    }).toString();

    router.push(`/search-result?${query}`);
  };

  const handleDateChange = (range: DateRange | undefined) => {
    setDateRange(range);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden border border-white/20">

        {/* Header Section */}
        <div className="bg-gradient-to-r from-sky-500 to-indigo-600 p-8 text-center text-white">
          <div className="text-6xl mb-4">✈️</div>
          <h1 className="text-4xl font-extrabold tracking-tight mb-2">Meet Halfway</h1>
          <p className="text-sky-100 text-lg">Find the perfect meeting point for you and your friends.</p>
        </div>

        <div className="p-8 space-y-8">

          {/* Cities Selection */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide">Where are you flying from?</label>
              <div className="space-x-2">
                {origins.length < 4 && (
                  <button
                    onClick={addOrigin}
                    className="text-sm bg-sky-100 text-sky-700 px-3 py-1 rounded-full hover:bg-sky-200 transition-colors font-semibold"
                  >
                    + Add Friend
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {origins.map((origin, index) => (
                <div key={index} className="relative group">
                  <CitySelect
                    cities={cities}
                    value={origin}
                    onChange={(val) => updateOrigin(index, val)}
                    placeholder={`Select City ${index + 1}...`}
                  />

                  {origins.length > 2 && (
                    <button
                      onClick={() => removeOrigin(index)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Remove"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Days Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-3">Departure Days</h3>
              <div className="flex flex-wrap gap-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                  <button
                    key={day}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${isSelectedDeparture[index]
                      ? 'bg-sky-500 text-white shadow-md transform scale-105'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    onClick={() => handleDayToggle(index, isSelectedDeparture, setIsSelectedDeparture)}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-3">Return Days</h3>
              <div className="flex flex-wrap gap-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                  <button
                    key={day}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${isSelectedReturn[index]
                      ? 'bg-indigo-500 text-white shadow-md transform scale-105'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    onClick={() => handleDayToggle(index, isSelectedReturn, setIsSelectedReturn)}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Date Picker */}
          <div className="flex flex-col items-center">
            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide mb-4">Select Date Range</label>
            <div className="border rounded-xl p-4 bg-gray-50">
              <DayPicker
                mode="range"
                selected={dateRange}
                onSelect={handleDateChange}
                numberOfMonths={2}
                pagedNavigation
                modifiersClassNames={{
                  selected: 'bg-sky-500 text-white',
                  range_start: 'bg-sky-600 text-white rounded-l-full',
                  range_end: 'bg-sky-600 text-white rounded-r-full',
                  range_middle: 'bg-sky-100 text-sky-900',
                  today: 'text-sky-500 font-bold'
                }}
              />
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-4">
            <button
              className={`w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg transition-all duration-300 transform ${!origins.some(o => !o) && dateRange?.from && dateRange.to
                ? 'bg-gradient-to-r from-orange-400 to-pink-500 hover:scale-[1.02] hover:shadow-xl'
                : 'bg-gray-300 cursor-not-allowed'
                }`}
              onClick={handleSearch}
              disabled={origins.some(o => !o) || !dateRange?.from || !dateRange.to}
            >
              Find Meeting Point 🚀
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HomePage;
