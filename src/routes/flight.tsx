import { createFileRoute } from "@tanstack/react-router";
import FlightTicket from "@/components/Flight/FlightTicket";
import NavBar from "@/components/Layout/nabar";

export const Route = createFileRoute("/flight")({
  component: FlightPage,
});

function FlightPage() {
  return (
    <>
      <NavBar />
      <FlightTicket />
    </>
  );
}
