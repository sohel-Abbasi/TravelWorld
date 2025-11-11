"use client";

import { useState } from "react";
import { FaPlus, FaTrash, FaClock, FaMapMarkerAlt } from "react-icons/fa";

export default function ItineraryBuilder({
  itinerary = [],
  onItineraryUpdate,
}) {
  const [selectedDay, setSelectedDay] = useState(1);
  const [newActivity, setNewActivity] = useState({
    name: "",
    type: "sightseeing",
    time: "09:00",
    location: "",
    notes: "",
  });

  const activityTypes = [
    { value: "flight", label: "Flight", emoji: "✈️" },
    { value: "hotel", label: "Hotel", emoji: "🏨" },
    { value: "sightseeing", label: "Sightseeing", emoji: "🏛️" },
    { value: "restaurant", label: "Restaurant", emoji: "🍽️" },
    { value: "transport", label: "Transport", emoji: "🚗" },
    { value: "activity", label: "Activity", emoji: "🎯" },
    { value: "shopping", label: "Shopping", emoji: "🛍️" },
    { value: "relax", label: "Relax", emoji: "😴" },
  ];

  const addActivity = () => {
    if (!newActivity.name.trim()) return;

    const activity = {
      id: Date.now().toString(),
      ...newActivity,
    };

    const updatedItinerary = itinerary.map((day) => {
      if (day.day === selectedDay) {
        return {
          ...day,
          activities: [...day.activities, activity],
        };
      }
      return day;
    });

    if (onItineraryUpdate) {
      onItineraryUpdate(updatedItinerary);
    }

    setNewActivity({
      name: "",
      type: "sightseeing",
      time: "09:00",
      location: "",
      notes: "",
    });
  };

  const removeActivity = (dayNumber, activityId) => {
    const updatedItinerary = itinerary.map((day) => {
      if (day.day === dayNumber) {
        return {
          ...day,
          activities: day.activities.filter(
            (activity) => activity.id !== activityId
          ),
        };
      }
      return day;
    });

    if (onItineraryUpdate) {
      onItineraryUpdate(updatedItinerary);
    }
  };

  const currentDay = itinerary.find((day) => day.day === selectedDay) || {
    activities: [],
  };

  return (
    <div className="space-y-6">
      {/* Day Selector */}
      <div className="flex overflow-x-auto space-x-2 pb-2">
        {itinerary.map((day) => (
          <button
            key={day.day}
            onClick={() => setSelectedDay(day.day)}
            className={`shrink-0 px-4 py-2 rounded-lg transition-colors ${
              selectedDay === day.day
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Day {day.day}
            <div className="text-xs opacity-75">
              {new Date(day.date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </div>
          </button>
        ))}
      </div>

      {/* Add Activity Form */}
      <div className="bg-gray-50 rounded-2xl p-4">
        <h4 className="font-semibold text-gray-900 mb-3">
          Add Activity for Day {selectedDay}
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            type="text"
            placeholder="Activity name"
            value={newActivity.name}
            onChange={(e) =>
              setNewActivity({ ...newActivity, name: e.target.value })
            }
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={newActivity.type}
            onChange={(e) =>
              setNewActivity({ ...newActivity, type: e.target.value })
            }
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {activityTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.emoji} {type.label}
              </option>
            ))}
          </select>

          <input
            type="time"
            value={newActivity.time}
            onChange={(e) =>
              setNewActivity({ ...newActivity, time: e.target.value })
            }
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={addActivity}
            disabled={!newActivity.name.trim()}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
          >
            <FaPlus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
          <input
            type="text"
            placeholder="Location (optional)"
            value={newActivity.location}
            onChange={(e) =>
              setNewActivity({ ...newActivity, location: e.target.value })
            }
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            placeholder="Notes (optional)"
            value={newActivity.notes}
            onChange={(e) =>
              setNewActivity({ ...newActivity, notes: e.target.value })
            }
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Activities List */}
      <div className="space-y-3">
        <h4 className="font-semibold text-gray-900">
          Activities for Day {selectedDay}
        </h4>

        {currentDay.activities.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <FaClock className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p>No activities planned for this day yet.</p>
            <p className="text-sm">Add your first activity above!</p>
          </div>
        ) : (
          <div className="space-y-2">
            {currentDay.activities.map((activity, index) => {
              const activityType = activityTypes.find(
                (t) => t.value === activity.type
              );
              return (
                <div
                  key={activity.id}
                  className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <span className="text-lg">
                        {activityType?.emoji || "📝"}
                      </span>
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900">
                        {activity.name}
                      </h5>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                        <div className="flex items-center space-x-1">
                          <FaClock className="w-3 h-3" />
                          <span>{activity.time}</span>
                        </div>
                        {activity.location && (
                          <div className="flex items-center space-x-1">
                            <FaMapMarkerAlt className="w-3 h-3" />
                            <span>{activity.location}</span>
                          </div>
                        )}
                      </div>
                      {activity.notes && (
                        <p className="text-sm text-gray-600 mt-1">
                          {activity.notes}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => removeActivity(selectedDay, activity.id)}
                    className="text-red-500 hover:text-red-700 transition-colors"
                  >
                    <FaTrash className="w-5 h-5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
