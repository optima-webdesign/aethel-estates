// File: components/layout/Footer.js
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FiArrowRight, FiFacebook, FiLinkedin, FiInstagram, FiTwitter, FiArrowUpRight, FiMail, FiPhoneCall } from "react-icons/fi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: FiFacebook, href: "https://www.facebook.com/profile.php?id=61571101167407", label: "Facebook" },
    { icon: FiLinkedin, href: "https://www.linkedin.com/in/optima-webdesign-28a011342/", label: "LinkedIn" },
    { icon: FiTwitter, href: "https://x.com/optimaweb12", label: "Twitter" },
    { icon: FiInstagram, href: "https://www.instagram.com/_optimawebdesign/", label: "Instagram" },
  ];

  return (
    <footer className="relative w-full bg-brand-light font-sans overflow-hidden">
      
      <div className="w-full px-4 sm:px-6 md:px-8 pt-8 relative">
        <div className="relative bg-brand-dark rounded-t-[2.5rem] md:rounded-t-[4rem] px-8 md:px-16 py-20 md:py-24 overflow-hidden z-20 max-w-350 mx-auto shadow-2xl">
          
          <div className="absolute top-[-10%] right-[-5%] w-100 h-100 bg-brand-teal/15 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="absolute bottom-[-10%] left-[-5%] w-75 h-75 bg-brand-yellow/10 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-10 text-left relative z-10 w-full">
            <div className="max-w-2xl w-full">
              <h2 className="text-[40px] sm:text-5xl md:text-[64px] font-black text-white tracking-tight mb-6 leading-[1.1]">
                Find Your Dream <br className="hidden md:block" /> Home Faster
              </h2>
              <p className="text-white/70 font-medium text-sm md:text-[15px] leading-relaxed max-w-lg">
                Explore and uncover your ideal luxury estate more quickly than ever before, with curated tools designed to streamline your global search.
              </p>
            </div>
            
            <div className="shrink-0 w-full md:w-auto flex justify-start md:justify-end mt-4 md:mt-0 relative z-20">
              
              <Link 
                href="/properties"
                className="inline-flex items-center justify-center gap-2.5 bg-brand-teal hover:bg-[#328c8a] text-white px-8 md:px-10 py-4 md:py-4.5 rounded-full font-black text-xs md:text-[13px] uppercase tracking-widest transition-all active:scale-95 whitespace-nowrap group"
              >
                Get Started Now <FiArrowRight className="text-lg transition-transform group-hover:translate-x-1" />
              </Link>

            </div>
          </div>
        </div>
      </div>

      <div className="relative z-20 bg-brand-light px-4 sm:px-6 md:px-8 pt-16 pb-8">
        <div className="max-w-325 mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 pb-16">
          
          <div className="lg:col-span-4 flex flex-col">
            <div className="mb-10 flex flex-col items-start gap-4">
              
              <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                <div className="relative w-8 h-8 md:w-10 md:h-10 flex items-center justify-center bg-brand-light rounded-full shrink-0">
                  <Image 
                    src="/aethel-icon.svg" 
                    alt="Idara Icon" 
                    fill 
                    className="object-contain p-1.5" 
                  />
                </div>
                
                <div className="flex items-center text-[22px] md:text-[28px] font-black tracking-tight text-brand-dark lowercase leading-none">
                  aethel-estates
                  <span className="font-light text-brand-teal ml-2 leading-none inline-block pb-1 opacity-70">
                    |
                  </span>
                </div>
              </Link>

              <p className="text-brand-dark/70 font-medium leading-relaxed text-sm md:text-[15px] max-w-[320px]">
                Redefining luxury property management. Delivering personalized real estate services tailored to your elite lifestyle globally.
              </p>
            </div>
            
            <div className="mt-auto pt-6 border-t border-gray-100/50">
              <h4 className="text-brand-dark font-bold text-xs uppercase tracking-widest mb-4">Follow Us</h4>
              <div className="flex items-center gap-3">
                {socialLinks.map((social, i) => (
                  <a 
                    key={i} 
                    href={social.href} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center text-brand-dark/60 hover:text-white hover:bg-brand-teal hover:border-brand-teal transition-all bg-white shadow-sm"
                  >
                    <social.icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col">
            
            <div className="flex flex-wrap gap-2.5 mb-12 pb-12 border-b border-gray-200">
              {["Home", "Properties", "Services", "About Us", "Agents"].map((link, idx) => (
                <Link 
                  key={idx} 
                  href={link === "Home" ? "/" : `/${link.toLowerCase().replace(" ", "")}`}
                  className="px-6 py-2.5 bg-white hover:bg-brand-dark hover:text-brand-yellow border border-gray-200 hover:border-brand-dark rounded-full text-[13px] font-bold text-brand-dark transition-all shadow-sm"
                >
                  {link}
                </Link>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              
              <div className="flex flex-col bg-white p-8 rounded-4xl shadow-sm border border-gray-100">
                <h4 className="text-base font-black text-brand-dark mb-6 flex items-center gap-2">
                  <FiPhoneCall className="text-brand-teal" /> Direct Contact
                </h4>
                <div className="flex flex-col gap-4 items-start">
                  <a href="tel:+919428884837" className="text-sm font-bold text-brand-dark hover:text-brand-teal transition-colors flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-brand-light flex items-center justify-center"><FiPhoneCall size={14}/></span>
                      +91 94288 84837
                  </a>
                  <a href="mailto:concierge@aethel.com" className="text-sm font-bold text-brand-dark hover:text-brand-teal transition-colors flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-brand-light flex items-center justify-center"><FiMail size={14}/></span>
                      concierge@aethel.com
                  </a>
                </div>
              </div>

              <div className="flex flex-col bg-white p-8 rounded-4xl shadow-sm border border-gray-100">
                <h4 className="text-base font-black text-brand-dark mb-6 flex items-center gap-2">
                  <FiArrowUpRight className="text-brand-yellow" /> Join the Network
                </h4>
                <form className="flex flex-col gap-5 h-full justify-between" onSubmit={(e) => e.preventDefault()}>
                  <div className="relative border-b-2 border-gray-100 focus-within:border-brand-teal transition-colors pb-2">
                    <input 
                      type="email" 
                      placeholder="Private email address" 
                      className="w-full bg-transparent outline-none text-brand-dark placeholder:text-brand-dark/40 font-bold text-sm"
                      required
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full mt-auto bg-brand-dark text-brand-yellow py-3.5 rounded-full font-black text-xs uppercase tracking-[0.15em] hover:bg-black transition-all active:scale-95 shadow-md flex items-center justify-center gap-2"
                  >
                    Subscribe <FiArrowRight className="text-base" />
                  </button>
                </form>
              </div>

            </div>
          </div>

        </div>

        <div className="max-w-325 mx-auto border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] font-bold text-brand-dark/50 uppercase tracking-widest">
          <p className="order-3 md:order-1">© {currentYear} Aethel Estates® All Rights Reserved</p>
          
          <a href="https://optimawebdesign.in/" target="_blank" rel="noopener noreferrer" className="text-brand-dark font-black text-[10px] tracking-[0.25em] order-1 md:order-2 hover:text-brand-teal transition-colors">
            CRAFTED BY OPTIMAWEBDESIGN
          </a>

          <div className="flex items-center gap-6 order-2 md:order-3">
            <Link href="/privacy" className="hover:text-brand-teal transition-all">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-brand-teal transition-all">Terms & Conditions</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}