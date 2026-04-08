// File: app/privacy/page.js
"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FiArrowLeft } from "react-icons/fi";

export default function PrivacyPolicy() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-brand-light pt-32 md:pt-40 pb-24 font-sans selection:bg-brand-teal selection:text-white">
      <div className="max-w-250 mx-auto px-4 sm:px-6 md:px-12">

        <button
          onClick={() => router.back()}
          className="group flex items-center gap-3 text-brand-dark/60 hover:text-brand-teal transition-colors font-bold text-[13px] uppercase tracking-widest mb-10"
        >
          <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center group-hover:border-brand-teal shadow-sm transition-colors">
            <FiArrowLeft className="text-lg group-hover:-translate-x-1 transition-transform" />
          </div>
          Go Back
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-white rounded-4xl md:rounded-[3rem] p-8 sm:p-12 md:p-16 lg:p-20 shadow-[0_20px_60px_rgba(0,0,0,0.03)] border border-gray-100 relative overflow-hidden"
        >
          <div className="absolute top-[-5%] right-[-5%] w-64 h-64 bg-brand-teal/5 rounded-full blur-[80px] pointer-events-none"></div>

          <header className="mb-12 border-b border-gray-100 pb-10 relative z-10">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-dark tracking-tight mb-4 leading-tight">
              Privacy Policy
            </h1>
            <p className="text-brand-dark/50 font-bold text-sm tracking-wide uppercase">
              Last Updated: April 2026
            </p>
          </header>

          <div className="space-y-12 text-brand-dark/70 font-medium leading-relaxed relative z-10 text-[15px] md:text-base">
            
            <section>
              <h2 className="text-xl md:text-2xl font-black text-brand-dark mb-4 tracking-tight">1. Introduction & Confidentiality</h2>
              <p>
                At Aethel Estates, confidentiality, discretion, and trust are the cornerstones of our luxury real estate services. This Privacy Policy outlines how we securely collect, use, disclose, and safeguard your personal information when you visit our website, communicate with our private concierge team, or engage our elite services globally.
              </p>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-black text-brand-dark mb-4 tracking-tight">2. Information We Collect</h2>
              <p className="mb-4">To provide a bespoke advisory experience, we may collect the following categories of information:</p>
              <ul className="list-none space-y-3 pl-0">
                <li className="flex items-start gap-3">
                  <span className="text-brand-teal mt-1">✦</span>
                  <span><strong className="text-brand-dark">Personal Identification:</strong> Name, private email address, encrypted phone numbers, and physical address details.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-brand-teal mt-1">✦</span>
                  <span><strong className="text-brand-dark">Financial & Acquisition Data:</strong> Proof of funds, investment portfolio parameters, and specific transaction histories necessary for elite property acquisitions and legal clearances.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-brand-teal mt-1">✦</span>
                  <span><strong className="text-brand-dark">Technical Data:</strong> IP addresses, secure session tokens, and usage behavior to refine your digital browsing experience on our platform.</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-black text-brand-dark mb-4 tracking-tight">3. How We Utilize Your Data</h2>
              <p className="mb-4">Your data is utilized strictly to deliver a tailored, high-end real estate experience:</p>
              <ul className="list-disc pl-5 space-y-2 marker:text-gray-300">
                <li>To curate and present exclusive, off-market property listings matching your unique lifestyle and geographic preferences.</li>
                <li>To facilitate secure, legally compliant real estate transactions across international borders (e.g., Dubai, London, New York).</li>
                <li>To dispatch confidential market reports, portfolio updates, and direct communications from your assigned advisor.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-black text-brand-dark mb-4 tracking-tight">4. Data Sharing & Discretion</h2>
              <p>
                Aethel Estates operates under a strict non-disclosure ethos. We do not sell, rent, or trade your personal or financial information. Data is exclusively shared with trusted third-party partners—such as vetted legal advisors, escrow agents, and financial institutions—strictly on a need-to-know basis to execute your requested transactions, bound by stringent confidentiality agreements.
              </p>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-black text-brand-dark mb-4 tracking-tight">5. Enterprise-Grade Security</h2>
              <p>
                We employ state-of-the-art cybersecurity measures, including end-to-end encryption, secure offline storage protocols, and routine architectural audits. These robust layers are designed to protect your sensitive personal and financial data from unauthorized access, alteration, or interception.
              </p>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-black text-brand-dark mb-4 tracking-tight">6. Your Privacy Rights</h2>
              <p>
                Depending on your residency (such as GDPR for European clients or CCPA for California residents), you retain full rights to access, correct, restrict, or request the complete deletion of your personal data from our private ledgers. To exercise these rights, please liaise directly with our compliance officer.
              </p>
            </section>

            <section className="bg-brand-light p-8 md:p-10 rounded-3xl border border-gray-200 mt-16">
              <h2 className="text-lg md:text-xl font-black text-brand-dark mb-3">Contact Compliance & Privacy</h2>
              <p className="mb-6 text-sm md:text-base text-brand-dark/60">
                If you have any inquiries, concerns, or require immediate assistance regarding this Privacy Policy or data handling, please reach out to us with complete confidence.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 font-bold text-sm md:text-base">
                <div className="flex flex-col">
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Email</span>
                  <a href="mailto:privacy@aethel.com" className="text-brand-teal hover:underline">privacy@aethel.com</a>
                </div>
                <div className="hidden sm:block w-px bg-gray-200"></div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Direct Line</span>
                  <a href="tel:+919428884837" className="text-brand-dark hover:text-brand-teal transition-colors">+91 94288 84837</a>
                </div>
              </div>
            </section>

          </div>
        </motion.div>
      </div>
    </main>
  );
}