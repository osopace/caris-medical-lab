import { Award, CheckCircle2, Droplets, Shield } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeader } from "@/components/ui/SectionHeader";

const certifications = [
  {
    title: "MLSCN Licensed",
    desc: "Medical Laboratory Science Council of Nigeria",
    icon: Award,
    color: "#C62828",
  },
  {
    title: "AMLSN Member",
    desc: "Association of Medical Laboratory Scientists of Nigeria",
    icon: CheckCircle2,
    color: "#00C2A8",
  },
  {
    title: "BBSN Affiliated",
    desc: "Blood Bank Society of Nigeria — Lagos State",
    icon: Droplets,
    color: "#EF4444",
  },
  {
    title: "Lagos State MoH",
    desc: "Registered & licensed by the Lagos State Ministry of Health",
    icon: Shield,
    color: "#8B5CF6",
  },
];

export function Certifications() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <SectionHeader
          tag="Accreditations"
          title="Licensed &amp; Recognised"
          subtitle="Our laboratory meets national and international standards of practice."
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {certifications.map((cert, i) => {
            const Icon = cert.icon;
            return (
              <AnimatedSection key={cert.title} delay={i * 0.1}>
                <div className="text-center p-6 bg-[#F8FAFC] rounded-2xl border border-slate-100">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3"
                    style={{ background: `${cert.color}18` }}
                  >
                    <Icon size={22} style={{ color: cert.color }} />
                  </div>
                  <p className="font-bold text-[#0A1628] text-sm mb-1">{cert.title}</p>
                  <p className="text-slate-400 text-xs leading-snug">{cert.desc}</p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
