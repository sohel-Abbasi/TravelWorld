"use client";

import { useState } from "react";
import {
  FaGoogle,
  FaFacebook,
  FaEnvelope,
  FaPhone,
  FaUser,
  FaShieldAlt,
} from "react-icons/fa";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    phone: "",
    verificationMethod: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      // Redirect to verify-identity page with selected method
      if (formData.verificationMethod) {
        router.push(`/verify-identity?method=${formData.verificationMethod}`);
      }
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Join TravelWorld
            </h3>
            <p className="text-gray-600">Choose your signup method</p>

            <div className="space-y-4">
              <button className="w-full flex items-center justify-center space-x-3 bg-white border border-gray-300 rounded-lg px-4 py-3 hover:bg-gray-50 transition-colors">
                <FaGoogle className="w-5 h-5 text-red-500" />
                <span>Continue with Google</span>
              </button>

              <button className="w-full flex items-center justify-center space-x-3 bg-white border border-gray-300 rounded-lg px-4 py-3 hover:bg-gray-50 transition-colors">
                <FaFacebook className="w-5 h-5 text-blue-600" />
                <span>Continue with Facebook</span>
              </button>

              <button
                onClick={() => setCurrentStep(2)}
                className="w-full flex items-center justify-center space-x-3 bg-white border border-gray-300 rounded-lg px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                <FaEnvelope className="w-5 h-5 text-gray-600" />
                <span>Continue with Email</span>
              </button>

              <button className="w-full flex items-center justify-center space-x-3 bg-white border border-gray-300 rounded-lg px-4 py-3 hover:bg-gray-50 transition-colors">
                <FaPhone className="w-5 h-5 text-green-600" />
                <span>Continue with Phone</span>
              </button>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Create Account
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="input-field pl-10"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="input-field pl-10"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Create a password"
                />
                <p className="mt-1 text-sm text-gray-500">
                  Minimum 8 characters with letters and numbers
                </p>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Verify Your Identity
            </h3>
            <p className="text-gray-600">
              Choose your verification method for safety
            </p>

            <div className="space-y-4">
              {[
                {
                  method: "government_id",
                  title: "Government ID",
                  description: "Upload passport or national ID",
                  icon: "🆔",
                  url: "/verify-identity",
                },
                {
                  method: "social",
                  title: "Social Verification",
                  description: "Verify through LinkedIn or Facebook",
                  icon: "💼",
                  url: "/verify-identity",
                },
                {
                  method: "face_match",
                  title: "Face Match",
                  description: "Advanced face verification",
                  icon: "📸",
                  url: "/verify-identity",
                },
              ].map((option) => (
                <div
                  key={option.method}
                  onClick={() =>
                    router.push(`${option.url}?method=${option.method}`)
                  }
                  className="flex items-start space-x-3 p-4 border border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 cursor-pointer transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-xl">{option.icon}</span>
                      <span className="font-semibold text-gray-900">
                        {option.title}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">
                      {option.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-md w-full space-y-8">
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <FaGlobeAmericas className="h-8 w-8 text-blue-600" />
          <span className="text-2xl font-bold text-gray-900">TravelWorld</span>
        </div>
        <h2 className="text-3xl font-extrabold text-gray-900">
          {currentStep === 1 ? "Welcome to TravelWorld" : "Create Your Account"}
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Join our community of verified travelers
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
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

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        {renderStep()}

        <div className="flex justify-between">
          {currentStep > 1 && (
            <button
              type="button"
              onClick={() => setCurrentStep(currentStep - 1)}
              className="btn-outline"
            >
              Back
            </button>
          )}

          <button
            type="submit"
            className={`${currentStep > 1 ? "ml-auto" : "w-full"} btn-primary`}
          >
            {currentStep === 3 ? "Complete Verification" : "Continue"}
          </button>
        </div>

        {currentStep === 1 && (
          <div className="text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <a
                href="/auth/signin"
                className="text-blue-600 hover:text-blue-500 font-medium"
              >
                Sign in
              </a>
            </p>
          </div>
        )}
      </form>

      {/* Safety Badge */}
      <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 mt-8">
        <FaShieldAlt className="w-4 h-4 text-green-500" />
        <span>Your safety is our priority</span>
      </div>
    </div>
  );
}
