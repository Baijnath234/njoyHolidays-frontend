import { API_CONFIG, API_ENDPOINTS } from "@/config/api";
import { ItineraryDay, mockTrips, Trip } from "@/data/trips";

const ADMIN_PACKAGES_KEY = "njoyHolidayzAdminPackages";
const DELETED_SLUGS_KEY = "njoyHolidayzDeletedSlugs";

const defaultImage =
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80";

export const toSlug = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const mapApiPackageToTrip = (item: any, index = 0): Trip => {
  const title = item.packageName || item.title || "Tour Package";
  const slug = item.slug
    ? toSlug(String(item.slug))
    : toSlug(String(title)) || `package-${index}`;

  const mappedItinerary: ItineraryDay[] = Array.isArray(item.itinerary) && item.itinerary.length > 0
    ? item.itinerary.map((d: any, idx: number) => ({
        day: Number(d.day) || idx + 1,
        title: d.title || `Day ${idx + 1}`,
        description: d.description || "",
        hotelName: d.hotelName || "",
        roomType: d.roomType || "",
        mealPlan: d.mealPlan || "",
        transport: d.transport || "",
        flightInfo: d.flightInfo || "",
      }))
    : Array.isArray(item.dayNight)
      ? item.dayNight.map((d: any, idx: number) => ({
          day: idx + 1,
          title: d.dayName || `Day ${idx + 1}`,
          description: [
            d.hotelName ? `Stay at ${d.hotelName}` : "",
            d.roomType ? `Room: ${d.roomType}` : "",
            d.mealPlan ? `Meals: ${d.mealPlan}` : "",
            d.transportFacility ? `Transport: ${d.transportFacility}` : "",
          ]
            .filter(Boolean)
            .join(" • "),
          hotelName: d.hotelName || "",
          roomType: d.roomType || "",
          mealPlan: d.mealPlan || "",
          transport: d.transportFacility || "",
          flightInfo: d.flightSource
            ? `${d.flightSource} → ${d.flightDestination || ""}`
            : "",
        }))
      : [];

  return {
    id: item.id || item._id,
    _id: item._id || item.id,
    slug,
    title,
    image: item.imageUrl || item.image || defaultImage,
    locationLabel: item.locationLabel || item.destination || "Unknown",
    duration:
      item.duration ||
      (item.days ? `${item.nights ?? Math.max(0, item.days - 1)} Nights / ${item.days} Days` : "5 Nights / 6 Days"),
    days: Number(item.days) || mappedItinerary.length || 5,
    nights:
      item.nights !== undefined && item.nights !== null
        ? Number(item.nights)
        : Math.max(0, (Number(item.days) || mappedItinerary.length || 5) - 1),
    location: item.destination || item.location || "Unknown",
    region: item.region === "Domestic" ? "Domestic" : "International",
    category: item.category || "Adventure",
    rating: Number(item.rating || 4.8),
    reviewsCount: Number(item.reviewsCount || 42),
    hotelStars: Number(item.hotelStars || 4),
    mealsIncluded: item.mealsIncluded || "Daily Breakfast",
    flightsIncluded: Boolean(item.flightsIncluded),
    transfersIncluded: item.transfersIncluded !== false,
    noOfPersons: item.noOfPersons || "2",
    badge: item.badge || "",
    originalPrice: Number(item.originalPrice || 0) || undefined,
    price:
      Number(item.price || item.dayNight?.[0]?.hotelPrice || 0) || 29999,
    unit: item.unit || "person",
    buttonLabel: item.buttonLabel || "View Package",
    shortDescription: item.shortDescription || "",
    highlights: Array.isArray(item.highlights) ? item.highlights : [],
    inclusions: Array.isArray(item.inclusions) ? item.inclusions : [],
    exclusions: Array.isArray(item.exclusions) ? item.exclusions : [],
    itinerary: mappedItinerary,
    dayNight: Array.isArray(item.dayNight) ? item.dayNight : [],
  };
};

export const getLocalAdminPackages = (): Trip[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(ADMIN_PACKAGES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveLocalAdminPackages = (packages: Trip[]) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(ADMIN_PACKAGES_KEY, JSON.stringify(packages));
};

export const getDeletedSlugs = (): string[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(DELETED_SLUGS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveDeletedSlugs = (slugs: string[]) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(DELETED_SLUGS_KEY, JSON.stringify(slugs));
};

export const getMergedPackages = (apiData?: any[] | null): Trip[] => {
  const deletedSlugs = new Set(getDeletedSlugs());
  const localPackages = getLocalAdminPackages();

  const basePackages: Trip[] =
    Array.isArray(apiData) && apiData.length > 0
      ? apiData.map(mapApiPackageToTrip)
      : mockTrips.filter((t) => t.slug !== "bali-adventure-1");

  const bySlug = new Map<string, Trip>();

  // Base (API or curated catalog)
  for (const pkg of basePackages) {
    if (!deletedSlugs.has(pkg.slug)) {
      bySlug.set(pkg.slug, pkg);
    }
  }

  // Local admin creations/edits take precedence
  for (const localPkg of localPackages) {
    if (!deletedSlugs.has(localPkg.slug)) {
      bySlug.set(localPkg.slug, localPkg);
    }
  }

  return Array.from(bySlug.values());
};

export const findPackageByIdOrSlug = (
  idOrSlug: string,
  apiData?: any[] | null,
): Trip | undefined => {
  const merged = getMergedPackages(apiData);
  return merged.find(
    (p) => p.slug === idOrSlug || p.id === idOrSlug || p._id === idOrSlug,
  );
};

export const savePackageRecord = async (
  tripInput: Trip,
  editingIdOrSlug?: string,
): Promise<{ package: Trip; savedToApi: boolean }> => {
  const cleanSlug = toSlug(tripInput.slug || tripInput.title) || `pkg-${Date.now()}`;
  const normalizedTrip: Trip = {
    ...tripInput,
    slug: cleanSlug,
    days: Number(tripInput.days) || tripInput.itinerary.length || 1,
    nights:
      tripInput.nights !== undefined
        ? Number(tripInput.nights)
        : Math.max(0, (Number(tripInput.days) || tripInput.itinerary.length || 1) - 1),
    duration:
      tripInput.duration ||
      `${tripInput.nights ?? Math.max(0, (tripInput.days || 1) - 1)} Nights / ${
        tripInput.days || 1
      } Days`,
    itinerary: tripInput.itinerary.map((day, idx) => ({
      ...day,
      day: idx + 1,
    })),
    dayNight: tripInput.itinerary.map((day, idx) => ({
      dayName: `Day ${idx + 1}: ${day.title}`,
      hotelName: day.hotelName || `${tripInput.hotelStars || 4}★ Hotel`,
      roomType: day.roomType || "Deluxe Room",
      mealPlan: day.mealPlan || tripInput.mealsIncluded || "Breakfast",
      transportFacility: day.transport || "Private AC Vehicle",
      hotelPrice: String(
        Math.round(tripInput.price / Math.max(1, tripInput.itinerary.length)),
      ),
      flightPrice: "0",
    })),
  };

  const apiPayload = {
    title: normalizedTrip.title,
    packageName: normalizedTrip.title,
    slug: normalizedTrip.slug,
    destination: normalizedTrip.location,
    locationLabel: normalizedTrip.locationLabel,
    region: normalizedTrip.region || "International",
    category: normalizedTrip.category || "Adventure",
    duration: normalizedTrip.duration,
    days: normalizedTrip.days,
    nights: normalizedTrip.nights,
    price: Number(normalizedTrip.price) || 0,
    originalPrice: Number(normalizedTrip.originalPrice) || 0,
    unit: normalizedTrip.unit || "person",
    hotelStars: Number(normalizedTrip.hotelStars) || 4,
    mealsIncluded: normalizedTrip.mealsIncluded || "Daily Breakfast",
    flightsIncluded: Boolean(normalizedTrip.flightsIncluded),
    transfersIncluded: normalizedTrip.transfersIncluded !== false,
    badge: normalizedTrip.badge || "",
    imageUrl: typeof normalizedTrip.image === "string" ? normalizedTrip.image : "",
    shortDescription: normalizedTrip.shortDescription || "",
    noOfPersons: normalizedTrip.noOfPersons || "2",
    highlights: normalizedTrip.highlights,
    inclusions: normalizedTrip.inclusions,
    exclusions: normalizedTrip.exclusions,
    itinerary: normalizedTrip.itinerary,
    dayNight: normalizedTrip.dayNight,
    active: true,
  };

  let savedToApi = false;
  let savedPackage = normalizedTrip;
  const token =
    typeof window !== "undefined" ? window.localStorage.getItem("token") : null;

  try {
    const isEdit = Boolean(editingIdOrSlug);
    const endpoint = isEdit
      ? API_ENDPOINTS.PACKAGES.UPDATE.replace(
          ":id",
          encodeURIComponent(tripInput.id || tripInput._id || editingIdOrSlug!),
        )
      : API_ENDPOINTS.PACKAGES.CREATE;

    const res = await fetch(`${API_CONFIG.PACKAGES_API_URL}${endpoint}`, {
      method: isEdit ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(apiPayload),
    });

    if (res.ok) {
      const apiSaved = await res.json();
      savedPackage = {
        ...normalizedTrip,
        id: apiSaved.id || apiSaved._id || normalizedTrip.id,
        _id: apiSaved._id || apiSaved.id || normalizedTrip._id,
      };
      savedToApi = true;
    }
  } catch {
    // Backend may be offline; persist locally so Admin & Storefront stay in sync
  }

  // Persist to local store & ensure slug isn't marked deleted
  const deleted = getDeletedSlugs().filter((s) => s !== savedPackage.slug);
  saveDeletedSlugs(deleted);

  const existingLocal = getLocalAdminPackages();
  const filteredLocal = existingLocal.filter(
    (p) =>
      p.slug !== savedPackage.slug &&
      (!editingIdOrSlug ||
        (p.slug !== editingIdOrSlug &&
          p.id !== editingIdOrSlug &&
          p._id !== editingIdOrSlug)),
  );
  saveLocalAdminPackages([savedPackage, ...filteredLocal]);

  return { package: savedPackage, savedToApi };
};

export const deletePackageRecord = async (
  slug: string,
  id?: string,
): Promise<{ deletedFromApi: boolean }> => {
  let deletedFromApi = false;
  const token =
    typeof window !== "undefined" ? window.localStorage.getItem("token") : null;
  const targetId = id || slug;

  try {
    const endpoint = API_ENDPOINTS.PACKAGES.DELETE.replace(
      ":id",
      encodeURIComponent(targetId),
    );
    const res = await fetch(`${API_CONFIG.PACKAGES_API_URL}${endpoint}`, {
      method: "DELETE",
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
    if (res.ok) {
      deletedFromApi = true;
    }
  } catch {
    // Offline fallback
  }

  const local = getLocalAdminPackages().filter(
    (p) => p.slug !== slug && p.id !== targetId && p._id !== targetId,
  );
  saveLocalAdminPackages(local);

  const deletedSlugs = Array.from(new Set([...getDeletedSlugs(), slug]));
  saveDeletedSlugs(deletedSlugs);

  return { deletedFromApi };
};
