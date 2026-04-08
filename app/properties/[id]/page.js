// File: app/properties/[id]/page.js
"use client";

import { useState } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiMapPin, FiGrid, FiMaximize, FiArrowLeft, FiHeart, FiShare2, FiCheckCircle, FiCheck, FiX } from "react-icons/fi";
import { properties } from "@/data/properties"; 

export default function PropertyDetails() {
  const params = useParams();
  const router = useRouter();

  const [isSaved, setIsSaved] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const property = properties.find((p) => p.id === params.id);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: property?.title || "Aethel Estates Property",
          url: window.location.href,
        });
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  if (!property) {
    return (
      <div className="min-h-screen bg-brand-white flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-brand-light border-t-brand-teal rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-brand-white pt-28 md:pt-32 pb-24 font-sans relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        
        {/* TOP ACTIONS BAR */}
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <button 
            onClick={() => router.back()} 
            className="flex items-center gap-2 text-sm font-bold text-brand-dark/50 hover:text-brand-teal transition-colors bg-brand-light px-4 py-2 rounded-full"
          >
            <FiArrowLeft className="text-lg" /> Back
          </button>
          
          <div className="flex gap-3 md:gap-4">
            <button 
              onClick={() => setIsSaved(!isSaved)}
              className={`flex items-center gap-2 text-sm font-bold bg-brand-light px-4 py-2 rounded-full transition-colors active:scale-95 ${
                isSaved ? "text-red-500" : "text-brand-dark/70 hover:text-red-500"
              }`}
            >
              <FiHeart className={`text-lg ${isSaved ? "fill-current" : ""}`} /> 
              <span className="hidden sm:inline">{isSaved ? "Saved" : "Save"}</span>
            </button>
            <button 
              onClick={handleShare}
              className="flex items-center gap-2 text-sm font-bold text-brand-dark/70 hover:text-brand-teal bg-brand-light px-4 py-2 rounded-full transition-colors active:scale-95"
            >
              {copySuccess ? <FiCheck className="text-lg text-green-500" /> : <FiShare2 className="text-lg" />}
              <span className="hidden sm:inline">{copySuccess ? "Copied!" : "Share"}</span>
            </button>
          </div>
        </div>

        {/* HERO IMAGE GRID */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="relative w-full h-[40vh] sm:h-[50vh] md:h-[60vh] flex md:grid md:grid-cols-4 gap-2 md:gap-4 rounded-3xl md:rounded-[2.5rem] overflow-x-auto md:overflow-hidden snap-x snap-mandatory hide-scrollbar mb-10 md:mb-16"
        >
          <div className="relative h-full w-[90vw] md:w-full shrink-0 md:col-span-2 snap-center rounded-3xl md:rounded-none overflow-hidden group">
            <Image src={property.gallery[0]} alt={property.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute top-4 left-4 md:hidden bg-brand-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-brand-dark">
              {property.category}
            </div>
          </div>

          <div className="hidden md:flex flex-col gap-4 col-span-1 h-full">
            <div className="relative h-[calc(50%-8px)] w-full overflow-hidden rounded-bl-none group"><Image src={property.gallery[1]} alt="Interior 1" fill className="object-cover group-hover:scale-105 transition-transform duration-700" /></div>
            <div className="relative h-[calc(50%-8px)] w-full overflow-hidden group"><Image src={property.gallery[2]} alt="Interior 2" fill className="object-cover group-hover:scale-105 transition-transform duration-700" /></div>
          </div>
          <div className="hidden md:flex flex-col gap-4 col-span-1 h-full">
            <div className="relative h-[calc(50%-8px)] w-full overflow-hidden rounded-tr-[2.5rem] group"><Image src={property.gallery[3]} alt="Interior 3" fill className="object-cover group-hover:scale-105 transition-transform duration-700" /></div>
            <div className="relative h-[calc(50%-8px)] w-full overflow-hidden rounded-br-[2.5rem] group"><Image src={property.gallery[4]} alt="Interior 4" fill className="object-cover group-hover:scale-105 transition-transform duration-700" /></div>
          </div>

          <div className="md:hidden relative h-full w-[90vw] shrink-0 snap-center rounded-3xl overflow-hidden">
            <Image src={property.gallery[1]} alt="Interior 1" fill className="object-cover" />
          </div>
          <div className="md:hidden relative h-full w-[90vw] shrink-0 snap-center rounded-3xl overflow-hidden">
            <Image src={property.gallery[2]} alt="Interior 2" fill className="object-cover" />
          </div>

          <button 
            onClick={() => setShowGallery(true)}
            className="hidden md:flex absolute bottom-6 right-6 bg-brand-white text-brand-dark px-6 py-3 rounded-full font-bold shadow-[0_10px_30px_rgba(0,0,0,0.1)] text-sm items-center gap-2 hover:bg-brand-light transition-colors border border-gray-100 active:scale-95"
          >
            <FiGrid /> Show all photos
          </button>
        </motion.div>

        {/* PROPERTY DETAILS CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
          
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 text-brand-teal text-xs sm:text-sm uppercase tracking-widest font-bold mb-4">
              <span className="bg-brand-teal/10 px-3 py-1 rounded-md">{property.category}</span>
              <div className="flex items-center gap-1.5"><FiMapPin className="text-lg" /> <span>{property.address}</span></div>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-dark mb-6 leading-tight tracking-tight">
              {property.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 md:gap-10 border-y border-brand-light py-6 md:py-8 mb-10 text-brand-dark font-bold text-base md:text-lg">
              <div className="flex items-center gap-3"><div className="w-10 h-10 bg-brand-light rounded-full flex items-center justify-center"><FiGrid className="text-xl text-brand-teal" /></div> {property.bedrooms} Bedrooms</div>
              <div className="flex items-center gap-3"><div className="w-10 h-10 bg-brand-light rounded-full flex items-center justify-center"><FiGrid className="text-xl text-brand-teal" /></div> {property.bathrooms} Bathrooms</div>
              <div className="flex items-center gap-3"><div className="w-10 h-10 bg-brand-light rounded-full flex items-center justify-center"><FiMaximize className="text-xl text-brand-teal" /></div> {property.area}</div>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-black text-brand-dark mb-4">About this property</h2>
              <p className="text-brand-dark/70 text-base md:text-lg leading-relaxed font-medium">
                {property.description}
              </p>
            </div>

            <div className="mb-12 pb-24 lg:pb-0">
              <h2 className="text-2xl font-black text-brand-dark mb-6">What this place offers</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-4">
                {["Private Infinity Pool", "Smart Home System", "Chef's Kitchen", "Ocean/City Views", "Private Cinema", "24/7 Security", "Private Garage", "Landscaped Gardens"].map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-4 text-brand-dark/80 font-medium">
                    <div className="w-8 h-8 rounded-full bg-brand-teal/10 flex items-center justify-center text-brand-teal">
                      <FiCheckCircle className="text-lg" />
                    </div>
                    {amenity}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR (Desktop) */}
          <div className="hidden lg:block lg:col-span-1 relative">
            <div className="sticky top-32 bg-brand-white rounded-4xl border border-brand-light shadow-[0_20px_50px_rgba(0,0,0,0.06)] p-8">
              
              <div className="mb-8 border-b border-brand-light pb-6">
                <span className="text-brand-dark/50 font-bold uppercase tracking-wider text-[11px]">Asking Price</span>
                <h3 className="text-4xl font-black text-brand-dark mt-1">{property.price}</h3>
              </div>
              
              <button className="w-full bg-brand-teal text-white py-4 rounded-full font-bold text-base hover:bg-brand-teal/90 transition-colors mb-4 shadow-lg shadow-brand-teal/30 active:scale-95">
                Schedule a Tour
              </button>
              <button className="w-full bg-brand-light text-brand-dark border border-transparent hover:border-gray-200 py-4 rounded-full font-bold text-base transition-colors active:scale-95">
                Contact Agent
              </button>

              <div className="mt-8 flex items-center gap-4 p-4 bg-brand-light rounded-2xl">
                 <div className="w-12 h-12 rounded-full bg-gray-300 overflow-hidden relative shrink-0">
                    <Image src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=150&auto=format&fit=crop" alt="Agent" fill className="object-cover" />
                 </div>
                 <div>
                   <p className="text-sm font-bold text-brand-dark">Sarah Jenkins</p>
                   <p className="text-[11px] font-bold text-brand-teal uppercase tracking-wider">Lead Advisor</p>
                 </div>
              </div>

              <p className="text-center text-[11px] font-bold text-brand-dark/40 mt-6 leading-relaxed">
                No commitment required. Our advisory team is ready to answer your questions.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* MOBILE BOTTOM CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 w-full bg-brand-white border-t border-brand-light p-4 px-6 flex justify-between items-center z-50 shadow-[0_-10px_30px_rgba(0,0,0,0.08)]">
        <div className="flex flex-col">
          <span className="text-brand-dark/50 font-bold text-[10px] uppercase tracking-wider">Price</span>
          <span className="text-xl font-black text-brand-dark">{property.price}</span>
        </div>
        <button className="bg-brand-teal text-white px-8 py-3.5 rounded-full font-bold text-sm shadow-lg shadow-brand-teal/30 hover:bg-brand-teal/90 active:scale-95 transition-transform">
          Contact Agent
        </button>
      </div>

      {/* FULLSCREEN IMAGE GALLERY MODAL */}
      <AnimatePresence>
        {showGallery && (
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-100 bg-brand-white overflow-y-auto"
          >
            <div className="sticky top-0 w-full bg-brand-white/90 backdrop-blur-md px-6 py-4 flex justify-between items-center z-10 border-b border-brand-light shadow-sm">
              <h2 className="text-xl font-black text-brand-dark">Property Gallery</h2>
              <button 
                onClick={() => setShowGallery(false)} 
                className="p-3 bg-brand-light hover:bg-gray-200 rounded-full text-brand-dark active:scale-95 transition-transform"
              >
                <FiX className="text-xl" />
              </button>
            </div>
            <div className="max-w-4xl mx-auto p-4 sm:p-6 flex flex-col gap-6">
              {property.gallery.map((img, idx) => (
                <div key={idx} className="relative w-full aspect-video rounded-3xl overflow-hidden bg-brand-light">
                  <Image src={img} alt={`Gallery Image ${idx + 1}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}