import { createFileRoute } from "@tanstack/react-router";
import { BookingProvider } from "@/components/doctor/BookingProvider";
import { LandingPage } from "@/components/doctor/LandingPage";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <BookingProvider>
      <LandingPage />
    </BookingProvider>
  );
}
