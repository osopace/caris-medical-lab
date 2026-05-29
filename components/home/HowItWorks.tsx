"use client";

import { motion } from "framer-motion";
import { FlaskConical, FileText } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { buildWhatsAppUrl } from "@/lib/utils";

const steps = [
  {
    number: "01",
    icon: WhatsAppIcon,
    title: "Book on WhatsApp",
    desc: "Choose your test and send us a message on WhatsApp. We'll confirm your booking instantly.",
    color: "#25D366",
    bg: "#E8F8ED",
  },
  {
    number: "02",
    icon: FlaskConical,
    title: "Visit or Sample Collection",
    desc: "Visit our lab at your preferred time or request home sample collection for your convenience.",
    color: "#C62828",
    bg: "#FFEBEE",
  },
  {
    number: "03",
    icon: FileText,
    title: "Receive Your Results",
    desc: "Get your accurate results on time via WhatsApp or email. Most results ready within 24 hours.",
    color: "#00C2A8",
    bg: "#E0F7F4",
  },
];

export function HowItWorks() {
  const waUrl = buildWhatsAppUrl("Hello Caris Lab, I would like to book a test.");

  return (
    <section className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <SectionHeader
          tag="How It Works"
          title="Simple Steps to Get Your Test Done"
          subtitle="Getting tested has never been easier. Follow these three simple steps."
        />

        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-12 left-[calc(16.67%+24px)] right-[calc(16.67%+24px)] h-0.5 bg-gradient-to-r from-[#FFEBEE] via-[#C62828]/30 to-[#E0F7F4]" />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 relative z-10">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <AnimatedSection key={step.number} delay={i * 0.15}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="relative text-center"
                  >
                    {/* Step number */}
                    <div
                      className="w-14 h-14 rounded-2xl mx-auto mb-5 flex items-center justify-center shadow-md relative z-10"
                      style={{ background: step.bg, border: `2px solid ${step.color}30` }}
                    >
                      <Icon size={24} style={{ color: step.color }} />
                    </div>

                    {/* Number badge */}
                    <div
                      className="absolute -top-2 left-1/2 -translate-x-1/2 translate-x-6 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black text-white z-20"
                      style={{ background: step.color }}
                    >
                      {i + 1}
                    </div>

                    <p
                      className="text-xs font-bold uppercase tracking-widest mb-2"
                      style={{ color: step.color }}
                    >
                      Step {i + 1}
                    </p>
                    <h3 className="text-[#0A1628] font-bold text-lg mb-3">
                      {step.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed max-w-xs mx-auto">
                      {step.desc}
                    </p>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>

        <AnimatedSection delay={0.4} className="text-center mt-12">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl text-white font-bold text-sm shadow-lg transition-all duration-200 hover:opacity-90 hover:shadow-xl"
            style={{ background: "linear-gradient(135deg, #C62828, #B71C1C)" }}
          >
            <WhatsAppIcon size={18} />
            Get Started – Book on WhatsApp
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
