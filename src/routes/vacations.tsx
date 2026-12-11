import { createFileRoute } from "@tanstack/react-router";
import NavBar from "@/components/Layout/nabar";
import VacationSection from "@/components/Vacation/vacationSection";

export const Route = createFileRoute("/vacations")({
  component: VacationsPage,
});

function VacationsPage() {
  return (
    <>
      <NavBar />
      <VacationSection />
    </>
  );
}
