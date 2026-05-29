"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, ChevronRight, Home, FlaskConical } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { featuredTests } from "@/data/tests";
import { buildWhatsAppUrl } from "@/lib/utils";

export default function TestsPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="pt-[98px] pb-14 relative"
        style={{ background: "linear-gradient(140deg, #FFF5F5 0%, #FFEBEE 60%, #FFF8F8 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-6">
            <Link href="/" className="hover:text-[#C62828] flex items-center gap-1"><Home size={12} />Home</Link>
            <ChevronRight size={12} />
            <span className="text-[#1E293B] font-medium">Tests</span>
          </nav>
          <AnimatedSection className="text-center">
            <span className="inline-block text-[#C62828] text-xs font-bold uppercase tracking-widest bg-white px-3 py-1.5 rounded-full shadow-sm border border-red-100 mb-4">
              All Tests
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-[#0A1628] mb-4">
              Our Laboratory Tests
            </h1>
            <p className="text-lg text-slate-500 max-w-xl mx-auto">
              Browse our full range of diagnostic tests. Accurate, affordable, and fast.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Tests grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTests.map((test, i) => {
              const waUrl = buildWhatsAppUrl(`Hello Caris Lab, I would like to book a ${test.name} test.`);
              return (
                <AnimatedSection key={test.slug} delay={i * 0.08}>
                  <motion.div
                    whileHover={{ y: -5, boxShadow: "0 16px 48px rgba(0,0,0,0.1)" }}
                    transition={{ duration: 0.2 }}
                    className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-[0_2px_16px_rgba(0,0,0,0.06)] hover:border-transparent transition-all duration-200 flex flex-col h-full"
                  >
                    <div className="relative h-44">
                      <Image src={test.image} alt={test.name} fill className="object-cover" />
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#C62828] bg-red-50 px-2 py-0.5 rounded-full self-start mb-2">
                        {test.category}
                      </span>
                      <h3 className="text-[#0A1628] font-bold text-lg mb-1.5">{test.name}</h3>
                      <p className="text-slate-500 text-sm flex-1 mb-4 leading-relaxed">{test.shortDesc}</p>
                      <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
                        <span className="flex items-center gap-1">
                          <Clock size={12} />{test.turnaround}
                        </span>
                        <span className="flex items-center gap-1">
                          <FlaskConical size={12} />{test.sampleType.split(" ").slice(0, 2).join(" ")}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[#C62828] font-black text-xl">{test.price}</span>
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-xs font-semibold hover:opacity-90 transition-opacity"
                          style={{ background: "#25D366" }}
                        >
                          <WhatsAppIcon size={13} />
                          Book Now
                        </a>
                      </div>
                    </div>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
