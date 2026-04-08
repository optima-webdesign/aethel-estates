// File: components/sections/AboutUs.js
"use client";

import Image from "next/image";
import Link from "next/link"; 
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

export default function AboutUs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 80 } },
  };

  return (
    <section className="relative w-full bg-brand-white pt-24 pb-20 px-4 sm:px-6 md:px-8 overflow-hidden font-sans" data-scroll-section>
      
      <div className="absolute top-0 right-[-10%] w-125 h-125 bg-brand-yellow/10 rounded-full blur-[120px] pointer-events-none hidden md:block"></div>
      <div className="absolute bottom-0 left-[-5%] w-100 h-100 bg-brand-teal/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto flex flex-col items-center justify-center relative z-10 text-center">
        
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col items-center max-w-4xl mb-12 md:mb-20"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-2 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-teal"></div>
            <span className="text-brand-teal uppercase tracking-[0.2em] md:tracking-[0.3em] text-[10px] md:text-xs font-bold">
              The Aethel Heritage
            </span>
          </motion.div>
          
          <motion.h2 variants={itemVariants} className="text-3xl sm:text-4xl md:text-[50px] lg:text-[60px] font-black text-brand-dark mb-6 md:mb-8 leading-[1.1] tracking-tight px-2">
            Redefining luxury real estate globally.
          </motion.h2>
          
          <motion.p variants={itemVariants} className="text-sm sm:text-base md:text-lg lg:text-[20px] text-brand-dark/70 font-medium leading-relaxed max-w-3xl mb-8 md:mb-10 px-4">
            Founded on the principles of discretion, integrity, and unparalleled market insight, Aethel Estates has grown into a premier destination for high-net-worth individuals seeking extraordinary properties. We believe that acquiring a luxury home is more than a transaction; it is the curation of a lifestyle.
          </motion.p>

          <motion.div variants={itemVariants} className="w-full px-4 sm:px-0">
            <Link 
              href="/about" 
              className="w-full sm:w-auto px-8 sm:px-10 py-4 bg-brand-dark hover:bg-black text-brand-yellow rounded-full font-black text-sm uppercase tracking-widest shadow-lg active:scale-95 items-center justify-center gap-3 transition-all inline-flex"
            >
              Read Our Full Story <FiArrowRight className="text-lg" />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-full aspect-square sm:aspect-video md:aspect-21/9 rounded-4xl md:rounded-[3rem] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.08)] group"
        >
          <Image
            src="/otherimage/aethel-estates-mansion.png"
            alt="Luxury Estate Exterior"
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent pointer-events-none"></div>

          <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6 md:p-12 z-10 pointer-events-none">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-8 md:gap-12 pb-2 md:pb-0 w-full">
              
               <div className="flex w-full sm:w-auto items-center justify-between sm:justify-start gap-4 sm:gap-6 bg-white/10 backdrop-blur-md px-5 sm:px-6 py-4 rounded-3xl border border-white/20">
                  <div className="flex flex-col text-left">
                    <span className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-1 leading-none">$2B+</span>
                    <span className="text-[9px] sm:text-[10px] font-bold text-white/70 uppercase tracking-widest mt-1">Global Sales</span>
                  </div>
                  <div className="h-10 w-px bg-white/20 mx-1 sm:mx-2"></div>
                  <div className="flex flex-col text-left">
                    <span className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-1 leading-none">2.5K</span>
                    <span className="text-[9px] sm:text-[10px] font-bold text-white/70 uppercase tracking-widest mt-1">Families Placed</span>
                  </div>
               </div>

               <div className="hidden sm:flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-brand-yellow text-brand-dark rounded-full flex-col shadow-lg border-4 border-white/10 shrink-0">
                  <span className="text-xl sm:text-2xl md:text-3xl font-black leading-none">15+</span>
                  <span className="text-[7px] sm:text-[8px] md:text-[9px] font-bold uppercase tracking-widest mt-1">Years</span>
               </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}