// File: components/sections/PopularRegions.js
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useAnimation, useInView } from "framer-motion";
import { useRef, useEffect } from "react";

const globalRegions = [
  {
    name: "United States",
    image: "/globalRegions/usa.png",
    query: "USA",
  },
  {
    name: "United Arab Emirates",
    image: "/globalRegions/uae.png",
    query: "UAE",
  },
  {
    name: "United Kingdom",
    image: "/globalRegions/uk.png",
    query: "UK",
  },
  {
    name: "France",
    image: "/globalRegions/france.png",
    query: "France",
  },
  {
    name: "Switzerland",
    image: "/globalRegions/switzerland.png",
    query: "Switzerland",
  },
  {
    name: "Italy",
    image: "/globalRegions/italy.png",
    query: "Italy",
  },
  {
    name: "Canada",
    image: "/globalRegions/canada.png",
    query: "Canada",
  },
  {
    name: "Australia",
    image: "/globalRegions/australia.png",
    query: "Australia",
  }
];

export default function PopularRegions() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, x: 20 },
    visible: { opacity: 1, scale: 1, x: 0, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <section className="relative w-full bg-brand-white py-20 md:py-28 overflow-hidden font-sans" data-scroll-section>
      
      <style jsx global>{`
        .horizontal-scroll::-webkit-scrollbar {
          height: 6px;
        }
        .horizontal-scroll::-webkit-scrollbar-track {
          background: transparent; 
        }
        .horizontal-scroll::-webkit-scrollbar-thumb {
          background-color: #E5E7EB;
          border-radius: 10px;
        }
        .horizontal-scroll:hover::-webkit-scrollbar-thumb {
          background-color: var(--color-brand-teal);
        }
      `}</style>

      <div className="flex flex-col w-full">
        
        <div className="text-center mb-10 md:mb-16 px-4">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-teal"></div>
            <span className="text-brand-teal uppercase tracking-[0.2em] md:tracking-[0.3em] text-[10px] md:text-xs font-bold">
              Global Network
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-dark tracking-tight">
            Explore by Country
          </h2>
        </div>

        <div className="w-full relative px-4 md:px-12">
          <div className="absolute top-0 left-0 w-8 md:w-20 h-full bg-linear-to-r from-brand-white to-transparent z-10 pointer-events-none"></div>
          <div className="absolute top-0 right-0 w-8 md:w-20 h-full bg-linear-to-l from-brand-white to-transparent z-10 pointer-events-none"></div>

          <motion.div
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={containerVariants}
            className="flex flex-nowrap items-center gap-6 md:gap-10 w-full overflow-x-auto horizontal-scroll pb-8 pt-4 px-4"
          >
            {globalRegions.map((region, index) => (
              <motion.div 
                key={index} 
                variants={itemVariants} 
                className="flex flex-col items-center group shrink-0 w-35 md:w-50"
              >
                <Link 
                  href={`/properties?location=${region.query}`} 
                  className="relative w-35 h-35 md:w-50 md:h-50 rounded-full overflow-hidden shadow-[0_15px_30px_rgba(0,0,0,0.08)] cursor-pointer border-[5px] border-white ring-1 ring-gray-100 group-hover:ring-brand-teal/50 transition-all duration-500"
                >
                  <Image
                    src={region.image}
                    alt={region.name}
                    fill
                    sizes="(max-width: 768px) 140px, 200px"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  <div className="absolute inset-0 bg-linear-to-t from-brand-dark/70 via-brand-dark/10 to-transparent group-hover:from-brand-teal/80 transition-colors duration-500"></div>
                  
                  <div className="absolute inset-0 flex items-center justify-center p-4">
                    <h3 className="text-white text-center text-sm md:text-xl font-black tracking-wide drop-shadow-lg group-hover:-translate-y-1 transition-transform duration-300 leading-tight">
                      {region.name}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}