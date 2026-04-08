// File: app/agents/page.js
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiLinkedin, FiMail, FiPhone } from "react-icons/fi";

const agentsData = [
  {
    id: 1,
    name: "Eleanor Sterling",
    role: "Senior Managing Partner",
    image: "/agents/eleanor.png",
    email: "eleanor@aethelestates.com",
    phone: "+91 94288 84837"
  },
  {
    id: 2,
    name: "Jameson Vance",
    role: "Head of Global Acquisitions",
    image: "/agents/jameson.png",
    email: "jameson@aethelestates.com",
    phone: "+91 94288 84837"
  },
  {
    id: 3,
    name: "Sophia Laurent",
    role: "Private Client Advisor",
    image: "/agents/sophia.png",
    email: "sophia@aethelestates.com",
    phone: "+91 94288 84837"
  },
  {
    id: 4,
    name: "Marcus Thorne",
    role: "Director of Estates",
    image: "/agents/marcus.png",
    email: "marcus@aethelestates.com",
    phone: "+91 94288 84837"
  },
  {
    id: 5,
    name: "Isabella Rossi",
    role: "Luxury Market Specialist",
    image: "/agents/isabella.png",
    email: "isabella@aethelestates.com",
    phone: "+91 94288 84837"
  },
  {
    id: 6,
    name: "Alexander Pierce",
    role: "Investment Strategist",
    image: "/agents/alexander.png",
    email: "alexander@aethelestates.com",
    phone: "+91 94288 84837"
  }
];

export default function AgentsPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 60 } },
  };

  return (
    <main className="w-full bg-brand-light min-h-screen pt-32 pb-24 font-sans">
      <div className="max-w-325 mx-auto px-4 sm:px-6 md:px-12">
        
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-20"
        >
          <motion.div variants={itemVariants} className="flex items-center justify-center gap-2 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-teal"></div>
            <span className="text-brand-teal uppercase tracking-[0.2em] text-[10px] md:text-[11px] font-bold">
              Our Elite Network
            </span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl md:text-6xl lg:text-[70px] font-black text-brand-dark tracking-tight mb-6 leading-[1.05]">
            The Experts Behind <br className="hidden md:block" /> the Excellence.
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-brand-dark/70 font-medium text-sm sm:text-[15px] md:text-[17px] leading-relaxed">
            Our global team of dedicated advisors brings decades of experience, unmatched discretion, and unparalleled market insight to every private client relationship.
          </motion.p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10"
        >
          {agentsData.map((agent) => (
            <motion.div 
              key={agent.id} 
              variants={itemVariants}
              className="group bg-white rounded-3xl md:rounded-4xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.03)] border border-gray-100 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-500"
            >
              <div className="relative w-full aspect-4/5 overflow-hidden bg-gray-100">
                <Image
                  src={agent.image}
                  alt={agent.name}
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div className="p-6 md:p-8 flex flex-col items-center text-center relative bg-white">
                <div className="absolute -top-6 flex items-center justify-center gap-2 md:gap-3 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  <a href={`mailto:${agent.email}`} className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white text-brand-dark shadow-lg flex items-center justify-center hover:bg-brand-teal hover:text-white transition-colors border border-gray-100">
                    <FiMail size={16} />
                  </a>
                  <a href={`tel:${agent.phone}`} className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white text-brand-dark shadow-lg flex items-center justify-center hover:bg-brand-teal hover:text-white transition-colors border border-gray-100">
                    <FiPhone size={16} />
                  </a>
                  <a href="#" className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-brand-dark text-white shadow-lg flex items-center justify-center hover:bg-brand-teal transition-colors border border-gray-100">
                    <FiLinkedin size={16} />
                  </a>
                </div>

                <h3 className="text-xl md:text-2xl font-black text-brand-dark mb-1.5 md:mb-2 tracking-tight group-hover:text-brand-teal transition-colors duration-300">
                  {agent.name}
                </h3>
                <p className="text-[11px] md:text-[13px] font-bold text-brand-dark/50 uppercase tracking-[0.15em]">
                  {agent.role}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 md:mt-24 bg-brand-dark rounded-3xl md:rounded-[40px] p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-10 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-[-50%] right-[-10%] w-60 h-60 md:w-75 md:h-75 bg-brand-yellow/10 rounded-full blur-[60px] md:blur-[80px] pointer-events-none"></div>

          <div className="max-w-xl text-center md:text-left relative z-10 flex flex-col items-center md:items-start">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-3 md:mb-4 tracking-tight">
              Looking for a personalized advisory?
            </h3>
            <p className="text-white/70 font-medium text-sm md:text-[15px] leading-relaxed">
              Connect with our concierge team to be paired with an advisor who perfectly matches your unique real estate portfolio needs.
            </p>
          </div>
          
          <div className="relative z-10 shrink-0 w-full md:w-auto flex justify-center md:justify-end">
            <Link 
              href="/contact"
              className="inline-flex w-full md:w-auto items-center justify-center gap-3 bg-brand-yellow text-brand-dark px-8 md:px-9 py-4 md:py-4.5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-white transition-all active:scale-95 shadow-xl"
            >
              Contact Concierge <FiArrowRight className="text-base md:text-lg" />
            </Link>
          </div>
        </motion.div>

      </div>
    </main>
  );
}