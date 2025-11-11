import { useState } from "react";
import Image from "next/image";
import {
  FaUser,
  FaHeart,
  FaComment,
  FaShare,
  FaGlobeAmericas,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function PostCard({ post }) {
  const [isLiked, setIsLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState("");

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      // Add comment logic
      setNewComment("");
    }
  };

  const formatTime = (date) => {
    const now = new Date();
    const diff = now - date;
    const hours = Math.floor(diff / (1000 * 60 * 60));

    if (hours < 1) return "Just now";
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="card hover:shadow-lg transition-shadow">
      {/* Post Header */}
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-linear-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
          <FaUser className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <h3 className="font-semibold text-gray-900">
              Traveler {post.userId}
            </h3>
            {post.type === "question" && (
              <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">
                Question
              </span>
            )}
            {post.type === "story" && (
              <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                Story
              </span>
            )}
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <FaGlobeAmericas className="w-3 h-3" />
            <span>{formatTime(post.createdAt)}</span>
          </div>
        </div>
      </div>

      {/* Post Content */}
      <div className="mb-4">
        <h4 className="font-bold text-lg text-gray-900 mb-2">{post.title}</h4>
        <p className="text-gray-800 whitespace-pre-line">{post.content}</p>
      </div>

      {/* Post Images */}
      {post.images && post.images.length > 0 && (
        <div
          className={`mb-4 ${
            post.images.length === 1
              ? "grid grid-cols-1"
              : post.images.length === 2
              ? "grid grid-cols-2 gap-2"
              : "grid grid-cols-2 gap-2"
          }`}
        >
          {post.images.map((image, index) => (
            <div
              key={index}
              className="relative aspect-video bg-gray-200 rounded-lg overflow-hidden"
            >
              <Image
                src="/images/bali.jpg"
                alt={`Post image ${index + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          ))}
        </div>
      )}

      {/* Post Actions */}
      <div className="flex space-x-6 text-gray-600 border-t border-gray-100 pt-4">
        <button
          onClick={handleLike}
          className={`flex items-center space-x-2 transition-colors ${
            isLiked ? "text-red-500" : "hover:text-red-500"
          }`}
        >
          <FaHeart className="w-5 h-5" />
          <span>{post.likes.length + (isLiked ? 1 : 0)}</span>
        </button>

        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center space-x-2 hover:text-blue-500 transition-colors"
        >
          <FaComment className="w-5 h-5" />
          <span>{post.comments.length}</span>
        </button>

        <button className="flex items-center space-x-2 hover:text-green-500 transition-colors">
          <FaShare className="w-5 h-5" />
          <span>Share</span>
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="mt-4 space-y-4 border-t border-gray-100 pt-4">
          {/* Add Comment */}
          <form onSubmit={handleAddComment} className="flex space-x-2">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 input-field text-sm"
            />
            <button
              type="submit"
              disabled={!newComment.trim()}
              className="btn-primary text-sm px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Post
            </button>
          </form>

          {/* Comments List */}
          <div className="space-y-3">
            {post.comments.map((comment) => (
              <div key={comment.id} className="flex space-x-3">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex shrink-0"></div>
                <div className="flex-1">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-sm text-gray-800">{comment.content}</p>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {formatTime(comment.createdAt)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
