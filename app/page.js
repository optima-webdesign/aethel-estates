// File: app/page.js
"use client";

import { useEffect, useRef } from "react";
import Hero from "@/components/sections/Hero";
import Featured from "@/components/sections/Featured"; // 👈 Yeh import add karein
import AboutUs from "@/components/sections/AboutUs";
import Services from "@/components/sections/Services";
import PopularRegions from "@/components/sections/PopularRegions";
import MapListings from "@/components/sections/MapListings";
import Testimonials from "@/components/sections/Testimonials";


export default function Home() {
  const containerRef = useRef(null);

  useEffect(() => {
    let locomotiveScroll;
    import("locomotive-scroll").then((LocomotiveScroll) => {
      locomotiveScroll = new LocomotiveScroll.default({
        el: containerRef.current,
        smooth: true,
        multiplier: 1,
        class: "has-scroll-smooth",
      });
    });

    return () => {
      if (locomotiveScroll) locomotiveScroll.destroy();
    };
  }, []);

  return (
    <div ref={containerRef} data-scroll-container className="bg-dark-900">
      <Hero />
      <PopularRegions />
      <AboutUs />
      <Services />
      <Featured />
      <MapListings /> 
      <Testimonials />
    </div>
  );
}