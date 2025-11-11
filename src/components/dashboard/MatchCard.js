import Image from "next/image";
import {
  FaUser,
  FaStar,
  FaMapMarkerAlt,
  FaCalendar,
  FaCheck,
  FaTimes,
} from "react-icons/fa";

export default function MatchCard({ match }) {
  const getCompatibilityColor = (score) => {
    if (score >= 80) return "bg-green-100 text-green-800";
    if (score >= 60) return "bg-yellow-100 text-yellow-800";
    return "bg-red-100 text-red-800";
  };

  // Map traveler images
  const travelerImages = [
    "/images/testimonials-1.jpg",
    "/images/testimonials-2.jpg",
    "/images/testimonials-3.jpg",
  ];

  // Get image based on match index or random
  const getTravelerImage = () => {
    const imageIndex = match.user.id
      ? match.user.id % 3
      : Math.floor(Math.random() * 3);
    return travelerImages[imageIndex];
  };

  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-3">
          <div className="relative w-12 h-12 rounded-full overflow-hidden">
            <Image
              src={getTravelerImage()}
              alt={match.user.name}
              fill
              className="object-cover"
              sizes="48px"
            />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-semibold text-gray-900">{match.user.name}</h3>
              {match.user.verified && (
                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                  <FaUser className="w-3 h-3" />
                  <span>Verified</span>
                </span>
              )}
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600 mt-1">
              <span>{match.user.age} years</span>
              <span>•</span>
              <span>{match.user.nationality}</span>
              <span>•</span>
              <div className="flex items-center space-x-1">
                <FaStar className="w-3 h-3 text-yellow-500" />
                <span>{match.user.rating}</span>
              </div>
            </div>
          </div>
        </div>
        <div
          className={`px-3 py-1 rounded-full text-sm font-medium ${getCompatibilityColor(
            match.compatibilityScore
          )}`}
        >
          {match.compatibilityScore}% Match
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <FaMapMarkerAlt className="w-4 h-4" />
          <span>{match.trip.destination}</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <FaCalendar className="w-4 h-4" />
          <span>{match.trip.dates}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {match.trip.interests.map((interest, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-600">
          {match.sharedInterests} shared interests
        </div>
        <div className="flex space-x-2">
          <button className="w-8 h-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center hover:bg-red-200 transition-colors">
            <FaTimes className="w-4 h-4" />
          </button>
          <button className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center hover:bg-green-200 transition-colors">
            <FaCheck className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
