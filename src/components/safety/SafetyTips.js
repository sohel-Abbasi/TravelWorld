import {
  FaShieldAlt,
  FaMapMarkerAlt,
  FaPhone,
  FaHotel,
  FaUserShield,
} from "react-icons/fa";

export default function SafetyTips() {
  const safetyCategories = [
    {
      icon: FaMapMarkerAlt,
      title: "Before You Travel",
      tips: [
        "Research your destination thoroughly",
        "Share your itinerary with trusted contacts",
        "Save emergency numbers locally",
        "Learn basic local phrases",
        "Check travel advisories",
      ],
    },
    {
      icon: FaHotel,
      title: "Accommodation Safety",
      tips: [
        "Choose reputable accommodations",
        "Check room locks and security",
        "Locate emergency exits",
        "Use hotel safe for valuables",
        "Verify visitor identity",
      ],
    },
    {
      icon: FaUserShield,
      title: "Personal Safety",
      tips: [
        "Stay aware of your surroundings",
        "Avoid displaying expensive items",
        "Use well-lit, populated areas",
        "Trust your instincts",
        "Keep copies of important documents",
      ],
    },
    {
      icon: FaPhone,
      title: "Emergency Preparedness",
      tips: [
        "Save local emergency numbers",
        "Know embassy/hospital locations",
        "Carry emergency cash",
        "Use TravelWorld SOS feature",
        "Have travel insurance",
      ],
    },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center space-x-2 mb-6">
        <FaShieldAlt className="w-6 h-6 text-green-600" />
        <h3 className="font-semibold text-gray-900">Travel Safety Tips</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {safetyCategories.map((category, index) => {
          const IconComponent = category.icon;
          return (
            <div key={index} className="space-y-3">
              <div className="flex items-center space-x-2">
                <IconComponent className="w-5 h-5 text-blue-600" />
                <h4 className="font-medium text-gray-900">{category.title}</h4>
              </div>
              <ul className="space-y-2">
                {category.tips.map((tip, tipIndex) => (
                  <li
                    key={tipIndex}
                    className="flex items-start space-x-2 text-sm text-gray-600"
                  >
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Emergency Quick Reference */}
      <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
        <h4 className="font-semibold text-red-900 mb-2">
          Emergency Quick Reference
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <div className="font-medium text-red-800">Police</div>
            <div className="text-red-700">911 / 112</div>
          </div>
          <div>
            <div className="font-medium text-red-800">Medical</div>
            <div className="text-red-700">911 / 112</div>
          </div>
          <div>
            <div className="font-medium text-red-800">Fire</div>
            <div className="text-red-700">911 / 112</div>
          </div>
          <div>
            <div className="font-medium text-red-800">TravelWorld SOS</div>
            <div className="text-red-700">Red Button</div>
          </div>
        </div>
      </div>
    </div>
  );
}
