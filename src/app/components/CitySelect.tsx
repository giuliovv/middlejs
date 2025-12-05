// src/app/components/CitySelect.tsx
"use client";

import React, { useState, useEffect, useRef } from 'react';

interface City {
    code: string;
    name: string;
}

interface CitySelectProps {
    cities: City[];
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    label?: string;
}

const CitySelect: React.FC<CitySelectProps> = ({ cities, value, onChange, placeholder, label }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const wrapperRef = useRef<HTMLDivElement>(null);

    // Find the selected city object to display its name
    const selectedCity = cities.find(c => c.code === value);

    useEffect(() => {
        // Close dropdown when clicking outside
        const handleClickOutside = (event: MouseEvent) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        // Reset search term when dropdown closes
        if (!isOpen) {
            setSearchTerm('');
        }
    }, [isOpen]);

    const filteredCities = cities.filter(city =>
        city.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        city.code.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSelect = (code: string) => {
        onChange(code);
        setIsOpen(false);
        setSearchTerm('');
    };

    return (
        <div className="relative" ref={wrapperRef}>
            {label && <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide mb-2">{label}</label>}

            <div
                className="w-full bg-gray-50 border border-gray-200 text-gray-700 py-3 px-4 rounded-xl leading-tight focus-within:bg-white focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-200 transition-all cursor-pointer flex justify-between items-center"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className={selectedCity ? 'text-gray-900' : 'text-gray-400'}>
                    {selectedCity ? `${selectedCity.name} (${selectedCity.code})` : placeholder || 'Select City...'}
                </span>
                <svg className={`fill-current h-4 w-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
            </div>

            {isOpen && (
                <div className="absolute z-10 w-full mt-1 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden max-h-60 flex flex-col">
                    <div className="p-2 border-b border-gray-100 bg-gray-50">
                        <input
                            type="text"
                            className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                            placeholder="Search city or code..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking input
                            autoFocus
                        />
                    </div>

                    <div className="overflow-y-auto flex-1">
                        {filteredCities.length > 0 ? (
                            filteredCities.map(city => (
                                <div
                                    key={city.code}
                                    className={`px-4 py-3 text-sm cursor-pointer transition-colors ${city.code === value ? 'bg-sky-50 text-sky-700 font-medium' : 'text-gray-700 hover:bg-gray-50'
                                        }`}
                                    onClick={() => handleSelect(city.code)}
                                >
                                    {city.name} <span className="text-gray-400 text-xs ml-1">({city.code})</span>
                                </div>
                            ))
                        ) : (
                            <div className="px-4 py-3 text-sm text-gray-400 text-center">
                                No cities found
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default CitySelect;
