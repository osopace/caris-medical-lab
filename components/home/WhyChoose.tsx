"use client";

import { motion } from "framer-motion";
import { Cpu, Users, Zap, Lock } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const features = [
  {
    icon: Cpu,
    title: "Advanced Equipment",
    desc: "Modern technology for accurate, reproducible results every time.",
    color: "#C62828",
  },
  {
    icon: Users,
    title: "Experienced Team",
    desc: "Qualified scientists and medical professionals with decades of combined experience.",
    color: "#00C2A8",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    desc: "Quick results when you need them most — most tests ready within 24 hours.",
    color: "#F59E0B",
  },
  {
    icon: Lock,
    title: "Confidential & Secure",
    desc: "Your privacy and data are 100% protected. All results shared securely.",
    color: "#8B5CF6",
  },
];

export function WhyChoose() {
  return (
    <section
      className="py-20 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0A1628 0%, #0F2137 100%)" }}
    >
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-5 blur-2xl pointer-events-none" style={{ background: "#C62828" }} />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-5 blur-2xl pointer-events-none" style={{ background: "#00C2A8" }} />

      <div className="max-w-7xl mx-auto px-4 lg:px-6 relative z-10">
        <SectionHeader
          tag="Why Choose Us"
          title="Why Choose Caris Lab?"
          subtitle="We are committed to providing accurate results with the highest standard of care."
          light
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <AnimatedSection key={feature.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="text-center p-6 rounded-2xl border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all duration-200"
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                    style={{ background: `${feature.color}22` }}
                  >
                    <Icon size={26} style={{ color: feature.color }} />
                  </div>
                  <h3 className="text-white font-bold text-base mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Stats row */}
        <AnimatedSection delay={0.4}>
          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { value: "20+", label: "Years of Excellence" },
              { value: "20K+", label: "Tests Conducted" },
              { value: "15K+", label: "Happy Clients" },
              { value: "98%", label: "Accuracy Rate" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center p-5 rounded-2xl"
                style={{ background: "rgba(255,255,255,0.05)" }}
              >
                <p
                  className="text-3xl font-black mb-1"
                  style={{
                    background: "linear-gradient(135deg, #C62828, #E53935)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {stat.value}
                </p>
                <p className="text-slate-400 text-sm font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
