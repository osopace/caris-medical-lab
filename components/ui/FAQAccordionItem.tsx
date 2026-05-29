"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface Props {
  question: string;
  answer: string;
}

export function FAQAccordionItem({ question, answer }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`border rounded-2xl overflow-hidden transition-all duration-200 ${
        open
          ? "border-[#C62828]/40 shadow-[0_4px_20px_rgba(198,40,40,0.1)]"
          : "border-slate-200 hover:border-slate-300"
      }`}
    >
      <button
        className="w-full flex items-center justify-between px-5 py-4 text-left group"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span
          className={`font-semibold text-sm pr-4 transition-colors ${
            open ? "text-[#C62828]" : "text-[#1E293B] group-hover:text-[#C62828]"
          }`}
        >
          {question}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0"
        >
          <ChevronDown
            size={18}
            className={`transition-colors ${open ? "text-[#C62828]" : "text-slate-400"}`}
          />
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 border-t border-slate-100">
              <p className="text-slate-600 text-sm leading-relaxed pt-4">{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
