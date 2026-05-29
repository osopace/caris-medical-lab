"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Droplets,
  ShieldCheck,
  Activity,
  Heart,
  ClipboardList,
  Building2,
  ArrowRight,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { services } from "@/data/services";

const iconMap: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
  Droplets,
  ShieldCheck,
  Activity,
  Heart,
  ClipboardList,
  Building2,
};

export function ServicesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <SectionHeader
          tag="Our Services"
          title="Comprehensive Laboratory Services for Your Health Needs"
          subtitle="We provide accurate, timely and reliable laboratory services to help you and your family stay healthy."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = iconMap[service.iconName];
            return (
              <AnimatedSection key={service.slug} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(0,0,0,0.12)" }}
                  transition={{ duration: 0.2 }}
                  className="group bg-white border border-slate-100 rounded-2xl p-6 shadow-[0_2px_16px_rgba(0,0,0,0.06)] hover:border-transparent transition-all duration-200 h-full flex flex-col"
                >
                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-110"
                    style={{ background: service.bgColor }}
                  >
                    {Icon && (
                      <Icon size={22} style={{ color: service.iconColor }} />
                    )}
                  </div>

                  <h3 className="text-[#0A1628] font-bold text-lg mb-2">
                    {service.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-1 mb-4">
                    {service.shortDesc}
                  </p>

                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C62828] hover:gap-2.5 transition-all duration-200"
                  >
                    Learn more
                    <ArrowRight size={14} />
                  </Link>
                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>

        <AnimatedSection delay={0.5} className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-[#C62828] text-[#C62828] font-semibold text-sm hover:bg-red-50 transition-colors duration-200"
          >
            View All Services
            <ArrowRight size={16} />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
