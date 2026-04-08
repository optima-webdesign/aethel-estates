// File: components/layout/Navbar.js
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { cn } from "../../utils/cn";
import Image from "next/image";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Properties", href: "/properties" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Agents", href: "/agents" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 w-full z-100 transition-all duration-300 ease-in-out",
          scrolled
            ? "bg-white/90 backdrop-blur-md border-b border-gray-100 py-3 md:py-4 shadow-sm"
            : "bg-transparent py-5 md:py-8"
        )}
      >
        <div className="max-w-337.5 mx-auto px-4 sm:px-6 md:px-12 flex items-center justify-between w-full">
          
          <div className="flex justify-start z-20 shrink-0">
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity group">
              <div className="relative w-8 h-8 md:w-10 md:h-10 flex items-center justify-center bg-brand-light rounded-full shrink-0">
                <Image 
                  src="/aethel-icon.svg" 
                  alt="Aethel Estates Icon" 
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
          </div>

          <nav className="hidden lg:flex items-center gap-8 xl:gap-12 px-4 transition-all duration-500">
            {navLinks.map((link, index) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={index}
                  href={link.href}
                  className={cn(
                    "text-[15px] transition-colors duration-200 font-semibold tracking-wide",
                    isActive 
                      ? "text-brand-teal" 
                      : "text-gray-500 hover:text-brand-dark"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="flex justify-end z-20 items-center shrink-0">
            
            <div className="hidden lg:block">
              <Link
                href="/contact"
                className="px-8 py-3.5 bg-brand-teal hover:bg-[#2C7A79] text-white rounded-full text-sm font-bold transition-all duration-300 active:scale-95 whitespace-nowrap shadow-md shadow-brand-teal/20"
              >
                Contact Us
              </Link>
            </div>

            <button
              className="flex lg:hidden items-center justify-center text-brand-dark text-2xl p-2.5 focus:outline-none bg-gray-50 hover:bg-gray-100 rounded-full transition-colors active:scale-95 ml-4"
              onClick={() => setMobileMenuOpen(true)}
            >
              <FiMenu />
            </button>

          </div>

        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 25 }}
            className="fixed inset-0 z-500 bg-white flex flex-col overflow-hidden"
          >
            <div className="flex justify-between items-center p-6 border-b border-gray-100 w-full">
              <span className="flex items-center text-2xl font-black tracking-tight text-brand-dark lowercase">
                aethel-estates
                <span className="font-light text-brand-teal ml-2 pb-1 opacity-70">|</span>
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-3 bg-gray-50 text-brand-dark rounded-full hover:bg-gray-100 transition-colors active:scale-95 shrink-0"
              >
                <FiX className="text-xl" />
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-center px-8 gap-8 text-center overflow-y-auto">
              {navLinks.map((link, index) => {
                 const isActive = pathname === link.href;
                 return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "text-3xl sm:text-4xl font-bold tracking-tight transition-colors block py-2",
                        isActive ? "text-brand-teal" : "text-gray-400 hover:text-brand-dark"
                      )}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                )
              })}
            </div>

            <div className="p-6 sm:p-8 pb-10 w-full border-t border-gray-100">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex justify-center py-5 bg-brand-teal text-white rounded-full text-lg font-bold shadow-lg shadow-brand-teal/30 active:scale-95 transition-transform"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}