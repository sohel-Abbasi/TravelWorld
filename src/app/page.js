"use client";

import { useState, useEffect } from "react";
import {
  FaGlobeAmericas,
  FaUserFriends,
  FaShieldAlt,
  FaMapMarkerAlt,
  FaStar,
  FaCheck,
  FaSocks,
  FaRobot,
} from "react-icons/fa";

import Image from "next/image";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log("Subscribed:", email);
    setEmail("");
    alert("Thank you for subscribing!");
  };

  const slides = [
    {
      image: "/images/image-1.jpg",
      title: "Meet Like-Minded Travelers",
      subtitle:
        "Connect with travelers who share your interests and travel style",
    },
    {
      image: "/images/image-2.jpg",
      title: "Plan Safe Adventures",
      subtitle:
        "Travel with confidence using our safety features and verification system",
    },
    {
      image: "/images/image-3.jpg",
      title: "Discover Unique Experiences",
      subtitle:
        "Find hidden gems and local experiences with our AI recommendations",
    },
  ];

  const features = [
    {
      icon: FaUserFriends,
      title: "Smart Matching",
      description:
        "AI-powered compatibility matching based on travel interests, style, and preferences",
      color: "blue",
    },
    {
      icon: FaShieldAlt,
      title: "Verified Community",
      description:
        "All users undergo identity verification for a safe and trustworthy environment",
      color: "green",
    },
    {
      icon: FaMapMarkerAlt,
      title: "AI Recommendations",
      description:
        "Personalized suggestions for destinations, activities, and local experiences",
      color: "purple",
    },
  ];

  const safetyFeatures = [
    {
      name: "SOS Emergency",
      icon: "🆘",
      color: "bg-red-100 text-red-600",
    },
    {
      name: "Live Tracking",
      icon: <FaMapMarkerAlt />,
      color: "bg-blue-100 text-blue-600",
    },
    {
      name: "Check-in Alerts",
      icon: <FaCheck />,
      color: "bg-green-100 text-green-600",
    },
    {
      name: "AI Risk Detection",
      icon: <FaRobot />,
      color: "bg-purple-100 text-purple-600",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      location: "Canada",
      text: "TravelWorld helped me find amazing travel partners for my Bali trip. The verification system made me feel safe throughout the journey!",
      rating: 5,
      image: "/images/testimonials-1.jpg",
    },
    {
      name: "Marcus Rodriguez",
      location: "Spain",
      text: "The AI recommendations were spot on! Discovered hidden gems in Tokyo I would have never found on my own.",
      rating: 5,
      image: "/images/testimonials-2.jpg",
    },
    {
      name: "Aisha Patel",
      location: "India",
      text: "As a solo female traveler, the safety features gave me peace of mind. Met wonderful people and created unforgettable memories.",
      rating: 5,
      image: "/images/testimonials-3.jpg",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-16">
        {/* Background Slider */}
        <div className="absolute inset-0">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              } transition-opacity duration-1000`}
            >
              <div className="relative w-full h-full">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  sizes="100vw"
                  priority={index === 0}
                  quality={90}
                  className="object-cover"
                />
              </div>
            </div>
          ))}
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Travel Smarter,
            <span className="text-blue-600"> Together</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Connect with verified travelers, plan safe adventures, and create
            unforgettable memories
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/auth/signup"
              className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold"
            >
              Start Your Journey
            </a>
            <a
              href="#features"
              className="bg-white/20 text-white px-8 py-4 rounded-lg hover:bg-white/30 transition-colors text-lg font-semibold"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? "bg-white" : "bg-white/50"
              }`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose TravelWorld?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We combine social connectivity with advanced safety features to
              revolutionize your travel experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6">
                <div
                  className={`w-16 h-16 bg-${feature.color}-100 rounded-full flex items-center justify-center mx-auto mb-4`}
                >
                  <feature.icon
                    className={`w-8 h-8 text-${feature.color}-600`}
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Travel with Confidence
            </h2>
            <p className="text-xl text-gray-600">
              Advanced safety features to protect you throughout your journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {safetyFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow"
              >
                <div
                  className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center mx-auto mb-4 text-xl`}
                >
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-gray-900">{feature.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How TravelWorld Works
            </h2>
            <p className="text-xl text-gray-600">
              Simple steps to start your next adventure
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Create Profile",
                description: "Set up your travel preferences and verification",
              },
              {
                step: "2",
                title: "Plan Trip",
                description: "Create your travel itinerary and set preferences",
              },
              {
                step: "3",
                title: "Find Partners",
                description: "Match with compatible travelers using AI",
              },
              {
                step: "4",
                title: "Travel Safe",
                description: "Use safety features and enjoy your journey",
              },
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What Travelers Say
            </h2>
            <p className="text-xl text-gray-600">
              Join thousands of happy travelers using TravelWorld
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="w-5 h-5 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center space-x-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "50K+", label: "Travelers" },
              { number: "120+", label: "Countries" },
              { number: "15K+", label: "Trips Planned" },
              { number: "4.9/5", label: "User Rating" },
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-blue-100 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 bg-gray-100 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-700 mb-4">
            Stay Inspired
          </h2>
          <p className="text-xl text-blue-500 mb-8">
            Get weekly travel inspiration, exclusive deals, and planning tips
            delivered to your inbox.
          </p>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 border-2 border-blue-500"
                required
              />
              <button
                type="submit"
                className="bg-blue-500 text-white  px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
              >
                Subscribe
              </button>
            </div>
            <p className="text-gray-500 text-sm mt-3">
              No spam ever. Unsubscribe anytime.
            </p>
          </form>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-20 bg-linear-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Start Your Adventure?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of travelers already using TravelWorld to plan their
            perfect trips
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/auth/signup"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors text-lg font-semibold"
            >
              Create Your Account
            </a>
            <a
              href="/explore"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white/10 transition-colors text-lg font-semibold"
            >
              Explore Trips
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
