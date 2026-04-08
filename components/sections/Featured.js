// File: components/sections/Featured.js
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { properties } from "@/data/properties"; 
import PropertyCard from "@/components/ui/PropertyCard"; 

export default function Featured() {
  const featuredProperties = properties.slice(0, 4);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  return (
    <section className="py-20 md:py-28 bg-brand-white relative z-10 overflow-hidden font-sans" data-scroll-section>
      
      <div className="absolute top-0 right-[-10%] w-75 h-75 bg-brand-teal/5 rounded-full blur-[100px] pointer-events-none hidden md:block"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-10 md:mb-14 gap-6 text-center md:text-left">
          
          <div>
            <motion.div 
              initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="flex items-center justify-center md:justify-start gap-2 mb-3 md:mb-4"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-brand-teal"></div>
              <span className="text-brand-teal uppercase tracking-[0.2em] md:tracking-[0.3em] text-[10px] md:text-xs font-bold">
                Handpicked Homes
              </span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-dark tracking-tight leading-tight"
            >
              Featured Properties
            </motion.h2>
          </div>
          
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <Link 
              href="/properties"
              className="hidden md:flex px-8 py-3.5 bg-brand-light text-brand-dark rounded-full font-bold text-sm items-center gap-2 hover:bg-brand-teal hover:text-white transition-colors active:scale-95 shadow-sm hover:shadow-md"
            >
              View All Collection <FiArrowRight />
            </Link>
          </motion.div>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {featuredProperties.map((property, index) => (
             <PropertyCard key={property.id} property={property} index={index} />
          ))}
        </motion.div>

        <div className="mt-10 flex justify-center md:hidden">
          <Link 
            href="/properties"
            className="w-full sm:w-auto px-8 py-4 bg-brand-light text-brand-dark rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:bg-brand-teal hover:text-white transition-colors active:scale-95 shadow-sm"
          >
            Explore All Properties <FiArrowRight />
          </Link>
        </div>
        
      </div>
    </section>
  );
}