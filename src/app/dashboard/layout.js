"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FaBell,
  FaSearch,
  FaSos,
  FaGlobeAmericas,
  FaSocks,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";
import Image from "next/image";

export default function DashboardLayout({ children }) {
  const [showSOS, setShowSOS] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    // Handle logout logic here (clear session, tokens, etc.)
    router.push("/auth/signin");
  };

  return (
    <div className="min-h-screen bg-gray-50 ">
      {/* Top Navigation */}
      <nav className="bg-blue-500 shadow-sm border-b border-gray-200 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <FaGlobeAmericas className="h-6 w-6 text-blue-100" />
                <Link href="/">
                  <span className="text-xl font-bold  cursor-pointer hover:text-blue-200 transition-colors text-white">
                    TravelWorld
                  </span>
                </Link>
              </div>

              {/* Search Bar */}
              <div className="hidden md:block ml-8">
                <div className="relative">
                  <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-100 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search trips, locations, or users..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-64"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* SOS Button */}
              <div className="relative">
                <button
                  onClick={() => setShowSOS(!showSOS)}
                  className="bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors"
                >
                  <FaSocks className="w-5 h-5" />
                </button>

                {showSOS && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                    <div className="p-4 space-y-3">
                      <button className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors font-semibold">
                        🆘 Emergency SOS
                      </button>
                      <button className="w-full bg-yellow-500 text-white py-2 px-4 rounded-lg hover:bg-yellow-600 transition-colors">
                        📍 Share Live Location
                      </button>
                      <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                        ✅ Check-in Alert
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Notifications */}
              <button className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors">
                <FaBell className="w-5 h-5" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {/* Profile */}
              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
                >
                  <div className=" flex items-center justify-center font-semibold">
                    <Image
                      src="/images/testimonials-1.jpg"
                      alt="User"
                      width={40}
                      height={40}
                      className="rounded-full object-cover"
                    />
                  </div>
                  <span className="hidden sm:block text-sm font-medium text-gray-100">
                    Priya
                  </span>
                </button>

                {/* Profile Dropdown Menu */}
                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                    <div className="py-1">
                      <Link
                        href="/profile"
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                        onClick={() => setShowProfileMenu(false)}
                      >
                        <FaUser className="w-4 h-4 mr-3" />
                        Profile
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <FaSignOutAlt className="w-4 h-4 mr-3" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content - Full width */}
      <main className="p-6">{children}</main>
    </div>
  );
}
