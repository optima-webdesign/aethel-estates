// File: app/properties/page.js
"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiFilter, FiX, FiSearch } from "react-icons/fi";
import { properties } from "@/data/properties"; 
import PropertyCard from "@/components/ui/PropertyCard";

const filterOptions = {
  category: ["All", "Rent", "Buy", "Off-Plan"],
  location: ["All Locations", "Dubai, UAE", "New York, USA", "Toronto, Canada", "London, UK", "Redwood Forest", "Emerald Valley", "Crystal Lake"],
  type: ["All Types", "Luxury Villa", "Penthouse", "Mansion", "Apartment", "Luxury Cabin", "Villa"],
};

function PropertiesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [filters, setFilters] = useState({
    category: searchParams.get("category") || "All",
    location: searchParams.get("location") || "All Locations",
    type: searchParams.get("type") || "All Types",
  });

  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    const params = new URLSearchParams();
    if (newFilters.category !== "All") params.set("category", newFilters.category);
    if (newFilters.location !== "All Locations") params.set("location", newFilters.location);
    if (newFilters.type !== "All Types") params.set("type", newFilters.type);
    
    router.replace(`/properties?${params.toString()}`, { scroll: false });
  };

  const filteredProperties = useMemo(() => {
    return properties.filter((prop) => {
      const propCategory = prop.category ? prop.category.toLowerCase() : "";
      const filterCategory = filters.category === "All" ? "" : filters.category.toLowerCase();
      
      const matchCategory = filters.category === "All" || propCategory === filterCategory;
      const matchLocation = filters.location === "All Locations" || prop.location.includes(filters.location.split(',')[0]);
      const matchType = filters.type === "All Types" || prop.type === filters.type;
      
      return matchCategory && matchLocation && matchType;
    });
  }, [filters]);

  const clearFilters = () => {
    setFilters({ category: "All", location: "All Locations", type: "All Types" });
    router.replace("/properties", { scroll: false });
  };

  return (
    <div className="min-h-screen bg-brand-white pt-32 pb-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 lg:mb-12 gap-6">
          <div>
            <span className="text-brand-teal uppercase tracking-[0.2em] md:tracking-[0.3em] text-xs font-bold mb-3 block">
              Exclusive Collection
            </span>
            <h1 className="text-4xl md:text-[54px] font-black text-brand-dark tracking-tight leading-none">
              Premium Properties
            </h1>
          </div>
          
          <button 
            onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
            className="md:hidden flex items-center justify-center gap-2 bg-brand-light border border-gray-100 px-6 py-3.5 rounded-full font-bold text-sm text-brand-dark shadow-sm active:scale-95 transition-transform"
          >
            <FiFilter className="text-brand-teal" /> Filters
          </button>
        </div>

        <div className={`${isMobileFiltersOpen ? "block" : "hidden"} md:block bg-white rounded-3xl md:rounded-full border border-gray-200 shadow-sm mb-12 py-3 px-4 md:px-6 transition-all`}>
          <div className="flex flex-col md:flex-row items-center divide-y md:divide-y-0 md:divide-x divide-gray-100 w-full">
            
            <div className="flex flex-col flex-1 w-full px-4 py-3 md:py-1 relative group cursor-pointer hover:bg-gray-50 rounded-xl md:rounded-none transition-colors">
              <label className="text-[10px] md:text-xs uppercase font-bold text-gray-400 tracking-wider mb-1 cursor-pointer">Status</label>
              <select value={filters.category} onChange={(e) => handleFilterChange("category", e.target.value)} className="bg-transparent font-bold text-brand-dark text-sm md:text-base outline-none cursor-pointer appearance-none w-full z-10">
                {filterOptions.category.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
              <div className="absolute right-4 bottom-1/2 translate-y-3 pointer-events-none text-brand-teal">
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </div>

            <div className="flex flex-col flex-1 w-full px-4 py-3 md:py-1 relative group cursor-pointer hover:bg-gray-50 rounded-xl md:rounded-none transition-colors">
              <label className="text-[10px] md:text-xs uppercase font-bold text-gray-400 tracking-wider mb-1 cursor-pointer">Location</label>
              <select value={filters.location} onChange={(e) => handleFilterChange("location", e.target.value)} className="bg-transparent font-bold text-brand-dark text-sm md:text-base outline-none cursor-pointer appearance-none w-full z-10">
                {filterOptions.location.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
              <div className="absolute right-4 bottom-1/2 translate-y-3 pointer-events-none text-brand-teal">
                 <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </div>

            <div className="flex flex-col flex-1 w-full px-4 py-3 md:py-1 relative group cursor-pointer hover:bg-gray-50 rounded-xl md:rounded-none transition-colors">
              <label className="text-[10px] md:text-xs uppercase font-bold text-gray-400 tracking-wider mb-1 cursor-pointer">Property Type</label>
              <select value={filters.type} onChange={(e) => handleFilterChange("type", e.target.value)} className="bg-transparent font-bold text-brand-dark text-sm md:text-base outline-none cursor-pointer appearance-none w-full z-10">
                {filterOptions.type.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
              <div className="absolute right-4 bottom-1/2 translate-y-3 pointer-events-none text-brand-teal">
                 <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </div>

            <div className="flex justify-center md:justify-end shrink-0 px-6 py-4 md:py-0 w-full md:w-auto">
              <button onClick={clearFilters} className="text-sm font-bold text-brand-dark hover:text-red-500 transition-colors flex items-center justify-center gap-2 group w-full md:w-auto p-3 md:p-0 bg-gray-50 md:bg-transparent rounded-xl md:rounded-none">
                <FiX className="text-gray-400 group-hover:text-red-500 transition-colors" /> Clear All
              </button>
            </div>

          </div>
        </div>

        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            <AnimatePresence>
              {filteredProperties.map((property, index) => (
                <PropertyCard key={property.id} property={property} index={index} />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-20 md:py-32 text-center bg-brand-light rounded-4xl md:rounded-[48px] border border-gray-100 shadow-sm mx-2">
            <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
              <FiSearch className="text-3xl md:text-4xl text-brand-teal" />
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-brand-dark mb-3 px-4">No Properties Found</h2>
            <p className="text-brand-dark/60 font-medium mb-8 max-w-md px-6 text-sm md:text-base">We couldn&apos;t find any properties matching your exact criteria. Try adjusting your filters.</p>
            <button onClick={clearFilters} className="px-8 py-3.5 md:py-4 bg-brand-teal text-white rounded-full font-bold text-sm md:text-base shadow-lg shadow-brand-teal/30 hover:bg-[#2c7d7b] transition-transform active:scale-95">
              Show All Properties
            </button>
          </motion.div>
        )}

      </div>
    </div>
  );
}

export default function PropertiesPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-brand-white flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-brand-light border-t-brand-teal rounded-full animate-spin"></div>
      </div>
    }>
      <PropertiesContent />
    </Suspense>
  );
}