"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Droplets, ShieldCheck, Activity, Heart, ClipboardList, Building2, ArrowRight
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { services } from "@/data/services";
import { buildWhatsAppUrl } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
  Droplets, ShieldCheck, Activity, Heart, ClipboardList, Building2,
};

export default function ServicesPage() {
  const waUrl = buildWhatsAppUrl("Hello Caris Lab, I would like to book a test.");

  return (
    <>
      {/* Hero */}
      <section
        className="pt-[98px] pb-16 relative"
        style={{ background: "linear-gradient(140deg, #FFF5F5 0%, #FFEBEE 60%, #FFF8F8 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-6 text-center">
          <AnimatedSection>
            <span className="inline-block text-[#C62828] text-xs font-bold uppercase tracking-widest bg-white px-3 py-1.5 rounded-full shadow-sm border border-red-100 mb-4">
              Our Services
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-[#0A1628] mb-4">
              Comprehensive Laboratory Services
            </h1>
            <p className="text-lg text-slate-500 max-w-xl mx-auto">
              Accurate, timely, and professional diagnostic services for your health needs.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((service, i) => {
              const Icon = iconMap[service.iconName];
              return (
                <AnimatedSection key={service.slug} delay={i * 0.08}>
                  <motion.div
                    whileHover={{ y: -5, boxShadow: "0 14px 48px rgba(0,0,0,0.12)" }}
                    transition={{ duration: 0.2 }}
                    className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-[0_2px_16px_rgba(0,0,0,0.06)] hover:border-transparent transition-all duration-200 flex flex-col h-full"
                  >
                    {/* Service image */}
                    <div className="relative h-44 overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div
                        className="absolute bottom-0 left-0 right-0 h-1"
                        style={{ background: service.iconColor }}
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                        style={{ background: service.bgColor }}
                      >
                        {Icon && <Icon size={22} style={{ color: service.iconColor }} />}
                      </div>
                      <h3 className="text-[#0A1628] font-bold text-xl mb-2">
                        {service.title}
                      </h3>
                      <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-1">
                        {service.description}
                      </p>
                      {service.tests && (
                        <ul className="mb-5 space-y-1.5">
                          {service.tests.slice(0, 4).map((t) => (
                            <li key={t} className="flex items-center gap-2 text-xs text-slate-600">
                              <span
                                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                                style={{ background: service.iconColor }}
                              />
                              {t}
                            </li>
                          ))}
                          {service.tests.length > 4 && (
                            <li className="text-xs text-slate-400 pl-3.5">
                              +{service.tests.length - 4} more tests
                            </li>
                          )}
                        </ul>
                      )}
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold transition-all duration-200 hover:gap-3"
                        style={{ color: service.iconColor }}
                      >
                        Learn more
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16"
        style={{ background: "linear-gradient(135deg, #0A1628 0%, #0F2137 100%)" }}
      >
        <div className="max-w-3xl mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-black text-white mb-3">
              Ready to Book Your Test?
            </h2>
            <p className="text-slate-300 mb-6">
              Message us on WhatsApp and we&apos;ll confirm your booking instantly.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-white font-bold text-sm hover:opacity-90 transition-opacity"
              style={{ background: "#25D366" }}
            >
              <WhatsAppIcon size={16} />
              Book on WhatsApp
            </a>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
