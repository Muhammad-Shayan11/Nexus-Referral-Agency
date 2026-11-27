import { useEffect, useState } from "react";
import { SmoothScroll } from "@/components/SmoothScroll";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Discovery } from "@/components/Discovery";
import { FeaturedProperties } from "@/components/FeaturedProperties";
import { Confidence } from "@/components/Confidence";
import { WhyUs } from "@/components/WhyUs";
import { Services } from "@/components/Services";
import { Areas } from "@/components/Areas";
import { Process } from "@/components/Process";
import { Testimonials } from "@/components/Testimonials";
import { SocialEditorial } from "@/components/SocialEditorial";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1450);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="overflow-x-hidden bg-background text-foreground">
      {/* Lenis Smooth Scroll Engine */}
      <SmoothScroll />

      {/* 01 — Loading screen with floating 3D cube */}
      <LoadingScreen loading={loading} />

      {/* 02 — Navigation with transparent emblem */}
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      {/* 03 — Hero with Framer Motion reveals */}
      <Hero />

      {/* 04 — Discovery filter */}
      <Discovery filter={filter} setFilter={setFilter} />

      {/* 05 — Featured properties with instant WhatsApp click */}
      <FeaturedProperties filter={filter} />

      {/* 06 — Confidence band */}
      <Confidence />

      {/* 07 — Why Nexus & Market Performance Stats (New Section) */}
      <WhyUs />

      {/* 08 — Services */}
      <Services />

      {/* 09 — Areas */}
      <Areas />

      {/* 10 — Process */}
      <Process />

      {/* 11 — Client Perspectives & Testimonials (New Section) */}
      <Testimonials />

      {/* 12 — Instagram & Market Editorial */}
      <SocialEditorial />

      {/* 13 — Contact and Footer with matching brand logo */}
      <Footer />

      {/* Floating WhatsApp Quick Action Button */}
      <FloatingWhatsApp />
    </main>
  );
}
