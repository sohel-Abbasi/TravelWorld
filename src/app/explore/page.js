"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { FaMapMarkerAlt, FaCalendarAlt, FaArrowRight } from "react-icons/fa";

export default function ExplorePage() {
  const [filters, setFilters] = useState({
    country: "all",
    interest: "all",
    bestTime: "any",
    maxBudget: 220,
  });

  const destinations = [
    {
      id: 1,
      city: "Paris",
      country: "France",
      image: "/images/paris.jpg",
      description:
        "The city of love and lights with incredible architecture and cuisine.",
      price: 200,
      bestTime: "Apr-Jun, Sep-Oct",
      interests: ["Cultural", "Romantic", "Food"],
      organizer: "Marie",
      organizerImage: "/images/testimonials-1.jpg",
    },
    {
      id: 2,
      city: "Bali",
      country: "Indonesia",
      image: "/images/bali.jpg",
      description:
        "A tropical paradise famous for its beaches, temples, and vibrant culture.",
      price: 80,
      bestTime: "May-Sep",
      interests: ["Beach", "Adventure", "Spiritual"],
      organizer: "Putu",
      organizerImage: "/images/testimonials-2.jpg",
    },
    {
      id: 3,
      city: "Tokyo",
      country: "Japan",
      image: "/images/tokyo.jpg",
      description:
        "A bustling metropolis blending tradition and technology, with world-class cuisine.",
      price: 150,
      bestTime: "Mar-May, Sep-Nov",
      interests: ["Food", "Cultural", "Technology"],
      organizer: "Yuki",
      organizerImage: "/images/testimonials-3.jpg",
    },
    {
      id: 4,
      city: "New York",
      country: "USA",
      image: "/images/newyork.jpg",
      description:
        "The city that never sleeps, offering endless entertainment and iconic landmarks.",
      price: 250,
      bestTime: "Apr-Jun, Sep-Nov",
      interests: ["Cultural", "Food", "Entertainment"],
      organizer: "John",
      organizerImage: "/images/testimonials-1.jpg",
    },
    {
      id: 5,
      city: "Rome",
      country: "Italy",
      image: "/images/rome.jpg",
      description:
        "Eternal city rich in history, art, and mouthwatering Italian cuisine.",
      price: 180,
      bestTime: "Apr-Jun, Sep-Oct",
      interests: ["History", "Cultural", "Food"],
      organizer: "Marco",
      organizerImage: "/images/testimonials-2.jpg",
    },
    {
      id: 6,
      city: "Sydney",
      country: "Australia",
      image: "/images/sydney.jpg",
      description:
        "Stunning harbor city with beautiful beaches and vibrant cultural scene.",
      price: 220,
      bestTime: "Sep-Nov, Mar-May",
      interests: ["Beach", "Adventure", "Cultural"],
      organizer: "Emma",
      organizerImage: "/images/testimonials-3.jpg",
    },
    {
      id: 7,
      city: "Bangkok",
      country: "Thailand",
      image: "/images/bangkok.jpg",
      description:
        "Vibrant city known for its street food, temples, and bustling markets.",
      price: 70,
      bestTime: "Nov-Mar",
      interests: ["Food", "Cultural", "Adventure"],
      organizer: "Sakda",
      organizerImage: "/images/testimonials-1.jpg",
    },
    {
      id: 8,
      city: "Cape Town",
      country: "South Africa",
      image: "/images/capetown.jpg",
      description:
        "Spectacular coastal city with stunning mountains and rich culture.",
      price: 120,
      bestTime: "Nov-Apr",
      interests: ["Adventure", "Beach", "Cultural"],
      organizer: "Thabo",
      organizerImage: "/images/testimonials-2.jpg",
    },
  ];

  const countries = [
    "All Countries",
    "France",
    "Indonesia",
    "Japan",
    "USA",
    "Italy",
    "Australia",
    "Thailand",
    "South Africa",
  ];

  const interests = [
    "All Interests",
    "Cultural",
    "Romantic",
    "Food",
    "Beach",
    "Adventure",
    "Spiritual",
    "Technology",
    "History",
    "Entertainment",
  ];

  const bestTimes = ["Any Time", "Jan-Mar", "Apr-Jun", "Jul-Sep", "Oct-Dec"];

  const filteredDestinations = destinations.filter((dest) => {
    if (filters.country !== "all" && dest.country !== filters.country) {
      return false;
    }
    if (filters.interest !== "all") {
      if (!dest.interests.includes(filters.interest)) {
        return false;
      }
    }
    if (dest.price > filters.maxBudget) {
      return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-1 sm:px-2 lg:px-1">
          {/* Header */}
          <div className="mb-8 mt-5">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Explore Destinations
            </h1>
            <p className="text-gray-600">
              Discover amazing places and connect with travelers
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left Sidebar - Filters */}
            <div className="lg:w-80 shrink-0">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Filters
                </h2>

                <div className="space-y-6">
                  {/* Country Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Country
                    </label>
                    <select
                      value={filters.country}
                      onChange={(e) =>
                        setFilters({ ...filters, country: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      {countries.map((country) => (
                        <option
                          key={country}
                          value={country === "All Countries" ? "all" : country}
                        >
                          {country}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Interest Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Interest
                    </label>
                    <select
                      value={filters.interest}
                      onChange={(e) =>
                        setFilters({ ...filters, interest: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      {interests.map((interest) => (
                        <option
                          key={interest}
                          value={
                            interest === "All Interests" ? "all" : interest
                          }
                        >
                          {interest}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Best Time Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Best Time
                    </label>
                    <select
                      value={filters.bestTime}
                      onChange={(e) =>
                        setFilters({ ...filters, bestTime: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      {bestTimes.map((time) => (
                        <option
                          key={time}
                          value={time === "Any Time" ? "any" : time}
                        >
                          {time}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Budget Slider */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Max Budget ($220/day)
                    </label>
                    <div className="space-y-2">
                      <div className="relative h-2">
                        <div className="absolute inset-0 bg-gray-200 rounded-lg" />
                        <div
                          className="absolute h-2 bg-blue-600 rounded-l-2xl"
                          style={{
                            width: `${
                              ((filters.maxBudget - 60) / (220 - 60)) * 100
                            }%`,
                          }}
                        />
                        <input
                          type="range"
                          min="60"
                          max="220"
                          value={filters.maxBudget}
                          onChange={(e) =>
                            setFilters({
                              ...filters,
                              maxBudget: parseInt(e.target.value),
                            })
                          }
                          className="absolute w-full h-2 cursor-pointer"
                        />
                      </div>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>${filters.maxBudget}</span>
                        <span>$220</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Main Content - Destination Cards */}
            <div className="flex-1 cursor-pointer ">
              {filteredDestinations.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-600 text-lg">
                    No destinations found matching your filters.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
                  {filteredDestinations.map((destination) => (
                    <div
                      key={destination.id}
                      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                    >
                      {/* Image Container */}
                      <div className="relative h-50 w-full">
                        <Image
                          src={destination.image}
                          alt={`${destination.city}, ${destination.country}`}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover"
                        />

                        {/* Price Overlay */}
                        <div className="absolute top-4 right-4 bg-gray-900/80 backdrop-blur-sm rounded-full px-4 py-2">
                          <span className="text-white text-sm font-semibold">
                            ${destination.price}/day
                          </span>
                        </div>

                        {/* City and Country Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/70 via-black/50 to-transparent p-5">
                          <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">
                            {destination.city}
                          </h3>
                          <p className="text-white text-sm font-medium">
                            {destination.country}
                          </p>
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="p-6 space-y-4">
                        {/* Description */}
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {destination.description}
                        </p>

                        {/* Interest Tags */}
                        <div className="flex flex-wrap gap-2">
                          {destination.interests.map((interest, index) => (
                            <span
                              key={index}
                              className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full"
                            >
                              {interest}
                            </span>
                          ))}
                        </div>

                        {/* Best Time */}
                        <div className="pt-2 border-t border-gray-200">
                          <div className="flex items-center space-x-2 text-gray-600 mb-3">
                            <FaCalendarAlt className="w-4 h-4 text-gray-400" />
                            <span className="text-sm">
                              Best time: {destination.bestTime}
                            </span>
                          </div>
                          <div className="text-blue-600 font-bold text-lg">
                            ${destination.price}
                            <span className="text-sm font-normal text-gray-500">
                              /day
                            </span>
                          </div>
                        </div>

                        {/* Organizer and Explore Button */}
                        <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                          <div className="flex items-center space-x-2">
                            <div className="relative w-8 h-8 rounded-full overflow-hidden">
                              <Image
                                src={destination.organizerImage}
                                alt={destination.organizer}
                                fill
                                className="object-cover"
                                sizes="32px"
                              />
                            </div>
                            <span className="text-xs text-gray-500">
                              Organized by {destination.organizer}
                            </span>
                          </div>
                          <button className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors">
                            <span>Explore</span>
                            <FaArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
