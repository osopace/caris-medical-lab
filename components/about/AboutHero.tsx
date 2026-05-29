import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buildWhatsAppUrl } from "@/lib/utils";

const highlights = [
  "MLSCN licensed & professionally regulated",
  "20+ years of clinical excellence in Lagos",
  "Blood banking & transfusion services",
  "Trusted by individuals, clinics & hospitals",
];

export function AboutHero() {
  const waUrl = buildWhatsAppUrl(
    "Hello Caris Lab, I would like to learn more about your services.",
  );

  return (
    <section
      className="pt-24.5 pb-14 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(140deg, #FFF5F5 0%, #FFEBEE 60%, #FFF8F8 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <Breadcrumb items={[{ label: "About" }]} />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection>
            <span className="inline-block text-[#C62828] text-xs font-bold uppercase tracking-widest bg-white px-3 py-1.5 rounded-full shadow-sm border border-red-100 mb-4">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-[#0A1628] mb-4 leading-tight">
              Precision Diagnostics
              <br />
              for Better Health
            </h1>
            <p className="text-slate-600 text-lg leading-relaxed mb-5">
              Caris Medical Laboratory is dedicated to delivering dependable
              and timely laboratory services to individuals, clinics, hospitals,
              and corporate organisations in Lagos. We prioritise quality
              control, professional ethics, and patient confidentiality in
              everything we do.
            </p>
            <ul className="space-y-2.5 mb-7">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-slate-600"
                >
                  <CheckCircle2 size={16} className="text-[#00C2A8] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-white font-bold text-sm shadow-lg hover:opacity-90 transition-opacity"
              style={{ background: "#25D366" }}
            >
              <WhatsAppIcon size={16} />
              Chat With Us
            </a>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.1}>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(198,40,40,0.15)]">
                <Image
                  src="/about-hero.png"
                  alt="Caris Medical Lab — professional diagnostic laboratory in Lagos"
                  width={600}
                  height={450}
                  className="w-full object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg px-5 py-3.5 border border-slate-100">
                <p
                  className="text-2xl font-black"
                  style={{
                    background: "linear-gradient(135deg, #C62828, #00C2A8)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  20+
                </p>
                <p className="text-xs text-slate-500 font-medium">
                  Years of Excellence
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
