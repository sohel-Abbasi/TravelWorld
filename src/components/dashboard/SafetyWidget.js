import {
  FaShieldAlt,
  FaMapMarkerAlt,
  FaExclamationTriangle,
  FaPhone,
  FaSms,
} from "react-icons/fa";

export default function SafetyWidget() {
  const safetyAlerts = [
    {
      type: "weather",
      message: "Heavy rainfall expected in Bali next week",
      severity: "medium",
      location: "Bali, Indonesia",
    },
    {
      type: "travel",
      message: "Increased tourist scams reported in Tokyo areas",
      severity: "low",
      location: "Tokyo, Japan",
    },
  ];

  const emergencyContacts = [
    { name: "Local Police", number: "911", type: "police" },
    { name: "Medical Emergency", number: "112", type: "medical" },
    { name: "Fire Department", number: "911", type: "fire" },
  ];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "low":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="space-y-6">
      {/* Emergency Quick Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Emergency Quick Actions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button className="bg-red-600 text-white p-4 rounded-lg hover:bg-red-700 transition-colors text-center">
            <FaShieldAlt className="w-6 h-6 mx-auto mb-2" />
            <div className="font-semibold">SOS Emergency</div>
            <div className="text-sm opacity-90">One-tap alert</div>
          </button>
          <button className="bg-blue-600 text-white p-4 rounded-lg hover:bg-blue-700 transition-colors text-center">
            <FaMapMarkerAlt className="w-6 h-6 mx-auto mb-2" />
            <div className="font-semibold">Share Location</div>
            <div className="text-sm opacity-90">Live tracking</div>
          </button>
          <button className="bg-green-600 text-white p-4 rounded-lg hover:bg-green-700 transition-colors text-center">
            <FaSms className="w-6 h-6 mx-auto mb-2" />
            <div className="font-semibold">Check-in</div>
            <div className="text-sm opacity-90">Send status</div>
          </button>
        </div>
      </div>

      {/* Safety Alerts */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Safety Alerts</h3>
          <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
            {safetyAlerts.length} Active
          </span>
        </div>
        <div className="space-y-3">
          {safetyAlerts.map((alert, index) => (
            <div
              key={index}
              className={`p-3 border rounded-lg ${getSeverityColor(
                alert.severity
              )}`}
            >
              <div className="flex items-start space-x-3">
                <FaExclamationTriangle className="w-5 h-5 mt-0.5" />
                <div className="flex-1">
                  <div className="font-medium">{alert.message}</div>
                  <div className="text-sm opacity-75 mt-1">
                    {alert.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
          {safetyAlerts.length === 0 && (
            <div className="text-center py-4 text-gray-500">
              No active safety alerts in your areas
            </div>
          )}
        </div>
      </div>

      {/* Emergency Contacts */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Emergency Contacts
        </h3>
        <div className="space-y-3">
          {emergencyContacts.map((contact, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <FaPhone className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <div className="font-medium text-gray-900">
                    {contact.name}
                  </div>
                  <div className="text-sm text-gray-600">{contact.number}</div>
                </div>
              </div>
              <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                Call
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
