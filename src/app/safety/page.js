"use client";

import { useState } from "react";
import {
  FaShieldAlt,
  FaPhone,
  FaMapMarkerAlt,
  FaBell,
  FaSms,
  FaExclamationTriangle,
  FaUserFriends,
  FaFirstAid,
} from "react-icons/fa";

export default function SafetyPage() {
  const [emergencyContacts, setEmergencyContacts] = useState([
    {
      id: "1",
      name: "Sarah Johnson",
      phone: "+1-555-0101",
      relationship: "Spouse",
    },
    {
      id: "2",
      name: "Mike Chen",
      phone: "+1-555-0102",
      relationship: "Friend",
    },
    {
      id: "3",
      name: "Emergency Services",
      phone: "911",
      relationship: "Emergency",
    },
  ]);

  const safetyFeatures = [
    {
      icon: FaExclamationTriangle,
      title: "SOS Emergency",
      description: "One-tap emergency alert to contacts and authorities",
      color: "red",
      action: "Activate SOS",
    },
    {
      icon: FaMapMarkerAlt,
      title: "Live Location Sharing",
      description: "Share your real-time location with trusted contacts",
      color: "blue",
      action: "Share Location",
    },
    {
      icon: FaBell,
      title: "Check-in Alerts",
      description: "Automatic safety check-ins during your trips",
      color: "green",
      action: "Set Up Check-ins",
    },
    {
      icon: FaSms,
      title: "Panic Mode",
      description: "Discreet emergency messaging and recording",
      color: "purple",
      action: "Enable Panic Mode",
    },
  ];

  const safetyTips = [
    {
      category: "Before You Go",
      tips: [
        "Share your itinerary with trusted contacts",
        "Research local emergency numbers",
        "Save important documents digitally",
        "Check travel advisories for your destination",
      ],
    },
    {
      category: "During Your Trip",
      tips: [
        "Keep your phone charged and accessible",
        "Stay aware of your surroundings",
        "Use well-lit and populated areas at night",
        "Trust your instincts in uncomfortable situations",
      ],
    },
    {
      category: "Emergency Preparedness",
      tips: [
        "Know the location of nearest embassy/hospital",
        "Have local currency for emergencies",
        "Keep emergency contacts readily available",
        "Use the SOS feature in any threatening situation",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FaShieldAlt className="w-8 h-8 text-red-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Safety Center</h1>
        <p className="text-gray-600">Your safety is our top priority</p>
      </div>

      {/* Emergency Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* SOS Button */}
        <div className="card bg-red-50 border-red-200 text-center">
          <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaExclamationTriangle className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-red-900 mb-2">Emergency SOS</h3>
          <p className="text-red-700 mb-4">
            In case of emergency, tap below to alert your contacts and local
            authorities
          </p>
          <button className="w-full bg-red-600 text-white py-4 rounded-lg hover:bg-red-700 transition-colors text-lg font-bold">
            🆘 ACTIVATE EMERGENCY SOS
          </button>
          <p className="text-sm text-red-600 mt-2">
            This will share your location and send alerts to emergency contacts
          </p>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          {safetyFeatures.slice(1).map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <button
                key={index}
                className={`w-full p-4 bg-${feature.color}-50 border border-${feature.color}-200 rounded-lg text-left hover:bg-${feature.color}-100 transition-colors`}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-10 h-10 bg-${feature.color}-100 rounded-full flex items-center justify-center`}
                  >
                    <IconComponent
                      className={`w-5 h-5 text-${feature.color}-600`}
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-semibold text-${feature.color}-900`}>
                      {feature.title}
                    </h4>
                    <p className={`text-sm text-${feature.color}-700`}>
                      {feature.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Emergency Contacts */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Emergency Contacts
          </h2>
          <button className="btn-primary text-sm">Add Contact</button>
        </div>

        <div className="space-y-3">
          {emergencyContacts.map((contact) => (
            <div
              key={contact.id}
              className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <FaUserFriends className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="font-medium text-gray-900">
                    {contact.name}
                  </div>
                  <div className="text-sm text-gray-600">
                    {contact.relationship}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <a
                  href={`tel:${contact.phone}`}
                  className="flex items-center space-x-1 text-blue-600 hover:text-blue-700"
                >
                  <FaPhone className="w-4 h-4" />
                  <span className="text-sm">{contact.phone}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Safety Tips */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Travel Safety Tips
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {safetyTips.map((section, index) => (
            <div key={index} className="space-y-3">
              <h3 className="font-semibold text-gray-900 border-b border-gray-200 pb-2">
                {section.category}
              </h3>
              <ul className="space-y-2">
                {section.tips.map((tip, tipIndex) => (
                  <li
                    key={tipIndex}
                    className="flex items-start space-x-2 text-sm text-gray-600"
                  >
                    <FaShieldAlt className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency Services */}
      <div className="card bg-blue-50 border-blue-200">
        <h2 className="text-lg font-semibold text-blue-900 mb-4">
          Emergency Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: "Police", number: "911", icon: FaShieldAlt },
            { name: "Medical", number: "911", icon: FaFirstAid },
            { name: "Fire", number: "911", icon: FaExclamationTriangle },
            { name: "Poison Control", number: "1-800-222-1222", icon: FaPhone },
          ].map((service, index) => (
            <div
              key={index}
              className="text-center p-4 bg-white rounded-lg border border-blue-200"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <service.icon className="w-6 h-6 text-blue-600" />
              </div>
              <div className="font-semibold text-blue-900 mb-1">
                {service.name}
              </div>
              <a
                href={`tel:${service.number}`}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                {service.number}
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Safety Resources */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Additional Resources
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              title: "Travel Advisory",
              description: "Latest government travel advisories and warnings",
              action: "View Advisories",
            },
            {
              title: "Local Laws & Customs",
              description: "Important information about your destination",
              action: "Learn More",
            },
            {
              title: "Health & Vaccinations",
              description: "Health requirements and recommendations",
              action: "Check Requirements",
            },
            {
              title: "Travel Insurance",
              description: "Emergency medical and travel insurance options",
              action: "Get Insurance",
            },
          ].map((resource, index) => (
            <div
              key={index}
              className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
            >
              <h3 className="font-semibold text-gray-900 mb-2">
                {resource.title}
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                {resource.description}
              </p>
              <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                {resource.action} →
              </button>
            </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}
