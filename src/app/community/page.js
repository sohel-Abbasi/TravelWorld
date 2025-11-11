"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  FaUsers,
  FaCalendar,
  FaImage,
  FaMapMarkerAlt,
  FaHeart,
  FaComment,
  FaShare,
} from "react-icons/fa";
import PostCard from "@/components/community/PostCard";
import CreatePost from "@/components/community/CreatePost";

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState("stories");
  const [posts, setPosts] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    // Mock data
    setPosts([
      {
        id: "1",
        userId: "user1",
        title: "Amazing Bali Adventure!",
        content:
          "Just returned from an incredible 2-week trip to Bali. The temples, food, and people were absolutely wonderful. Highly recommend visiting Ubud for its cultural experiences and Canggu for the beach vibes! 🌴✨",
        images: ["/images/bali.jpg", "/images/image-2.jpg"],
        type: "story",
        likes: ["user2", "user3", "user4"],
        comments: [
          {
            id: "c1",
            userId: "user2",
            content: "Looks amazing! Any recommendations for affordable stays?",
            createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
          },
          {
            id: "c2",
            userId: "user3",
            content: "I was there last month! Did you try the local warungs?",
            createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
          },
        ],
        createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
      },
      {
        id: "2",
        userId: "user4",
        title: "Looking for travel buddies in Japan next month",
        content:
          "Planning a trip to Tokyo and Kyoto from Jan 15-25. Anyone interested in joining? I speak basic Japanese and love photography! 📸",
        images: ["/images/tokyo.jpg"],
        type: "question",
        likes: ["user1", "user5"],
        comments: [
          {
            id: "c3",
            userId: "user5",
            content:
              "I might be in Tokyo around that time! Let me check my schedule.",
            createdAt: new Date(Date.now() - 30 * 60 * 1000),
          },
        ],
        createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
      },
      {
        id: "3",
        userId: "user6",
        title: "Paris in Spring - A Dream Come True",
        content:
          "The Eiffel Tower, Louvre Museum, and charming cafes made my Paris trip unforgettable. The cherry blossoms were in full bloom! 🌸🗼",
        images: ["/images/paris.jpg", "/images/image-3.jpg"],
        type: "story",
        likes: ["user1", "user2", "user7"],
        comments: [],
        createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
      },
    ]);

    setEvents([
      {
        id: "1",
        title: "Tokyo Travel Meetup",
        description:
          "Monthly meetup for travelers in Tokyo to share experiences and tips",
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        location: "Tokyo, Japan",
        attendees: 15,
        image: "/images/tokyo.jpg",
      },
      {
        id: "2",
        title: "Bali Digital Nomads",
        description: "Connect with fellow digital nomads in beautiful Bali",
        date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        location: "Canggu, Bali",
        attendees: 8,
        image: "/images/bali.jpg",
      },
    ]);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mt-6">
            Travel Community
          </h1>
          <p className="text-gray-600">
            Connect with travelers, share stories, and join events
          </p>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {[
              { id: "stories", name: "Travel Stories", icon: FaUsers },
              { id: "events", name: "Events & Meetups", icon: FaCalendar },
              { id: "questions", name: "Q&A", icon: FaComment },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Create Post */}
        {activeTab === "stories" && <CreatePost />}

        {/* Tab Content */}
        <div className="space-y-6">
          {activeTab === "stories" && (
            <div className="space-y-6">
              {posts
                .filter(
                  (post) => post.type === "story" || post.type === "question"
                )
                .map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}

              {posts.length === 0 && (
                <div className="card text-center py-12">
                  <FaUsers className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    No stories yet
                  </h3>
                  <p className="text-gray-600">
                    Be the first to share your travel experience!
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === "events" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="card hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <div className="h-48 rounded-lg mb-4 relative overflow-hidden">
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-black/30 rounded-lg"></div>
                    <div className="absolute bottom-4 left-4 text-white z-10">
                      <h3 className="text-xl font-bold">{event.title}</h3>
                      <div className="flex items-center space-x-2 text-sm opacity-90 mt-1">
                        <FaMapMarkerAlt className="w-3 h-3" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4">{event.description}</p>

                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <FaCalendar className="w-4 h-4" />
                        <span>{event.date.toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <FaUsers className="w-4 h-4" />
                        <span>{event.attendees} attending</span>
                      </div>
                    </div>

                    <button className="btn-primary text-sm px-4 py-2">
                      Join Event
                    </button>
                  </div>
                </div>
              ))}

              {events.length === 0 && (
                <div className="col-span-2 card text-center py-12">
                  <FaCalendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    No upcoming events
                  </h3>
                  <p className="text-gray-600">
                    Check back later for travel meetups and events.
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === "questions" && (
            <div className="space-y-6">
              {posts
                .filter((post) => post.type === "question")
                .map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}

              {posts.filter((post) => post.type === "question").length ===
                0 && (
                <div className="card text-center py-12">
                  <FaComment className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    No questions yet
                  </h3>
                  <p className="text-gray-600">
                    Ask the community for travel advice and tips!
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Community Stats */}
        <div className="card bg-gradient-to-right from-blue-50 to-green-50">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { label: "Community Members", value: "10,234" },
              { label: "Travel Stories", value: "2,567" },
              { label: "Events Hosted", value: "156" },
              { label: "Countries Covered", value: "89" },
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-2xl font-bold text-gray-900">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
