"use client";

import { useState, useEffect } from "react";
import {
  FaPlus,
  FaSearch,
  FaFilter,
  FaMapMarkerAlt,
  FaCalendar,
  FaUsers,
} from "react-icons/fa";
import TripCard from "@/components/dashboard/TripCard";

export default function TripsPage() {
  const [trips, setTrips] = useState([]);
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    // Mock data
    setTrips([
      {
        id: "1",
        destination: "Bali, Indonesia",
        country: "Indonesia",
        startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        budget: 1200,
        interests: ["Beach", "Culture", "Adventure"],
        openToPartners: true,
        aiSafetyScore: 85,
        status: "upcoming",
      },
      {
        id: "2",
        destination: "Tokyo, Japan",
        country: "Japan",
        startDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 37 * 24 * 60 * 60 * 1000),
        budget: 2000,
        interests: ["Food", "Culture", "Technology"],
        openToPartners: false,
        aiSafetyScore: 92,
        status: "upcoming",
      },
      {
        id: "3",
        destination: "Paris, France",
        country: "France",
        startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() - 23 * 24 * 60 * 60 * 1000),
        budget: 1500,
        interests: ["Art", "Food", "History"],
        openToPartners: true,
        aiSafetyScore: 88,
        status: "completed",
      },
    ]);
  }, []);

  const filteredTrips = trips.filter((trip) => {
    const matchesFilter = filter === "all" || trip.status === filter;
    const matchesSearch = trip.destination
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50 pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                My Trips
              </h1>
              <p className="text-gray-600 text-lg">
                Manage your travel plans and itineraries
              </p>
            </div>
            <a
              href="/trips/create"
              className="btn-primary flex items-center space-x-2 px-6 py-3 shadow-lg hover:shadow-xl transition-all"
            >
              <FaPlus className="w-4 h-4" />
              <span>New Trip</span>
            </a>
          </div>

          {/* Filters and Search */}
          <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search trips by destination..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                />
              </div>

              {/* Filter */}
              <div className="flex items-center space-x-3 bg-gray-50 px-4 py-2 rounded-xl border border-gray-200">
                <FaFilter className="w-4 h-4 text-gray-500" />
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="bg-transparent border-none outline-none text-gray-700 font-medium cursor-pointer"
                >
                  <option value="all">All Trips</option>
                  <option value="upcoming">Upcoming</option>
                  <option value="completed">Completed</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Trip Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            {
              label: "Upcoming Trips",
              value: "2",
              icon: FaCalendar,
              color: "blue",
              gradient: "from-blue-500 to-blue-600",
            },
            {
              label: "Countries Visited",
              value: "3",
              icon: FaMapMarkerAlt,
              color: "green",
              gradient: "from-green-500 to-green-600",
            },
            {
              label: "Travel Partners",
              value: "5",
              icon: FaUsers,
              color: "purple",
              gradient: "from-purple-500 to-purple-600",
            },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6 border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">
                    {stat.label}
                  </p>
                  <p className="text-3xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                </div>
                <div
                  className={`w-14 h-14 bg-linear-to-br ${stat.gradient} rounded-xl flex items-center justify-center shadow-lg`}
                >
                  <stat.icon className="w-7 h-7 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trips Grid */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {filter === "all"
                ? "All Trips"
                : `${filter.charAt(0).toUpperCase() + filter.slice(1)} Trips`}
            </h2>
            <span className="text-gray-600 bg-gray-100 px-4 py-2 rounded-full text-sm font-medium">
              {filteredTrips.length}{" "}
              {filteredTrips.length === 1 ? "trip" : "trips"}
            </span>
          </div>

          {filteredTrips.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredTrips.map((trip) => (
                <TripCard key={trip.id} trip={trip} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-md p-12 text-center border border-gray-100">
              <div className="max-w-md mx-auto">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FaMapMarkerAlt className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  No trips found
                </h3>
                <p className="text-gray-600 mb-6 text-lg">
                  {searchQuery
                    ? "Try adjusting your search terms or filters"
                    : "Start planning your next adventure!"}
                </p>
                <a
                  href="/trips/create"
                  className="btn-primary inline-flex items-center space-x-2 px-6 py-3"
                >
                  <FaPlus className="w-4 h-4" />
                  <span>Create Your First Trip</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
