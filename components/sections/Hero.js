// File: components/sections/Hero.js
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiSearch, FiChevronDown, FiHome, FiX } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

const filterOptions = {
  category: ["Rent", "Buy", "Off-Plan"],
  location: ["All Regions", "New York", "Dubai", "London", "California", "New Jersey"],
  type: ["Any Type", "Luxury Villa", "Penthouse", "Mansion", "Apartment", "Luxury Cabin"],
};

export default function Hero() {
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const router = useRouter();
  
  const [selections, setSelections] = useState({
    category: "Buy", 
    location: "All Regions", 
    type: "Any Type", 
  });

  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobileModalOpen, setIsMobileModalOpen] = useState(false);

  const handleSelect = (key, value) => {
    setSelections((prev) => ({ ...prev, [key]: value }));
    setActiveDropdown(null);
  };

  const handleSearch = () => {
    setIsMobileModalOpen(false); 
    const params = new URLSearchParams();
    
    if (selections.category !== "Rent/Buy") params.set("category", selections.category);
    if (selections.location !== "All Regions") params.set("location", selections.location);
    if (selections.type !== "Any Type") params.set("type", selections.type);
    
    router.push(`/properties?${params.toString()}`);
  };

  useEffect(() => {
    if (isMobileModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileModalOpen]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const textVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 80 } },
  };

  return (
    <section
      ref={heroRef}
      className="relative w-full flex flex-col items-center overflow-hidden bg-brand-white min-h-svh pt-32 pb-20 font-sans"
      data-scroll-section
    >
      <div ref={bgRef} className="absolute inset-0 z-0 w-full h-[130%]">
        <Image
          src="/otherimage/homeimg.png"
          alt="Luxury Estate Background"
          fill
          priority
          className="object-cover object-center w-full h-full"
        />
        <div className="absolute inset-0 bg-white/55 backdrop-blur-[2px] z-10" />
        <div className="absolute inset-0 bg-linear-to-b from-white/10 via-white/50 to-brand-white z-10" />
      </div>

      <div className="relative z-20 max-w-6xl mx-auto text-center flex flex-col items-center w-full px-4 mb-auto mt-4 md:mt-10">
        
        <motion.div
          initial="hidden" animate="visible" variants={textVariants}
          className="flex items-center gap-2 backdrop-blur-md"
        >
          
          <span className="text-brand-dark font-bold text-[10px] md:text-xs uppercase tracking-widest">Global Elite Network</span>
        </motion.div>

        <motion.h1
          initial="hidden" animate="visible" variants={textVariants}
          className="text-[40px] sm:text-6xl md:text-[80px] lg:text-[90px] font-black tracking-tight text-brand-dark mb-8 leading-[1.05]"
        >
          Find A Home That <br className="hidden md:block" />
          Suits Your{" "}
          <span className="inline-flex items-center justify-center bg-white border-2 border-gray-100 shadow-[0_10px_20px_rgba(0,0,0,0.05)] rounded-[1.2rem] md:rounded-4xl w-12.5 h-12.5 sm:w-17.5 sm:h-17.5 md:w-22.5 md:h-22.5 mx-1 md:mx-3 align-middle transform hover:scale-105 hover:border-brand-teal transition-all duration-300">
            <FiHome className="text-2xl sm:text-3xl md:text-5xl text-brand-teal" />
          </span>{" "}
          Lifestyle.
        </motion.h1>

        <motion.div
          initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
          className="hidden md:flex w-full max-w-225 bg-white rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-gray-100 p-2 items-center relative z-40 mb-12"
        >
          {activeDropdown && (
            <div className="fixed inset-0 z-30" onClick={() => setActiveDropdown(null)} />
          )}

          <div className="flex-1 flex items-center relative z-40 h-16 divide-x divide-gray-100">
            {Object.keys(filterOptions).map((key) => (
              <div
                key={key}
                className="relative flex-1 h-full flex flex-col justify-center px-8 cursor-pointer group hover:bg-gray-50 transition-colors first:rounded-l-full"
                onClick={() => setActiveDropdown(activeDropdown === key ? null : key)}
              >
                <span className="text-gray-400 text-[10px] uppercase tracking-widest font-extrabold block mb-0.5">
                  {key}
                </span>
                <div className="flex items-center justify-between text-brand-dark font-black text-sm lg:text-base">
                  <span className="truncate">{selections[key]}</span>
                  <FiChevronDown className={`text-xs text-brand-teal transition-transform duration-300 ${activeDropdown === key ? "rotate-180" : ""}`} />
                </div>

                <AnimatePresence>
                  {activeDropdown === key && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 15 }} transition={{ duration: 0.2 }}
                      className="absolute top-[calc(100%+16px)] left-0 w-full min-w-60 bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100 py-3 z-50 overflow-hidden"
                      onClick={(e) => e.stopPropagation()} 
                    >
                      {filterOptions[key].map((option) => (
                        <div
                          key={option}
                          onClick={() => handleSelect(key, option)}
                          className="px-6 py-3 hover:bg-gray-50 cursor-pointer text-brand-dark font-bold text-sm transition-colors flex items-center justify-between group/opt"
                        >
                          <span className={selections[key] === option ? "text-brand-teal" : ""}>{option}</span>
                          {selections[key] === option && <div className="w-2 h-2 rounded-full bg-brand-teal"></div>}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <button 
            onClick={handleSearch}
            className="h-16 px-10 bg-brand-teal hover:bg-[#2c7d7b] text-white font-bold rounded-full flex items-center justify-center transition-all duration-300 active:scale-95 shadow-lg shadow-brand-teal/30 shrink-0 ml-2 z-40 gap-2"
          >
            <FiSearch className="text-xl" /> Search
          </button>
        </motion.div>

        <motion.div
          initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
          className="md:hidden w-full max-w-sm z-30 mb-8"
        >
          <button
            onClick={() => setIsMobileModalOpen(true)}
            className="w-full bg-white rounded-full shadow-[0_15px_30px_rgba(0,0,0,0.06)] border border-gray-100 p-4 flex items-center gap-4 active:scale-95 transition-transform"
          >
            <div className="w-10 h-10 bg-brand-light rounded-full flex items-center justify-center shrink-0">
               <FiSearch className="text-xl text-brand-teal" />
            </div>
            <div className="flex flex-col items-start text-left overflow-hidden w-full">
              <span className="text-brand-dark font-black text-[15px]">Where to?</span>
              <span className="text-brand-dark/50 text-xs font-bold truncate w-full">
                {selections.location} • {selections.type}
              </span>
            </div>
          </button>
        </motion.div>

      </div>

      <AnimatePresence>
        {isMobileModalOpen && (
          <motion.div
            initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-0 bg-brand-white z-100 flex flex-col md:hidden font-sans"
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-white shadow-sm z-10">
              <button 
                onClick={() => setIsMobileModalOpen(false)} 
                className="p-3 bg-brand-light hover:bg-gray-200 transition-colors rounded-full active:scale-95"
              >
                <FiX className="text-xl text-brand-dark" />
              </button>
              <span className="font-black text-brand-dark text-lg">Search Filters</span>
              <button 
                onClick={() => {
                  setSelections({ category: "Buy", location: "All Regions", type: "Any Type" });
                }}
                className="text-sm font-bold text-brand-dark/50 hover:text-brand-dark"
              >
                Clear
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6 pb-28 bg-brand-light">
              {Object.keys(filterOptions).map((key) => (
                <div key={key} className="flex flex-col gap-4 bg-white p-6 rounded-4xl shadow-sm border border-gray-100">
                  <h3 className="text-brand-dark font-black text-base capitalize mb-1">{key}</h3>
                  <div className="flex flex-wrap gap-2.5">
                    {filterOptions[key].map((option) => {
                      const isSelected = selections[key] === option;
                      return (
                        <button
                          key={option}
                          onClick={() => handleSelect(key, option)}
                          className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all border-2 ${
                            isSelected
                              ? "bg-brand-teal/10 text-brand-teal border-brand-teal shadow-sm transform scale-105"
                              : "bg-white text-brand-dark/60 border-gray-100 hover:border-gray-200"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="absolute bottom-0 left-0 w-full p-4 border-t border-gray-100 bg-white shadow-[0_-10px_30px_rgba(0,0,0,0.05)] z-10">
              <button
                onClick={handleSearch}
                className="w-full bg-brand-teal text-white rounded-full py-4 font-black text-lg flex items-center justify-center gap-2 shadow-lg shadow-brand-teal/30 active:scale-95 transition-transform"
              >
                <FiSearch className="text-xl" /> View Results
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}