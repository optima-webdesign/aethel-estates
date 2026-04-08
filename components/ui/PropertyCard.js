// File: components/ui/PropertyCard.js
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";

export default function PropertyCard({ property, index }) {
  const fakeRating = (4.9 - ((index % 5) * 0.15)).toFixed(1);

  return (
    <motion.div
      layout 
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: "easeOut" }}
      className="w-full"
    >
      <Link 
        href={`/properties/${property.id}`} 
        className="group block relative w-full h-100 md:h-112.5 rounded-3xl md:rounded-4xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_rgba(56,156,154,0.15)] transition-all duration-500"
      >
        
        <Image 
          src={property.image} 
          alt={property.title} 
          fill 
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105" 
        />
        
        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent pointer-events-none"></div>

        <div className="absolute top-5 left-0 w-full px-5 flex justify-between items-center z-10 pointer-events-none">
          <div className="bg-white/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold text-[#1D1D1D] flex items-center gap-1.5 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#389C9A]"></span> 
            {property.category === "Rent" ? "For Rent" : "For Sale"}
          </div>
          <div className="flex items-center gap-1 text-white font-bold text-xs sm:text-sm drop-shadow-md">
            <FiStar className="text-[#FEDB71] fill-[#FEDB71]" /> {fakeRating}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full p-6 sm:p-8 flex flex-col z-10">
          
          <h3 className="text-2xl sm:text-[28px] font-black text-white mb-1 drop-shadow-md tracking-tight">
            {property.price}
          </h3>
          
          <p className="text-white font-bold text-[15px] sm:text-base leading-snug drop-shadow-md group-hover:text-[#FEDB71] transition-colors line-clamp-1 mb-1">
            {property.title}
          </p>
          
          <p className="text-white/70 text-xs font-medium truncate mb-5 drop-shadow-sm">
            {property.location}
          </p>

          <div className="flex items-center text-white/90 text-xs font-bold pt-4 border-t border-white/20 gap-3 sm:gap-4">
            <span>{property.bedrooms} Bed</span>
            <span className="text-white/30 font-light">|</span>
            <span>{property.bathrooms} Bath</span>
            <span className="text-white/30 font-light">|</span>
            <span className="truncate">{property.area.replace(' sqft', ' sq ft')}</span>
          </div>

        </div>

      </Link>
    </motion.div>
  );
}