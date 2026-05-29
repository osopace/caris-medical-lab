"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { teamMembers } from "@/data/team";

export function TeamSection() {
  return (
    <section className="py-16 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <SectionHeader
          tag="Our Team"
          title="Led by Experts"
          subtitle="Qualified professionals dedicated to your health and safety."
        />

        {/* CEO spotlight */}
        <AnimatedSection className="mb-8">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_4px_30px_rgba(0,0,0,0.07)] overflow-hidden">
            <div className="grid md:grid-cols-3">
              <div className="relative h-64 md:h-auto">
                <Image
                  src={teamMembers[0].image}
                  alt={teamMembers[0].name}
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div className="md:col-span-2 p-7 lg:p-10">
                <span className="inline-block text-[#C62828] text-xs font-bold uppercase tracking-widest bg-red-50 px-3 py-1.5 rounded-full mb-3">
                  Founder &amp; CEO
                </span>
                <h3 className="text-2xl font-black text-[#0A1628] mb-1">
                  {teamMembers[0].name}
                </h3>
                <p className="text-[#C62828] font-semibold text-sm mb-4">
                  {teamMembers[0].role}
                </p>
                <p className="text-slate-600 leading-relaxed mb-5 text-sm">
                  {teamMembers[0].bio}
                </p>
                <div className="flex flex-wrap gap-2">
                  {teamMembers[0].qualifications.map((q) => (
                    <span
                      key={q}
                      className="flex items-center gap-1.5 text-xs bg-slate-50 border border-slate-200 text-slate-600 px-3 py-1.5 rounded-full"
                    >
                      <CheckCircle2 size={11} className="text-[#00C2A8]" />
                      {q}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Supporting team */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {teamMembers.slice(1).map((member, i) => (
            <AnimatedSection key={member.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-2xl p-5 border border-slate-100 shadow-card text-center"
              >
                <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4 ring-4 ring-red-50">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={80}
                    height={80}
                    className="object-cover w-full h-full"
                  />
                </div>
                <h3 className="font-bold text-[#0A1628] mb-0.5">{member.name}</h3>
                <p className="text-[#C62828] text-xs font-semibold mb-3">{member.role}</p>
                <p className="text-slate-500 text-xs leading-relaxed mb-3">{member.bio}</p>
                <ul className="text-xs text-slate-500 space-y-1">
                  {member.qualifications.map((q) => (
                    <li key={q} className="flex items-start gap-1.5">
                      <CheckCircle2 size={11} className="text-[#00C2A8] shrink-0 mt-0.5" />
                      {q}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
