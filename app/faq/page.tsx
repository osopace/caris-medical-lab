"use client";

import { useState } from "react";
import { HelpCircle } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { FAQAccordionItem } from "@/components/ui/FAQAccordionItem";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { faqs } from "@/data/faqs";
import { buildWhatsAppUrl } from "@/lib/utils";

const categories = ["All", "General", "Results", "Services", "Preparation", "Payment", "Privacy"];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? faqs
      : faqs.filter((f) => f.category === activeCategory);

  const waUrl = buildWhatsAppUrl("Hello Caris Lab, I have a question.");

  return (
    <>
      {/* Hero */}
      <section
        className="pt-24.5 pb-14"
        style={{ background: "linear-gradient(140deg, #FFF5F5 0%, #FFEBEE 60%, #FFF8F8 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <Breadcrumb items={[{ label: "FAQ" }]} />
          <AnimatedSection className="text-center">
            <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <HelpCircle size={26} className="text-[#C62828]" />
            </div>
            <span className="inline-block text-[#C62828] text-xs font-bold uppercase tracking-widest bg-white px-3 py-1.5 rounded-full shadow-sm border border-red-100 mb-4">
              FAQ
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-[#0A1628] mb-3">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-slate-500 max-w-xl mx-auto">
              Find quick answers to the most common questions about our laboratory services.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 lg:px-6">
          {/* Category filter */}
          <AnimatedSection className="mb-8">
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    activeCategory === cat
                      ? "bg-[#C62828] text-white shadow-md"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </AnimatedSection>

          {/* Accordion */}
          <div className="space-y-3">
            {filtered.map((faq, i) => (
              <AnimatedSection key={faq.question} delay={i * 0.05}>
                <FAQAccordionItem question={faq.question} answer={faq.answer} />
              </AnimatedSection>
            ))}
          </div>

          {/* CTA */}
          <AnimatedSection delay={0.3} className="mt-12 text-center">
            <div className="bg-[#F8FAFC] rounded-3xl p-8 border border-slate-100">
              <h3 className="text-xl font-black text-[#0A1628] mb-2">
                Still have questions?
              </h3>
              <p className="text-slate-500 text-sm mb-5">
                Our team is available to answer any questions you have. Chat with us on WhatsApp.
              </p>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm hover:opacity-90 transition-opacity"
                style={{ background: "#25D366" }}
              >
                <WhatsAppIcon size={16} />
                Chat With Us on WhatsApp
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
