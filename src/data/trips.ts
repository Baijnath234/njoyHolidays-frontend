import { StaticImageData } from "@/components/common/AppImage";
import baliImage from "../../public/asset/images/Bali Adveture.jpg";
import dubaiImage from "../../public/asset/images/Dubai3.jpg";
import maldivesImage from "../../public/asset/images/Maldives.jpg";
import singaporeImage from "../../public/asset/images/Singapore.jpg";
import thailandImage from "../../public/asset/images/Thailand.jpg";
import vietnamImage from "../../public/asset/images/Vietnam.jpg";
import parisImage from "../../public/asset/images/Paris.jpg";
import goaImage from "../../public/asset/images/Goa.jpg";
import kashmirImage from "../../public/asset/images/JammuKashmir.jpg";
import keralaImage from "../../public/asset/images/Kerala.jpg";
import ladakhImage from "../../public/asset/images/Ladakh.jpg";
import rajasthanImage from "../../public/asset/images/Rajasthan.jpg";

export type ItineraryDay = {
  day: number;
  title: string;
  description: string;
  hotelName?: string;
  roomType?: string;
  mealPlan?: string;
  transport?: string;
  flightInfo?: string;
};

export type TripCategory =
  | "Honeymoon"
  | "Adventure"
  | "Family"
  | "Luxury"
  | "Beach"
  | "Cultural";

export type TripRegion = "Domestic" | "International";

export type Trip = {
  id?: string;
  _id?: string;
  slug: string;
  title: string;
  image: string | StaticImageData;
  locationLabel: string;
  duration: string;
  days?: number;
  nights?: number;
  location: string;
  region?: TripRegion;
  category?: TripCategory;
  rating?: number;
  reviewsCount?: number;
  hotelStars?: number;
  mealsIncluded?: string;
  flightsIncluded?: boolean;
  transfersIncluded?: boolean;
  noOfPersons?: string;
  badge?: string;
  originalPrice?: number;
  price: number;
  unit: string;
  buttonLabel: string;
  shortDescription?: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: ItineraryDay[];
  dayNight?: any[];
};

export const mockTrips: Trip[] = [
  {
    slug: "bali-adventure-2",
    title: "Bali Tropical & Temple Escape",
    image: baliImage,
    locationLabel: "Bali, Indonesia",
    duration: "7 Nights / 8 Days",
    days: 8,
    nights: 7,
    location: "Indonesia",
    region: "International",
    category: "Adventure",
    rating: 4.9,
    reviewsCount: 148,
    hotelStars: 4,
    mealsIncluded: "Daily Breakfast",
    flightsIncluded: false,
    transfersIncluded: true,
    badge: "Bestseller",
    originalPrice: 54999,
    price: 45999,
    unit: "person",
    buttonLabel: "View Package",
    shortDescription:
      "Experience Bali's emerald rice terraces, iconic cliffside temples, Nusa Dua water sports, and rejuvenating island spas.",
    highlights: [
      "Ubud Monkey Forest & Tegallalang Rice Terrace guided tour",
      "Tanah Lot Temple sunset experience",
      "Private beachfront stay in Nusa Dua",
      "Water sports adventure (Jet Ski, Banana Ride, Parasailing)",
      "Balinese wellness spa session included",
    ],
    inclusions: [
      "Airport pickup and drop-off by private AC vehicle",
      "7 nights in 4-star boutique resorts (Ubud & Kuta)",
      "Daily buffet breakfast",
      "All sightseeing transfers with English-speaking guide",
      "Entry tickets for scheduled temple & cultural tours",
    ],
    exclusions: [
      "International return airfare",
      "Indonesia Visa on Arrival fee",
      "Travel insurance & personal expenses",
      "Meals not specified in the itinerary",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Bali & Seminyak Leisure",
        description:
          "Arrival at Ngurah Rai International Airport, meet our representative, transfer to your resort, check-in and unwind.",
      },
      {
        day: 2,
        title: "Ubud Culture & Rice Terraces",
        description:
          "Visit Ubud Sacred Monkey Forest, Tegallalang Rice Terraces, Tegenungan Waterfall, and local artisan markets.",
      },
      {
        day: 3,
        title: "Nusa Dua Water Sports Adventure",
        description:
          "Action-packed morning with Jet Ski, Banana Boat, and Parasailing at Tanjung Benoa, followed by Uluwatu Cliff.",
      },
      {
        day: 4,
        title: "Tanah Lot Sunset Temple Tour",
        description:
          "Explore Taman Ayun Royal Temple and witness an unforgettable sunset over the ocean at Tanah Lot Temple.",
      },
      {
        day: 5,
        title: "Nusa Penida Island Day Trip",
        description:
          "Speedboat excursion to Kelingking Cliff, Broken Beach, and Crystal Bay for snorkeling and coastal views.",
      },
      {
        day: 6,
        title: "Kintamani Volcano & Coffee Plantation",
        description:
          "Panoramic views of Mount Batur, traditional Luwak coffee tasting, and Tirta Empul holy water temple.",
      },
      {
        day: 7,
        title: "Balinese Spa & Shopping",
        description:
          "Enjoy a complimentary 60-minute Balinese massage and evening shopping in Seminyak Square.",
      },
      {
        day: 8,
        title: "Departure",
        description:
          "Breakfast at hotel, check-out, and private transfer to Denpasar Airport for your flight home.",
      },
    ],
  },
  {
    slug: "dubai-luxury-escape",
    title: "Dubai Skyline & Desert Luxury",
    image: dubaiImage,
    locationLabel: "Dubai, UAE",
    duration: "5 Nights / 6 Days",
    days: 6,
    nights: 5,
    location: "UAE",
    region: "International",
    category: "Luxury",
    rating: 4.8,
    reviewsCount: 212,
    hotelStars: 5,
    mealsIncluded: "Breakfast & 2 Dinners",
    flightsIncluded: false,
    transfersIncluded: true,
    badge: "Top Rated",
    originalPrice: 48999,
    price: 41999,
    unit: "person",
    buttonLabel: "View Package",
    shortDescription:
      "Soar to the 124th floor of Burj Khalifa, cruise Dubai Marina, and enjoy a golden dune safari with BBQ dinner.",
    highlights: [
      "Burj Khalifa At The Top (124th & 125th floor) tickets",
      "Premium Desert Safari with dune bashing & BBQ dinner",
      "Dubai Marina Dhow Cruise with live entertainment",
      "Museum of the Future & Dubai Frame photo stops",
    ],
    inclusions: [
      "5 nights at a central 4/5-star Downtown or Marina hotel",
      "Daily breakfast + Dhow Cruise & Desert Safari dinners",
      "Dubai Tourist Visa & Tourism Dirham fees",
      "Return airport transfers & guided half-day city tour",
    ],
    exclusions: [
      "Return airfare",
      "Optional Atlantis Aquaventure or Sky Views tickets",
      "Personal shopping and tips",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Dubai Marina Cruise",
        description:
          "Airport pickup, hotel check-in, and an evening 5-star Dhow Cruise with buffet dinner along illuminated Dubai Marina.",
      },
      {
        day: 2,
        title: "Dubai City Tour & Burj Khalifa",
        description:
          "Visit Jumeirah Mosque, Palm Jumeirah, and Burj Al Arab photo stop before ascending Burj Khalifa & watching Dubai Fountain.",
      },
      {
        day: 3,
        title: "Golden Desert Safari",
        description:
          "Morning leisure at Dubai Mall; afternoon 4x4 Land Cruiser dune bashing, camel ride, Tanoura show, and BBQ dinner.",
      },
      {
        day: 4,
        title: "Abu Dhabi Grand Mosque Excursion",
        description:
          "Day trip to Sheikh Zayed Grand Mosque, Emirates Palace drive-by, and Yas Island.",
      },
      {
        day: 5,
        title: "Global Village & Miracle Garden",
        description:
          "Stroll vibrant floral displays and experience multicultural pavilions, dining, and shows at Global Village.",
      },
      {
        day: 6,
        title: "Departure",
        description:
          "Check out after breakfast and transfer to Dubai International Airport.",
      },
    ],
  },
  {
    slug: "maldives-water-villa",
    title: "Maldives Overwater Honeymoon",
    image: maldivesImage,
    locationLabel: "Malé Atoll, Maldives",
    duration: "4 Nights / 5 Days",
    days: 5,
    nights: 4,
    location: "Maldives",
    region: "International",
    category: "Honeymoon",
    rating: 5.0,
    reviewsCount: 94,
    hotelStars: 5,
    mealsIncluded: "All-Inclusive Meals",
    flightsIncluded: false,
    transfersIncluded: true,
    badge: "Honeymoon Pick",
    originalPrice: 129999,
    price: 109999,
    unit: "couple",
    buttonLabel: "View Package",
    shortDescription:
      "Wake up above turquoise lagoons in a private water villa with speedboat transfers, snorkeling, and sunset dining.",
    highlights: [
      "2 nights Beach Villa + 2 nights Overwater Lagoon Villa",
      "Return speedboat / seaplane resort transfers",
      "Complimentary floating breakfast & candlelight dinner",
      "Guided coral reef snorkeling & sunset dolphin cruise",
    ],
    inclusions: [
      "All-inclusive meals (breakfast, lunch, dinner & select drinks)",
      "Return airport speedboat transfers from Velana Airport",
      "Green Tax & resort service charges",
      "Non-motorized water sports (kayaking & paddleboarding)",
    ],
    exclusions: [
      "International flights",
      "Scuba diving certification courses",
      "Spa treatments & personal expenses",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Lagoon Welcome",
        description:
          "Speedboat transfer from Malé Airport to your island resort. Check in to your Beach Villa and enjoy sunset cocktails.",
      },
      {
        day: 2,
        title: "Coral Reef Snorkeling",
        description:
          "Morning guided house-reef snorkeling session with marine life, followed by afternoon beach relaxation.",
      },
      {
        day: 3,
        title: "Upgrade to Overwater Villa",
        description:
          "Transition to your private Overwater Villa with direct lagoon access and romantic beachfront dinner under the stars.",
      },
      {
        day: 4,
        title: "Floating Breakfast & Dolphin Cruise",
        description:
          "Start with a signature floating breakfast and join an evening sunset dolphin-spotting cruise.",
      },
      {
        day: 5,
        title: "Departure",
        description:
          "Leisurely morning before your speedboat transfer back to Malé Airport.",
      },
    ],
  },
  {
    slug: "thailand-island-hopper",
    title: "Phuket, Krabi & Bangkok Explorer",
    image: thailandImage,
    locationLabel: "Phuket & Bangkok, Thailand",
    duration: "6 Nights / 7 Days",
    days: 7,
    nights: 6,
    location: "Thailand",
    region: "International",
    category: "Beach",
    rating: 4.7,
    reviewsCount: 176,
    hotelStars: 4,
    mealsIncluded: "Breakfast & Island Lunches",
    flightsIncluded: false,
    transfersIncluded: true,
    badge: "Value Deal",
    originalPrice: 39999,
    price: 32999,
    unit: "person",
    buttonLabel: "View Package",
    shortDescription:
      "Island-hop through Phi Phi and Krabi's limestone coves before experiencing Bangkok's golden temples and street markets.",
    highlights: [
      "Phi Phi Islands & Maya Bay speedboat tour with lunch",
      "Krabi 4-Island longtail boat excursion",
      "Bangkok Golden Buddha & Reclining Buddha temple tour",
      "Chao Phraya dinner cruise experience",
    ],
    inclusions: [
      "6 nights in 4-star hotels (Krabi, Phuket & Bangkok)",
      "Daily breakfast + 2 island buffet lunches",
      "All inter-city & airport transfers",
      "Sightseeing tours with local English-speaking guide",
    ],
    exclusions: [
      "International & domestic Thailand flight segments",
      "National Park entry fee (400 THB payable locally)",
      "Personal expenses & travel insurance",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive in Phuket & Patong Evening",
        description:
          "Transfer from Phuket Airport to your beachfront resort and spend the evening exploring local night markets.",
      },
      {
        day: 2,
        title: "Phi Phi Islands Speedboat Tour",
        description:
          "Visit Maya Bay, Pileh Lagoon, Viking Cave, and Monkey Beach with snorkeling and seaside buffet lunch.",
      },
      {
        day: 3,
        title: "Phuket City & Transfer to Krabi",
        description:
          "Stop at Big Buddha and Karon Viewpoint before taking a scenic coastal transfer to Ao Nang, Krabi.",
      },
      {
        day: 4,
        title: "Krabi 4-Island Hopping",
        description:
          "Sail to Phra Nang Cave Beach, Chicken Island, Tup Island, and Poda Island.",
      },
      {
        day: 5,
        title: "Bangkok Arrival & Dinner Cruise",
        description:
          "Fly to Bangkok, check in, and enjoy an illuminated Chao Phraya River dinner cruise.",
      },
      {
        day: 6,
        title: "Bangkok Temples & Shopping",
        description:
          "Guided tour of Wat Traimit and Wat Pho, plus free time at Siam Paragon & Platinum Mall.",
      },
      {
        day: 7,
        title: "Departure",
        description:
          "Airport drop-off after breakfast.",
      },
    ],
  },
  {
    slug: "singapore-family-fun",
    title: "Singapore Family & Sentosa Delight",
    image: singaporeImage,
    locationLabel: "Singapore",
    duration: "4 Nights / 5 Days",
    days: 5,
    nights: 4,
    location: "Singapore",
    region: "International",
    category: "Family",
    rating: 4.8,
    reviewsCount: 132,
    hotelStars: 4,
    mealsIncluded: "Daily Breakfast",
    flightsIncluded: false,
    transfersIncluded: true,
    badge: "Family Favorite",
    originalPrice: 58999,
    price: 49999,
    unit: "person",
    buttonLabel: "View Package",
    shortDescription:
      "Thrilling theme parks at Universal Studios, Gardens by the Bay light shows, Night Safari, and Marina Bay skyline views.",
    highlights: [
      "Universal Studios Singapore full-day pass",
      "Gardens by the Bay (Cloud Forest & Flower Dome)",
      "Sentosa Island cable car, S.E.A. Aquarium & Wings of Time",
      "Singapore Night Safari tram experience",
    ],
    inclusions: [
      "4 nights in 4-star Orchard or Marina area hotel",
      "Daily breakfast",
      "Singapore Tourist Visa assistance",
      "All attraction tickets & shared/private transfers",
    ],
    exclusions: [
      "International airfare",
      "Lunches, dinners & personal shopping",
      "Travel insurance",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Night Safari",
        description:
          "Airport pickup, hotel check-in, and an evening safari tram ride through nocturnal wildlife habitats.",
      },
      {
        day: 2,
        title: "City Tour & Gardens by the Bay",
        description:
          "Merlion Park, Chinatown, Little India, plus Cloud Forest, Flower Dome, and Supertree light show.",
      },
      {
        day: 3,
        title: "Universal Studios Singapore",
        description:
          "Full-day theme park adventure across seven movie-themed zones on Sentosa Island.",
      },
      {
        day: 4,
        title: "Sentosa Island & SkyHelix",
        description:
          "One-way Cable Car ride, Madame Tussauds or S.E.A. Aquarium, and the Wings of Time sunset laser show.",
      },
      {
        day: 5,
        title: "Jewel Changi & Departure",
        description:
          "Transfer to Changi Airport early to marvel at the Rain Vortex waterfall before departure.",
      },
    ],
  },
  {
    slug: "vietnam-heritage-cruise",
    title: "Vietnam Heritage & Ha Long Cruise",
    image: vietnamImage,
    locationLabel: "Hanoi, Ha Long & Da Nang",
    duration: "6 Nights / 7 Days",
    days: 7,
    nights: 6,
    location: "Vietnam",
    region: "International",
    category: "Cultural",
    rating: 4.8,
    reviewsCount: 89,
    hotelStars: 4,
    mealsIncluded: "Breakfast & Cruise Meals",
    flightsIncluded: false,
    transfersIncluded: true,
    badge: "Trending",
    originalPrice: 52999,
    price: 44999,
    unit: "person",
    buttonLabel: "View Package",
    shortDescription:
      "Sail emerald limestone bays aboard a luxury Ha Long junk boat, walk the Golden Bridge at Ba Na Hills, and explore Hoi An.",
    highlights: [
      "Overnight luxury cruise in Ha Long Bay",
      "Ba Na Hills cable car & Golden Hands Bridge",
      "Lantern-lit evening walk in Hoi An Ancient Town",
      "Hanoi Old Quarter & cyclo heritage tour",
    ],
    inclusions: [
      "5 nights in 4-star boutique hotels + 1 night luxury cruise cabin",
      "Daily breakfast + lunch & dinner onboard Ha Long cruise",
      "English-speaking local guides & AC transfers",
      "All entrance & cable car tickets",
    ],
    exclusions: [
      "International & domestic Vietnam flights",
      "Vietnam E-Visa fee",
      "Personal expenses & gratuities",
    ],
    itinerary: [
      {
        day: 1,
        title: "Hanoi Arrival & Old Quarter",
        description:
          "Arrival in Hanoi, hotel check-in, Hoan Kiem Lake stroll, and street-food coffee tasting.",
      },
      {
        day: 2,
        title: "Ha Long Bay Overnight Cruise",
        description:
          "Board your cruise ship, kayak among limestone karsts, visit Sung Sot Cave, and dine under the stars.",
      },
      {
        day: 3,
        title: "Ha Long Sunrise & Fly to Da Nang",
        description:
          "Tai Chi on deck, brunch cruise back to harbor, and evening flight to Da Nang.",
      },
      {
        day: 4,
        title: "Ba Na Hills & Golden Bridge",
        description:
          "Ride the record-breaking cable car to the iconic Golden Bridge and French Village.",
      },
      {
        day: 5,
        title: "Coconut Village & Hoi An",
        description:
          "Basket boat ride in Cam Thanh village and twilight lantern release in Hoi An Ancient Town.",
      },
      {
        day: 6,
        title: "Marble Mountains & My Khe Beach",
        description:
          "Explore Marble Mountains caves and enjoy relaxing seaside cafes in Da Nang.",
      },
      {
        day: 7,
        title: "Departure",
        description:
          "Private transfer to Da Nang International Airport.",
      },
    ],
  },
  {
    slug: "paris-swiss-romance",
    title: "Paris & Swiss Alps Romance",
    image: parisImage,
    locationLabel: "Paris & Interlaken, Europe",
    duration: "7 Nights / 8 Days",
    days: 8,
    nights: 7,
    location: "France & Switzerland",
    region: "International",
    category: "Luxury",
    rating: 4.9,
    reviewsCount: 64,
    hotelStars: 4,
    mealsIncluded: "Daily Breakfast",
    flightsIncluded: false,
    transfersIncluded: true,
    badge: "Signature Europe",
    originalPrice: 145000,
    price: 124999,
    unit: "person",
    buttonLabel: "View Package",
    shortDescription:
      "Eiffel Tower summit views, Seine River cruise, high-speed TGV rail to Switzerland, and snowy Mt. Titlis / Jungfraujoch peaks.",
    highlights: [
      "Eiffel Tower 2nd Level & Seine River Cruise",
      "Disneyland Paris or Louvre Museum day option",
      "Scenic TGV & Swiss Travel Pass rail experience",
      "Mt. Titlis Rotair revolving cable car & Lucerne Lake",
    ],
    inclusions: [
      "7 nights in 4-star European hotels (Paris, Lucerne, Zurich)",
      "Daily continental breakfast",
      "Paris–Zurich high-speed train + Swiss Pass transfers",
      "Schengen visa documentation support",
    ],
    exclusions: [
      "International return flights",
      "Schengen Visa embassy fee & travel insurance",
      "Lunches, dinners & city tourist taxes",
    ],
    itinerary: [
      {
        day: 1,
        title: "Welcome to Paris",
        description:
          "Airport pickup, hotel check-in, and evening stroll along Champs-Élysées.",
      },
      {
        day: 2,
        title: "Paris Icons & Seine Cruise",
        description:
          "Guided panoramic tour of Arc de Triomphe, Louvre, Eiffel Tower access, and Seine river cruise.",
      },
      {
        day: 3,
        title: "Disneyland Paris or Versailles",
        description:
          "Choose a magical day at Disneyland Paris or the royal gardens of Palace of Versailles.",
      },
      {
        day: 4,
        title: "TGV Train to Switzerland",
        description:
          "Scenic high-speed rail journey to Basel/Zurich and transfer to lakeside Lucerne.",
      },
      {
        day: 5,
        title: "Mt. Titlis & Ice Flyer",
        description:
          "Ascend 3,020m on the world's first rotating cable car and cross the Cliff Walk suspension bridge.",
      },
      {
        day: 6,
        title: "Interlaken & Jungfrau Region",
        description:
          "Explore alpine villages of Grindelwald and Lauterbrunnen waterfalls.",
      },
      {
        day: 7,
        title: "Rhine Falls & Zurich",
        description:
          "Visit Europe's largest waterfall at Schaffhausen and historic Bahnhofstrasse.",
      },
      {
        day: 8,
        title: "Departure from Zurich",
        description:
          "Transfer to Zurich Airport for your return flight.",
      },
    ],
  },
  {
    slug: "kashmir-paradise-retreat",
    title: "Kashmir Paradise & Gulmarg Snow",
    image: kashmirImage,
    locationLabel: "Srinagar, Gulmarg & Pahalgam",
    duration: "5 Nights / 6 Days",
    days: 6,
    nights: 5,
    location: "Jammu & Kashmir, India",
    region: "Domestic",
    category: "Honeymoon",
    rating: 4.9,
    reviewsCount: 195,
    hotelStars: 4,
    mealsIncluded: "Breakfast & Dinner",
    flightsIncluded: false,
    transfersIncluded: true,
    badge: "Domestic Hit",
    originalPrice: 24999,
    price: 18999,
    unit: "person",
    buttonLabel: "View Package",
    shortDescription:
      "Glide across Dal Lake on a traditional Shikara, stay in a heritage houseboat, and ride the Gulmarg Gondola.",
    highlights: [
      "1-night luxury Dal Lake Houseboat stay + Shikara ride",
      "Gulmarg Gondola Phase 1 & snow meadow sightseeing",
      "Pahalgam Betaab Valley & Aru Valley tour",
      "Mughal Gardens (Nishat & Shalimar Bagh) in Srinagar",
    ],
    inclusions: [
      "4 nights hotel + 1 night premium Dal Lake Houseboat",
      "Daily breakfast and dinner (MAP plan)",
      "Private Innova/Dzire cab for entire tour",
      "Complimentary 1-hour Shikara ride on Dal Lake",
    ],
    exclusions: [
      "Airfare / Train tickets to Srinagar",
      "Gondola tickets & Pahalgam local union cab",
      "Pony rides & personal expenses",
    ],
    itinerary: [
      {
        day: 1,
        title: "Srinagar Arrival & Houseboat",
        description:
          "Pickup from Srinagar Airport, check into a traditional cedarwood houseboat, and enjoy an evening Shikara ride.",
      },
      {
        day: 2,
        title: "Mughal Gardens & Old Srinagar",
        description:
          "Visit Nishat Bagh, Shalimar Bagh, Chashme Shahi, and Shankaracharya Temple overlooking the valley.",
      },
      {
        day: 3,
        title: "Gulmarg Gondola & Meadows",
        description:
          "Full-day trip to Gulmarg's alpine meadows and optional Gondola cable car up to Apharwat Peak.",
      },
      {
        day: 4,
        title: "Drive to Pahalgam via Pampore",
        description:
          "Pass saffron fields and Avantipura ruins on your way to riverside Pahalgam.",
      },
      {
        day: 5,
        title: "Betaab & Aru Valleys",
        description:
          "Explore pine-forested valleys and return to Srinagar for Pashmina & dry fruit shopping.",
      },
      {
        day: 6,
        title: "Departure",
        description:
          "Transfer to Srinagar Airport with unforgettable memories.",
      },
    ],
  },
  {
    slug: "kerala-backwaters-munnar",
    title: "Kerala Hills & Backwater Houseboat",
    image: keralaImage,
    locationLabel: "Munnar, Thekkady & Alleppey",
    duration: "5 Nights / 6 Days",
    days: 6,
    nights: 5,
    location: "Kerala, India",
    region: "Domestic",
    category: "Family",
    rating: 4.8,
    reviewsCount: 162,
    hotelStars: 4,
    mealsIncluded: "Breakfast & Houseboat All Meals",
    flightsIncluded: false,
    transfersIncluded: true,
    badge: "Eco Escape",
    originalPrice: 22999,
    price: 17499,
    unit: "person",
    buttonLabel: "View Package",
    shortDescription:
      "Misty tea plantations in Munnar, Periyar spice reserves in Thekkady, and a private AC Kettuvallam houseboat in Alleppey.",
    highlights: [
      "Private AC deluxe houseboat cruise with all Kerala meals",
      "Munnar Eravikulam National Park & Tea Museum",
      "Thekkady Periyar Lake wildlife boat safari",
      "Fort Kochi Chinese fishing nets & heritage walk",
    ],
    inclusions: [
      "4 nights 4-star resorts + 1 night private Alleppey Houseboat",
      "Daily breakfast + lunch, snacks & dinner on houseboat",
      "Private AC vehicle with courteous driver throughout",
      "All tolls, parking, and driver allowances",
    ],
    exclusions: [
      "Flights or train fare to Kochi",
      "Monument & safari entry fees",
      "Ayurvedic spa treatments",
    ],
    itinerary: [
      {
        day: 1,
        title: "Kochi to Munnar Tea Hills",
        description:
          "Arrive at Kochi, drive past Cheeyappara & Valara Waterfalls to misty Munnar.",
      },
      {
        day: 2,
        title: "Munnar Sightseeing",
        description:
          "Visit Mattupetty Dam, Echo Point, Tea Museum, and Eravikulam National Park.",
      },
      {
        day: 3,
        title: "Thekkady Spice & Wildlife",
        description:
          "Drive through cardamom estates to Thekkady for a Periyar Lake boat cruise and Kathakali show.",
      },
      {
        day: 4,
        title: "Alleppey Backwater Houseboat",
        description:
          "Board your private Kettuvallam at noon and drift past palm-fringed canals and paddy fields.",
      },
      {
        day: 5,
        title: "Fort Kochi Heritage",
        description:
          "Disembark after breakfast and explore Fort Kochi, St. Francis Church, and Marine Drive.",
      },
      {
        day: 6,
        title: "Departure",
        description:
          "Drop-off at Kochi Airport or Ernakulam Junction.",
      },
    ],
  },
  {
    slug: "goa-beach-villa-getaway",
    title: "Goa Sun, Sand & Heritage Stay",
    image: goaImage,
    locationLabel: "North & South Goa, India",
    duration: "3 Nights / 4 Days",
    days: 4,
    nights: 3,
    location: "Goa, India",
    region: "Domestic",
    category: "Beach",
    rating: 4.7,
    reviewsCount: 230,
    hotelStars: 4,
    mealsIncluded: "Daily Breakfast",
    flightsIncluded: false,
    transfersIncluded: true,
    badge: "Weekend Favorite",
    originalPrice: 15999,
    price: 11999,
    unit: "person",
    buttonLabel: "View Package",
    shortDescription:
      "Relaxed coastal resort stay covering Aguada Fort, Calangute, Fontainhas Latin Quarter, and sunset Mandovi cruise.",
    highlights: [
      "North Goa beaches & Fort Aguada sunset view",
      "Old Goa UNESCO churches & Fontainhas heritage walk",
      "Mandovi River sunset cruise with live folk music",
      "Private airport/station pickup & drop",
    ],
    inclusions: [
      "3 nights in a boutique 4-star beach resort near Candolim/Baga",
      "Daily buffet breakfast",
      "1 day North Goa & 1 day South Goa private cab sightseeing",
      "Return airport/Madgaon transfers",
    ],
    exclusions: [
      "Flights/Trains to Goa",
      "Water sports & club entry charges",
      "Meals other than breakfast",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Beach Sunset",
        description:
          "Arrive at Goa Airport, transfer to resort, and enjoy an evening walk on Candolim Beach.",
      },
      {
        day: 2,
        title: "North Goa Forts & Beaches",
        description:
          "Explore Fort Aguada, Sinquerim, Baga, Anjuna Flea Market, and Vagator cliffs.",
      },
      {
        day: 3,
        title: "Old Goa & Mandovi Cruise",
        description:
          "Visit Basilica of Bom Jesus, Fontainhas colorful lanes, Miramar Beach, and sunset river cruise.",
      },
      {
        day: 4,
        title: "Departure",
        description:
          "Checkout after breakfast and transfer to airport.",
      },
    ],
  },
  {
    slug: "ladakh-high-altitude-expedition",
    title: "Leh, Nubra & Pangong Expedition",
    image: ladakhImage,
    locationLabel: "Leh, Nubra & Pangong, Ladakh",
    duration: "6 Nights / 7 Days",
    days: 7,
    nights: 6,
    location: "Ladakh, India",
    region: "Domestic",
    category: "Adventure",
    rating: 4.9,
    reviewsCount: 118,
    hotelStars: 3,
    mealsIncluded: "Breakfast & Dinner",
    flightsIncluded: false,
    transfersIncluded: true,
    badge: "Adventure",
    originalPrice: 28999,
    price: 22999,
    unit: "person",
    buttonLabel: "View Package",
    shortDescription:
      "Cross Khardung La pass, ride double-humped camels in Hunder dunes, and wake up beside color-changing Pangong Lake.",
    highlights: [
      "Drive across Khardung La (one of the highest motorable passes)",
      "Hunder sand dunes & Diskit Monastery in Nubra Valley",
      "Lakeside luxury camp stay at Pangong Tso",
      "Magnetic Hill, Sangam Confluence & Shanti Stupa",
    ],
    inclusions: [
      "6 nights accommodation (Leh hotels + Nubra & Pangong deluxe camps)",
      "Daily breakfast and dinner",
      "Inner Line Permits & Oxygen cylinder backup in vehicle",
      "Private SUV/Tempo Traveller for all transfers",
    ],
    exclusions: [
      "Flights to Leh Airport",
      "Monastery entry fees & camel ride tickets",
      "Personal gear and medical insurance",
    ],
    itinerary: [
      {
        day: 1,
        title: "Leh Arrival & Acclimatization",
        description:
          "Rest and hydrate in Leh to acclimatize to 3,500m altitude, evening visit to Leh Market.",
      },
      {
        day: 2,
        title: "Sham Valley & Magnetic Hill",
        description:
          "Hall of Fame, Gurudwara Pathar Sahib, Magnetic Hill, Sangam confluence, and Shanti Stupa.",
      },
      {
        day: 3,
        title: "Leh to Nubra via Khardung La",
        description:
          "Cross Khardung La pass into Nubra Valley, visit Diskit Monastery and Hunder dunes.",
      },
      {
        day: 4,
        title: "Turtuk Village Excursion",
        description:
          "Day trip to picturesque Turtuk village near the Shyok River and return to Nubra camp.",
      },
      {
        day: 5,
        title: "Nubra to Pangong Lake",
        description:
          "Scenic Shyok River route straight to crystal-blue Pangong Tso for overnight stargazing.",
      },
      {
        day: 6,
        title: "Pangong to Leh via Chang La",
        description:
          "Sunrise by the lake, cross Chang La pass, and visit Thiksey Monastery.",
      },
      {
        day: 7,
        title: "Departure from Leh",
        description:
          "Early morning airport drop-off.",
      },
    ],
  },
  {
    slug: "rajasthan-royal-heritage",
    title: "Royal Rajasthan Forts & Palaces",
    image: rajasthanImage,
    locationLabel: "Jaipur, Jodhpur & Udaipur",
    duration: "6 Nights / 7 Days",
    days: 7,
    nights: 6,
    location: "Rajasthan, India",
    region: "Domestic",
    category: "Cultural",
    rating: 4.8,
    reviewsCount: 141,
    hotelStars: 4,
    mealsIncluded: "Daily Breakfast",
    flightsIncluded: false,
    transfersIncluded: true,
    badge: "Heritage",
    originalPrice: 27999,
    price: 21499,
    unit: "person",
    buttonLabel: "View Package",
    shortDescription:
      "Journey through Amber Fort, Jodhpur's Blue City & Mehrangarh, and Udaipur's romantic City Palace on Lake Pichola.",
    highlights: [
      "Amber Fort, Hawa Mahal & City Palace in Jaipur",
      "Mehrangarh Fort & Blue City heritage walk in Jodhpur",
      "Lake Pichola sunset boat ride in Udaipur",
      "Heritage Haveli accommodation experience",
    ],
    inclusions: [
      "6 nights in curated 4-star heritage hotels",
      "Daily buffet breakfast",
      "Private AC sedan/SUV across Jaipur, Jodhpur & Udaipur",
      "Complimentary Lake Pichola boat ride",
    ],
    exclusions: [
      "Air/Rail fare",
      "Monument entry tickets & camera fees",
      "Lunches and dinners",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive in Pink City Jaipur",
        description:
          "Pickup and hotel check-in, evening visit to Albert Hall Museum & local bazaars.",
      },
      {
        day: 2,
        title: "Jaipur Royal Forts",
        description:
          "Amber Fort, Jal Mahal, Hawa Mahal, Jantar Mantar, and City Palace.",
      },
      {
        day: 3,
        title: "Jaipur to Jodhpur",
        description:
          "Drive to Jodhpur, check in, and visit Clock Tower & Sardar Market.",
      },
      {
        day: 4,
        title: "Mehrangarh & Jaswant Thada",
        description:
          "Explore towering Mehrangarh Fort and marble cenotaphs of Jaswant Thada.",
      },
      {
        day: 5,
        title: "Jodhpur to Udaipur via Ranakpur",
        description:
          "Stop at intricate Ranakpur Jain Temples en route to Udaipur.",
      },
      {
        day: 6,
        title: "Udaipur Lakes & Palaces",
        description:
          "City Palace, Saheliyon-ki-Bari, Jagdish Temple, and evening Lake Pichola sunset cruise.",
      },
      {
        day: 7,
        title: "Departure",
        description:
          "Airport/Station transfer in Udaipur.",
      },
    ],
  },
  // Keep legacy slug alias so existing deep links continue to work
  {
    slug: "bali-adventure-1",
    title: "Bali Adventure Package",
    image: baliImage,
    locationLabel: "Bali, Indonesia",
    duration: "7 Nights / 8 Days",
    days: 8,
    nights: 7,
    location: "Indonesia",
    region: "International",
    category: "Adventure",
    rating: 4.8,
    reviewsCount: 92,
    hotelStars: 4,
    mealsIncluded: "Daily Breakfast",
    flightsIncluded: false,
    transfersIncluded: true,
    badge: "Classic Deal",
    originalPrice: 51999,
    price: 45999,
    unit: "person",
    buttonLabel: "View Package",
    shortDescription:
      "Classic Bali getaway covering Ubud culture, Tanah Lot sunset, and Nusa Dua watersports.",
    highlights: [
      "Ubud Monkey Forest visit",
      "Tanah Lot Temple sunset tour",
      "Private beach experience in Nusa Dua",
      "Water sports adventure (Jet Ski, Banana Ride)",
    ],
    inclusions: [
      "Airport pickup and drop",
      "4-star hotel accommodation",
      "Daily breakfast",
      "All sightseeing transfers",
      "English-speaking guide",
    ],
    exclusions: [
      "Flight tickets",
      "Personal expenses",
      "Travel insurance",
      "Visa fees",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Bali",
        description:
          "Arrival at Denpasar Airport, transfer to hotel, check-in and relax.",
      },
      {
        day: 2,
        title: "Ubud Tour",
        description:
          "Visit Monkey Forest, Tegallalang Rice Terrace, and local markets.",
      },
      {
        day: 3,
        title: "Water Sports Day",
        description:
          "Enjoy Jet Ski, Banana Boat, and Parasailing at Nusa Dua Beach.",
      },
      {
        day: 4,
        title: "Temple Tour",
        description: "Visit Tanah Lot Temple and enjoy sunset views.",
      },
      {
        day: 5,
        title: "Leisure Day",
        description: "Free day for shopping and exploring Bali streets.",
      },
      {
        day: 6,
        title: "Island Exploration",
        description: "Visit nearby islands and enjoy beach activities.",
      },
      {
        day: 7,
        title: "Relaxation & Spa",
        description: "Enjoy Balinese spa and relaxation session.",
      },
      {
        day: 8,
        title: "Departure",
        description: "Check-out and transfer to airport for departure.",
      },
    ],
  },
];
