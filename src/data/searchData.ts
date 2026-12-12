import { mockTrips } from "@/data/trips";

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  category: "destination" | "service" | "page" | "package";
  href: string;
  keywords: string[];
  price?: number;
  duration?: string;
}

const packageResults: SearchResult[] = mockTrips
  .filter((t) => t.slug !== "bali-adventure-1")
  .map((trip) => ({
    id: `pkg-${trip.slug}`,
    title: trip.title,
    description: `${trip.locationLabel} • ${trip.duration} • Starting at ₹${trip.price.toLocaleString()}/${trip.unit}`,
    category: "package" as const,
    href: `/product/${trip.slug}`,
    keywords: [
      trip.title.toLowerCase(),
      trip.locationLabel.toLowerCase(),
      trip.location.toLowerCase(),
      (trip.category || "").toLowerCase(),
      (trip.region || "").toLowerCase(),
    ].filter(Boolean),
    price: trip.price,
    duration: trip.duration,
  }));

export const searchDatabase: SearchResult[] = [
  ...packageResults,
  {
    id: "packages",
    title: "All Tour Packages",
    description: "Browse and compare domestic & international holiday packages",
    category: "page",
    href: "/packages",
    keywords: ["packages", "tours", "holidays", "deals", "compare"],
  },
  {
    id: "domestic",
    title: "Domestic India Tours",
    description: "Explore Kashmir, Kerala, Goa, Ladakh, Rajasthan and all Indian states & UTs",
    category: "destination",
    href: "/domestic",
    keywords: ["domestic", "india", "kashmir", "goa", "kerala", "ladakh", "rajasthan"],
  },
  {
    id: "international",
    title: "International Tours",
    description: "Explore Bali, Dubai, Maldives, Singapore, Thailand, Vietnam & Europe",
    category: "destination",
    href: "/international",
    keywords: ["international", "abroad", "overseas", "world", "europe", "asia"],
  },
  {
    id: "vacations",
    title: "Seasonal Vacations",
    description: "Summer getaways, winter snow retreats, and curated travel styles",
    category: "page",
    href: "/vacations",
    keywords: ["vacation", "summer", "winter", "getaway", "honeymoon", "family"],
  },
  {
    id: "flights",
    title: "Flight Booking & Fare Deals",
    description: "Search domestic and international flights with 24/7 booking support",
    category: "service",
    href: "/flight",
    keywords: ["flights", "airlines", "tickets", "airfare", "indigo", "emirates"],
  },
  {
    id: "hotels",
    title: "Hotels & Resorts",
    description: "Compare luxury resorts, boutique stays, and heritage hotels worldwide",
    category: "service",
    href: "/hotels",
    keywords: ["hotels", "accommodation", "resorts", "stay", "rooms", "atlantis"],
  },
  {
    id: "visa",
    title: "Visa Consultancy Services",
    description: "Check visa processing timelines, fees, documents & request assistance",
    category: "service",
    href: "/visa",
    keywords: ["visa", "consultancy", "passport", "tourist visa", "business visa", "schengen"],
  },
  {
    id: "services",
    title: "All Travel Services",
    description: "End-to-end travel planning: tours, flights, hotels, and visas",
    category: "page",
    href: "/services",
    keywords: ["services", "offerings", "support", "travel agent"],
  },
  {
    id: "booking",
    title: "Your Trip Cart & Booking",
    description: "Review selected packages and finalize your travel reservation",
    category: "page",
    href: "/booking",
    keywords: ["booking", "cart", "checkout", "reservations"],
  },
  {
    id: "about",
    title: "About Njoy Holidayz",
    description: "Meet our founder and discover our mission in curated travel",
    category: "page",
    href: "/about",
    keywords: ["about", "company", "founder", "mission", "ranchi"],
  },
  {
    id: "contact",
    title: "Contact & Travel Desk",
    description: "Get custom quotes, call +91 9334222448, or chat on WhatsApp",
    category: "page",
    href: "/contact",
    keywords: ["contact", "support", "help", "call", "whatsapp", "quote"],
  },
];

export function searchContent(query: string): SearchResult[] {
  if (!query.trim()) return [];

  const lowerQuery = query.toLowerCase().trim();
  const terms = lowerQuery.split(/\s+/).filter(Boolean);

  return searchDatabase
    .map((item) => {
      let score = 0;

      if (item.title.toLowerCase().includes(lowerQuery)) score += 12;
      if (item.description.toLowerCase().includes(lowerQuery)) score += 6;
      if (item.keywords.some((kw) => kw.includes(lowerQuery))) score += 9;

      for (const term of terms) {
        if (item.title.toLowerCase().includes(term)) score += 4;
        if (item.keywords.some((kw) => kw.includes(term))) score += 3;
      }

      return { ...item, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ score: _score, ...item }) => item);
}
