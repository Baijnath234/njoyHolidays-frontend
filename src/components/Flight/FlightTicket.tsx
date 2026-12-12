import PageHero from "@/components/common/PageHero";
import FlightSearch from "./FlightSearch";

interface FlightTicketProps {
  initialFrom?: string;
  initialTo?: string;
  initialDate?: string;
}

const FlightTicket = ({
  initialFrom,
  initialTo,
  initialDate,
}: FlightTicketProps) => {
  return (
    <>
      <PageHero
        eyebrow="Air Travel & Ticketing"
        title="Fly Anywhere, Effortlessly"
        subtitle="Compare domestic and international airfares, flexible schedules, and enjoy 24/7 booking & rescheduling assistance."
        backgroundImage="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1800&q=80"
      />
      <FlightSearch
        initialFrom={initialFrom}
        initialTo={initialTo}
        initialDate={initialDate}
      />
    </>
  );
};

export default FlightTicket;
