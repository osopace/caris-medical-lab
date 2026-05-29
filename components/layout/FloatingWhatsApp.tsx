"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { buildWhatsAppUrl } from "@/lib/utils";

export function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);

  const waUrl = buildWhatsAppUrl(
    "Hello Caris Lab, I would like to book a test or ask a question."
  );

  return (
    <div className="fixed bottom-6 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className="bg-white rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.18)] w-72 overflow-hidden"
          >
            {/* Header */}
            <div
              className="p-4 flex items-center gap-3"
              style={{ background: "#075E54" }}
            >
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                <WhatsAppIcon size={20} />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">
                  Caris Medical Lab
                </p>
                <p className="text-green-200 text-xs">
                  Typically replies instantly
                </p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="ml-auto text-white/70 hover:text-white transition-colors"
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>

            {/* Chat bubble */}
            <div className="p-4 bg-[#ECE5DD]">
              <div className="bg-white rounded-lg rounded-tl-none p-3 shadow-sm max-w-[90%]">
                <p className="text-[#1E293B] text-sm leading-relaxed">
                  Hi! 👋 Welcome to Caris Medical Lab.
                </p>
                <p className="text-[#1E293B] text-sm leading-relaxed mt-1">
                  How can we help you today? Book a test or ask us anything.
                </p>
                <p className="text-slate-400 text-[10px] mt-1.5 text-right">
                  Just now
                </p>
              </div>
            </div>

            {/* CTA */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ background: "#25D366" }}
            >
              <Send size={15} />
              Chat with us on WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.45)] text-white transition-all duration-200"
        style={{ background: "#25D366" }}
        aria-label="Chat on WhatsApp"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X size={22} />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <WhatsAppIcon size={26} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
