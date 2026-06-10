// ═══════════════════════════════════════════════════════════
// SKYVERSE AI — MOCK DATA
// Realistic airline, airport, flight, and pricing data
// ═══════════════════════════════════════════════════════════

export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
}

export interface Flight {
  id: string;
  airline: string;
  airlineCode: string;
  flightNumber: string;
  from: Airport;
  to: Airport;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  durationMinutes: number;
  stops: number;
  stopCity?: string;
  price: number;
  currency: string;
  class: string;
  seatsLeft: number;
  co2: number;
  badges: string[];
  aircraft: string;
}

export interface Destination {
  id: string;
  city: string;
  country: string;
  continent: string;
  description: string;
  avgPrice: number;
  flightTime: string;
  theme: string[];
  lat: number;
  lng: number;
  rating: number;
  imageColor: string;
}

// ── Airports ────────────────────────────────────────────
export const airports: Airport[] = [
  { code: "DEL", name: "Indira Gandhi International", city: "New Delhi", country: "India", lat: 28.5562, lng: 77.1000 },
  { code: "BOM", name: "Chhatrapati Shivaji Maharaj", city: "Mumbai", country: "India", lat: 19.0896, lng: 72.8656 },
  { code: "DXB", name: "Dubai International", city: "Dubai", country: "UAE", lat: 25.2532, lng: 55.3657 },
  { code: "LHR", name: "Heathrow", city: "London", country: "UK", lat: 51.4700, lng: -0.4543 },
  { code: "JFK", name: "John F. Kennedy", city: "New York", country: "USA", lat: 40.6413, lng: -73.7781 },
  { code: "SIN", name: "Changi", city: "Singapore", country: "Singapore", lat: 1.3644, lng: 103.9915 },
  { code: "NRT", name: "Narita International", city: "Tokyo", country: "Japan", lat: 35.7647, lng: 140.3864 },
  { code: "CDG", name: "Charles de Gaulle", city: "Paris", country: "France", lat: 49.0097, lng: 2.5479 },
  { code: "SYD", name: "Kingsford Smith", city: "Sydney", country: "Australia", lat: -33.9461, lng: 151.1772 },
  { code: "BKK", name: "Suvarnabhumi", city: "Bangkok", country: "Thailand", lat: 13.6900, lng: 100.7501 },
  { code: "IST", name: "Istanbul Airport", city: "Istanbul", country: "Turkey", lat: 41.2753, lng: 28.7519 },
  { code: "LAX", name: "Los Angeles International", city: "Los Angeles", country: "USA", lat: 33.9425, lng: -118.4081 },
  { code: "HKG", name: "Hong Kong International", city: "Hong Kong", country: "China", lat: 22.3080, lng: 113.9185 },
  { code: "FRA", name: "Frankfurt Airport", city: "Frankfurt", country: "Germany", lat: 50.0379, lng: 8.5622 },
  { code: "BLR", name: "Kempegowda International", city: "Bengaluru", country: "India", lat: 13.1986, lng: 77.7066 },
];

// ── Airlines ────────────────────────────────────────────
export const airlines = [
  { code: "AI", name: "Air India", color: "#E53E3E" },
  { code: "EK", name: "Emirates", color: "#C5A059" },
  { code: "SQ", name: "Singapore Airlines", color: "#F59E0B" },
  { code: "BA", name: "British Airways", color: "#2B6CB0" },
  { code: "LH", name: "Lufthansa", color: "#003366" },
  { code: "QF", name: "Qantas", color: "#E53E3E" },
  { code: "TK", name: "Turkish Airlines", color: "#CC0000" },
  { code: "6E", name: "IndiGo", color: "#003B6F" },
  { code: "QR", name: "Qatar Airways", color: "#5C0632" },
  { code: "CX", name: "Cathay Pacific", color: "#005F34" },
];

// ── Mock Flights ────────────────────────────────────────
export const mockFlights: Flight[] = [
  {
    id: "FL001",
    airline: "Emirates",
    airlineCode: "EK",
    flightNumber: "EK-512",
    from: airports[0], // DEL
    to: airports[2], // DXB
    departureTime: "02:30",
    arrivalTime: "05:00",
    duration: "3h 30m",
    durationMinutes: 210,
    stops: 0,
    price: 18500,
    currency: "₹",
    class: "Economy",
    seatsLeft: 12,
    co2: 245,
    badges: ["AI Recommended", "Best Value"],
    aircraft: "Boeing 777-300ER",
  },
  {
    id: "FL002",
    airline: "Air India",
    airlineCode: "AI",
    flightNumber: "AI-995",
    from: airports[0],
    to: airports[2],
    departureTime: "08:15",
    arrivalTime: "10:30",
    duration: "3h 15m",
    durationMinutes: 195,
    stops: 0,
    price: 15200,
    currency: "₹",
    class: "Economy",
    seatsLeft: 24,
    co2: 238,
    badges: ["Lowest Carbon"],
    aircraft: "Airbus A350-900",
  },
  {
    id: "FL003",
    airline: "IndiGo",
    airlineCode: "6E",
    flightNumber: "6E-1407",
    from: airports[0],
    to: airports[2],
    departureTime: "14:45",
    arrivalTime: "17:15",
    duration: "3h 30m",
    durationMinutes: 210,
    stops: 0,
    price: 12800,
    currency: "₹",
    class: "Economy",
    seatsLeft: 8,
    co2: 250,
    badges: ["Best Value"],
    aircraft: "Airbus A321neo",
  },
  {
    id: "FL004",
    airline: "Singapore Airlines",
    airlineCode: "SQ",
    flightNumber: "SQ-423",
    from: airports[0],
    to: airports[5], // SIN
    departureTime: "22:00",
    arrivalTime: "06:30",
    duration: "5h 30m",
    durationMinutes: 330,
    stops: 0,
    price: 24500,
    currency: "₹",
    class: "Economy",
    seatsLeft: 18,
    co2: 380,
    badges: ["AI Recommended", "Fastest Route"],
    aircraft: "Airbus A380",
  },
  {
    id: "FL005",
    airline: "British Airways",
    airlineCode: "BA",
    flightNumber: "BA-142",
    from: airports[0],
    to: airports[3], // LHR
    departureTime: "20:30",
    arrivalTime: "03:00",
    duration: "9h 30m",
    durationMinutes: 570,
    stops: 0,
    price: 38000,
    currency: "₹",
    class: "Economy",
    seatsLeft: 32,
    co2: 620,
    badges: ["Fastest Route"],
    aircraft: "Boeing 787-9",
  },
  {
    id: "FL006",
    airline: "Turkish Airlines",
    airlineCode: "TK",
    flightNumber: "TK-718",
    from: airports[0],
    to: airports[3],
    departureTime: "01:20",
    arrivalTime: "11:40",
    duration: "13h 20m",
    durationMinutes: 800,
    stops: 1,
    stopCity: "Istanbul",
    price: 28500,
    currency: "₹",
    class: "Economy",
    seatsLeft: 45,
    co2: 580,
    badges: ["Best Value"],
    aircraft: "Airbus A350-900",
  },
  {
    id: "FL007",
    airline: "Qatar Airways",
    airlineCode: "QR",
    flightNumber: "QR-579",
    from: airports[1], // BOM
    to: airports[4], // JFK
    departureTime: "03:45",
    arrivalTime: "16:20",
    duration: "18h 35m",
    durationMinutes: 1115,
    stops: 1,
    stopCity: "Doha",
    price: 52000,
    currency: "₹",
    class: "Economy",
    seatsLeft: 14,
    co2: 890,
    badges: ["AI Recommended"],
    aircraft: "Boeing 777-300ER",
  },
  {
    id: "FL008",
    airline: "Emirates",
    airlineCode: "EK",
    flightNumber: "EK-500",
    from: airports[2], // DXB
    to: airports[3], // LHR
    departureTime: "09:00",
    arrivalTime: "13:30",
    duration: "7h 30m",
    durationMinutes: 450,
    stops: 0,
    price: 32000,
    currency: "₹",
    class: "Business",
    seatsLeft: 6,
    co2: 520,
    badges: ["AI Recommended", "Fastest Route"],
    aircraft: "Airbus A380",
  },
];

// ── Destinations ────────────────────────────────────────
export const destinations: Destination[] = [
  { id: "d1", city: "Dubai", country: "UAE", continent: "Asia", description: "Futuristic skyline meets desert luxury", avgPrice: 18500, flightTime: "3h 30m", theme: ["Luxury", "Culture"], lat: 25.2048, lng: 55.2708, rating: 4.8, imageColor: "#C5A059" },
  { id: "d2", city: "Paris", country: "France", continent: "Europe", description: "City of lights, art, and romance", avgPrice: 42000, flightTime: "8h 45m", theme: ["Culture", "Adventure"], lat: 48.8566, lng: 2.3522, rating: 4.9, imageColor: "#8B5CF6" },
  { id: "d3", city: "Tokyo", country: "Japan", continent: "Asia", description: "Where tradition meets innovation", avgPrice: 35000, flightTime: "7h 30m", theme: ["Culture", "Adventure"], lat: 35.6762, lng: 139.6503, rating: 4.9, imageColor: "#EF4444" },
  { id: "d4", city: "Bali", country: "Indonesia", continent: "Asia", description: "Tropical paradise and spiritual haven", avgPrice: 22000, flightTime: "8h", theme: ["Beach", "Adventure"], lat: -8.3405, lng: 115.0920, rating: 4.7, imageColor: "#00FFB3" },
  { id: "d5", city: "New York", country: "USA", continent: "North America", description: "The city that never sleeps", avgPrice: 55000, flightTime: "16h", theme: ["Culture", "Adventure"], lat: 40.7128, lng: -74.0060, rating: 4.8, imageColor: "#00E5FF" },
  { id: "d6", city: "London", country: "UK", continent: "Europe", description: "Royal heritage meets modern vibrancy", avgPrice: 38000, flightTime: "9h 30m", theme: ["Culture", "Mountain"], lat: 51.5074, lng: -0.1278, rating: 4.7, imageColor: "#2563EB" },
  { id: "d7", city: "Singapore", country: "Singapore", continent: "Asia", description: "The Garden City of the future", avgPrice: 24500, flightTime: "5h 30m", theme: ["Luxury", "Culture"], lat: 1.3521, lng: 103.8198, rating: 4.9, imageColor: "#F59E0B" },
  { id: "d8", city: "Sydney", country: "Australia", continent: "Oceania", description: "Harbour city with iconic landmarks", avgPrice: 48000, flightTime: "12h", theme: ["Beach", "Adventure"], lat: -33.8688, lng: 151.2093, rating: 4.8, imageColor: "#06B6D4" },
  { id: "d9", city: "Maldives", country: "Maldives", continent: "Asia", description: "Crystal waters and overwater villas", avgPrice: 35000, flightTime: "4h 30m", theme: ["Beach", "Luxury"], lat: 3.2028, lng: 73.2207, rating: 4.9, imageColor: "#00E5FF" },
  { id: "d10", city: "Istanbul", country: "Turkey", continent: "Europe", description: "Where East meets West", avgPrice: 26000, flightTime: "6h", theme: ["Culture", "Adventure"], lat: 41.0082, lng: 28.9784, rating: 4.6, imageColor: "#EF4444" },
  { id: "d11", city: "Bangkok", country: "Thailand", continent: "Asia", description: "Temples, street food, and nightlife", avgPrice: 16000, flightTime: "4h 30m", theme: ["Culture", "Beach"], lat: 13.7563, lng: 100.5018, rating: 4.6, imageColor: "#F59E0B" },
  { id: "d12", city: "Rome", country: "Italy", continent: "Europe", description: "Eternal city of history and art", avgPrice: 40000, flightTime: "9h", theme: ["Culture", "Adventure"], lat: 41.9028, lng: 12.4964, rating: 4.8, imageColor: "#8B5CF6" },
];

// ── Price History (30-day mock) ──────────────────────────
export function generatePriceHistory(basePrice: number, days = 30) {
  const data = [];
  let price = basePrice;
  const now = new Date();

  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    price = price + (Math.random() - 0.48) * (basePrice * 0.04);
    price = Math.max(basePrice * 0.7, Math.min(basePrice * 1.4, price));
    data.push({
      date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      price: Math.round(price),
    });
  }
  return data;
}

// ── Price Forecast (14-day mock) ────────────────────────
export function generatePriceForecast(currentPrice: number, days = 14) {
  const data = [];
  let price = currentPrice;
  const now = new Date();

  for (let i = 1; i <= days; i++) {
    const date = new Date(now);
    date.setDate(date.getDate() + i);
    price = price + (Math.random() - 0.45) * (currentPrice * 0.03);
    const low = Math.round(price * 0.95);
    const high = Math.round(price * 1.05);
    data.push({
      date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      predicted: Math.round(price),
      low,
      high,
    });
  }
  return data;
}

// ── Seat Map ────────────────────────────────────────────
export type SeatStatus = "available" | "occupied" | "selected" | "recommended" | "premium";

export interface Seat {
  id: string;
  row: number;
  col: string;
  status: SeatStatus;
  type: "window" | "middle" | "aisle";
  class: "first" | "business" | "economy";
  price: number;
  legroom: boolean;
}

export function generateSeatMap(): Seat[] {
  const seats: Seat[] = [];
  const cols = ["A", "B", "C", "", "D", "E", "F"];
  const economyCols = ["A", "B", "C", "", "D", "E", "F"];

  // First class: rows 1-3
  for (let row = 1; row <= 3; row++) {
    ["A", "C", "D", "F"].forEach((col) => {
      const rand = Math.random();
      seats.push({
        id: `${row}${col}`,
        row,
        col,
        status: rand < 0.4 ? "occupied" : rand < 0.55 ? "recommended" : "available",
        type: col === "A" || col === "F" ? "window" : "aisle",
        class: "first",
        price: 85000,
        legroom: true,
      });
    });
  }

  // Business: rows 4-10
  for (let row = 4; row <= 10; row++) {
    ["A", "B", "C", "D", "E", "F"].forEach((col) => {
      const rand = Math.random();
      seats.push({
        id: `${row}${col}`,
        row,
        col,
        status: rand < 0.35 ? "occupied" : rand < 0.45 ? "recommended" : "available",
        type: col === "A" || col === "F" ? "window" : col === "C" || col === "D" ? "aisle" : "middle",
        class: "business",
        price: 45000,
        legroom: row === 4,
      });
    });
  }

  // Economy: rows 11-38
  for (let row = 11; row <= 38; row++) {
    economyCols.forEach((col) => {
      if (col === "") return;
      const rand = Math.random();
      seats.push({
        id: `${row}${col}`,
        row,
        col,
        status: rand < 0.45 ? "occupied" : rand < 0.52 ? "recommended" : "available",
        type: col === "A" || col === "F" ? "window" : col === "C" || col === "D" ? "aisle" : "middle",
        class: "economy",
        price: row <= 14 ? 8500 : 6200,
        legroom: row === 11 || row === 25,
      });
    });
  }

  return seats;
}

// ── Admin Metrics ───────────────────────────────────────
export const adminMetrics = {
  totalBookings: 248392,
  revenue: 18400000,
  avgTicketPrice: 28450,
  satisfaction: 98.2,
  occupancyRate: 87.4,
  cancellationRate: 3.2,
};

export function generateBookingTrend() {
  const data = [];
  const now = new Date();
  for (let i = 29; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      bookings: Math.floor(Math.random() * 3000 + 5000),
      revenue: Math.floor(Math.random() * 500000 + 400000),
    });
  }
  return data;
}

export function generateRouteRevenue() {
  return [
    { route: "DEL → DXB", revenue: 2400000, bookings: 12400 },
    { route: "BOM → LHR", revenue: 3100000, bookings: 8200 },
    { route: "DEL → SIN", revenue: 1800000, bookings: 9100 },
    { route: "DEL → JFK", revenue: 4200000, bookings: 5600 },
    { route: "BOM → BKK", revenue: 1200000, bookings: 11300 },
    { route: "DEL → CDG", revenue: 2800000, bookings: 7400 },
  ];
}

// ── Travel DNA Quiz ─────────────────────────────────────
export const travelDNAQuestions = [
  {
    question: "What's your ideal vacation vibe?",
    icon: "🌴",
    options: [
      { text: "Luxury resort with spa & fine dining", type: "luxury" },
      { text: "Backpacking through remote trails", type: "adventure" },
      { text: "Exploring museums and local culture", type: "culture" },
      { text: "Working from a beachside café", type: "nomad" },
    ],
  },
  {
    question: "How do you choose your destination?",
    icon: "🗺️",
    options: [
      { text: "Instagram-worthy locations", type: "luxury" },
      { text: "Off-the-beaten-path gems", type: "adventure" },
      { text: "Historical significance", type: "culture" },
      { text: "Best WiFi and coworking spaces", type: "nomad" },
    ],
  },
  {
    question: "What's your budget style?",
    icon: "💰",
    options: [
      { text: "Spare no expense for premium", type: "luxury" },
      { text: "Budget-friendly and resourceful", type: "budget" },
      { text: "Balanced — quality when it matters", type: "family" },
      { text: "Business class is tax-deductible", type: "business" },
    ],
  },
  {
    question: "Who do you travel with?",
    icon: "👥",
    options: [
      { text: "Solo — just me and the world", type: "adventure" },
      { text: "Partner — romantic getaways", type: "luxury" },
      { text: "Family — kids need to have fun too", type: "family" },
      { text: "Colleagues — mixing work and travel", type: "business" },
    ],
  },
  {
    question: "What's in your carry-on?",
    icon: "🎒",
    options: [
      { text: "Designer sunglasses and skincare", type: "luxury" },
      { text: "Trail mix, compass, and a journal", type: "adventure" },
      { text: "Laptop, chargers, and noise-canceling headphones", type: "nomad" },
      { text: "Snacks and activities for the kids", type: "family" },
    ],
  },
  {
    question: "How important is sustainability?",
    icon: "🌿",
    options: [
      { text: "I always offset my carbon", type: "culture" },
      { text: "I prefer eco-lodges and local transport", type: "adventure" },
      { text: "Convenience comes first, honestly", type: "business" },
      { text: "I try when it's not inconvenient", type: "budget" },
    ],
  },
];

export const travelDNAResults: Record<string, { title: string; emoji: string; description: string; traits: number[]; destinations: string[] }> = {
  luxury: {
    title: "Luxury Traveler",
    emoji: "👑",
    description: "You appreciate the finer things in life. First-class flights, 5-star hotels, and Michelin-starred dining are your travel essentials.",
    traits: [95, 40, 75, 60, 85, 70],
    destinations: ["Dubai", "Maldives", "Paris", "Singapore", "Tokyo"],
  },
  adventure: {
    title: "Adventure Explorer",
    emoji: "🏔️",
    description: "You seek the extraordinary. Remote trails, hidden waterfalls, and local experiences that most travelers never discover.",
    traits: [30, 95, 60, 90, 45, 85],
    destinations: ["Bali", "Tokyo", "Istanbul", "Bangkok", "Sydney"],
  },
  nomad: {
    title: "Digital Nomad",
    emoji: "💻",
    description: "The world is your office. You blend work and travel seamlessly, always seeking the next city with great WiFi and inspiring vibes.",
    traits: [50, 70, 80, 85, 60, 75],
    destinations: ["Bali", "Bangkok", "London", "Singapore", "Istanbul"],
  },
  family: {
    title: "Family Planner",
    emoji: "👨‍👩‍👧‍👦",
    description: "Travel is about creating memories together. You plan meticulously to ensure everyone — from toddlers to grandparents — has a blast.",
    traits: [60, 50, 90, 55, 70, 65],
    destinations: ["Singapore", "Dubai", "Sydney", "London", "Tokyo"],
  },
  budget: {
    title: "Budget Optimizer",
    emoji: "🎯",
    description: "You prove that amazing travel doesn't require a fortune. You find the best deals, hidden gems, and local secrets.",
    traits: [35, 80, 70, 75, 95, 60],
    destinations: ["Bangkok", "Bali", "Istanbul", "Rome", "Bangkok"],
  },
  business: {
    title: "Business Traveler",
    emoji: "💼",
    description: "Efficiency is your mantra. Airport lounges, priority boarding, and seamless connections — you travel like a pro.",
    traits: [80, 35, 65, 50, 70, 90],
    destinations: ["London", "New York", "Singapore", "Dubai", "Tokyo"],
  },
  culture: {
    title: "Culture Enthusiast",
    emoji: "🎭",
    description: "You travel to understand the world. Every trip is a chance to learn, taste, and immerse yourself in diverse traditions.",
    traits: [55, 75, 95, 80, 60, 70],
    destinations: ["Paris", "Rome", "Istanbul", "Tokyo", "London"],
  },
};

// ── Sky AI Mock Responses ───────────────────────────────
export const skyAIMockResponses = [
  {
    trigger: "dubai",
    response: {
      type: "trip_plan",
      title: "5-Day Dubai Luxury Experience",
      budget: "₹58,000",
      days: [
        { day: 1, title: "Arrival & Downtown", activities: ["Check-in at 4-star hotel near Dubai Marina", "Burj Khalifa observation deck at sunset", "Dinner at Al Baik (budget-friendly)"], cost: "₹12,000" },
        { day: 2, title: "Desert & Culture", activities: ["Morning desert safari with dune bashing", "Traditional Arabic lunch in the desert", "Evening at Dubai Mall & Fountain Show"], cost: "₹8,500" },
        { day: 3, title: "Beach & Attractions", activities: ["JBR Beach morning", "Aquaventure Waterpark", "Dinner cruise on Dubai Creek"], cost: "₹11,000" },
        { day: 4, title: "Old Dubai & Shopping", activities: ["Gold Souk & Spice Souk exploration", "Abra ride across Dubai Creek", "Mall of the Emirates shopping"], cost: "₹6,500" },
        { day: 5, title: "Departure", activities: ["Abu Dhabi day trip (Sheikh Zayed Mosque)", "Last-minute shopping at Dubai Duty Free", "Departure"], cost: "₹5,000" },
      ],
      flight: "₹15,000 round-trip (IndiGo, DEL→DXB)",
      weather: "35°C, Sunny, Low humidity",
      visa: "UAE e-Visa: ₹4,500 (30-day tourist)",
    },
  },
  {
    trigger: "bali",
    response: {
      type: "trip_plan",
      title: "7-Day Bali Paradise Escape",
      budget: "₹45,000",
      days: [
        { day: 1, title: "Arrival in Seminyak", activities: ["Check-in at villa", "Sunset at Tanah Lot Temple", "Dinner at La Plancha beach bar"], cost: "₹5,000" },
        { day: 2, title: "Ubud Culture", activities: ["Tegallalang Rice Terraces", "Sacred Monkey Forest", "Traditional Balinese cooking class"], cost: "₹4,500" },
        { day: 3, title: "Adventure Day", activities: ["White water rafting on Ayung River", "Tirta Empul water temple", "Balinese spa treatment"], cost: "₹6,000" },
        { day: 4, title: "Nusa Penida", activities: ["Day trip to Nusa Penida", "Kelingking Beach viewpoint", "Snorkeling with manta rays"], cost: "₹5,500" },
        { day: 5, title: "East Bali", activities: ["Mount Batur sunrise trek", "Lempuyang Temple gates", "Local warung lunch"], cost: "₹4,000" },
        { day: 6, title: "Beach Day", activities: ["Uluwatu cliff & temple", "Beach club afternoon", "Kecak fire dance at sunset"], cost: "₹5,000" },
        { day: 7, title: "Departure", activities: ["Last shopping in Seminyak", "Airport transfer"], cost: "₹2,000" },
      ],
      flight: "₹18,000 round-trip (Air Asia, DEL→DPS via KUL)",
      weather: "28°C, Tropical, Possible showers",
      visa: "Free visa on arrival (30 days)",
    },
  },
];

// ── Flight Route Arcs for Globe ─────────────────────────
export const flightRoutes = [
  { from: airports[0], to: airports[2] },   // DEL → DXB
  { from: airports[0], to: airports[3] },   // DEL → LHR
  { from: airports[0], to: airports[5] },   // DEL → SIN
  { from: airports[1], to: airports[4] },   // BOM → JFK
  { from: airports[2], to: airports[3] },   // DXB → LHR
  { from: airports[3], to: airports[4] },   // LHR → JFK
  { from: airports[5], to: airports[8] },   // SIN → SYD
  { from: airports[6], to: airports[11] },  // NRT → LAX
  { from: airports[7], to: airports[4] },   // CDG → JFK
  { from: airports[9], to: airports[5] },   // BKK → SIN
  { from: airports[10], to: airports[13] }, // IST → FRA
  { from: airports[14], to: airports[2] },  // BLR → DXB
];
