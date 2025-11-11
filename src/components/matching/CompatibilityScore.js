import {
  FaStar,
  FaHeart,
  FaMapMarkerAlt,
  FaCalendar,
  FaDollarSign,
} from "react-icons/fa";

export default function CompatibilityScore({ score, breakdown }) {
  const getScoreColor = (score) => {
    if (score >= 80) return "text-green-600 bg-green-100";
    if (score >= 60) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  const getScoreWidth = (score) => {
    return `${score}%`;
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">Compatibility Breakdown</h3>
        <div
          className={`px-3 py-1 rounded-full text-sm font-medium ${getScoreColor(
            score
          )}`}
        >
          {score}% Match
        </div>
      </div>

      <div className="space-y-3">
        {breakdown?.map((item, index) => (
          <div key={index} className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                {item.icon === "destination" && (
                  <FaMapMarkerAlt className="w-3 h-3 text-blue-500" />
                )}
                {item.icon === "dates" && (
                  <FaCalendar className="w-3 h-3 text-green-500" />
                )}
                {item.icon === "interests" && (
                  <FaHeart className="w-3 h-3 text-red-500" />
                )}
                {item.icon === "budget" && (
                  <FaDollarSign className="w-3 h-3 text-yellow-500" />
                )}
                <span className="text-gray-700">{item.category}</span>
              </div>
              <span className="text-gray-900 font-medium">{item.score}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="h-2 rounded-full bg-blue-500 transition-all duration-300"
                style={{ width: getScoreWidth(item.score) }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* AI Insights */}
      <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
        <div className="flex items-start space-x-2">
          <FaStar className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm text-blue-800 font-medium">AI Insight</p>
            <p className="text-xs text-blue-700">
              High compatibility based on shared travel interests and similar
              budget preferences.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
