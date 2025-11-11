"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  FaMapMarkerAlt,
  FaCalendar,
  FaDollarSign,
  FaUsers,
  FaUser,
  FaShieldAlt,
  FaRobot,
} from "react-icons/fa";

export default function CreateTripPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    destination: "",
    country: "",
    startDate: "",
    endDate: "",
    travelMode: [],
    budget: "",
    interests: [],
    activities: [],
    openToPartners: true,
    privacy: "public",
    itinerary: [],
  });

  const travelModes = ["Car", "Bike", "Flight", "Train", "Bus", "Ship"];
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
  const activities = [
    "Hiking",
    "Museum",
    "Local Food",
    "Photography",
    "Shopping",
    "Swimming",
    "Sightseeing",
    "Camping",
  ];

  const handleArrayToggle = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((item) => item !== value)
        : [...prev[field], value],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In real app, save trip and redirect
    router.push("/trips");
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">Trip Basics</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Destination City
                </label>
                <div className="relative">
                  <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    value={formData.destination}
                    onChange={(e) =>
                      setFormData({ ...formData, destination: e.target.value })
                    }
                    className="input-field pl-10"
                    placeholder="e.g., Bali"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Country
                </label>
                <input
                  type="text"
                  value={formData.country}
                  onChange={(e) =>
                    setFormData({ ...formData, country: e.target.value })
                  }
                  className="input-field"
                  placeholder="e.g., Indonesia"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date
                </label>
                <div className="relative">
                  <FaCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) =>
                      setFormData({ ...formData, startDate: e.target.value })
                    }
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date
                </label>
                <div className="relative">
                  <FaCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) =>
                      setFormData({ ...formData, endDate: e.target.value })
                    }
                    className="input-field pl-10"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Travel Modes
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {travelModes.map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => handleArrayToggle("travelMode", mode)}
                    className={`p-3 rounded-lg border-2 transition-all text-center ${
                      formData.travelMode.includes(mode)
                        ? "border-blue-500 bg-blue-50 text-blue-700"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Budget & Preferences
            </h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Estimated Budget (USD)
              </label>
              <div className="relative">
                <FaDollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="number"
                  value={formData.budget}
                  onChange={(e) =>
                    setFormData({ ...formData, budget: e.target.value })
                  }
                  className="input-field pl-10"
                  placeholder="Enter your budget"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Travel Interests
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {interests.map((interest) => (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => handleArrayToggle("interests", interest)}
                    className={`p-3 rounded-lg border-2 transition-all text-center ${
                      formData.interests.includes(interest)
                        ? "border-green-500 bg-green-50 text-green-700"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Planned Activities
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {activities.map((activity) => (
                  <button
                    key={activity}
                    type="button"
                    onClick={() => handleArrayToggle("activities", activity)}
                    className={`p-3 rounded-lg border-2 transition-all text-center ${
                      formData.activities.includes(activity)
                        ? "border-purple-500 bg-purple-50 text-purple-700"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {activity}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Travel Partners & Privacy
            </h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4">
                Are you open to travel partners?
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, openToPartners: true })
                  }
                  className={`p-4 rounded-lg border-2 transition-all text-center ${
                    formData.openToPartners
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <FaUsers className="w-6 h-6 mx-auto mb-2" />
                  <div className="font-semibold">Yes, find partners</div>
                  <div className="text-sm text-gray-600">
                    Connect with other travelers
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, openToPartners: false })
                  }
                  className={`p-4 rounded-lg border-2 transition-all text-center ${
                    !formData.openToPartners
                      ? "border-gray-500 bg-gray-50 text-gray-700"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <FaUser className="w-6 h-6 mx-auto mb-2" />
                  <div className="font-semibold">Solo trip</div>
                  <div className="text-sm text-gray-600">Traveling alone</div>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Privacy Settings
              </label>
              <select
                value={formData.privacy}
                onChange={(e) =>
                  setFormData({ ...formData, privacy: e.target.value })
                }
                className="input-field"
              >
                <option value="public">Public - Anyone can see</option>
                <option value="friends">Friends Only</option>
                <option value="private">Private - Only me</option>
              </select>
            </div>

            {/* AI Safety Score Preview */}
            <div className="card bg-blue-50 border-blue-200">
              <div className="flex items-center space-x-3 mb-3">
                <FaRobot className="w-6 h-6 text-blue-600" />
                <h4 className="font-semibold text-blue-900">
                  AI Safety Analysis
                </h4>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-blue-900 font-medium">
                    Destination Safety Score
                  </div>
                  <div className="text-sm text-blue-700">
                    Based on current travel advisories
                  </div>
                </div>
                <div className="text-2xl font-bold text-blue-600">92%</div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Create New Trip</h1>
        <p className="text-gray-600">
          Plan your adventure and find travel partners
        </p>
      </div>

      {/* Progress Bar */}
      <div className="card">
        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span>Step {currentStep} of 3</span>
          <span>{Math.round((currentStep / 3) * 100)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(currentStep / 3) * 100}%` }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="card">
        {renderStep()}

        <div className="flex justify-between pt-6 border-t border-gray-200 mt-6">
          <button
            type="button"
            onClick={() => setCurrentStep(currentStep - 1)}
            disabled={currentStep === 1}
            className="btn-outline disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Back
          </button>

          {currentStep < 3 ? (
            <button
              type="button"
              onClick={() => setCurrentStep(currentStep + 1)}
              className="btn-primary"
            >
              Continue
            </button>
          ) : (
            <button type="submit" className="btn-secondary">
              Create Trip
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
