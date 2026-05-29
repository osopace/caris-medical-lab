"use client";

import { motion } from "framer-motion";
import {
  Shield, Target, Heart, Zap, CheckCircle2, Award,
} from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeader } from "@/components/ui/SectionHeader";

const values = [
  {
    icon: Shield,
    color: "#C62828",
    title: "Integrity",
    desc: "We maintain the highest ethical standards in every test, report, and patient interaction.",
  },
  {
    icon: Target,
    color: "#00C2A8",
    title: "Accuracy",
    desc: "Precision is non-negotiable. Every result is validated against international quality benchmarks.",
  },
  {
    icon: Heart,
    color: "#EC4899",
    title: "Patient-Centred Care",
    desc: "Every decision starts with the safety, comfort, and dignity of the people we serve.",
  },
  {
    icon: Zap,
    color: "#F59E0B",
    title: "Innovation",
    desc: "We continuously adopt advanced diagnostics and digital tools to lead in modern healthcare.",
  },
  {
    icon: CheckCircle2,
    color: "#8B5CF6",
    title: "Accountability",
    desc: "We take full responsibility for our outcomes and hold every team member to the highest standards.",
  },
  {
    icon: Award,
    color: "#EF4444",
    title: "Excellence",
    desc: "From sample collection to result delivery, we refuse to compromise on any standard of care.",
  },
];

export function CoreValues() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <SectionHeader
          tag="Our Values"
          title="What Drives Us"
          subtitle="Six principles that guide every test, every result, and every interaction."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <AnimatedSection key={v.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="p-6 bg-[#F8FAFC] rounded-2xl border border-slate-100 flex gap-4 items-start"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `${v.color}18` }}
                  >
                    <Icon size={20} style={{ color: v.color }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0A1628] mb-1.5">{v.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
                  </div>
                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
