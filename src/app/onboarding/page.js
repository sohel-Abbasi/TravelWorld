"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaUser, FaHeart, FaMap, FaLanguage, FaCheck } from "react-icons/fa";

export default function OnboardingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    profilePicture: "",
    age: "",
    gender: "",
    nationality: "",
    bio: "",
    travelInterests: [],
    travelStyle: [],
    languages: [],
  });

  const travelInterests = [
    "Adventure",
    "Culture",
    "Food",
    "Road Trips",
    "Backpacking",
    "Luxury",
    "Nightlife",
    "Nature",
    "Photography",
    "Shopping",
    "Historical",
    "Beach",
  ];

  const travelStyles = [
    "Solo Travel",
    "Group Travel",
    "Budget Travel",
    "Luxury Travel",
    "Slow Travel",
    "Business Travel",
    "Family Travel",
  ];

  const languages = [
    "English",
    "Spanish",
    "French",
    "German",
    "Chinese",
    "Japanese",
    "Hindi",
    "Arabic",
    "Portuguese",
    "Russian",
    "Italian",
    "Korean",
  ];

  const handleInterestToggle = (interest) => {
    setFormData((prev) => ({
      ...prev,
      travelInterests: prev.travelInterests.includes(interest)
        ? prev.travelInterests.filter((i) => i !== interest)
        : [...prev.travelInterests, interest],
    }));
  };

  const handleStyleToggle = (style) => {
    setFormData((prev) => ({
      ...prev,
      travelStyle: prev.travelStyle.includes(style)
        ? prev.travelStyle.filter((s) => s !== style)
        : [...prev.travelStyle, style],
    }));
  };

  const handleLanguageToggle = (language) => {
    setFormData((prev) => ({
      ...prev,
      languages: prev.languages.includes(language)
        ? prev.languages.filter((l) => l !== language)
        : [...prev.languages, language],
    }));
  };

  const handleSubmit = () => {
    // Save profile data and redirect to dashboard
    router.push("/dashboard");
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Personal Information
            </h3>
            <p className="text-gray-600">Tell us about yourself</p>

            <div className="space-y-4">
              <div className="flex justify-center">
                <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-300 transition-colors">
                  <FaUser className="w-8 h-8 text-gray-500" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Age
                  </label>
                  <input
                    type="number"
                    value={formData.age}
                    onChange={(e) =>
                      setFormData({ ...formData, age: e.target.value })
                    }
                    className="input-field"
                    placeholder="Your age"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gender
                  </label>
                  <select
                    value={formData.gender}
                    onChange={(e) =>
                      setFormData({ ...formData, gender: e.target.value })
                    }
                    className="input-field"
                  >
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nationality
                </label>
                <input
                  type="text"
                  value={formData.nationality}
                  onChange={(e) =>
                    setFormData({ ...formData, nationality: e.target.value })
                  }
                  className="input-field"
                  placeholder="Your nationality"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bio
                </label>
                <textarea
                  value={formData.bio}
                  onChange={(e) =>
                    setFormData({ ...formData, bio: e.target.value })
                  }
                  rows={3}
                  className="input-field"
                  placeholder="Tell us about yourself and your travel experiences..."
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Travel Interests
            </h3>
            <p className="text-gray-600">
              What kind of experiences do you enjoy?
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {travelInterests.map((interest) => (
                <button
                  key={interest}
                  type="button"
                  onClick={() => handleInterestToggle(interest)}
                  className={`p-3 rounded-lg border-2 transition-all flex items-center justify-center ${
                    formData.travelInterests.includes(interest)
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <span>{interest}</span>
                  {formData.travelInterests.includes(interest) && (
                    <FaCheck className="w-4 h-4 ml-2" />
                  )}
                </button>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Travel Style
            </h3>
            <p className="text-gray-600">How do you prefer to travel?</p>

            <div className="space-y-3">
              {travelStyles.map((style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() => handleStyleToggle(style)}
                  className={`w-full p-4 rounded-lg border-2 transition-all flex items-center justify-between ${
                    formData.travelStyle.includes(style)
                      ? "border-green-500 bg-green-50 text-green-700"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <span>{style}</span>
                  {formData.travelStyle.includes(style) && (
                    <FaCheck className="w-4 h-4" />
                  )}
                </button>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">Languages</h3>
            <p className="text-gray-600">Which languages do you speak?</p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {languages.map((language) => (
                <button
                  key={language}
                  type="button"
                  onClick={() => handleLanguageToggle(language)}
                  className={`p-3 rounded-lg border-2 transition-all flex items-center justify-center ${
                    formData.languages.includes(language)
                      ? "border-purple-500 bg-purple-50 text-purple-700"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <span>{language}</span>
                  {formData.languages.includes(language) && (
                    <FaCheck className="w-4 h-4 ml-2" />
                  )}
                </button>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 pt-24">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-lg p-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>Step {currentStep} of 4</span>
            <span>{Math.round((currentStep / 4) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / 4) * 100}%` }}
            />
          </div>
        </div>

        {renderStep()}

        <div className="flex justify-between mt-8">
          <button
            onClick={() => setCurrentStep(currentStep - 1)}
            disabled={currentStep === 1}
            className="btn-outline disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Back
          </button>

          {currentStep < 4 ? (
            <button
              onClick={() => setCurrentStep(currentStep + 1)}
              className="btn-primary"
            >
              Continue
            </button>
          ) : (
            <button onClick={handleSubmit} className="btn-secondary">
              Complete Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
