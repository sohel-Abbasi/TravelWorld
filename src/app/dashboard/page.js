"use client";

import { useState, useEffect } from "react";
import {
  FaPlus,
  FaMapMarkerAlt,
  FaUsers,
  FaCalendar,
  FaShieldAlt,
  FaRobot,
} from "react-icons/fa";
import TripCard from "@/components/dashboard/TripCard";
import MatchCard from "@/components/dashboard/MatchCard";
import SafetyWidget from "@/components/dashboard/SafetyWidget";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("trips");
  const [upcomingTrips, setUpcomingTrips] = useState([]);
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    // Mock data - in real app, fetch from API
    setUpcomingTrips([
      {
        id: "1",
        destination: "Bali, Indonesia",
        startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        budget: 1200,
        interests: ["Beach", "Culture", "Adventure"],
        openToPartners: true,
        aiSafetyScore: 85,
      },
      {
        id: "2",
        destination: "Tokyo, Japan",
        startDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 37 * 24 * 60 * 60 * 1000),
        budget: 2000,
        interests: ["Food", "Culture", "Technology"],
        openToPartners: false,
        aiSafetyScore: 92,
      },
    ]);

    setMatches([
      {
        id: "1",
        user: {
          name: "Sarah Chen",
          age: 28,
          nationality: "Canadian",
          rating: 4.8,
          verified: true,
        },
        trip: {
          destination: "Bali, Indonesia",
          dates: "Dec 15-22, 2024",
          interests: ["Beach", "Yoga", "Culture"],
        },
        compatibilityScore: 88,
        sharedInterests: 4,
      },
      {
        id: "2",
        user: {
          name: "Marcus Rodriguez",
          age: 32,
          nationality: "Spanish",
          rating: 4.9,
          verified: true,
        },
        trip: {
          destination: "Tokyo, Japan",
          dates: "Jan 10-17, 2025",
          interests: ["Food", "Photography", "History"],
        },
        compatibilityScore: 76,
        sharedInterests: 3,
      },
    ]);
  }, []);

  const stats = [
    { label: "Upcoming Trips", value: "2", icon: FaCalendar, color: "blue" },
    { label: "Travel Matches", value: "5", icon: FaUsers, color: "green" },
    {
      label: "Countries Visited",
      value: "8",
      icon: FaMapMarkerAlt,
      color: "purple",
    },
    { label: "Safety Score", value: "95%", icon: FaShieldAlt, color: "red" },
  ];

  return (
    <div className="space-y-6 mx-12">
      {/* Welcome Section */}
      <div className="card ">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Welcome back, Traveler! 👋
            </h1>
            <p className="text-gray-600">
              Ready for your next adventure? Check out your upcoming trips and
              new matches.
            </p>
          </div>
          <a
            href="/trips/create"
            className="btn-primary flex items-center space-x-2"
          >
            <FaPlus className="w-4 h-4" />
            <span>New Trip</span>
          </a>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="card text-center">
            <div
              className={`w-12 h-12 bg-${stat.color}-100 rounded-full flex items-center justify-center mx-auto mb-3`}
            >
              <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {stat.value}
            </div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* AI Recommendations */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <FaRobot className="w-6 h-6 text-purple-600" />
          <h2 className="text-xl font-bold text-gray-900">
            AI Travel Suggestions
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              destination: "Kyoto, Japan",
              reason: "Matches your interest in culture and photography",
              season: "Best in Spring",
            },
            {
              destination: "Swiss Alps",
              reason: "Perfect for your adventure travel style",
              season: "Great year-round",
            },
            {
              destination: "Lisbon, Portugal",
              reason: "Food scene aligns with your preferences",
              season: "Ideal in Fall",
            },
          ].map((suggestion, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-4 hover:border-purple-300 transition-colors"
            >
              <h3 className="font-semibold text-gray-900 mb-2">
                {suggestion.destination}
              </h3>
              <p className="text-sm text-gray-600 mb-2">{suggestion.reason}</p>
              <div className="text-xs text-purple-600 font-medium">
                {suggestion.season}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: "trips", name: "My Trips", count: upcomingTrips.length },
            { id: "matches", name: "Travel Matches", count: matches.length },
            { id: "safety", name: "Safety" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                activeTab === tab.id
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              {tab.name}
              {tab.count > 0 && (
                <span className="ml-2 bg-gray-100 text-gray-900 py-0.5 px-2 rounded-full text-xs">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === "trips" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">
                Upcoming Trips
              </h3>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {upcomingTrips.map((trip) => (
                <TripCard key={trip.id} trip={trip} />
              ))}
            </div>
            {upcomingTrips.length === 0 && (
              <div className="text-center py-12">
                <FaMapMarkerAlt className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No upcoming trips
                </h3>
                <p className="text-gray-600 mb-4">
                  Start planning your next adventure!
                </p>
                <a href="/trips/create" className="btn-primary">
                  Create Your First Trip
                </a>
              </div>
            )}
          </div>
        )}

        {activeTab === "matches" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">
                Potential Travel Partners
              </h3>
              <a
                href="/explore"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                View All
              </a>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {matches.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          </div>
        )}

        {activeTab === "safety" && <SafetyWidget />}
      </div>
    </div>
  );
}
