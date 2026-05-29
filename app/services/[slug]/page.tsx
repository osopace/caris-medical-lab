"use client";

import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  ChevronRight, Clock, FlaskConical, CheckCircle2,
  ShieldCheck, Home, Droplets, Activity, Heart, ClipboardList, Building2,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { FAQAccordionItem } from "@/components/ui/FAQAccordionItem";
import { BookingCTA } from "@/components/ui/BookingCTA";
import { getServiceBySlug, services } from "@/data/services";
import { buildWhatsAppUrl } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
  Droplets, ShieldCheck, Activity, Heart, ClipboardList, Building2,
};

const tabs = ["Overview", "Tests Included", "What to Expect", "FAQ"];

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);
  const [activeTab, setActiveTab] = useState("Overview");

  if (!service) notFound();

  const Icon = iconMap[service.iconName];
  const waUrl = buildWhatsAppUrl(`Hello Caris Lab, I am interested in your ${service.title} service.`);

  const serviceFAQ = [
    { q: "Do I need a referral?", a: "No referral needed. You can book directly via WhatsApp." },
    { q: "How long do results take?", a: "Most results are ready within 24 hours. Complex panels may take 2–3 days." },
    { q: "Can I walk in or must I book?", a: "Walk-ins are welcome. Booking in advance reduces your wait time." },
    { q: "Is home sample collection available?", a: "Yes, for most tests. Contact us on WhatsApp to arrange." },
  ];

  return (
    <>
      {/* Breadcrumb + hero */}
      <section
        className="pt-24.5 pb-12"
        style={{ background: "linear-gradient(140deg, #FFF5F5 0%, #FFEBEE 60%, #FFF8F8 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <Breadcrumb items={[{ href: "/services", label: "Services" }, { label: service.title }]} />

          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <AnimatedSection>
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                style={{ background: service.bgColor }}
              >
                {Icon && <Icon size={26} style={{ color: service.iconColor }} />}
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-[#0A1628] mb-4 leading-tight">
                {service.title}
              </h1>
              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-4 mb-6">
                {service.highlights.map((h) => (
                  <span
                    key={h}
                    className="flex items-center gap-1.5 text-sm text-[#1E293B] bg-white border border-slate-200 px-3 py-1.5 rounded-full shadow-sm"
                  >
                    <CheckCircle2 size={14} style={{ color: service.iconColor }} />
                    {h}
                  </span>
                ))}
              </div>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-white font-bold text-sm shadow-lg hover:opacity-90 transition-opacity"
                style={{ background: "#25D366" }}
              >
                <WhatsAppIcon size={16} />
                Book This Service on WhatsApp
              </a>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.1}>
              <div className="rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(30,136,229,0.15)]">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={600}
                  height={420}
                  className="w-full object-cover"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="sticky top-[calc(3.5rem+37px)] z-30 bg-white border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex gap-1 overflow-x-auto scrollbar-none py-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-shrink-0 px-5 py-3 text-sm font-semibold rounded-lg transition-colors duration-200 ${
                  activeTab === tab
                    ? "text-[#C62828] bg-red-50"
                    : "text-slate-500 hover:text-[#1E293B] hover:bg-slate-50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tab content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main content */}
            <div className="lg:col-span-2">
              {activeTab === "Overview" && (
                <AnimatedSection>
                  <h2 className="text-2xl font-black text-[#0A1628] mb-4">About This Service</h2>
                  <p className="text-slate-600 leading-relaxed mb-6">{service.description}</p>
                  <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-slate-100">
                    <h3 className="font-bold text-[#0A1628] mb-4">Key Highlights</h3>
                    <ul className="space-y-3">
                      {service.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <CheckCircle2 size={18} style={{ color: service.iconColor }} className="flex-shrink-0 mt-0.5" />
                          <span className="text-slate-600 text-sm">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </AnimatedSection>
              )}

              {activeTab === "Tests Included" && (
                <AnimatedSection>
                  <h2 className="text-2xl font-black text-[#0A1628] mb-6">Tests Included</h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {service.tests?.map((t) => (
                      <div
                        key={t}
                        className="flex items-center gap-3 bg-[#F8FAFC] rounded-xl p-4 border border-slate-100"
                      >
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ background: service.bgColor }}
                        >
                          <FlaskConical size={15} style={{ color: service.iconColor }} />
                        </div>
                        <span className="text-[#1E293B] text-sm font-medium">{t}</span>
                      </div>
                    ))}
                  </div>
                </AnimatedSection>
              )}

              {activeTab === "What to Expect" && (
                <AnimatedSection>
                  <h2 className="text-2xl font-black text-[#0A1628] mb-6">What to Expect</h2>
                  <div className="space-y-4">
                    {[
                      { step: "1", title: "Book via WhatsApp", desc: "Send us a message to schedule your test at a convenient time." },
                      { step: "2", title: "Arrive at the Lab", desc: "Visit our clean, well-equipped facility at 57 Odunsi Street, Bariga, Lagos." },
                      { step: "3", title: "Sample Collection", desc: "A trained phlebotomist will collect your sample quickly and comfortably." },
                      { step: "4", title: "Receive Results", desc: "Get your results via WhatsApp or email, usually within 24 hours." },
                    ].map((item) => (
                      <div key={item.step} className="flex gap-4 bg-[#F8FAFC] rounded-xl p-5 border border-slate-100">
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 font-black text-white text-sm"
                          style={{ background: service.iconColor }}
                        >
                          {item.step}
                        </div>
                        <div>
                          <p className="font-bold text-[#0A1628] text-sm mb-1">{item.title}</p>
                          <p className="text-slate-500 text-sm">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </AnimatedSection>
              )}

              {activeTab === "FAQ" && (
                <AnimatedSection>
                  <h2 className="text-2xl font-black text-[#0A1628] mb-6">Frequently Asked Questions</h2>
                  <div className="space-y-3">
                    {serviceFAQ.map((faq) => (
                      <FAQAccordionItem key={faq.q} question={faq.q} answer={faq.a} />
                    ))}
                  </div>
                </AnimatedSection>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Quick info */}
              <div className="bg-[#F8FAFC] rounded-2xl p-5 border border-slate-100">
                <h3 className="font-bold text-[#0A1628] mb-4 text-sm">Service Info</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5 text-sm">
                    <Clock size={15} className="text-[#C62828]" />
                    <span className="text-slate-600">Results in 24–48 hours</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm">
                    <FlaskConical size={15} className="text-[#C62828]" />
                    <span className="text-slate-600">No referral required</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm">
                    <ShieldCheck size={15} className="text-[#C62828]" />
                    <span className="text-slate-600">Confidential results</span>
                  </div>
                </div>
              </div>

              {/* Book CTA */}
              <BookingCTA message={`Hello Caris Lab, I am interested in your ${service.title} service.`} />

              {/* Other services */}
              <div className="bg-white rounded-2xl p-5 border border-slate-100">
                <h3 className="font-bold text-[#0A1628] mb-4 text-sm">Other Services</h3>
                <ul className="space-y-2">
                  {services
                    .filter((s) => s.slug !== service.slug)
                    .slice(0, 4)
                    .map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          className="flex items-center gap-2 text-sm text-slate-600 hover:text-[#C62828] transition-colors py-1"
                        >
                          <ChevronRight size={13} />
                          {s.title}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

