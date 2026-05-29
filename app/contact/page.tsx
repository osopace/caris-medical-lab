"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, User, AtSign } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import {
  LAB_ADDRESS, LAB_EMAIL, LAB_PHONE_1, LAB_PHONE_2,
  LAB_HOURS, LAB_HOURS_SUNDAY, buildWhatsAppUrl,
} from "@/lib/utils";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unknown error");
      setStatus("success");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  const waUrl = buildWhatsAppUrl("Hello Caris Lab, I would like to get in touch.");

  return (
    <>
      {/* Hero */}
      <section
        className="pt-24.5 pb-14"
        style={{ background: "linear-gradient(140deg, #FFF5F5 0%, #FFEBEE 60%, #FFF8F8 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <Breadcrumb items={[{ label: "Contact" }]} />
          <AnimatedSection className="text-center">
            <span className="inline-block text-[#C62828] text-xs font-bold uppercase tracking-widest bg-white px-3 py-1.5 rounded-full shadow-sm border border-red-100 mb-4">
              Get in Touch
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-[#0A1628] mb-3">Contact Us</h1>
            <p className="text-lg text-slate-500 max-w-xl mx-auto">
              We are here to help. Reach out to us anytime.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact info */}
            <AnimatedSection>
              <h2 className="text-2xl font-black text-[#0A1628] mb-6">Visit Our Lab</h2>
              <div className="space-y-5 mb-8">
                {[
                  {
                    icon: MapPin,
                    color: "#C62828",
                    bg: "#FFEBEE",
                    label: "Our Location",
                    value: LAB_ADDRESS,
                  },
                  {
                    icon: Phone,
                    color: "#00C2A8",
                    bg: "#E0F7F4",
                    label: "Call Us",
                    value: `${LAB_PHONE_1}\n${LAB_PHONE_2}`,
                  },
                  {
                    icon: WhatsAppIcon,
                    color: "#25D366",
                    bg: "#E8F8ED",
                    label: "WhatsApp",
                    value: `Chat with us for quick support\n${LAB_PHONE_1}`,
                    link: waUrl,
                  },
                  {
                    icon: Mail,
                    color: "#8B5CF6",
                    bg: "#F5F3FF",
                    label: "Email",
                    value: LAB_EMAIL,
                    link: `mailto:${LAB_EMAIL}`,
                  },
                  {
                    icon: Clock,
                    color: "#F59E0B",
                    bg: "#FFFBEB",
                    label: "Opening Hours",
                    value: `${LAB_HOURS}\n${LAB_HOURS_SUNDAY}`,
                  },
                ].map(({ icon: Icon, color, bg, label, value, link }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: bg }}
                    >
                      <Icon size={20} style={{ color }} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-0.5">{label}</p>
                      {link ? (
                        <a
                          href={link}
                          target={link.startsWith("http") ? "_blank" : undefined}
                          rel={link.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-[#1E293B] font-medium text-sm hover:text-[#C62828] transition-colors whitespace-pre-line"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-[#1E293B] font-medium text-sm whitespace-pre-line">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map embed (OpenStreetMap — no API key required) */}
              <div className="rounded-2xl overflow-hidden border border-slate-200 h-64">
                <iframe
                  src="https://www.openstreetmap.org/export/embed.html?bbox=3.3198%2C6.5972%2C3.3798%2C6.6372&layer=mapnik&marker=6.6172%2C3.3498"
                  className="w-full h-full"
                  title="Caris Medical Lab Location"
                  loading="lazy"
                />
              </div>
              <p className="text-xs text-slate-400 mt-2">{LAB_ADDRESS}</p>
            </AnimatedSection>

            {/* Contact form */}
            <AnimatedSection delay={0.15}>
              <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_4px_30px_rgba(0,0,0,0.07)] p-7">
                <h2 className="text-2xl font-black text-[#0A1628] mb-5">Send a Message</h2>
                {status === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Send size={24} className="text-green-500" />
                    </div>
                    <h3 className="font-bold text-[#0A1628] text-xl mb-2">Message Sent!</h3>
                    <p className="text-slate-500 text-sm">
                      Thank you for contacting us. We will get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setStatus("idle")}
                      className="mt-5 text-sm text-[#C62828] font-semibold underline"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1.5">Full Name *</label>
                        <div className="relative">
                          <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            placeholder="Your name"
                            className="w-full border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-[#C62828] focus:ring-2 focus:ring-[#C62828]/20 transition-colors"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1.5">Email *</label>
                        <div className="relative">
                          <AtSign size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            placeholder="Your email"
                            className="w-full border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-[#C62828] focus:ring-2 focus:ring-[#C62828]/20 transition-colors"
                          />
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5">Phone</label>
                      <div className="relative">
                        <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="Your phone number"
                          className="w-full border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-[#C62828] focus:ring-2 focus:ring-[#C62828]/20 transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5">Subject *</label>
                      <select
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                        className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C62828] focus:ring-2 focus:ring-[#C62828]/20 transition-colors bg-white"
                      >
                        <option value="">Select a subject</option>
                        <option>Test Booking</option>
                        <option>Test Results Query</option>
                        <option>Corporate Enquiry</option>
                        <option>Home Sample Collection</option>
                        <option>Pricing Information</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5">Message *</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        placeholder="How can we help you?"
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C62828] focus:ring-2 focus:ring-[#C62828]/20 transition-colors resize-none"
                      />
                    </div>
                    {status === "error" && (
                      <p className="text-red-600 text-sm bg-red-50 rounded-lg px-3 py-2">{errorMsg}</p>
                    )}
                    <motion.button
                      type="submit"
                      disabled={status === "sending"}
                      whileHover={{ scale: status === "sending" ? 1 : 1.02 }}
                      whileTap={{ scale: status === "sending" ? 1 : 0.98 }}
                      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-bold text-sm transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
                      style={{ background: "linear-gradient(135deg, #C62828, #B71C1C)" }}
                    >
                      <Send size={16} />
                      {status === "sending" ? "Sending…" : "Send Message"}
                    </motion.button>
                  </form>
                )}
              </div>

              {/* Quick WhatsApp CTA */}
              <div className="mt-5 flex items-center justify-between bg-green-50 rounded-2xl px-5 py-4 border border-green-100">
                <div>
                  <p className="font-bold text-[#0A1628] text-sm">Prefer to chat?</p>
                  <p className="text-slate-500 text-xs">Get an instant response on WhatsApp.</p>
                </div>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-semibold hover:opacity-90 transition-opacity shrink-0"
                  style={{ background: "#25D366" }}
                >
                  <WhatsAppIcon size={15} />
                  Chat Now
                </a>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
