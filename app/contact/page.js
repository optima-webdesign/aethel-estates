// File: app/contact/page.js
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowRight, FiCheckCircle, FiUser, FiMail, FiPhone } from "react-icons/fi";
import Link from "next/link";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState("idle");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus("submitting");

    setTimeout(() => {
      setFormStatus("success");
      setFormData({ name: "", email: "", phone: "", service: "", message: "" });
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-brand-white pt-32 pb-24 font-sans relative overflow-x-hidden">
      
      <section className="max-w-6xl mx-auto px-4 md:px-8 mb-12">
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-6">
          <div>
            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 mb-4"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-gray-400"></div>
              <span className="text-gray-500 text-sm font-semibold">Contact Us</span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-4xl md:text-[54px] font-medium text-gray-900 tracking-tight leading-tight"
            >
              Get in touch with us
            </motion.h1>
          </div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-gray-600 font-medium text-base md:text-lg max-w-md"
          >
            Helping investors overcome complexity, achieve growth, and acquire dream properties with expert guidance.
          </motion.p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-stretch h-auto lg:h-162.5">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
            className="w-full lg:w-[45%] h-125 lg:h-full relative rounded-4xl overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.06)]"
          >
            <Image 
              src="/otherimage/real-estate-advisor.png" 
              alt="Real Estate Advisor" 
              fill 
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            
            <div className="absolute inset-0 bg-linear-to-tr from-brand-teal/90 via-brand-teal/40 to-transparent"></div>
            
            <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
              <h2 className="text-3xl md:text-4xl font-medium text-white mb-4 leading-snug drop-shadow-md">
                Prefer to Talk to Us Directly?
              </h2>
              <p className="text-white/90 font-medium text-sm md:text-base leading-relaxed mb-8 max-w-xs drop-shadow-sm">
                Get instant support from our advisory team for urgent inquiries or quick questions regarding properties.
              </p>
              
              <button className="bg-white text-gray-900 px-8 py-3.5 rounded-full font-bold text-sm w-fit hover:bg-brand-light transition-colors flex items-center gap-2 active:scale-95 shadow-lg">
                <Link href="tel:919428884837" className="flex items-center gap-2">Call Us Now<FiArrowRight /></Link>
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
            className="w-full lg:w-[55%] bg-white rounded-4xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.02)] p-6 sm:p-10 md:p-12 relative overflow-hidden flex flex-col justify-center"
          >
            <AnimatePresence mode="wait">
              {formStatus === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-10 h-full"
                >
                  <div className="w-20 h-20 bg-brand-light rounded-full flex items-center justify-center mb-6">
                    <FiCheckCircle className="text-4xl text-brand-teal" />
                  </div>
                  <h2 className="text-3xl font-black text-brand-dark mb-3">Message Sent!</h2>
                  <p className="text-gray-500 font-medium mb-8 max-w-sm">
                    Thank you. One of our private advisors will get back to you shortly.
                  </p>
                  <button 
                    onClick={() => setFormStatus("idle")}
                    className="px-8 py-3 border border-gray-200 text-brand-dark rounded-full font-bold hover:bg-gray-50 transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-6"
                >
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-gray-700">Full Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400">
                        <FiUser className="text-base" />
                      </div>
                      <input 
                        type="text" name="name" required value={formData.name} onChange={handleChange}
                        className="w-full bg-white border border-gray-200 rounded-2xl pl-10 pr-4 py-3.5 outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/10 transition-all font-medium text-gray-800 placeholder-gray-400 text-sm shadow-sm"
                        placeholder="Enter your name"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-gray-700">Email</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400">
                          <FiMail className="text-base" />
                        </div>
                        <input 
                          type="email" name="email" required value={formData.email} onChange={handleChange}
                          className="w-full bg-white border border-gray-200 rounded-2xl pl-10 pr-4 py-3.5 outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/10 transition-all font-medium text-gray-800 placeholder-gray-400 text-sm shadow-sm"
                          placeholder="Enter your email"
                        />
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-gray-700">Phone</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400">
                          <FiPhone className="text-base" />
                        </div>
                        <input 
                          type="tel" name="phone" value={formData.phone} onChange={handleChange}
                          className="w-full bg-white border border-gray-200 rounded-2xl pl-10 pr-4 py-3.5 outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/10 transition-all font-medium text-gray-800 placeholder-gray-400 text-sm shadow-sm"
                          placeholder="Enter your number"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-gray-700">Select a Service</label>
                    <div className="relative">
                      <select 
                        name="service" value={formData.service} onChange={handleChange} required
                        className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3.5 outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/10 transition-all font-medium text-gray-600 appearance-none text-sm cursor-pointer shadow-sm"
                      >
                        <option value="" disabled hidden>Choose your service</option>
                        <option value="Property Buying">Property Buying</option>
                        <option value="Property Selling">Property Selling</option>
                        <option value="Property Management">Property Management</option>
                        <option value="Investment Advisory">Investment Advisory</option>
                      </select>
                      <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-400">
                        <FiArrowRight className="rotate-90" />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-gray-700">Message</label>
                    <textarea 
                      name="message" required value={formData.message} onChange={handleChange} rows="4"
                      className="w-full bg-brand-light border border-transparent rounded-2xl px-4 py-4 outline-none focus:bg-white focus:border-brand-teal transition-all font-medium text-gray-800 placeholder-gray-400 resize-none text-sm"
                      placeholder="Enter your message"
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={formStatus === "submitting"}
                    className={`mt-2 w-fit px-8 py-3.5 rounded-full font-bold text-sm flex items-center gap-3 transition-all ${
                      formStatus === "submitting" 
                        ? "bg-gray-200 text-gray-500 cursor-not-allowed" 
                        : "bg-white border border-gray-200 text-gray-900 hover:bg-gray-50 active:scale-95 shadow-sm"
                    }`}
                  >
                    {formStatus === "submitting" ? (
                      <span className="flex items-center gap-2">
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} className="w-4 h-4 border-2 border-gray-300 border-t-gray-600 rounded-full" />
                        Sending...
                      </span>
                    ) : (
                      <>Send Message <FiArrowRight /></>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>
    </main>
  );
}