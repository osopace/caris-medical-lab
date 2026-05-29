import Image from "next/image";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function OurStory() {
  return (
    <section className="py-16 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <AnimatedSection direction="left" delay={0.05}>
            <div className="rounded-3xl overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.1)]">
              <Image
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&h=480&fit=crop&q=80"
                alt="Caris Medical Lab scientist working in the laboratory"
                width={600}
                height={480}
                className="w-full object-cover"
              />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <span className="inline-block text-[#C62828] text-xs font-bold uppercase tracking-widest bg-red-50 px-3 py-1.5 rounded-full mb-4">
              Our Story
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-[#0A1628] mb-5 leading-tight">
              Built on Two Decades of Trust
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed text-sm md:text-base">
              <p>
                Founded and led by{" "}
                <strong className="text-[#0A1628]">MLS Christian Isaac Ubi</strong>{" "}
                — a healthcare executive with over 20 years of experience in haematology,
                blood transfusion science, and laboratory management — Caris Medical
                Laboratory was established with a clear mission: to make quality diagnostics
                accessible and affordable to every Nigerian.
              </p>
              <p>
                From our home in Bariga, Lagos, we serve individuals, clinics, hospitals,
                and corporate organisations with equal dedication. Our laboratory team
                consists of trained and experienced professionals who ensure every sample
                is handled with precision and care.
              </p>
              <p>
                We understand that accurate test results are the foundation of effective
                treatment. That is why we have built a culture of quality control,
                professional ethics, and patient confidentiality at every level of our
                operations.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
