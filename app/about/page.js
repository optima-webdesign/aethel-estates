// File: app/about/page.js
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowRight, FiTarget, FiEye, FiHeart } from "react-icons/fi";

const tabData = [
  {
    id: "mission",
    icon: FiTarget,
    title: "Our Mission",
    heading: "Redefining Luxury Real Estate",
    description: "To provide an unparalleled real estate experience by merging cutting-edge technology with bespoke, personalized service. We aim to connect discerning buyers with the world's most exceptional properties.",
    image: "/otherimage/mission.png",
  },
  {
    id: "vision",
    icon: FiEye,
    title: "Our Vision",
    heading: "A Global Standard of Living",
    description: "We envision a world where finding your dream home is as flawless and beautiful as the home itself. Aethel strives to be the globally recognized symbol of trust, luxury, and architectural excellence.",
    image: "/otherimage/vision.png",
  },
  {
    id: "values",
    icon: FiHeart,
    title: "Our Values",
    heading: "Integrity, Excellence, & Innovation",
    description: "Our foundation is built on absolute transparency. We believe in doing the right thing, delivering exceptional quality in every interaction, and constantly innovating to stay ahead of the market.",
    image: "/otherimage/values.png",
  },
];

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState(tabData[0].id);
  const currentTabData = tabData.find((tab) => tab.id === activeTab);

  return (
    <main className="min-h-screen bg-brand-white pt-24 md:pt-32 pb-16 md:pb-24 font-sans overflow-x-hidden">
      
      <style jsx global>{`
        .no-visible-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-visible-scrollbar {
          -ms-overflow-style: none; 
          scrollbar-width: none; 
        }
      `}</style>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 mb-16 md:mb-24">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto px-2"
        >
          <span className="text-brand-teal uppercase tracking-[0.2em] md:tracking-[0.3em] text-[10px] md:text-xs font-bold mb-4 md:mb-6 block">
            The Aethel Legacy
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-brand-dark tracking-tighter mb-6 md:mb-8 leading-[1.1] md:leading-[1.1]">
            Architects of <br className="hidden sm:block" /> Extraordinary Lifestyles.
          </h1>
          <p className="text-base md:text-lg text-brand-dark/70 font-medium leading-relaxed mb-8 md:mb-10 px-2 sm:px-0">
            Founded in 2020, Aethel Estates began with a singular focus: to elevate the standard of international luxury living. We are more than brokers; we are your dedicated partners in building a legacy.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }}
          className="relative w-full aspect-square sm:aspect-video md:h-[70vh] rounded-4xl overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.08)] border border-brand-light"
        >
          <Image
            src="/otherimage/aethel-estates-mansion.png"
            alt="Aethel Estates Mansion"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent"></div>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 mb-20 md:mb-32">
        
        <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-visible-scrollbar snap-x snap-mandatory sm:justify-center gap-3 sm:gap-4 mb-8 md:mb-12 pb-2 px-2 sm:px-0">
          {tabData.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative shrink-0 snap-center px-6 sm:px-8 py-3.5 sm:py-4 rounded-full flex items-center gap-2 sm:gap-3 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 overflow-hidden ${
                  isActive 
                    ? "text-brand-dark shadow-[0_8px_20px_rgba(254,219,113,0.4)] scale-[1.02] md:scale-105" 
                    : "text-brand-dark/60 bg-brand-light border border-gray-200 hover:border-brand-teal/40 hover:text-brand-dark"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-tab-bg"
                    className="absolute inset-0 bg-brand-yellow -z-10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <tab.icon className={`text-lg sm:text-xl ${isActive ? "text-brand-dark" : "text-brand-teal/70"}`} />
                <span className="relative z-10 whitespace-nowrap">{tab.title}</span>
              </button>
            );
          })}
        </div>

        <div className="bg-brand-white rounded-4xl md:rounded-[2.5rem] border border-brand-light shadow-[0_15px_40px_rgba(0,0,0,0.05)] p-5 sm:p-8 md:p-16 flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab} 
              initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -15, filter: "blur(4px)" }}
              transition={{ duration: 0.3 }}
              className="flex flex-col lg:grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 w-full"
            >
              
              <div className="relative aspect-square sm:aspect-video lg:h-125 lg:aspect-auto w-full rounded-3xl md:rounded-4xl overflow-hidden shadow-md md:shadow-lg shadow-brand-teal/10 border border-brand-light lg:order-2">
                <Image
                  src={currentTabData.image}
                  alt={currentTabData.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-center lg:order-1">
                <div className="hidden lg:flex w-16 h-16 bg-brand-light rounded-2xl items-center justify-center mb-8 border border-gray-100 text-brand-teal">
                  <currentTabData.icon className="text-3xl" />
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-brand-dark mb-4 md:mb-6 tracking-tight leading-tight">
                  {currentTabData.heading}
                </h2>
                <p className="text-base md:text-lg text-brand-dark/70 font-medium leading-relaxed mb-8 md:mb-10">
                  {currentTabData.description}
                </p>
                <button className="flex items-center gap-3 text-xs md:text-sm font-bold uppercase tracking-widest text-brand-dark group self-start">
                  Read Full Story
                  <span className="w-10 h-10 rounded-full bg-brand-light flex items-center justify-center group-hover:bg-brand-teal group-hover:text-white transition-colors duration-300">
                    <FiArrowRight />
                  </span>
                </button>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="bg-brand-teal py-16 md:py-24 px-4 sm:px-6 md:px-12 my-12 md:my-20 rounded-4xl mx-4 sm:mx-6 lg:mx-auto max-w-7xl shadow-xl shadow-brand-teal/20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-4 text-center">
          <div className="flex flex-col items-center justify-center">
            <span className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-1 md:mb-2">$2B+</span>
            <span className="text-brand-yellow text-[10px] sm:text-xs md:text-sm font-bold uppercase tracking-wider">Property Sold</span>
          </div>
          <div className="flex flex-col items-center justify-center">
            <span className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-1 md:mb-2">150+</span>
            <span className="text-brand-yellow text-[10px] sm:text-xs md:text-sm font-bold uppercase tracking-wider">Luxury Agents</span>
          </div>
          <div className="flex flex-col items-center justify-center">
            <span className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-1 md:mb-2">12</span>
            <span className="text-brand-yellow text-[10px] sm:text-xs md:text-sm font-bold uppercase tracking-wider">Global Offices</span>
          </div>
          <div className="flex flex-col items-center justify-center">
            <span className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-1 md:mb-2">99%</span>
            <span className="text-brand-yellow text-[10px] sm:text-xs md:text-sm font-bold uppercase tracking-wider">Client Satisfaction</span>
          </div>
        </div>
      </section>

    </main>
  );
}