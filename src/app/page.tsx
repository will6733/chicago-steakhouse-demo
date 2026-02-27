import React from "react";
import HeroVideo from "./components/HeroVideo";
import MenuPreview from "./components/MenuPreview";
import PrivateDiningSection from "./components/PrivateDiningSection";
import MeetTheChefSection from "./components/MeetTheChefSection";
import LocationSection from "./components/LocationSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-black relative">
      <HeroVideo />

      {/* 1) Meet the Chef Section */}
      <MeetTheChefSection />

      {/* 2) Menu Preview Section */}
      <MenuPreview />

      {/* 3) Private Dining Section */}
      <PrivateDiningSection />

      {/* 4) Location Map */}
      <LocationSection />
    </main>
  );
}
