import PageHero from "@/components/common/PageHero";
import HotelSearch from "./HotelSearch";

interface HotelProps {
  initialCity?: string;
  initialCheckIn?: string;
}

const Hotel = ({ initialCity, initialCheckIn }: HotelProps) => {
  return (
    <>
      <PageHero
        eyebrow="Stays & Luxury Resorts"
        title="Find Your Perfect Hotel Stay"
        subtitle="Compare handpicked 4-star & 5-star hotels, heritage palaces, and beachfront resorts across India and worldwide."
        backgroundImage="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=80"
      />
      <HotelSearch initialCity={initialCity} initialCheckIn={initialCheckIn} />
    </>
  );
};

export default Hotel;
