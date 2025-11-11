"use client";

import { useState } from "react";
import {
  FaExclamationTriangle,
  FaPhone,
  FaMapMarkerAlt,
  FaBell,
} from "react-icons/fa";

export default function SOSButton() {
  const [showEmergencyOptions, setShowEmergencyOptions] = useState(false);
  const [countdown, setCountdown] = useState(null);

  const handleSOSActivation = () => {
    if (!showEmergencyOptions) {
      setShowEmergencyOptions(true);
      // Start 5-second countdown
      let count = 5;
      setCountdown(count);

      const countdownInterval = setInterval(() => {
        count -= 1;
        setCountdown(count);

        if (count === 0) {
          clearInterval(countdownInterval);
          activateEmergencyProtocol();
        }
      }, 1000);
    }
  };

  const activateEmergencyProtocol = () => {
    // In real app, this would:
    // 1. Send emergency alerts to contacts
    // 2. Share live location
    // 3. Contact local authorities
    // 4. Start emergency recording
    console.log("EMERGENCY SOS ACTIVATED");
    alert("🆘 Emergency SOS activated! Help is on the way.");

    // Reset
    setShowEmergencyOptions(false);
    setCountdown(null);
  };

  const cancelSOS = () => {
    setShowEmergencyOptions(false);
    setCountdown(null);
  };

  const emergencyOptions = [
    {
      icon: FaPhone,
      label: "Call Emergency",
      action: () => window.open("tel:911"),
      color: "red",
    },
    {
      icon: FaMapMarkerAlt,
      label: "Share Location",
      action: () => console.log("Sharing location..."),
      color: "blue",
    },
    {
      icon: FaBell,
      label: "Alert Contacts",
      action: () => console.log("Alerting contacts..."),
      color: "green",
    },
  ];

  return (
    <div className="relative">
      {/* Main SOS Button */}
      <button
        onClick={handleSOSActivation}
        className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-colors shadow-lg relative z-10"
      >
        {showEmergencyOptions ? (
          <span className="font-bold text-lg">{countdown}</span>
        ) : (
          <FaExclamationTriangle className="w-6 h-6" />
        )}
      </button>

      {/* Emergency Options */}
      {showEmergencyOptions && (
        <div className="absolute bottom-full right-0 mb-4 bg-white rounded-lg shadow-xl border border-red-200 p-4 min-w-64 z-20">
          <div className="text-center mb-4">
            <h3 className="font-bold text-red-900 mb-1">Emergency SOS</h3>
            <p className="text-sm text-red-700">
              Activating in {countdown} seconds...
            </p>
          </div>

          <div className="space-y-2 mb-4">
            {emergencyOptions.map((option, index) => {
              const IconComponent = option.icon;
              return (
                <button
                  key={index}
                  onClick={option.action}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg bg-${option.color}-50 border border-${option.color}-200 hover:bg-${option.color}-100 transition-colors`}
                >
                  <IconComponent
                    className={`w-5 h-5 text-${option.color}-600`}
                  />
                  <span className={`font-medium text-${option.color}-900`}>
                    {option.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex space-x-2">
            <button
              onClick={cancelSOS}
              className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium"
            >
              Cancel
            </button>
            <button
              onClick={activateEmergencyProtocol}
              className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
            >
              Activate Now
            </button>
          </div>
        </div>
      )}

      {/* Backdrop */}
      {showEmergencyOptions && (
        <div className="fixed inset-0 bg-black/20 z-0" onClick={cancelSOS} />
      )}
    </div>
  );
}
