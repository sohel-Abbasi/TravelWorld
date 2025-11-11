// Simplified cn function that works without external dependencies
// For production, install clsx and tailwind-merge: npm install clsx tailwind-merge
export function cn(...inputs) {
  const classes = inputs
    .filter(Boolean)
    .map((input) => {
      if (typeof input === "string") return input;
      if (typeof input === "object" && input !== null) {
        return Object.keys(input)
          .filter((key) => input[key])
          .join(" ");
      }
      return "";
    })
    .filter(Boolean)
    .join(" ");
  
  // Basic Tailwind class conflict resolution
  // This is a simplified version - for full support, use tailwind-merge
  return classes;
}

export function formatDate(date) {
  if (!date) return "";

  const dateObj = new Date(date);
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(dateObj);
}

export function formatDateTime(date) {
  if (!date) return "";

  const dateObj = new Date(date);
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(dateObj);
}

export function calculateCompatibility(trip1, trip2) {
  let score = 0;

  // Destination match (30 points)
  if (trip1.destination === trip2.destination) {
    score += 30;
  }

  // Date overlap (25 points)
  const start1 = new Date(trip1.startDate);
  const end1 = new Date(trip1.endDate);
  const start2 = new Date(trip2.startDate);
  const end2 = new Date(trip2.endDate);

  if (start1 <= end2 && start2 <= end1) {
    score += 25;
  }

  // Interests match (25 points)
  const commonInterests = trip1.interests.filter((interest) =>
    trip2.interests.includes(interest)
  ).length;
  score +=
    (commonInterests /
      Math.max(trip1.interests.length, trip2.interests.length)) *
    25;

  // Budget compatibility (20 points)
  const budgetDiff =
    Math.abs(trip1.budget - trip2.budget) /
    Math.max(trip1.budget, trip2.budget);
  score += (1 - budgetDiff) * 20;

  return Math.min(Math.round(score), 100);
}

export function getSafetyColor(score) {
  if (score >= 80) return "text-green-500 bg-green-100";
  if (score >= 60) return "text-yellow-500 bg-yellow-100";
  return "text-red-500 bg-red-100";
}

export function generateTripItinerary(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

  return Array.from({ length: days }, (_, i) => ({
    day: i + 1,
    date: new Date(start.getTime() + i * 24 * 60 * 60 * 1000),
    activities: [],
  }));
}

export function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePassword(password) {
  const errors = [];

  if (password.length < 8) {
    errors.push("Password must be at least 8 characters long");
  }

  if (!/(?=.*[a-z])/.test(password)) {
    errors.push("Password must contain at least one lowercase letter");
  }

  if (!/(?=.*[A-Z])/.test(password)) {
    errors.push("Password must contain at least one uppercase letter");
  }

  if (!/(?=.*\d)/.test(password)) {
    errors.push("Password must contain at least one number");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth's radius in kilometers
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function formatCurrency(amount, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency,
  }).format(amount);
}

export function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
