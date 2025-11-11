import Link from "next/link";
import Image from "next/image";
import {
  FaMapMarkerAlt,
  FaCalendar,
  FaDollarSign,
  FaUsers,
  FaShieldAlt,
  FaClock,
} from "react-icons/fa";
import { formatDate } from "@/lib/utils";

export default function TripCard({ trip }) {
  const getSafetyColor = (score) => {
    if (score >= 80) return "text-green-500";
    if (score >= 60) return "text-yellow-500";
    return "text-red-500";
  };

  const getSafetyBgColor = (score) => {
    if (score >= 80) return "bg-green-100";
    if (score >= 60) return "bg-yellow-100";
    return "bg-red-100";
  };

  // Generate destination image URL using local images
  const getDestinationImage = (destination) => {
    const city = destination.split(",")[0].trim().toLowerCase();

    // Map city names to image files in public/images folder
    // To add more cities: 1) Add image to public/images/, 2) Add mapping below
    const imageMap = {
      bali: "/images/bali.jpg",
      tokyo: "/images/tokyo.jpg",
      paris: "/images/paris.jpg",
      rome: "/images/rome.jpg",
      sydney: "/images/sydney.jpg",
      "new york": "/images/newyork.jpg",
      bangkok: "/images/bangkok.jpg",
      "cape town": "/images/capetown.jpg",
    };

    // Return matched image or default fallback
    return imageMap[city] || "/images/image-1.jpg";
  };

  //  Calculate trip duration

  const getDuration = () => {
    const days = Math.ceil(
      (trip.endDate - trip.startDate) / (1000 * 60 * 60 * 24)
    );
    return `${days} ${days === 1 ? "day" : "days"}`;
  };

  return (
    <Link href={`/trips/${trip.id}`}>
      <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer border border-gray-100">
        {/* Image Section */}
        <div className="relative h-56 w-full overflow-hidden bg-gray-200">
          <Image
            src={getDestinationImage(trip.destination)}
            alt={trip.destination}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Safety Badge */}
          <div
            className={`absolute top-4 right-4 ${getSafetyBgColor(
              trip.aiSafetyScore
            )} px-3 py-1.5 rounded-full flex items-center space-x-1.5 backdrop-blur-sm bg-opacity-90`}
          >
            <FaShieldAlt
              className={`w-3.5 h-3.5 ${getSafetyColor(trip.aiSafetyScore)}`}
            />
            <span
              className={`text-xs font-semibold ${getSafetyColor(
                trip.aiSafetyScore
              )}`}
            >
              {trip.aiSafetyScore}% Safe
            </span>
          </div>

          {/* Status Badge */}
          {trip.status && (
            <div className="absolute top-4 left-4">
              <span
                className={`px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm ${
                  trip.status === "upcoming"
                    ? "bg-blue-500 bg-opacity-90 text-white"
                    : trip.status === "completed"
                    ? "bg-gray-500 bg-opacity-90 text-white"
                    : "bg-yellow-500 bg-opacity-90 text-white"
                }`}
              >
                {trip.status.charAt(0).toUpperCase() + trip.status.slice(1)}
              </span>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="p-6">
          {/* Destination */}
          <div className="mb-4">
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                {trip.destination}
              </h3>
            </div>

            {/* Date and Budget */}
            <div className="flex flex-wrap gap-3 text-sm text-gray-600 mb-3">
              <div className="flex items-center space-x-1.5">
                <FaCalendar className="w-3.5 h-3.5 text-blue-500" />
                <span>{formatDate(trip.startDate)}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <FaClock className="w-3.5 h-3.5 text-purple-500" />
                <span>{getDuration()}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <FaDollarSign className="w-3.5 h-3.5 text-green-500" />
                <span className="font-semibold">${trip.budget}</span>
              </div>
            </div>
          </div>

          {/* Interests Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {trip.interests.slice(0, 3).map((interest, index) => (
              <span
                key={index}
                className="px-3 py-1.5 bg-grad-to-r from-blue-50 to-indigo-50 text-blue-700 text-xs font-medium rounded-lg border border-blue-100"
              >
                {interest}
              </span>
            ))}
            {trip.interests.length > 3 && (
              <span className="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-medium rounded-lg">
                +{trip.interests.length - 3} more
              </span>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-center space-x-2">
              {trip.openToPartners ? (
                <div className="flex items-center space-x-1.5 text-green-600 text-sm font-medium">
                  <FaUsers className="w-4 h-4" />
                  <span>Open to partners</span>
                </div>
              ) : (
                <div className="flex items-center space-x-1.5 text-gray-500 text-sm">
                  <FaUsers className="w-4 h-4" />
                  <span>Solo trip</span>
                </div>
              )}
            </div>
            <span className="text-blue-600 group-hover:text-blue-700 font-semibold text-sm flex items-center space-x-1">
              <span>View Details</span>
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
