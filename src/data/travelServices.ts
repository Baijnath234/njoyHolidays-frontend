import type { StaticImageData } from "@/components/common/AppImage";
import RoyalOrchid from "../../public/asset/images/RoyalOrchid.jpg";
import Atlantis from "../../public/asset/images/Atlantis (1).jpg";
import HanoiPearl from "../../public/asset/images/Atlantis (2).jpg";
import Berjaya1 from "../../public/asset/images/BerjayaLangkawi (1).jpg";
import luxury1 from "../../public/asset/images/luxury1.jpg";
import luxury2 from "../../public/asset/images/luxury2.jpg";
import luxury3 from "../../public/asset/images/luxury3.jpg";
import luxury4 from "../../public/asset/images/luxury4.jpg";

export interface HotelListing {
  id: string;
  name: string;
  city: string;
  country: string;
  region: "Domestic" | "International";
  rating: number;
  stars: number;
  pricePerNight: number;
  image: string | StaticImageData;
  amenities: string[];
  tag?: string;
}

export const curatedHotels: HotelListing[] = [
  {
    id: "atlantis-dubai",
    name: "Atlantis, The Palm",
    city: "Dubai",
    country: "UAE",
    region: "International",
    rating: 4.9,
    stars: 5,
    pricePerNight: 28500,
    image: Atlantis,
    amenities: ["Private Beach", "Aquaventure Access", "Breakfast Included", "Spa"],
    tag: "Luxury Icon",
  },
  {
    id: "royal-orchid-mysore",
    name: "Royal Orchid Metropole",
    city: "Mysore",
    country: "India",
    region: "Domestic",
    rating: 4.6,
    stars: 4,
    pricePerNight: 6800,
    image: RoyalOrchid,
    amenities: ["Heritage Wing", "Pool", "Free Wi-Fi", "Breakfast Included"],
    tag: "Heritage Stay",
  },
  {
    id: "berjaya-langkawi",
    name: "Berjaya Langkawi Resort",
    city: "Langkawi",
    country: "Malaysia",
    region: "International",
    rating: 4.7,
    stars: 5,
    pricePerNight: 14200,
    image: Berjaya1,
    amenities: ["Overwater Chalets", "Rainforest Views", "Pool", "Spa"],
    tag: "Island Resort",
  },
  {
    id: "hanoi-pearl",
    name: "Hanoi Pearl Boutique Hotel",
    city: "Hanoi",
    country: "Vietnam",
    region: "International",
    rating: 4.5,
    stars: 4,
    pricePerNight: 7400,
    image: HanoiPearl,
    amenities: ["Old Quarter", "Rooftop Bar", "Airport Shuttle", "Breakfast"],
    tag: "City Center",
  },
  {
    id: "taj-goa-cove",
    name: "Sunset Lagoon Resort & Spa",
    city: "Goa",
    country: "India",
    region: "Domestic",
    rating: 4.8,
    stars: 5,
    pricePerNight: 11500,
    image: luxury1,
    amenities: ["Beachfront", "Infinity Pool", "Breakfast Included", "Kids Club"],
    tag: "Beachfront",
  },
  {
    id: "udaipur-palace-retreat",
    name: "Lakeview Heritage Haveli",
    city: "Udaipur",
    country: "India",
    region: "Domestic",
    rating: 4.8,
    stars: 5,
    pricePerNight: 13800,
    image: luxury2,
    amenities: ["Lake Pichola View", "Rooftop Dining", "Cultural Evening", "Spa"],
    tag: "Romantic",
  },
  {
    id: "bali-ubud-sanctuary",
    name: "Ubud Canopy Villa Retreat",
    city: "Bali",
    country: "Indonesia",
    region: "International",
    rating: 4.9,
    stars: 5,
    pricePerNight: 16200,
    image: luxury3,
    amenities: ["Private Plunge Pool", "Floating Breakfast", "Jungle View", "Yoga"],
    tag: "Honeymoon",
  },
  {
    id: "kashmir-pine-chalet",
    name: "Gulmarg Alpine Lodge",
    city: "Gulmarg",
    country: "India",
    region: "Domestic",
    rating: 4.7,
    stars: 4,
    pricePerNight: 9400,
    image: luxury4,
    amenities: ["Heated Rooms", "Mountain View", "Breakfast & Dinner", "Bonfire"],
    tag: "Mountain Retreat",
  },
];

export interface SampleFlight {
  id: string;
  airline: string;
  code: string;
  from: string;
  fromCode: string;
  to: string;
  toCode: string;
  departure: string;
  arrival: string;
  duration: string;
  stops: string;
  cabin: string;
  price: number;
  type: "Domestic" | "International";
}

export const sampleFlights: SampleFlight[] = [
  {
    id: "fl-1",
    airline: "IndiGo",
    code: "6E-2142",
    from: "New Delhi",
    fromCode: "DEL",
    to: "Goa",
    toCode: "GOI",
    departure: "07:15",
    arrival: "09:50",
    duration: "2h 35m",
    stops: "Non-stop",
    cabin: "Economy",
    price: 5490,
    type: "Domestic",
  },
  {
    id: "fl-2",
    airline: "Air India",
    code: "AI-887",
    from: "Mumbai",
    fromCode: "BOM",
    to: "Dubai",
    toCode: "DXB",
    departure: "10:30",
    arrival: "12:25",
    duration: "3h 25m",
    stops: "Non-stop",
    cabin: "Economy",
    price: 16800,
    type: "International",
  },
  {
    id: "fl-3",
    airline: "Emirates",
    code: "EK-511",
    from: "New Delhi",
    fromCode: "DEL",
    to: "Dubai",
    toCode: "DXB",
    departure: "04:15",
    arrival: "06:35",
    duration: "3h 50m",
    stops: "Non-stop",
    cabin: "Economy",
    price: 21400,
    type: "International",
  },
  {
    id: "fl-4",
    airline: "Singapore Airlines",
    code: "SQ-423",
    from: "Mumbai",
    fromCode: "BOM",
    to: "Singapore",
    toCode: "SIN",
    departure: "23:45",
    arrival: "07:50",
    duration: "5h 35m",
    stops: "Non-stop",
    cabin: "Economy",
    price: 24900,
    type: "International",
  },
  {
    id: "fl-5",
    airline: "Vistara / Air India",
    code: "UK-611",
    from: "New Delhi",
    fromCode: "DEL",
    to: "Srinagar",
    toCode: "SXR",
    departure: "11:20",
    arrival: "12:55",
    duration: "1h 35m",
    stops: "Non-stop",
    cabin: "Economy",
    price: 6150,
    type: "Domestic",
  },
  {
    id: "fl-6",
    airline: "Thai Airways",
    code: "TG-316",
    from: "Kolkata",
    fromCode: "CCU",
    to: "Bangkok",
    toCode: "BKK",
    departure: "02:05",
    arrival: "06:15",
    duration: "2h 40m",
    stops: "Non-stop",
    cabin: "Economy",
    price: 14990,
    type: "International",
  },
];

export interface VisaCountryGuide {
  country: string;
  visaType: string;
  processingTime: string;
  validity: string;
  fee: string;
  mode: "E-Visa" | "Sticker Visa" | "Visa on Arrival";
  documents: string[];
}

export const visaGuides: VisaCountryGuide[] = [
  {
    country: "Dubai (UAE)",
    visaType: "30 Days Tourist E-Visa",
    processingTime: "2–4 Working Days",
    validity: "60 Days",
    fee: "₹6,800",
    mode: "E-Visa",
    documents: ["Passport scan (6+ months validity)", "White-background photo", "Confirmed return ticket"],
  },
  {
    country: "Singapore",
    visaType: "Tourist E-Visa",
    processingTime: "3–5 Working Days",
    validity: "Up to 2 Years",
    fee: "₹2,950",
    mode: "E-Visa",
    documents: ["Original Passport", "Form 14A", "Bank statement & flight/hotel itinerary"],
  },
  {
    country: "Vietnam",
    visaType: "30 Days Single Entry E-Visa",
    processingTime: "3–4 Working Days",
    validity: "30 Days",
    fee: "₹2,600",
    mode: "E-Visa",
    documents: ["Passport front page scan", "Digital passport photo", "Port of entry details"],
  },
  {
    country: "Schengen (Europe)",
    visaType: "Short-Stay Tourist Visa",
    processingTime: "10–15 Working Days",
    validity: "As per itinerary",
    fee: "₹9,500 + VFS",
    mode: "Sticker Visa",
    documents: ["Valid Passport", "6 months bank statement & ITR", "Travel insurance (€30k cover)", "Cover letter & hotel vouchers"],
  },
  {
    country: "Bali (Indonesia)",
    visaType: "Visa on Arrival / E-VOA",
    processingTime: "Instant / 24 Hours",
    validity: "30 Days",
    fee: "₹2,850",
    mode: "Visa on Arrival",
    documents: ["Passport with 6 months validity", "Return flight ticket", "Hotel booking"],
  },
  {
    country: "Thailand",
    visaType: "Tourist / Digital Arrival",
    processingTime: "Instant / 2–3 Days",
    validity: "Up to 60 Days",
    fee: "Assistance Included",
    mode: "E-Visa",
    documents: ["Passport (6+ months validity)", "Return flight & hotel confirmation", "TDAC digital arrival card"],
  },
];
