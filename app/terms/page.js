// File: app/terms/page.js
"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FiArrowLeft } from "react-icons/fi";

export default function TermsAndConditions() {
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
          <div className="absolute top-[-5%] right-[-5%] w-64 h-64 bg-brand-yellow/10 rounded-full blur-[80px] pointer-events-none"></div>

          <header className="mb-12 border-b border-gray-100 pb-10 relative z-10">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-dark tracking-tight mb-4 leading-tight">
              Terms & Conditions
            </h1>
            <p className="text-brand-dark/50 font-bold text-sm tracking-wide uppercase">
              Effective Date: April 2026
            </p>
          </header>

          <div className="space-y-12 text-brand-dark/70 font-medium leading-relaxed relative z-10 text-[15px] md:text-base">
            
            <section>
              <h2 className="text-xl md:text-2xl font-black text-brand-dark mb-4 tracking-tight">1. Acceptance of Terms</h2>
              <p>
                By accessing the Aethel Estates digital platform, consulting with our private advisors, or engaging in any property transactions facilitated by our firm, you explicitly agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, you must abstain from utilizing our services.
              </p>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-black text-brand-dark mb-4 tracking-tight">2. Provision of Elite Services</h2>
              <p className="mb-4">Aethel Estates operates as a premier real estate advisory and brokerage firm. Our obligations encompass:</p>
              <ul className="list-none space-y-3 pl-0">
                <li className="flex items-start gap-3">
                  <span className="text-brand-yellow mt-1">✦</span>
                  <span><strong className="text-brand-dark">Property Representation:</strong> Providing accurate, high-fidelity representations of luxury properties based on data provided by sellers and developers. However, independent verification by the buyer is strictly advised.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-brand-yellow mt-1">✦</span>
                  <span><strong className="text-brand-dark">Transaction Facilitation:</strong> Acting as an intermediary in negotiations, acquisitions, and property management across international jurisdictions.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-brand-yellow mt-1">✦</span>
                  <span><strong className="text-brand-dark">Market Advisory:</strong> Offering investment insights that are advisory in nature. Aethel Estates does not guarantee future property valuations or absolute financial returns.</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-black text-brand-dark mb-4 tracking-tight">3. Client Obligations & Verification</h2>
              <p className="mb-4">As a prospective buyer, seller, or investor engaging with Aethel Estates, you are obligated to:</p>
              <ul className="list-disc pl-5 space-y-2 marker:text-gray-300">
                <li>Provide accurate, lawful, and verifiable personal and financial information (including Proof of Funds when requesting private viewings of ultra-luxury estates).</li>
                <li>Comply with all international anti-money laundering (AML) and &quot;Know Your Customer&quot; (KYC) regulations pertinent to cross-border real estate transactions.</li>
                <li>Maintain the absolute confidentiality of any off-market property details, pricing, and vendor identities shared with you by our advisors.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-black text-brand-dark mb-4 tracking-tight">4. Intellectual Property Rights</h2>
              <p>
                All content present on this platform—including but not limited to architectural photography, bespoke property descriptions, market reports, logos, branding (aethel-estates), and digital UI/UX—is the exclusive intellectual property of Aethel Estates or its licensed partners. Unauthorized reproduction, scraping, or commercial distribution of this material is strictly prohibited and subject to legal action.
              </p>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-black text-brand-dark mb-4 tracking-tight">5. Limitation of Liability</h2>
              <p>
                While Aethel Estates strives for flawless execution, we are not liable for indirect, incidental, or consequential damages arising from fluctuating real estate markets, delays caused by international legal jurisdictions, or unverified claims made by third-party property developers. Our liability is strictly limited to the professional advisory fees collected for the specific transaction in question.
              </p>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-black text-brand-dark mb-4 tracking-tight">6. Governing Law & Jurisdiction</h2>
              <p>
                These Terms & Conditions shall be governed by and construed in accordance with standard international trade laws. Any disputes arising from these terms or our services shall be subject to the exclusive jurisdiction of the appointed international arbitration courts as detailed in individual client contracts.
              </p>
            </section>

            <section className="bg-brand-light p-8 md:p-10 rounded-3xl border border-gray-200 mt-16">
              <h2 className="text-lg md:text-xl font-black text-brand-dark mb-3">Legal & Corporate Inquiries</h2>
              <p className="mb-6 text-sm md:text-base text-brand-dark/60">
                For formal legal inquiries, partnership terms, or clarification regarding these conditions, please contact our corporate legal department.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 font-bold text-sm md:text-base">
                <div className="flex flex-col">
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Legal Team</span>
                  <a href="mailto:legal@aethel.com" className="text-brand-teal hover:underline">legal@aethel.com</a>
                </div>
                <div className="hidden sm:block w-px bg-gray-200"></div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Corporate Office</span>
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