// File: components/ui/WhatsAppButton.js
"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const phoneNumber = "919428884837"; 
  const message = "Hello Aethel Estates! I would like to know more about your premium properties.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0, y: 50 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.8 }}
      className="group fixed bottom-6 right-6 md:bottom-8 md:right-8 z-999 flex items-center bg-brand-dark text-white rounded-full shadow-[0_15px_40px_rgba(0,0,0,0.2)] h-14 md:h-16 transition-all duration-500 ease-out border border-gray-800 hover:pr-6 cursor-pointer"
      aria-label="Chat with us on WhatsApp"
    >
      <div className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center shrink-0 relative">
        
        <span className="absolute top-3 right-3 md:top-3.5 md:right-3.5 w-2.5 h-2.5 md:w-3 md:h-3 bg-[#25D366] border-2 border-brand-dark rounded-full z-20">
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-75"></span>
        </span>
        
        <FaWhatsapp className="text-3xl md:text-[34px] text-[#25D366]" />
      </div>

      <div className="max-w-0 overflow-hidden whitespace-nowrap transition-all duration-500 ease-out group-hover:max-w-37.5">
        <span className="font-bold text-[13px] md:text-sm tracking-wide text-white pr-2">
          Chat with us
        </span>
      </div>
      
    </motion.a>
  );
}