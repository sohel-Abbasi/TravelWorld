import { useState } from "react";
import {
  FaImage,
  FaMapMarkerAlt,
  FaUsers,
  FaQuestionCircle,
} from "react-icons/fa";

export default function CreatePost() {
  const [postContent, setPostContent] = useState("");
  const [postType, setPostType] = useState("story");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!postContent.trim()) return;

    setIsSubmitting(true);

    try {
      // Submit post logic
      console.log("Creating post:", { content: postContent, type: postType });
      setPostContent("");
      // Refresh posts or add to state
    } catch (error) {
      console.error("Error creating post:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const postTypes = [
    { id: "story", name: "Share Story", icon: FaMapMarkerAlt, color: "green" },
    {
      id: "question",
      name: "Ask Question",
      icon: FaQuestionCircle,
      color: "orange",
    },
    { id: "meetup", name: "Plan Meetup", icon: FaUsers, color: "blue" },
  ];

  return (
    <div className="card">
      <form onSubmit={handleSubmit}>
        {/* Post Type Selection */}
        <div className="flex space-x-2 mb-4">
          {postTypes.map((type) => (
            <button
              key={type.id}
              type="button"
              onClick={() => setPostType(type.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors flex-1 justify-center ${
                postType === type.id
                  ? `bg-${type.color}-100 border-${type.color}-300 text-${type.color}-700`
                  : "border-gray-300 text-gray-600 hover:bg-gray-50"
              }`}
            >
              <type.icon className="w-4 h-4" />
              <span className="text-sm font-medium">{type.name}</span>
            </button>
          ))}
        </div>

        {/* Content Textarea */}
        <textarea
          value={postContent}
          onChange={(e) => setPostContent(e.target.value)}
          placeholder={
            postType === "story"
              ? "Share your travel experience..."
              : postType === "question"
              ? "Ask the community for travel advice..."
              : "Plan a meetup with fellow travelers..."
          }
          className="w-full h-32 input-field resize-none"
        />

        {/* Actions */}
        <div className="flex justify-between items-center mt-4">
          <div className="flex space-x-4">
            <button
              type="button"
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <FaImage className="w-5 h-5" />
              <span className="text-sm">Add Photos</span>
            </button>

            <button
              type="button"
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <FaMapMarkerAlt className="w-5 h-5" />
              <span className="text-sm">Add Location</span>
            </button>
          </div>

          <button
            type="submit"
            disabled={!postContent.trim() || isSubmitting}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Posting..." : "Post"}
          </button>
        </div>
      </form>
    </div>
  );
}
