// File: components/sections/Testimonials.js
"use client";

import { useRef } from "react";
import Image from "next/image";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { motion } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Savannah Nguyen",
    role: "Property Investor",
    quote: "The entire process was flawless. Their attention to detail and understanding of modern aesthetics is second to none. We found our dream home faster than we ever thought possible.",
    propertyImage: "/otherimage/property1.png",
    avatar: "/otherimage/avatar1.png",
    rating: 5
  },
  {
    id: 2,
    name: "Cameron Williamson",
    role: "First-Time Buyer",
    quote: "Aethel Estates provided an unparalleled level of service. They guided us through every step of acquiring our Manhattan penthouse with absolute transparency and professionalism.",
    propertyImage: "/otherimage/property2.png",
    avatar: "/otherimage/avatar2.png",
    rating: 5
  },
  {
    id: 3,
    name: "Brooklyn Simmons",
    role: "Luxury Estate Seller",
    quote: "Selling our family estate was a big decision. The team managed the listing discreetly and found the perfect international buyer within weeks. Truly exceptional service.",
    propertyImage: "/otherimage/property3.png",
    avatar: "/otherimage/avatar3.png",
    rating: 5
  }
];

export default function Testimonials() {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = sliderRef.current.clientWidth * 0.8;
      if (direction === "left") {
        sliderRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        sliderRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  return (
    <section className="py-20 md:py-28 bg-brand-white overflow-hidden font-sans relative" data-scroll-section>
      
      <div className="absolute top-20 right-[-5%] w-75 h-75 bg-brand-yellow/10 rounded-full blur-[100px] pointer-events-none hidden md:block"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        
        <div className="mb-10 md:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <div className="flex items-center justify-center md:justify-start gap-2 mb-3 md:mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-teal"></div>
              <span className="text-brand-teal uppercase tracking-[0.2em] md:tracking-[0.3em] text-[10px] md:text-xs font-bold">
                Success Stories
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-dark tracking-tight mb-2">
              What Our Clients Say
            </h2>
            <p className="text-brand-dark/60 font-medium text-sm md:text-base">
              Trusted By Global Home Buyers & Sellers
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            className="hidden md:flex items-center gap-3 relative z-20 translate-y-4"
          >
            <button 
              onClick={() => scroll("left")}
              className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-gray-200 flex items-center justify-center text-brand-dark hover:bg-brand-teal hover:text-white hover:border-brand-teal transition-colors bg-brand-light active:scale-95 shadow-sm"
            >
              <FiArrowLeft className="text-xl" />
            </button>
            <button 
              onClick={() => scroll("right")}
              className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-brand-teal text-white flex items-center justify-center hover:bg-[#2c7d7b] transition-colors shadow-lg shadow-brand-teal/30 active:scale-95"
            >
              <FiArrowRight className="text-xl" />
            </button>
          </motion.div>
        </div>

        <div className="relative -mx-4 md:mx-0 px-4 md:px-0">
          <div 
            ref={sliderRef}
            className="flex gap-4 md:gap-8 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-8 pt-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }} 
          >
            {testimonials.map((testimonial) => (
              <motion.div 
                key={testimonial.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="w-full min-w-full md:min-w-[85%] lg:min-w-[75%] shrink-0 snap-center flex flex-col md:flex-row items-center gap-6 md:gap-10 bg-brand-light rounded-4xl md:rounded-[40px] p-4 md:p-6 lg:p-8 shadow-sm border border-gray-100"
              >
                
                <div className="w-full md:w-[45%] h-62.5 sm:h-75 md:h-87.5 relative rounded-3xl md:rounded-4xl overflow-hidden shrink-0 shadow-md">
                  <Image 
                    src={testimonial.propertyImage} 
                    alt="Purchased Property" 
                    fill 
                    className="object-cover" 
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent"></div>
                </div>

                <div className="w-full md:w-[55%] flex flex-col justify-center px-2 sm:px-4 md:px-0">
                  
                  <div className="flex items-center gap-1.5 mb-4 md:mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-brand-yellow text-xl md:text-2xl drop-shadow-sm">★</span>
                    ))}
                  </div>

                  <p className="text-lg md:text-[22px] font-bold text-brand-dark leading-relaxed mb-8 md:mb-10 tracking-tight">
                    &quot;{testimonial.quote}&quot;
                  </p>

                  <div className="flex items-center gap-4 border-t border-gray-200 pt-6">
                    <div className="w-12 h-12 md:w-14 md:h-14 relative rounded-full overflow-hidden shrink-0 shadow-sm border-2 border-white ring-1 ring-gray-200">
                      <Image 
                        src={testimonial.avatar} 
                        alt={testimonial.name} 
                        fill 
                        className="object-cover" 
                      />
                    </div>
                    <div className="flex flex-col">
                      <h4 className="text-base md:text-[17px] font-black text-brand-dark leading-tight mb-0.5">
                        {testimonial.name}
                      </h4>
                      <span className="text-xs md:text-[13px] text-brand-teal font-bold uppercase tracking-wider">
                        {testimonial.role}
                      </span>
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="md:hidden flex items-center justify-center gap-4 mt-4">
          <button 
            onClick={() => scroll("left")}
            className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-brand-dark bg-brand-light shadow-sm active:scale-95 transition-transform"
          >
            <FiArrowLeft className="text-lg" />
          </button>
          <button 
            onClick={() => scroll("right")}
            className="w-12 h-12 rounded-full bg-brand-teal text-white flex items-center justify-center shadow-lg shadow-brand-teal/30 active:scale-95 transition-transform"
          >
            <FiArrowRight className="text-lg" />
          </button>
        </div>

      </div>
    </section>
  );
}