"use client";

import { motion } from "framer-motion";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { buildWhatsAppUrl } from "@/lib/utils";

export function CTABanner() {
  const waUrl = buildWhatsAppUrl(
    "Hello Caris Lab, I would like to book a test."
  );

  return (
    <section
      className="py-20 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0A1628 0%, #0F2137 80%, #162236 100%)" }}
    >
      {/* Teal blob */}
      <div
        className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ background: "#00C2A8" }}
      />
      <div
        className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "#C62828" }}
      />

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <AnimatedSection>
          <span className="inline-block text-[#00C2A8] text-xs font-bold uppercase tracking-widest bg-[#00C2A8]/15 px-3 py-1 rounded-full mb-4">
            Get Started Today
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight mb-4">
            Your Health Is Our Priority
          </h2>
          <p className="text-slate-300 text-lg mb-8 max-w-xl mx-auto">
            Book a test today and get accurate results you can trust. Fast,
            affordable, and professional.
          </p>
          <motion.a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl text-white font-bold text-base shadow-[0_4px_24px_rgba(37,211,102,0.4)] transition-all duration-200"
            style={{ background: "#25D366" }}
          >
            <WhatsAppIcon size={20} />
            Book on WhatsApp Now
          </motion.a>
        </AnimatedSection>
      </div>
    </section>
  );
}
