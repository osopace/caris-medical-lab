"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ShieldCheck, Clock, FlaskConical, Star } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { buildWhatsAppUrl } from "@/lib/utils";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
});

export function Hero() {
  const waUrl = buildWhatsAppUrl(
    "Hello Caris Lab, I would like to book a test."
  );

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden pt-[130px] pb-20"
      style={{
        background:
          "linear-gradient(140deg, #FFF5F5 0%, #FFEBEE 45%, #FFF8F8 100%)",
      }}
    >
      {/* Background decorations */}
      <div
        className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #C62828 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #00C2A8 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 lg:px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Content */}
          <div>
            <motion.div {...fadeUp(0)}>
              <span className="inline-flex items-center gap-2 bg-white text-[#C62828] text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm mb-5 border border-red-100">
                <span className="w-1.5 h-1.5 bg-[#00C2A8] rounded-full animate-pulse" />
                Trusted · Accurate · Reliable
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.1)}
              className="text-4xl sm:text-5xl lg:text-[3.25rem] font-black leading-[1.12] text-[#0A1628] mb-5"
            >
              Accurate{" "}
              <span className="text-[#C62828]">Diagnostics.</span>
              <br />
              <span className="text-[#00C2A8]">Trusted</span> Medical Care.
            </motion.h1>

            <motion.p {...fadeUp(0.2)} className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
              Fast, reliable laboratory testing with professional results you
              can trust. Serving Lagos with world-class diagnostic services.
            </motion.p>

            <motion.div
              {...fadeUp(0.3)}
              className="flex flex-wrap gap-3 mb-10"
            >
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-white font-bold text-sm shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-[1.02] active:scale-95"
                style={{ background: "#25D366" }}
              >
                <WhatsAppIcon size={18} />
                Book a Test on WhatsApp
              </a>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[#C62828] font-bold text-sm bg-white border border-[#C62828]/30 shadow-sm hover:bg-red-50 transition-all duration-200"
              >
                View Our Services
                <ChevronRight size={16} />
              </Link>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              {...fadeUp(0.4)}
              className="flex flex-wrap items-center gap-5"
            >
              {[
                {
                  icon: ShieldCheck,
                  color: "#00C2A8",
                  label: "Certified Lab",
                  sub: "Accredited & Compliant",
                },
                {
                  icon: Clock,
                  color: "#C62828",
                  label: "Fast Results",
                  sub: "Quick Turnaround Time",
                },
                {
                  icon: FlaskConical,
                  color: "#8B5CF6",
                  label: "Expert Team",
                  sub: "Professional Scientists",
                },
              ].map(({ icon: Icon, color, label, sub }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: `${color}18` }}
                  >
                    <Icon size={18} style={{ color }} />
                  </div>
                  <div className="leading-none">
                    <p className="text-[#0A1628] font-bold text-sm">{label}</p>
                    <p className="text-slate-500 text-[11px]">{sub}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: "easeOut" as const,
            }}
            className="relative flex justify-center"
          >
            {/* Main image */}
            <div className="relative w-full max-w-lg">
              <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(198,40,40,0.2)]">
                <Image
                  src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&h=500&fit=crop&q=80"
                  alt="Caris Medical Lab - Professional Laboratory Scientist"
                  width={600}
                  height={500}
                  className="w-full object-cover"
                  priority
                />
              </div>

              {/* Floating: Accuracy card */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
                className="absolute top-4 -right-4 sm:-right-8 bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] px-4 py-3 border border-slate-100"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                    <ShieldCheck size={20} className="text-green-500" />
                  </div>
                  <div>
                    <p className="font-black text-[#0A1628] text-lg leading-none">
                      100%
                    </p>
                    <p className="text-slate-500 text-[11px] font-medium">
                      Accuracy Guaranteed
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Floating: Stats card */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  delay: 0.5,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-4 -left-4 sm:-left-8 bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] px-4 py-3 border border-slate-100"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                    <FlaskConical size={20} className="text-[#C62828]" />
                  </div>
                  <div>
                    <p className="font-black text-[#0A1628] text-lg leading-none">
                      20K+
                    </p>
                    <p className="text-slate-500 text-[11px] font-medium">
                      Tests Conducted
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Floating: Rating card */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 3.2,
                  delay: 1,
                  ease: "easeInOut",
                }}
                className="absolute top-1/2 -translate-y-1/2 -right-4 sm:-right-10 bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] px-3.5 py-2.5 border border-slate-100"
              >
                <div className="flex items-center gap-1 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      className="text-amber-400 fill-amber-400"
                    />
                  ))}
                </div>
                <p className="text-[#0A1628] font-bold text-xs">15K+ Happy Clients</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
