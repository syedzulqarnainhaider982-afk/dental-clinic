import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import ServicesSection from "@/components/ServicesSection";
import DoctorAndSocial from "@/components/DoctorAndSocial";
import BookingAndFooter from "@/components/BookingAndFooter";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col">
      <Navbar />
      <Hero />
      <TrustBar />
      <ServicesSection />
      <DoctorAndSocial />
      <BookingAndFooter />
    </main>
  );
}
