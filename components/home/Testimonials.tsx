"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const navigate = (dir: number) => {
    setDirection(dir);
    setCurrent((prev) =>
      dir > 0
        ? (prev + 1) % testimonials.length
        : (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const t = testimonials[current];

  return (
    <section className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <SectionHeader
          tag="Testimonials"
          title="What Our Clients Say"
          subtitle="Trusted by thousands of patients and families across Lagos."
        />

        <div className="max-w-3xl mx-auto">
          {/* Main testimonial */}
          <div className="relative bg-white rounded-3xl shadow-[0_4px_30px_rgba(0,0,0,0.08)] p-8 md:p-10 border border-slate-100 overflow-hidden">
            {/* Quote icon */}
            <div className="absolute top-6 right-8 opacity-10">
              <Quote size={80} className="text-[#C62828]" />
            </div>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -40 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className="text-amber-400 fill-amber-400"
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-[#1E293B] text-lg md:text-xl leading-relaxed font-medium mb-7 relative z-10">
                  &ldquo;{t.text}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    width={48}
                    height={48}
                    className="rounded-full ring-2 ring-red-100 object-cover"
                  />
                  <div>
                    <p className="text-[#0A1628] font-bold text-sm">
                      {t.name}
                    </p>
                    <p className="text-slate-500 text-xs">{t.location}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-7">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 rounded-full border-2 border-slate-200 flex items-center justify-center text-slate-500 hover:border-[#C62828] hover:text-[#C62828] transition-colors duration-200"
              aria-label="Previous"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-6 bg-[#C62828]"
                      : "w-2 bg-slate-300 hover:bg-slate-400"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => navigate(1)}
              className="w-10 h-10 rounded-full border-2 border-slate-200 flex items-center justify-center text-slate-500 hover:border-[#C62828] hover:text-[#C62828] transition-colors duration-200"
              aria-label="Next"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Mini avatars */}
          <div className="flex items-center justify-center gap-2 mt-5">
            {testimonials.map((t, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > current ? 1 : -1);
                  setCurrent(i);
                }}
                className={`transition-all duration-200 rounded-full overflow-hidden ${
                  i === current
                    ? "ring-2 ring-[#C62828] ring-offset-2 scale-110"
                    : "opacity-50 hover:opacity-80"
                }`}
              >
                <Image
                  src={t.avatar}
                  alt={t.name}
                  width={32}
                  height={32}
                  className="rounded-full"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
