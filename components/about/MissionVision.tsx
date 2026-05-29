import { Target, Eye } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function MissionVision() {
  return (
    <section className="py-16 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <SectionHeader tag="Our Purpose" title="Mission & Vision" />
        <div className="grid md:grid-cols-2 gap-6">
          <AnimatedSection>
            <div className="bg-white rounded-2xl p-7 border border-slate-100 shadow-card h-full">
              <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-4">
                <Target size={22} className="text-[#C62828]" />
              </div>
              <h3 className="text-xl font-black text-[#0A1628] mb-3">Our Mission</h3>
              <p className="text-slate-600 leading-relaxed">
                To provide accurate, timely, and affordable laboratory and transfusion
                services through innovation, professionalism, and ethical practice.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="bg-white rounded-2xl p-7 border border-slate-100 shadow-card h-full">
              <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center mb-4">
                <Eye size={22} className="text-[#00C2A8]" />
              </div>
              <h3 className="text-xl font-black text-[#0A1628] mb-3">Our Vision</h3>
              <p className="text-slate-600 leading-relaxed">
                To become a leading, technology-driven diagnostic and blood bank service
                provider in Nigeria and beyond by 2030.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
