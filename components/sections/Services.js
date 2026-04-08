// File: components/sections/Services.js
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { TbHomeSearch, TbChartLine, TbFileDescription, TbGlobe, TbHomeDollar, TbKey } from "react-icons/tb";

export default function Services() {
  const servicesData = [
    { 
      icon: TbHomeSearch, 
      title: "Property Buying", 
      text: "Find your perfect premium property effortlessly with our personalized, end-to-end acquisition support.", 
      linkText: "Learn More" 
    },
    { 
      icon: TbChartLine, 
      title: "Investment Consulting", 
      text: "Strategic guidance to invest in global markets for the highest ROI and long-term wealth security.", 
      linkText: "Learn More" 
    },
    { 
      icon: TbFileDescription, 
      title: "Legal & Doc Support", 
      text: "Secure transactions with 100% safe, transparent, and expert legal backing to avoid hidden pitfalls.", 
      linkText: "Learn More" 
    },
    { 
      icon: TbGlobe, 
      title: "International Reach", 
      text: "Acquire estates seamlessly across global markets like Dubai, the UK, Canada, and the USA.", 
      linkText: "Learn More" 
    },
    { 
      icon: TbHomeDollar, 
      title: "Property Selling", 
      text: "Maximize your asset's value with premium marketing and direct connections to serious global buyers.", 
      linkText: "Learn More" 
    },
    { 
      icon: TbKey, 
      title: "Property Management", 
      text: "Hassle-free oversight, tenant relations, and complete maintenance while you earn passive income.", 
      linkText: "Learn More" 
    }
  ];

  return (
    <section className="w-full bg-brand-light py-20 md:py-32 font-sans overflow-hidden" data-scroll-section>
      <div className="max-w-325 mx-auto px-4 sm:px-6 md:px-12">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div className="flex flex-col text-left">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-6 h-0.5 bg-brand-teal rounded-full"></span>
              <span className="text-brand-dark uppercase tracking-[0.2em] text-[10px] md:text-xs font-black">
                Our Expertise
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-[56px] font-black text-brand-dark leading-[1.05] tracking-tight">
              Unlock the <br className="hidden sm:block" /> Extraordinary.
            </h2>
          </div>
          
          <Link 
            href="/services" 
            className="hidden md:flex px-8 py-4 bg-white border border-gray-200 text-brand-dark rounded-full font-black text-[13px] uppercase tracking-widest transition-all hover:border-brand-dark active:scale-95 shadow-sm items-center gap-3 group"
          >
            Explore All <FiArrowRight className="text-lg transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 md:gap-8 pb-8 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-4 px-4 md:mx-0 md:px-0">
          
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="min-w-[85vw] sm:min-w-[320px] md:min-w-0 snap-center flex flex-col bg-white p-8 md:p-10 rounded-4xl border border-gray-200 transition-all duration-300 hover:border-brand-teal group"
            >
              <div className="w-14 h-14 bg-brand-light rounded-2xl flex items-center justify-center mb-8 shrink-0 group-hover:bg-brand-teal transition-colors duration-300">
                <service.icon className="text-2xl text-brand-teal group-hover:text-white transition-colors duration-300" />
              </div>

              <h3 className="text-xl md:text-2xl font-black text-brand-dark mb-3 tracking-tight">
                {service.title}
              </h3>
              <p className="text-[14px] text-brand-dark/70 font-medium leading-relaxed mb-10 grow">
                {service.text}
              </p>

              <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between">
                <span className="text-[10px] md:text-[11px] font-black text-brand-dark/40 uppercase tracking-[0.15em] group-hover:text-brand-teal transition-colors">
                  {service.linkText}
                </span>
                <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-brand-teal group-hover:border-brand-teal group-hover:text-white transition-all text-brand-dark">
                  <FiArrowRight className="text-base" />
                </div>
              </div>
            </motion.div>
          ))}
          
        </div>

        <Link 
          href="/services" 
          className="md:hidden mt-4 w-full flex justify-center py-4 bg-white border border-gray-200 text-brand-dark rounded-full font-black text-[12px] uppercase tracking-widest active:scale-95 shadow-sm items-center gap-2"
        >
          Explore All Services <FiArrowRight className="text-base" />
        </Link>

      </div>
    </section>
  );
}