"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  FaUser,
  FaShieldAlt,
  FaStar,
  FaMapMarkerAlt,
  FaGlobeAmericas,
  FaEdit,
  FaCamera,
  FaSignOutAlt,
} from "react-icons/fa";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [user, setUser] = useState({
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    age: 28,
    nationality: "American",
    languages: ["English", "Spanish"],
    travelInterests: ["Adventure", "Culture", "Food", "Nature"],
    travelStyle: ["Solo Travel", "Budget Travel"],
    verified: true,
    rating: 4.8,
    tripsCompleted: 12,
    countriesVisited: 8,
    memberSince: new Date("2023-01-15"),
  });

  const recentTrips = [
    {
      id: "1",
      destination: "Bali, Indonesia",
      date: "Nov 2024",
      rating: 5,
      review: "Amazing cultural experience!",
      image: "/images/bali.jpg",
    },
    {
      id: "2",
      destination: "Tokyo, Japan",
      date: "Sep 2024",
      rating: 4,
      review: "Incredible food and technology",
      image: "/images/tokyo.jpg",
    },
    {
      id: "3",
      destination: "Paris, France",
      date: "Jun 2024",
      rating: 5,
      review: "Beautiful architecture and art",
      image: "/images/paris.jpg",
    },
  ];

  const stats = [
    {
      label: "Trips Completed",
      value: user.tripsCompleted,
      icon: FaMapMarkerAlt,
    },
    {
      label: "Countries Visited",
      value: user.countriesVisited,
      icon: FaGlobeAmericas,
    },
    { label: "Traveler Rating", value: user.rating, icon: FaStar },
    { label: "Verified Member", value: "Yes", icon: FaShieldAlt },
  ];

  const pathname = usePathname();

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Explore", href: "/explore" },
    { label: "Nearby Essential", href: "/nearby" },
    { label: "My Trips", href: "/trips" },
    { label: "Community", href: "/community" },
    { label: "Dashboard", href: "/dashboard" },
  ];

  const handleLogout = () => {
    // Add logout logic here
    console.log("Logging out...");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo on Left */}
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-gray-900">
                TravelWorld
              </span>
            </Link>

            {/* Navigation Links in Middle */}
            <div className="flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`transition-colors duration-200 text-sm font-medium ${
                    pathname === item.href
                      ? "text-blue-600 font-semibold"
                      : "text-gray-700 hover:text-blue-600"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Profile and Logout Buttons on Right */}
            <div className="flex items-center space-x-3">
              <Link
                href="/profile"
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  pathname === "/profile"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <FaUser className="w-4 h-4" />
                <span className="text-sm font-medium">Profile</span>
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                <FaSignOutAlt className="w-4 h-4" />
                <span className="text-sm font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-28 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Profile Header */}
          <div className="card mt-8">
            <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
              {/* Profile Picture */}
              <div className="relative">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-blue-500">
                  <Image
                    src="/images/testimonials-1.jpg"
                    alt={user.name}
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                </div>
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors">
                  <FaCamera className="w-4 h-4" />
                </button>
              </div>

              {/* Profile Info */}
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h1 className="text-2xl font-bold text-gray-900">
                    {user.name}
                  </h1>
                  {user.verified && (
                    <span className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full flex items-center space-x-1">
                      <FaShieldAlt className="w-3 h-3" />
                      <span>Verified</span>
                    </span>
                  )}
                  <button className="text-gray-400 hover:text-gray-600 transition-colors">
                    <FaEdit className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="flex items-center justify-center space-x-2 text-gray-600 mb-1">
                        <stat.icon className="w-4 h-4" />
                        <span className="text-sm">{stat.label}</span>
                      </div>
                      <div className="font-semibold text-gray-900">
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {user.travelInterests.map((interest, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: "overview", name: "Overview" },
                { id: "trips", name: "My Trips" },
                { id: "reviews", name: "Reviews" },
                { id: "safety", name: "Safety" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="space-y-6">
            {activeTab === "overview" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* About Me */}
                <div className="card lg:col-span-2">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    About Me
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Age
                        </label>
                        <p className="text-gray-900">{user.age} years</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Nationality
                        </label>
                        <p className="text-gray-900">{user.nationality}</p>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Languages
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {user.languages.map((language, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full"
                          >
                            {language}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Travel Style
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {user.travelStyle.map((style, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-purple-100 text-purple-800 text-sm rounded-full"
                          >
                            {style}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Recent Activity
                  </h3>
                  <div className="space-y-3">
                    {recentTrips.slice(0, 3).map((trip) => (
                      <div
                        key={trip.id}
                        className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg"
                      >
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <FaMapMarkerAlt className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-gray-900">
                            {trip.destination}
                          </div>
                          <div className="text-sm text-gray-600">
                            {trip.date}
                          </div>
                        </div>
                        <div className="flex items-center space-x-1">
                          <FaStar className="w-4 h-4 text-yellow-500" />
                          <span className="text-sm font-medium">
                            {trip.rating}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "trips" && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  My Travel History
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {recentTrips.map((trip) => (
                    <div
                      key={trip.id}
                      className="card hover:shadow-lg transition-shadow cursor-pointer"
                    >
                      <div className="w-full h-32 rounded-lg mb-4 overflow-hidden">
                        <Image
                          src={trip.image}
                          alt={trip.destination}
                          width={400}
                          height={128}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-2">
                        {trip.destination}
                      </h4>
                      <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                        <span>{trip.date}</span>
                        <div className="flex items-center space-x-1">
                          <FaStar className="w-4 h-4 text-yellow-500" />
                          <span>{trip.rating}/5</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">{trip.review}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Traveler Reviews
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      id: "1",
                      reviewer: "Sarah Chen",
                      rating: 5,
                      comment:
                        "Great travel partner! Very responsible and fun to travel with.",
                      date: "2 weeks ago",
                      trip: "Bali Adventure",
                    },
                    {
                      id: "2",
                      reviewer: "Marcus Rodriguez",
                      rating: 4,
                      comment:
                        "Good communication and reliable. Would travel together again!",
                      date: "1 month ago",
                      trip: "Tokyo Exploration",
                    },
                  ].map((review) => (
                    <div key={review.id} className="card">
                      <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 rounded-full overflow-hidden">
                          <Image
                            src="/images/testimonials-2.jpg"
                            alt={review.reviewer}
                            width={40}
                            height={40}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-semibold text-gray-900">
                              {review.reviewer}
                            </span>
                            <div className="flex items-center space-x-1">
                              {[...Array(5)].map((_, i) => (
                                <FaStar
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < review.rating
                                      ? "text-yellow-500"
                                      : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-gray-600 mb-2">{review.comment}</p>
                          <div className="text-sm text-gray-500">
                            {review.trip} • {review.date}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "safety" && (
              <div className="space-y-6">
                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Safety Settings
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">
                          Emergency Contacts
                        </div>
                        <div className="text-sm text-gray-600">
                          Manage your trusted contacts
                        </div>
                      </div>
                      <button className="btn-outline text-sm">Manage</button>
                    </div>

                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">
                          Location Sharing
                        </div>
                        <div className="text-sm text-gray-600">
                          Control who can see your location
                        </div>
                      </div>
                      <button className="btn-outline text-sm">Settings</button>
                    </div>

                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">
                          Check-in Alerts
                        </div>
                        <div className="text-sm text-gray-600">
                          Set up automatic safety check-ins
                        </div>
                      </div>
                      <button className="btn-outline text-sm">Configure</button>
                    </div>
                  </div>
                </div>

                {/* Safety Score */}
                <div className="card bg-green-50 border-green-200">
                  <h3 className="text-lg font-semibold text-green-900 mb-2">
                    Safety Score
                  </h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-green-900">
                        95%
                      </div>
                      <div className="text-sm text-green-700">
                        Excellent safety record
                      </div>
                    </div>
                    <div className="w-24 h-2 bg-green-200 rounded-full overflow-hidden">
                      <div className="w-24/24 h-full bg-green-600 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
