// File: components/sections/MapListings.js
"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { properties } from "@/data/properties";
import dynamic from "next/dynamic";
import { FiSearch } from "react-icons/fi"; 

const DynamicMap = dynamic(() => import("./MapComponent"), { 
  ssr: false,
  loading: () => <div className="flex items-center justify-center h-full text-brand-teal font-bold animate-pulse">Loading Interactive Map...</div>
});

export default function MapListings() {
  const [filters, setFilters] = useState({
    category: "Rent/Buy", 
    location: "All Regions",
    type: "Any Type",
  });

  const [hoveredProperty, setHoveredProperty] = useState(null);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setHoveredProperty(null); 
  };

  const filteredProperties = useMemo(() => {
    return properties.filter((prop) => {
      const matchCategory = filters.category === "Rent/Buy" || prop.category === filters.category;
      const matchLocation = filters.location === "All Regions" || prop.location.includes(filters.location);
      const matchType = filters.type === "Any Type" || prop.type === filters.type;
      
      return matchCategory && matchLocation && matchType;
    });
  }, [filters]);

  const activeProperty = hoveredProperty || (filteredProperties.length > 0 ? filteredProperties[0] : null);

  return (
    <section className="py-16 md:py-24 bg-brand-white relative z-10 overflow-hidden font-sans" data-scroll-section>
      
      <style jsx global>{`
        .sleek-scroll::-webkit-scrollbar {
          width: 6px; 
        }
        .sleek-scroll::-webkit-scrollbar-track {
          background: var(--color-brand-light); 
          border-radius: 10px;
        }
        .sleek-scroll::-webkit-scrollbar-thumb {
          background-color: #D1D5DB; 
          border-radius: 10px;
        }
        .sleek-scroll:hover::-webkit-scrollbar-thumb {
          background-color: var(--color-brand-teal); 
        }
        .sleek-scroll {
          scrollbar-width: thin;
          scrollbar-color: var(--color-brand-teal) var(--color-brand-light);
        }
      `}</style>

      <div className="max-w-full xl:max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-8 gap-6 text-center md:text-left">
          <div>
            <span className="text-brand-teal uppercase tracking-[0.2em] text-[10px] md:text-xs font-bold mb-3 block">
              Discover Homes
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-brand-dark tracking-tight mb-2">
              Explore by Map
            </h2>
          </div>
          <Link href="/properties" className="px-8 py-3.5 bg-brand-light text-brand-dark rounded-full font-bold text-sm hover:bg-brand-teal hover:text-white transition-colors active:scale-95 shadow-sm border border-gray-100">
            View Full Directory
          </Link>
        </div>

        <div className="bg-white rounded-2xl md:rounded-full border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)] p-2 mb-10 overflow-x-auto hide-scrollbar">
          <div className="flex flex-col md:flex-row items-center divide-y md:divide-y-0 md:divide-x divide-gray-200 min-w-max px-2 md:px-6 w-full">
            
            <div className="px-6 py-4 md:py-2 flex flex-col w-full md:w-auto relative cursor-pointer group flex-1">
              <label className="text-[10px] uppercase font-bold text-gray-400">Category</label>
              <select 
                value={filters.category} 
                onChange={(e) => handleFilterChange("category", e.target.value)}
                className="bg-transparent font-black text-brand-dark outline-none cursor-pointer appearance-none text-sm pt-1 w-full z-10"
              >
                <option value="Rent/Buy">Rent/Buy</option>
                <option value="Buy">Buy</option>
                <option value="Rent">Rent</option>
                <option value="Off-Plan">Off-Plan</option>
              </select>
              <span className="absolute right-6 bottom-3 pointer-events-none text-brand-teal font-bold text-xs">v</span>
            </div>

            <div className="px-6 py-4 md:py-2 flex flex-col w-full md:w-auto relative cursor-pointer group flex-1">
              <label className="text-[10px] uppercase font-bold text-gray-400">Location</label>
              <select 
                value={filters.location} 
                onChange={(e) => handleFilterChange("location", e.target.value)}
                className="bg-transparent font-black text-brand-dark outline-none cursor-pointer appearance-none text-sm pt-1 w-full z-10"
              >
                <option value="All Regions">All Regions</option>
                <option value="New York">New York</option>
                <option value="Dubai">Dubai</option>
                <option value="London">London</option>
                <option value="New Jersey">New Jersey</option>
                <option value="California">California</option>
              </select>
              <span className="absolute right-6 bottom-3 pointer-events-none text-brand-teal font-bold text-xs">v</span>
            </div>

            <div className="px-6 py-4 md:py-2 flex flex-col w-full md:w-auto relative cursor-pointer group flex-1">
              <label className="text-[10px] uppercase font-bold text-gray-400">Property Type</label>
              <select 
                value={filters.type} 
                onChange={(e) => handleFilterChange("type", e.target.value)}
                className="bg-transparent font-black text-brand-dark outline-none cursor-pointer appearance-none text-sm pt-1 w-full z-10"
              >
                <option value="Any Type">Any Type</option>
                <option value="Luxury Villa">Luxury Villa</option>
                <option value="Penthouse">Penthouse</option>
                <option value="Mansion">Mansion</option>
                <option value="Apartment">Apartment</option>
                <option value="Luxury Cabin">Luxury Cabin</option>
              </select>
              <span className="absolute right-6 bottom-3 pointer-events-none text-brand-teal font-bold text-xs">v</span>
            </div>

            <div className="flex items-center gap-2 p-2 shrink-0 md:ml-auto w-full md:w-auto mt-4 md:mt-0">
              <button 
                className="bg-brand-teal hover:bg-[#2c7d7b] text-white px-10 py-3.5 rounded-full text-sm font-bold transition-all shadow-lg shadow-brand-teal/20 active:scale-95 w-full md:w-auto"
                onClick={() => {
                  console.log("Searching with filters:", filters);
                }}
              >
                Search
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 xl:gap-10 h-200 xl:h-195">
          
          <div className="xl:col-span-5 flex flex-col gap-4 md:gap-5 overflow-y-auto pr-4 sleek-scroll pb-6 xl:pb-0 h-100 xl:h-full order-2 xl:order-1 relative">
            
            {filteredProperties.length > 0 ? (
              filteredProperties.map((prop) => {
                const isActive = activeProperty?.id === prop.id;
                
                return (
                  <div 
                    key={prop.id}
                    onMouseEnter={() => setHoveredProperty(prop)}
                    onMouseLeave={() => setHoveredProperty(null)}
                    className="group py-1"
                  >
                    <Link href={`/properties/${prop.id}`}>
                      <motion.div 
                        className={`flex flex-col sm:flex-row bg-brand-white rounded-3xl md:rounded-4xl p-3 md:p-4 gap-4 md:gap-6 transition-all duration-300 cursor-pointer border-2 ${
                          isActive 
                            ? "border-brand-teal shadow-[0_15px_30px_rgba(56,156,154,0.15)] scale-[1.02] z-10 relative" 
                            : "border-transparent shadow-[0_5px_15px_rgba(0,0,0,0.04)] hover:shadow-[0_10px_25px_rgba(0,0,0,0.06)]"
                        }`}
                      >
                        <div className="relative w-full sm:w-40 md:w-50 h-40 md:h-45 rounded-3xl md:rounded-3xl overflow-hidden shrink-0 bg-gray-100">
                          <Image src={prop.image} alt={prop.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                          <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-brand-dark px-2.5 py-1 rounded-md text-[10px] font-bold shadow-sm flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-teal"></span>
                            For {prop.category === "Buy" ? "Sale" : "Rent"}
                          </div>
                        </div>

                        <div className="flex flex-col justify-center flex-1 py-1">
                          <h3 className="text-[22px] md:text-[28px] font-black text-brand-dark mb-1">{prop.price}</h3>
                          <h4 className="text-[13px] md:text-[15px] font-bold text-brand-dark/80 leading-snug mb-1 line-clamp-1">{prop.title}</h4>
                          <p className="text-[11px] md:text-xs text-brand-dark/50 font-medium mb-4 line-clamp-1">{prop.address}</p>
                          
                          <div className="flex items-center text-[11px] md:text-[13px] font-bold text-brand-dark/60 gap-3 mt-auto border-t border-brand-light pt-3">
                            <span>{prop.bedrooms} Bed</span> <span className="text-gray-300">|</span>
                            <span>{prop.bathrooms} Bath</span> <span className="text-gray-300">|</span>
                            <span className="truncate">{prop.area}</span>
                          </div>
                        </div>
                      </motion.div>
                    </Link>
                  </div>
                );
              })
            ) : (
              <div className="flex flex-col items-center justify-center text-center p-10 h-full border-2 border-dashed border-gray-200 rounded-3xl">
                 <div className="w-16 h-16 bg-brand-light rounded-full flex items-center justify-center mb-4">
                    <FiSearch className="text-2xl text-brand-teal" />
                 </div>
                 <h3 className="text-lg font-black text-brand-dark mb-2">No properties found</h3>
                 <p className="text-sm font-medium text-gray-400">Try adjusting your category, location, or type filters.</p>
              </div>
            )}
          </div>

          <div className="xl:col-span-7 relative bg-brand-light rounded-4xl md:rounded-[40px] overflow-hidden min-h-87.5 xl:min-h-full shadow-inner border border-gray-100 order-1 xl:order-2 z-0">
            
            <DynamicMap properties={filteredProperties} activeProperty={activeProperty} />
            
            <div className="absolute top-6 right-6 z-400 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-md border border-gray-100 flex items-center gap-2 pointer-events-none">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-teal opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-teal"></span>
              </span>
              <span className="text-xs font-bold text-brand-dark uppercase tracking-wider">Live Map</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}