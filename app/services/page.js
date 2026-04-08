// File: app/services/page.js
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { TbHomeSearch, TbChartLine, TbFileDescription, TbGlobe, TbHomeDollar, TbKey } from "react-icons/tb";

const servicesData = [
  {
    id: "buying-assistance",
    icon: TbHomeSearch,
    title: "Property Buying",
    heading: "Find Your Perfect Property",
    fullDesc: "We help you discover premium residential and commercial properties that match your lifestyle and investment goals. From shortlisting to final purchase, we guide you at every step.",
    features: ["Verified listings only", "Personalized property recommendations", "End-to-end support"],
    image: "/sevices/buying-assistance.png",
  },
  {
    id: "investment-consulting",
    icon: TbChartLine,
    title: "Investment Consulting",
    heading: "Invest Smarter, Grow Faster",
    fullDesc: "Our experts analyze global markets to help you invest in properties with the highest ROI and long-term value. We secure your future wealth through data-driven decisions.",
    features: ["ROI analysis", "Market insights", "Risk-free guidance"],
    image: "/sevices/investment-consulting.png",
  },
  {
    id: "legal-support",
    icon: TbFileDescription,
    title: "Legal & Doc Support",
    heading: "100% Safe & Transparent Deals",
    fullDesc: "We ensure all your transactions are legally secure with complete documentation support. Avoid the hidden pitfalls of real estate with our expert legal team.",
    features: ["Property verification", "Legal paperwork", "Contract assistance"],
    image: "/sevices/legal-support.png",
  },
  {
    id: "international-services",
    icon: TbGlobe,
    title: "International Reach",
    heading: "Invest Across Borders",
    fullDesc: "Buy properties in Dubai, Canada, and the USA with our expert international support team. We simplify the complexities of overseas acquisitions.",
    features: ["Visa & tax guidance", "Currency assistance", "Remote buying support"],
    image: "/sevices/international-services.png",
  },
  {
    id: "selling-services",
    icon: TbHomeDollar,
    title: "Property Selling",
    heading: "Sell Faster, Get Better Value",
    fullDesc: "We help property owners sell faster by connecting them with serious buyers and using premium marketing strategies to showcase your asset's true worth.",
    features: ["High-quality listings", "Targeted marketing", "Best price negotiation"],
    image: "/sevices/selling-services.png",
  },
  {
    id: "property-management",
    icon: TbKey,
    title: "Property Management",
    heading: "Hassle-Free Ownership",
    fullDesc: "We manage your property while you earn passive income without stress. From tenant relations to upkeep, we treat your investment like our own.",
    features: ["Tenant management", "Rent collection", "Maintenance services"],
    image: "/sevices/property-management.png",
  }
];

export default function ServicesPage() {
  const [activeService, setActiveService] = useState(servicesData[0].id);
  const currentService = servicesData.find((s) => s.id === activeService);

  return (
    <main className="min-h-screen bg-brand-white pt-28 md:pt-32 pb-24 overflow-x-hidden font-sans">
      
      <div className="absolute top-0 right-[-10%] w-[50vw] h-[50vw] bg-brand-yellow/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 mb-12 md:mb-16 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
          className="flex flex-col md:items-center md:text-center max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-2 mb-4 md:mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-teal"></div>
            <span className="text-brand-teal uppercase tracking-[0.2em] md:tracking-[0.3em] text-[10px] md:text-xs font-bold">
              Our Expertise
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-brand-dark tracking-tight leading-[1.05] mb-6">
            Services Designed for <br className="hidden md:block" /> Elite Ownership.
          </h1>
          <p className="text-base md:text-lg text-brand-dark/60 font-medium leading-relaxed max-w-2xl md:mx-auto">
            From strategic investments to hassle-free management, we provide a curated suite of services to elevate your real estate journey globally.
          </p>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 mb-24 relative z-10">
        
        <style jsx global>{`
          .tab-scroll::-webkit-scrollbar { height: 4px; }
          .tab-scroll::-webkit-scrollbar-track { background: transparent; }
          .tab-scroll::-webkit-scrollbar-thumb { background-color: #E5E7EB; border-radius: 10px; }
        `}</style>

        <div className="flex flex-col lg:flex-row gap-6 md:gap-12 items-stretch h-auto lg:h-175">
          
          <div className="w-full lg:w-87.5 flex flex-row lg:flex-col gap-3 shrink-0 overflow-x-auto lg:overflow-visible tab-scroll pb-4 lg:pb-0">
            {servicesData.map((service) => {
              const isActive = activeService === service.id;
              
              return (
                <button
                  key={service.id}
                  onClick={() => setActiveService(service.id)}
                  onMouseEnter={() => setActiveService(service.id)}
                  className={`group relative text-left p-4 sm:p-5 rounded-3xl transition-all duration-300 border flex items-center gap-4 shrink-0 lg:shrink w-62.5 lg:w-full overflow-hidden ${
                    isActive 
                      ? "bg-brand-dark border-brand-dark shadow-[0_15px_30px_rgba(29,29,29,0.15)] scale-[1.02]" 
                      : "bg-brand-light border-transparent hover:bg-gray-100/80"
                  }`}
                >
                  <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center shrink-0 transition-colors shadow-sm ${
                    isActive ? "bg-brand-teal text-white" : "bg-white text-gray-400 group-hover:text-brand-teal"
                  }`}>
                    <service.icon className="text-xl md:text-2xl" />
                  </div>
                  
                  <div className="flex flex-col flex-1">
                    <h3 className={`text-sm md:text-base font-bold transition-colors leading-snug ${
                      isActive ? "text-white" : "text-brand-dark/70 group-hover:text-brand-dark"
                    }`}>
                      {service.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex-1 bg-brand-light rounded-4xl md:rounded-[48px] border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)] overflow-hidden flex flex-col relative min-h-125 lg:h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="flex flex-col h-full w-full"
              >
                <div className="relative w-full h-[45%] md:h-[50%] p-3 sm:p-5">
                  <div className="relative w-full h-full rounded-3xl md:rounded-4xl overflow-hidden shadow-sm">
                    <Image
                      src={currentService.image}
                      alt={currentService.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent pointer-events-none"></div>
                  </div>
                </div>

                <div className="px-6 md:px-10 pb-6 md:pb-10 pt-2 flex flex-col flex-1">
                  <h2 className="text-2xl md:text-[34px] font-black text-brand-dark tracking-tight mb-3 leading-tight">
                    {currentService.heading}
                  </h2>
                  <p className="text-sm md:text-base text-brand-dark/70 font-medium leading-relaxed mb-6 md:mb-8">
                    {currentService.fullDesc}
                  </p>

                  <div className="mt-auto border-t border-gray-200/60 pt-4 md:pt-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4 mb-6 md:mb-8">
                      {currentService.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2.5 text-xs md:text-sm font-bold text-brand-dark/80">
                          <FiCheckCircle className="text-brand-teal text-[16px] md:text-[18px] shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <button className="mt-auto self-start px-8 py-3.5 md:py-4 bg-brand-dark hover:bg-black text-brand-yellow rounded-full text-sm font-black uppercase tracking-widest shadow-lg active:scale-95 flex items-center justify-center gap-3 transition-all">
                    Consult With Us <FiArrowRight className="text-lg" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 mb-12">
        <div className="bg-brand-dark rounded-4xl md:rounded-[48px] py-20 md:py-28 px-6 md:px-16 relative overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between gap-10">
          
          <div className="absolute top-[-20%] left-[-10%] w-100 h-100 bg-brand-teal/15 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-75 h-75 bg-brand-yellow/10 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col text-center md:text-left max-w-xl">
            <h2 className="text-3xl sm:text-4xl md:text-[44px] font-black text-brand-white mb-4 tracking-tight leading-[1.1]">
              Ready to elevate your real estate portfolio?
            </h2>
            <p className="text-sm sm:text-base text-brand-white/60 font-medium leading-relaxed">
              Connect with our private client advisory team to learn how we can tailor our exclusive services to your unique investment goals.
            </p>
          </div>

          <div className="relative z-10 shrink-0">
            <button className="px-8 md:px-10 py-4 bg-brand-yellow hover:bg-[#F2D06B] text-brand-dark rounded-full font-black text-sm md:text-base transition-transform active:scale-95 flex items-center justify-center gap-2 border border-transparent">
              Contact Our Advisors <FiArrowRight className="text-xl" />
            </button>
          </div>

        </div>
      </section>

    </main>
  );
}