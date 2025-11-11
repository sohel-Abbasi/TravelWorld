import {
  FaHeart,
  FaTimes,
  FaUser,
  FaStar,
  FaMapMarkerAlt,
  FaCalendar,
} from "react-icons/fa";

export default function SwipeCard({ user, onSwipe }) {
  const handleSwipe = (direction) => {
    if (onSwipe) {
      onSwipe(direction, user);
    }
  };

  const getCompatibilityColor = (score) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-sm mx-auto">
      {/* User Image & Basic Info */}
      <div className="h-64 bg-linear-to-br from-blue-500 to-purple-600 relative">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute bottom-4 left-4 text-white">
          <div className="flex items-center space-x-2 mb-1">
            <h2 className="text-2xl font-bold">
              {user.name}, {user.age}
            </h2>
            {user.verified && (
              <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                <FaUser className="w-3 h-3" />
                <span>Verified</span>
              </span>
            )}
          </div>
          <div className="flex items-center space-x-2 text-sm opacity-90">
            <span>{user.nationality}</span>
            <span>•</span>
            <div className="flex items-center space-x-1">
              <FaStar className="w-3 h-3 text-yellow-400" />
              <span>{user.rating}</span>
            </div>
          </div>
        </div>

        {/* Compatibility Score */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
          <span
            className={`font-bold ${getCompatibilityColor(user.compatibility)}`}
          >
            {user.compatibility}% Match
          </span>
        </div>
      </div>

      {/* Trip Details */}
      <div className="p-6 space-y-4">
        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-gray-600">
            <FaMapMarkerAlt className="w-4 h-4" />
            <span className="font-medium">{user.trip.destination}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <FaCalendar className="w-4 h-4" />
            <span>{user.trip.dates}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <span className="font-medium">${user.trip.budget}</span>
            <span>•</span>
            <span>{user.sharedInterests} shared interests</span>
          </div>
        </div>

        {/* Interests */}
        <div className="flex flex-wrap gap-2">
          {user.trip.interests.map((interest, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
            >
              {interest}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-6 pt-4">
          <button
            onClick={() => handleSwipe("left")}
            className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center hover:bg-red-200 transition-colors shadow-lg"
          >
            <FaTimes className="w-8 h-8" />
          </button>

          <button
            onClick={() => handleSwipe("right")}
            className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center hover:bg-green-200 transition-colors shadow-lg"
          >
            <FaHeart className="w-8 h-8" />
          </button>
        </div>
      </div>
    </div>
  );
}
