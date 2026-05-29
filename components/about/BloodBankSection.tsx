import Image from "next/image";
import { Droplets, CheckCircle2 } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const features = [
  "Blood Group & Compatibility Testing",
  "Haematology & Full Blood Cell Analysis",
  "Transfusion Medicine Support",
  "Collaboration with Lagos State Blood Transfusion Service (LSBTS)",
];

export function BloodBankSection() {
  return (
    <section
      className="py-16 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0A1628 0%, #0F2137 60%, #0D1B36 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection>
            <div className="w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center mb-5">
              <Droplets size={28} className="text-red-400" />
            </div>
            <span className="inline-block text-red-400 text-xs font-bold uppercase tracking-widest bg-red-400/10 px-3 py-1.5 rounded-full mb-4">
              Blood Banking Services
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-5 leading-tight">
              More Than a Laboratory
            </h2>
            <p className="text-slate-300 leading-relaxed mb-6 text-sm md:text-base">
              Caris Medical Laboratory is also a licensed blood bank and transfusion
              service provider in Lagos. We collaborate with the Lagos State Blood
              Transfusion Service (LSBTS) on blood safety, personnel training, and
              transfusion best practices — making us one of the most comprehensive
              diagnostic providers in the state.
            </p>
            <ul className="space-y-3">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-slate-300 text-sm">
                  <CheckCircle2 size={16} className="text-red-400 shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.1}>
            <div className="rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
              <Image
                src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=420&fit=crop&q=80"
                alt="Blood banking and transfusion services at Caris Medical Lab"
                width={600}
                height={420}
                className="w-full object-cover"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
