"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Phone, User, Calendar, ClipboardList, Info } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buildWhatsAppUrl, buildBookingMessage } from "@/lib/utils";

const allTestOptions = [
  "Full Blood Count (FBC)",
  "Malaria Test",
  "Liver Function Test (LFT)",
  "Typhoid Test",
  "Pregnancy Test",
  "HIV Test",
  "Hepatitis B & C",
  "Thyroid Panel (TSH, T3, T4)",
  "Lipid Profile",
  "Kidney Function Test",
  "Blood Glucose (Fasting)",
  "Hormonal Panel",
  "Fertility Panel",
  "Corporate Health Package",
  "General Wellness Checkup",
  "Other (specify in notes)",
];

export default function BookPage() {
  const [form, setForm] = useState({
    service: "",
    name: "",
    phone: "",
    date: "",
    notes: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = buildBookingMessage({
      service: form.service,
      name: form.name,
      phone: form.phone,
      date: form.date,
      notes: form.notes,
    });
    const url = buildWhatsAppUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const previewMessage = buildBookingMessage({
    service: form.service || "[Test Name]",
    name: form.name || "[Your Name]",
    phone: form.phone || "[Your Phone]",
    date: form.date || "[Preferred Date]",
    notes: form.notes || "",
  });

  return (
    <>
      {/* Hero */}
      <section
        className="pt-24.5 pb-12"
        style={{ background: "linear-gradient(140deg, #FFF5F5 0%, #FFEBEE 60%, #FFF8F8 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <Breadcrumb items={[{ label: "Book a Test" }]} />
          <AnimatedSection className="max-w-2xl">
            <span className="inline-block text-[#C62828] text-xs font-bold uppercase tracking-widest bg-white px-3 py-1.5 rounded-full shadow-sm border border-red-100 mb-4">
              WhatsApp Booking
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-[#0A1628] mb-4 leading-tight">
              Book Your Test on WhatsApp
            </h1>
            <p className="text-lg text-slate-600">
              Fill in your details and we will assist you on WhatsApp. Fast, easy, and no queue.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Form */}
            <AnimatedSection>
              <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_4px_30px_rgba(0,0,0,0.07)] p-8">
                <h2 className="text-2xl font-black text-[#0A1628] mb-6">Your Booking Details</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Test selector */}
                  <div>
                    <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">
                      <span className="flex items-center gap-1.5"><ClipboardList size={15} />Select Test *</span>
                    </label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      required
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#1E293B] focus:outline-none focus:border-[#C62828] focus:ring-2 focus:ring-[#C62828]/20 bg-white transition-colors"
                    >
                      <option value="">-- Select a test --</option>
                      {allTestOptions.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">
                      <span className="flex items-center gap-1.5"><User size={15} />Your Full Name *</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:border-[#C62828] focus:ring-2 focus:ring-[#C62828]/20 transition-colors"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">
                      <span className="flex items-center gap-1.5"><Phone size={15} />Phone Number *</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      placeholder="e.g. 0812 345 6789"
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:border-[#C62828] focus:ring-2 focus:ring-[#C62828]/20 transition-colors"
                    />
                  </div>

                  {/* Date */}
                  <div>
                    <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">
                      <span className="flex items-center gap-1.5"><Calendar size={15} />Preferred Date (optional)</span>
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#1E293B] focus:outline-none focus:border-[#C62828] focus:ring-2 focus:ring-[#C62828]/20 transition-colors"
                    />
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">
                      <span className="flex items-center gap-1.5"><Info size={15} />Additional Information (optional)</span>
                    </label>
                    <textarea
                      name="notes"
                      value={form.notes}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Any additional details or special requests..."
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:border-[#C62828] focus:ring-2 focus:ring-[#C62828]/20 transition-colors resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl text-white font-bold text-base shadow-lg transition-all duration-200"
                    style={{ background: "#25D366" }}
                  >
                    <WhatsAppIcon size={20} />
                    Continue to WhatsApp
                  </motion.button>
                  <p className="text-center text-xs text-slate-400">
                    You will be redirected to WhatsApp to complete your booking.
                  </p>
                </form>
              </div>
            </AnimatedSection>

            {/* Preview */}
            <AnimatedSection delay={0.15}>
              <div className="space-y-5">
                {/* WhatsApp preview */}
                <div
                  className="rounded-3xl overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.1)]"
                  style={{ background: "#ECE5DD" }}
                >
                  {/* Chat header */}
                  <div
                    className="p-4 flex items-center gap-3"
                    style={{ background: "#075E54" }}
                  >
                    <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                      <WhatsAppIcon size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">Caris Medical Lab</p>
                      <p className="text-green-200 text-xs">online</p>
                    </div>
                  </div>

                  {/* Chat bubble */}
                  <div className="p-5">
                    <div className="bg-white rounded-lg rounded-tl-none p-4 shadow-sm max-w-[90%]">
                      <p className="text-[#1E293B] text-sm font-medium mb-2">Message Preview:</p>
                      <pre className="text-slate-600 text-xs leading-relaxed whitespace-pre-wrap font-sans">
                        {previewMessage}
                      </pre>
                      <p className="text-slate-400 text-[10px] mt-2 text-right">Just now</p>
                    </div>
                  </div>
                </div>

                {/* Info cards */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: "🕐", title: "Quick Response", desc: "We reply within minutes during working hours." },
                    { icon: "🔒", title: "100% Private", desc: "Your information is completely confidential." },
                    { icon: "🏠", title: "Home Collection", desc: "Sample collection available at your location." },
                    { icon: "⚡", title: "Fast Results", desc: "Most results ready within 24 hours." },
                  ].map((item) => (
                    <div key={item.title} className="bg-[#F8FAFC] rounded-2xl p-4 border border-slate-100">
                      <span className="text-2xl mb-2 block">{item.icon}</span>
                      <p className="font-bold text-[#0A1628] text-sm mb-0.5">{item.title}</p>
                      <p className="text-slate-500 text-xs">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
