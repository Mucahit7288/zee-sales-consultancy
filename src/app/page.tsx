"use client";

import React, { useState } from "react";
import { ServiceItem } from "@/config/site";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { ServiceDrawer } from "@/components/sections/ServiceDrawer";
import { Approach } from "@/components/sections/Approach";
import { About } from "@/components/sections/About";
import { Faq } from "@/components/sections/Faq";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";
import { MobileActionBar } from "@/components/sections/MobileActionBar";
import { FloatingQuickDock } from "@/components/sections/FloatingQuickDock";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";
import { smoothScrollToId } from "@/lib/smoothScroll";

export default function HomePage() {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const handleToggleService = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleEnquireFromDrawer = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId) ? prev : [...prev, serviceId]
    );
    setActiveService(null);

    // Smoothly glide to contact section after drawer begins closing
    window.setTimeout(() => {
      document.body.style.overflow = "";
      smoothScrollToId("contact");
    }, 200);
  };

  return (
    <>
      <SmoothScrollProvider />
      <Navbar />
      <main id="main-content">
        <Hero />
        <Services onSelectService={setActiveService} />
        <Approach />
        <About />
        <Faq />
        <ContactSection
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
          onResetServices={() => setSelectedServices([])}
        />
      </main>
      <Footer />
      <MobileActionBar />
      <FloatingQuickDock />

      <ServiceDrawer
        service={activeService}
        onClose={() => setActiveService(null)}
        onEnquire={handleEnquireFromDrawer}
      />
    </>
  );
}
