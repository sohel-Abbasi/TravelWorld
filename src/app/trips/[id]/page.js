"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  FaEdit,
  FaTrash,
  FaArrowLeft,
  FaUsers,
  FaShare,
  FaMapMarkerAlt,
  FaCalendar,
  FaDollarSign,
  FaShieldAlt,
} from "react-icons/fa";
import TripDetails from "@/components/trips/TripsDetails";
import ItineraryBuilder from "@/components/trips/ItineraryBuilder";
import CompatibilityScore from "@/components/matching/CompatibilityScore";

export default function TripDetailPage() {
  const params = useParams();
  const router = useRouter();
  const tripId = params.id;

  const [trip, setTrip] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    // Mock data - in real app, fetch trip by ID
    const mockTrip = {
      id: tripId,
      destination: "Bali, Indonesia",
      country: "Indonesia",
      startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      travelMode: ["Flight", "Car"],
      budget: 1200,
      interests: ["Beach", "Culture", "Adventure", "Food"],
      activities: ["Hiking", "Local Food", "Swimming", "Sightseeing"],
      openToPartners: true,
      privacy: "public",
      aiSafetyScore: 85,
      itinerary: [
        {
          day: 1,
          date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          activities: [
            {
              id: "1",
              name: "Arrival at Denpasar Airport",
              type: "flight",
              time: "14:00",
              location: "Denpasar Airport",
              notes: "Pick up rental car",
            },
            {
              id: "2",
              name: "Check-in at hotel",
              type: "hotel",
              time: "16:00",
              location: "Seminyak Beach Hotel",
              notes: "Ocean view room",
            },
          ],
        },
        {
          day: 2,
          date: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000),
          activities: [
            {
              id: "3",
              name: "Visit Uluwatu Temple",
              type: "sightseeing",
              time: "09:00",
              location: "Uluwatu",
              notes: "Watch Kecak dance at sunset",
            },
          ],
        },
      ],
    };

    setTrip(mockTrip);

    // Mock matches
    setMatches([
      {
        user: {
          name: "Sarah Chen",
          age: 28,
          nationality: "Canadian",
          rating: 4.8,
          verified: true,
        },
        compatibility: 88,
        breakdown: [
          { category: "Destination", score: 100, icon: "destination" },
          { category: "Dates", score: 80, icon: "dates" },
          { category: "Interests", score: 85, icon: "interests" },
          { category: "Budget", score: 75, icon: "budget" },
        ],
      },
      {
        user: {
          name: "Mike Rodriguez",
          age: 32,
          nationality: "Spanish",
          rating: 4.6,
          verified: true,
        },
        compatibility: 76,
        breakdown: [
          { category: "Destination", score: 100, icon: "destination" },
          { category: "Dates", score: 60, icon: "dates" },
          { category: "Interests", score: 70, icon: "interests" },
          { category: "Budget", score: 80, icon: "budget" },
        ],
      },
    ]);
  }, [tripId]);

  const handleItineraryUpdate = (updatedItinerary) => {
    setTrip((prev) => ({
      ...prev,
      itinerary: updatedItinerary,
    }));
  };

  const handleDeleteTrip = () => {
    if (confirm("Are you sure you want to delete this trip?")) {
      // In real app, delete trip from backend
      router.push("/trips");
    }
  };

  if (!trip) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading trip details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between mt-24 mx-9">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => router.push("/trips")}
            className="flex items-center space-x-2  hover:text-gray-900 transition-colors bg-blue-500 rounded-xl text-white p-2 "
          >
            <FaArrowLeft className="w-5 h-5" />
            <span>Back to Trips</span>
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {trip.destination}
            </h1>
            <p className="text-gray-600">{trip.country}</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 btn-outline">
            <FaShare className="w-4 h-4" />
            <span>Share</span>
          </button>
          <button className="flex items-center space-x-2 btn-outline">
            <FaEdit className="w-4 h-4" />
            <span>Edit</span>
          </button>
          <button
            onClick={handleDeleteTrip}
            className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
          >
            <FaTrash className="w-4 h-4" />
            <span>Delete</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mx-10">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: "overview", name: "Overview", icon: FaMapMarkerAlt },
            { id: "itinerary", name: "Itinerary", icon: FaCalendar },
            { id: "matches", name: "Matches", icon: FaUsers },
            { id: "safety", name: "Safety", icon: FaShieldAlt },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                activeTab === tab.id
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="mt-6 mx-15 mb-8">
        {activeTab === "overview" && <TripDetails trip={trip} />}

        {activeTab === "itinerary" && (
          <ItineraryBuilder
            itinerary={trip.itinerary}
            onItineraryUpdate={handleItineraryUpdate}
          />
        )}

        {activeTab === "matches" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">
                Travel Matches
              </h2>
              <p className="text-gray-600">
                {matches.length} potential travel partners found
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {matches.map((match, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-linear-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {match.user.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-gray-900">
                          {match.user.name}
                        </h3>
                        {match.user.verified && (
                          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                            Verified
                          </span>
                        )}
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <span>{match.user.age} years</span>
                        <span>•</span>
                        <span>{match.user.nationality}</span>
                        <span>•</span>
                        <div className="flex items-center space-x-1">
                          <FaDollarSign className="w-3 h-3 text-yellow-500" />
                          <span>{match.user.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <CompatibilityScore
                    score={match.compatibility}
                    breakdown={match.breakdown}
                  />

                  <div className="flex space-x-3 mt-4">
                    <button className="flex-1 bg-red-100 text-red-700 py-2 rounded-lg hover:bg-red-200 transition-colors font-medium">
                      Pass
                    </button>
                    <button className="flex-1 bg-green-100 text-green-700 py-2 rounded-lg hover:bg-green-200 transition-colors font-medium">
                      Connect
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {matches.length === 0 && (
              <div className="text-center py-12">
                <FaUsers className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No matches yet
                </h3>
                <p className="text-gray-600">
                  Adjust your trip details or check back later for potential
                  travel partners.
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === "safety" && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Safety Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">
                    Destination Safety
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <span className="text-gray-700">
                        Overall Safety Score
                      </span>
                      <span className="font-semibold text-green-600">
                        {trip.aiSafetyScore}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <span className="text-gray-700">Health & Medical</span>
                      <span className="font-semibold text-yellow-600">
                        Good
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <span className="text-gray-700">Local Laws</span>
                      <span className="font-semibold text-green-600">Safe</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">
                    Emergency Contacts
                  </h3>
                  <div className="space-y-3">
                    <div className="p-3 border border-gray-200 rounded-lg">
                      <div className="font-medium text-gray-900">
                        Local Police
                      </div>
                      <div className="text-sm text-gray-600">911 / 112</div>
                    </div>
                    <div className="p-3 border border-gray-200 rounded-lg">
                      <div className="font-medium text-gray-900">
                        Medical Emergency
                      </div>
                      <div className="text-sm text-gray-600">911 / 112</div>
                    </div>
                    <div className="p-3 border border-gray-200 rounded-lg">
                      <div className="font-medium text-gray-900">
                        Tourist Police
                      </div>
                      <div className="text-sm text-gray-600">
                        +62-361-754599
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Safety Tips */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">
                Safety Recommendations
              </h3>
              <ul className="space-y-2 text-blue-800">
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0" />
                  <span>
                    Keep valuables secure and avoid displaying expensive items
                  </span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0" />
                  <span>Use licensed transportation services</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0" />
                  <span>
                    Stay hydrated and use sunscreen in tropical climate
                  </span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0" />
                  <span>Respect local customs and temple dress codes</span>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
