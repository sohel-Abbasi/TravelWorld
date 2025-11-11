"use client";

import { useState } from "react";
import {
  FaFilter,
  FaMapMarkerAlt,
  FaCalendar,
  FaDollarSign,
  FaHeart,
} from "react-icons/fa";

export default function MatchFilters({ onFiltersChange }) {
  const [filters, setFilters] = useState({
    destination: "",
    dates: "",
    budget: "",
    interests: [],
    travelStyle: [],
  });

  const interests = [
    "Adventure",
    "Culture",
    "Food",
    "Beach",
    "Nature",
    "Historical",
    "Shopping",
    "Nightlife",
  ];
  const travelStyles = [
    "Solo",
    "Group",
    "Budget",
    "Luxury",
    "Slow Travel",
    "Business",
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    if (onFiltersChange) {
      onFiltersChange(newFilters);
    }
  };

  const handleArrayToggle = (key, value) => {
    const currentArray = filters[key] || [];
    const newArray = currentArray.includes(value)
      ? currentArray.filter((item) => item !== value)
      : [...currentArray, value];

    handleFilterChange(key, newArray);
  };

  const clearFilters = () => {
    const clearedFilters = {
      destination: "",
      dates: "",
      budget: "",
      interests: [],
      travelStyle: [],
    };
    setFilters(clearedFilters);
    if (onFiltersChange) {
      onFiltersChange(clearedFilters);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900 flex items-center space-x-2">
          <FaFilter className="w-4 h-4 text-gray-500" />
          <span>Filter Matches</span>
        </h3>
        <button
          onClick={clearFilters}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-4">
        {/* Destination */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Destination
          </label>
          <div className="relative">
            <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              value={filters.destination}
              onChange={(e) =>
                handleFilterChange("destination", e.target.value)
              }
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Any destination"
            />
          </div>
        </div>

        {/* Dates */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Travel Dates
          </label>
          <div className="relative">
            <FaCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              value={filters.dates}
              onChange={(e) => handleFilterChange("dates", e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Any dates"
            />
          </div>
        </div>

        {/* Budget */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Budget Range
          </label>
          <div className="relative">
            <FaDollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <select
              value={filters.budget}
              onChange={(e) => handleFilterChange("budget", e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Any budget</option>
              <option value="budget">Budget ($500-$1000)</option>
              <option value="moderate">Moderate ($1000-$2000)</option>
              <option value="luxury">Luxury ($2000+)</option>
            </select>
          </div>
        </div>

        {/* Interests */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Interests
          </label>
          <div className="grid grid-cols-2 gap-2">
            {interests.map((interest) => (
              <button
                key={interest}
                type="button"
                onClick={() => handleArrayToggle("interests", interest)}
                className={`p-2 text-sm rounded-lg border transition-colors text-center ${
                  filters.interests.includes(interest)
                    ? "bg-blue-100 border-blue-300 text-blue-700"
                    : "bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100"
                }`}
              >
                {interest}
              </button>
            ))}
          </div>
        </div>

        {/* Travel Style */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Travel Style
          </label>
          <div className="grid grid-cols-2 gap-2">
            {travelStyles.map((style) => (
              <button
                key={style}
                type="button"
                onClick={() => handleArrayToggle("travelStyle", style)}
                className={`p-2 text-sm rounded-lg border transition-colors text-center ${
                  filters.travelStyle.includes(style)
                    ? "bg-green-100 border-green-300 text-green-700"
                    : "bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100"
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
