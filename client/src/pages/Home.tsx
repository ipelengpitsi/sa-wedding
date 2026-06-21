/*
 * Home — Rainbow Nation Elegance Wedding Website
 * Varied section transitions: Ndebele divider used selectively, 
 * color-block transitions and SA flag stripe used elsewhere
 * Design: SA flag colors, Playfair Display + DM Sans, editorial asymmetric layout
 */
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import NdebeleDivider from "@/components/NdebeleDivider";
import StorySection from "@/components/StorySection";
import ScheduleSection from "@/components/ScheduleSection";
import VenueSection from "@/components/VenueSection";
import GallerySection from "@/components/GallerySection";
import RSVPSection from "@/components/RSVPSection";
import ChatSection from "@/components/ChatSection";
import Footer from "@/components/Footer";

// SA flag stripe separator — lighter than full Ndebele divider
function FlagStripe() {
  return (
    <div className="w-full h-2" style={{
      background: "linear-gradient(90deg, #007A4D 0%, #007A4D 20%, #FFB612 20%, #FFB612 40%, #1A1A1A 40%, #1A1A1A 60%, #DE3831 60%, #DE3831 80%, #FFFFFF 80%, #FFFFFF 100%)"
    }} />
  );
}

// Gold accent divider
function GoldDivider() {
  return (
    <div className="w-full py-1" style={{ background: "#1A1A1A" }}>
      <div className="w-full h-1" style={{ background: "#FFB612" }} />
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      {/* Ndebele divider after hero — the most prominent use */}
      <NdebeleDivider height={80} />
      <StorySection />
      {/* Flag stripe between story and schedule */}
      <FlagStripe />
      <ScheduleSection />
      {/* Ndebele divider before venue — ceremonial moment */}
      <NdebeleDivider height={80} />
      <VenueSection />
      {/* Gold divider before gallery */}
      <GoldDivider />
      <GallerySection />
      {/* Ndebele divider before RSVP — important call to action */}
      <NdebeleDivider height={80} />
      <RSVPSection />
      {/* Flag stripe before chat */}
      <FlagStripe />
      <ChatSection />
      <Footer />
    </div>
  );
}
