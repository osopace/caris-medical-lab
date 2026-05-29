"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { featuredTests } from "@/data/tests";
import { buildWhatsAppUrl } from "@/lib/utils";

export function FeaturedTests() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <SectionHeader
          tag="Featured Tests"
          title="Popular Tests Our Clients Frequently Book"
          subtitle="Accurate, affordable and fast. These are the tests our patients rely on most."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {featuredTests.map((test, i) => {
            const waUrl = buildWhatsAppUrl(
              `Hello Caris Lab, I would like to book a ${test.name} test.`
            );
            return (
              <AnimatedSection key={test.slug} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -5, boxShadow: "0 16px 48px rgba(0,0,0,0.12)" }}
                  transition={{ duration: 0.2 }}
                  className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-[0_2px_16px_rgba(0,0,0,0.06)] hover:border-transparent transition-all duration-200 flex flex-col h-full"
                >
                  <div className="relative h-36 overflow-hidden">
                    <Image
                      src={test.image}
                      alt={test.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#C62828] bg-red-50 px-2 py-0.5 rounded-full self-start mb-2">
                      {test.category}
                    </span>
                    <h3 className="text-[#0A1628] font-bold text-sm mb-1.5 leading-snug">
                      {test.name}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed flex-1 mb-3">
                      {test.shortDesc}
                    </p>
                    <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-3">
                      <Clock size={12} />
                      {test.turnaround}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#C62828] font-black text-base">
                        {test.price}
                      </span>
                    </div>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 flex items-center justify-center gap-1.5 w-full py-2 rounded-lg text-xs font-semibold text-white transition-all duration-200 hover:opacity-90"
                      style={{ background: "#25D366" }}
                    >
                      <WhatsAppIcon size={13} />
                      Book Now
                    </a>
                  </div>
                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>

        <AnimatedSection delay={0.4} className="text-center mt-10">
          <Link
            href="/tests"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-[#C62828] text-[#C62828] font-semibold text-sm hover:bg-red-50 transition-colors duration-200"
          >
            View All Tests
            <ArrowRight size={16} />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
