"use client";

import { useState, useEffect } from "react";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaHotel,
  FaUtensils,
  FaGasPump,
  FaMoneyBill,
  FaFirstAid,
  FaShieldAlt,
  FaStar,
} from "react-icons/fa";

export default function NearbyPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [userLocation, setUserLocation] = useState(null);
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    // Mock user location
    setUserLocation({ lat: 40.7128, lng: -74.006 }); // New York

    // Mock places data
    setPlaces([
      {
        id: "1",
        name: "Grand Central Hotel",
        type: "hotel",
        address: "123 Park Avenue, New York",
        distance: "0.3 miles",
        rating: 4.5,
        priceLevel: 3,
        isSponsored: true,
        features: ["Free WiFi", "Pool", "Spa"],
      },
      {
        id: "2",
        name: "Local Bistro",
        type: "restaurant",
        address: "456 Food Street, New York",
        distance: "0.5 miles",
        rating: 4.2,
        priceLevel: 2,
        isSponsored: false,
        features: ["Outdoor Seating", "Vegetarian Options"],
      },
      {
        id: "3",
        name: "City Bank ATM",
        type: "atm",
        address: "789 Finance Road, New York",
        distance: "0.2 miles",
        rating: null,
        priceLevel: null,
        isSponsored: false,
        features: ["24/7", "No Fees"],
      },
      {
        id: "4",
        name: "Shell Gas Station",
        type: "petrol_pump",
        address: "101 Fuel Lane, New York",
        distance: "0.7 miles",
        rating: 4.0,
        priceLevel: null,
        isSponsored: true,
        features: ["Convenience Store", "Air Pump"],
      },
      {
        id: "5",
        name: "General Hospital",
        type: "hospital",
        address: "202 Health Avenue, New York",
        distance: "1.2 miles",
        rating: 4.8,
        priceLevel: null,
        isSponsored: false,
        features: ["Emergency", "24/7"],
      },
      {
        id: "6",
        name: "City Pharmacy",
        type: "pharmacy",
        address: "303 Medical Road, New York",
        distance: "0.9 miles",
        rating: 4.3,
        priceLevel: null,
        isSponsored: false,
        features: ["Prescription", "Over-the-counter"],
      },
    ]);
  }, []);

  const categories = [
    { id: "all", name: "All", icon: FaMapMarkerAlt, color: "gray" },
    { id: "hotel", name: "Hotels", icon: FaHotel, color: "blue" },
    { id: "restaurant", name: "Restaurants", icon: FaUtensils, color: "green" },
    { id: "petrol_pump", name: "Petrol", icon: FaGasPump, color: "yellow" },
    { id: "atm", name: "ATMs", icon: FaMoneyBill, color: "purple" },
    { id: "hospital", name: "Hospitals", icon: FaFirstAid, color: "red" },
    { id: "pharmacy", name: "Pharmacies", icon: FaShieldAlt, color: "indigo" },
  ];

  const filteredPlaces = places.filter((place) => {
    const matchesCategory =
      selectedCategory === "all" || place.type === selectedCategory;
    const matchesSearch =
      place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (type) => {
    const category = categories.find((cat) => cat.id === type);
    return category ? category.icon : FaMapMarkerAlt;
  };

  const getCategoryColor = (type) => {
    const category = categories.find((cat) => cat.id === type);
    return category ? category.color : "gray";
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mt-6">
            Nearby Essentials
          </h1>
          <p className="text-gray-600">
            Find hotels, restaurants, and other essentials near you
          </p>
        </div>

        {/* Search Bar */}
        <div className="card">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search for hotels, restaurants, ATMs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field pl-10"
              />
            </div>
            <button className="btn-primary whitespace-nowrap">
              Use My Location
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex overflow-x-auto gap-2 pb-2">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-4 py-3 rounded-lg whitespace-nowrap transition-colors shrink-0 ${
                  selectedCategory === category.id
                    ? `bg-${category.color}-100 text-${category.color}-700 border border-${category.color}-300`
                    : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                }`}
              >
                <IconComponent className="w-4 h-4" />
                <span className="font-medium">{category.name}</span>
              </button>
            );
          })}
        </div>

        {/* Map Placeholder */}
        <div className="card p-0 overflow-hidden">
          <div className="h-64 bg-gradient-to-bright from-blue-100 to-green-100 flex items-center justify-center">
            <div className="text-center">
              <FaMapMarkerAlt className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Interactive Map
              </h3>
              <p className="text-gray-600">
                Map integration with Google Maps API
              </p>
              {userLocation && (
                <p className="text-sm text-gray-500 mt-2">
                  Your location: {userLocation.lat.toFixed(4)},{" "}
                  {userLocation.lng.toFixed(4)}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Results */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              {selectedCategory === "all"
                ? "All Places"
                : categories.find((c) => c.id === selectedCategory)?.name}
              <span className="text-gray-500 text-sm font-normal ml-2">
                ({filteredPlaces.length} found)
              </span>
            </h2>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span>Sorted by: Distance</span>
            </div>
          </div>

          <div className="space-y-4">
            {filteredPlaces.map((place) => {
              const IconComponent = getCategoryIcon(place.type);
              const color = getCategoryColor(place.type);

              return (
                <div
                  key={place.id}
                  className="card hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex space-x-4">
                      <div
                        className={`w-12 h-12 bg-${color}-100 rounded-lg flex items-center justify-center shrink-0`}
                      >
                        <IconComponent
                          className={`w-6 h-6 text-${color}-600`}
                        />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold text-gray-900">
                            {place.name}
                          </h3>
                          {place.isSponsored && (
                            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                              Sponsored
                            </span>
                          )}
                        </div>
                        <p className="text-gray-600 text-sm mb-2">
                          {place.address}
                        </p>

                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="flex items-center space-x-1">
                            <FaMapMarkerAlt className="w-3 h-3" />
                            <span>{place.distance}</span>
                          </span>

                          {place.rating && (
                            <span className="flex items-center space-x-1">
                              <FaStar className="w-3 h-3 text-yellow-500" />
                              <span>{place.rating}</span>
                            </span>
                          )}

                          {place.priceLevel && (
                            <span>{"$".repeat(place.priceLevel)}</span>
                          )}
                        </div>

                        {place.features && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {place.features.map((feature, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                              >
                                {feature}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <button className="text-blue-600 hover:text-blue-700 font-medium text-sm whitespace-nowrap">
                      View Details
                    </button>
                  </div>
                </div>
              );
            })}

            {filteredPlaces.length === 0 && (
              <div className="card text-center py-12">
                <FaSearch className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No places found
                </h3>
                <p className="text-gray-600">
                  {searchQuery
                    ? "Try adjusting your search terms"
                    : "No results for this category"}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="card bg-gradient-to-right from-blue-50 to-purple-50 border-blue-200">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
              <FaStar className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h4 className="font-semibold text-blue-900 mb-2">
                AI Travel Tip
              </h4>
              <p className="text-blue-800 text-sm">
                Based on your travel style and current location, we recommend
                trying local cuisine at highly-rated restaurants within 1 mile.
                Consider booking hotels in advance for better rates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
