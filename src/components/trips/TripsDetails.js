import {
  FaMapMarkerAlt,
  FaCalendar,
  FaDollarSign,
  FaUsers,
  FaShieldAlt,
  FaStar,
} from "react-icons/fa";
import { formatDate } from "@/lib/utils";

export default function TripDetails({ trip }) {
  const getSafetyColor = (score) => {
    if (score >= 80) return "text-green-500";
    if (score >= 60) return "text-yellow-500";
    return "text-red-500";
  };

  const calculateDuration = () => {
    const start = new Date(trip.startDate);
    const end = new Date(trip.endDate);
    const diff = end.getTime() - start.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24)) + 1;
  };

  return (
    <div className="space-y-6">
      {/* Trip Header */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {trip.destination}
            </h1>
            <p className="text-gray-600">{trip.country}</p>
          </div>
          <div className="flex items-center space-x-2">
            <FaShieldAlt
              className={`w-5 h-5 ${getSafetyColor(trip.aiSafetyScore)}`}
            />
            <span
              className={`font-semibold ${getSafetyColor(trip.aiSafetyScore)}`}
            >
              {trip.aiSafetyScore}% Safety
            </span>
          </div>
        </div>

        {/* Trip Metadata */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div className="flex items-center space-x-2 text-gray-600">
            <FaCalendar className="w-4 h-4" />
            <div>
              <div className="text-sm">{formatDate(trip.startDate)}</div>
              <div className="text-xs">to {formatDate(trip.endDate)}</div>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <FaDollarSign className="w-4 h-4" />
            <div>
              <div className="text-sm">${trip.budget}</div>
              <div className="text-xs">Budget</div>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <FaUsers className="w-4 h-4" />
            <div>
              <div className="text-sm">{calculateDuration()} days</div>
              <div className="text-xs">Duration</div>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <FaStar className="w-4 h-4 text-yellow-500" />
            <div>
              <div className="text-sm">
                {trip.openToPartners ? "Open to Partners" : "Solo Trip"}
              </div>
              <div className="text-xs">Status</div>
            </div>
          </div>
        </div>

        {/* Travel Modes */}
        <div className="mb-4">
          <h3 className="font-semibold text-gray-900 mb-2">Travel Modes</h3>
          <div className="flex flex-wrap gap-2">
            {trip.travelMode.map((mode, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
              >
                {mode}
              </span>
            ))}
          </div>
        </div>

        {/* Interests */}
        <div className="mb-4">
          <h3 className="font-semibold text-gray-900 mb-2">Interests</h3>
          <div className="flex flex-wrap gap-2">
            {trip.interests.map((interest, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        {/* Activities */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-2">
            Planned Activities
          </h3>
          <div className="flex flex-wrap gap-2">
            {trip.activities.map((activity, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-purple-100 text-purple-800 text-sm rounded-full"
              >
                {activity}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Itinerary Summary */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Trip Itinerary</h2>
        <div className="space-y-4">
          {trip.itinerary.map((day) => (
            <div
              key={day.day}
              className="border border-gray-200 rounded-lg p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900">Day {day.day}</h3>
                <span className="text-sm text-gray-500">
                  {formatDate(day.date)}
                </span>
              </div>

              {day.activities.length > 0 ? (
                <div className="space-y-2">
                  {day.activities.map((activity, index) => {
                    const activityType =
                      {
                        flight: "✈️",
                        hotel: "🏨",
                        sightseeing: "🏛️",
                        restaurant: "🍽️",
                        transport: "🚗",
                        activity: "🎯",
                        shopping: "🛍️",
                        relax: "😴",
                      }[activity.type] || "📝";

                    return (
                      <div
                        key={index}
                        className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg"
                      >
                        <span className="text-lg">{activityType}</span>
                        <div className="flex-1">
                          <div className="font-medium text-gray-900">
                            {activity.name}
                          </div>
                          <div className="text-sm text-gray-600">
                            {activity.time}
                            {activity.location && ` • ${activity.location}`}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">
                  No activities planned for this day.
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-3">
          AI Travel Recommendations
        </h3>
        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mt-1">
              <FaStar className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <h4 className="font-medium text-blue-900">Local Experiences</h4>
              <p className="text-sm text-blue-800">
                Based on your interests, we recommend trying authentic local
                cuisine and visiting cultural landmarks.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mt-1">
              <FaShieldAlt className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <h4 className="font-medium text-blue-900">Safety Tips</h4>
              <p className="text-sm text-blue-800">
                High safety score for this destination. Standard travel
                precautions recommended.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
