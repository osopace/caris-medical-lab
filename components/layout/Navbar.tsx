"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Mail, Clock } from "lucide-react";
import { CarisLogo } from "@/components/ui/Logo";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterXIcon,
  WhatsAppIcon,
} from "@/components/ui/SocialIcons";
import { buildWhatsAppUrl, LAB_EMAIL } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  {
    href: "/services",
    label: "Services",
    dropdown: [
      { href: "/services/blood-tests", label: "Blood Tests" },
      { href: "/services/infection-screening", label: "Infection Screening" },
      { href: "/services/hormonal-tests", label: "Hormonal Tests" },
      { href: "/services/fertility-tests", label: "Fertility Tests" },
      { href: "/services/general-checkups", label: "General Checkups" },
      { href: "/services/corporate-screening", label: "Corporate Screening" },
    ],
  },
  { href: "/tests", label: "Tests" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const bookUrl = buildWhatsAppUrl("Hello Caris Lab, I would like to book a test.");

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top bar */}
      <div className="bg-[#0A1628] text-white py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex items-center justify-between text-xs">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5 text-slate-300">
              <Clock size={13} className="text-red-400" />
              Mon - Sat: 7:00 AM – 6:00 PM
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <Mail size={13} className="text-red-400" />
              {LAB_EMAIL}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
              <FacebookIcon size={14} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
              <InstagramIcon size={14} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
              <LinkedinIcon size={14} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
              <TwitterXIcon size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? "bg-white shadow-[0_2px_20px_rgba(0,0,0,0.08)]"
            : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="shrink-0">
            <CarisLogo height={40} variant="light" />
          </Link>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));

              if (link.dropdown) {
                return (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(link.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                        isActive
                          ? "text-[#C62828]"
                          : "text-[#1E293B] hover:text-[#C62828] hover:bg-red-50"
                      }`}
                    >
                      {link.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${
                          openDropdown === link.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {openDropdown === link.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-0 pt-2 w-56"
                        >
                          <div className="bg-white rounded-xl shadow-[0_8px_40px_rgba(0,0,0,0.12)] border border-slate-100 py-2 overflow-hidden">
                            {link.dropdown.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                className="block px-4 py-2.5 text-sm text-[#1E293B] hover:bg-red-50 hover:text-[#C62828] transition-colors font-medium"
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? "text-[#C62828] bg-red-50"
                      : "text-[#1E293B] hover:text-[#C62828] hover:bg-red-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Book CTA */}
          <a
            href={bookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex items-center gap-2 text-sm font-semibold text-white px-4 py-2.5 rounded-xl transition-all duration-200 hover:opacity-90 hover:shadow-lg active:scale-95"
            style={{ background: "#25D366" }}
          >
            <WhatsAppIcon size={16} />
            Book on WhatsApp
          </a>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X size={22} className="text-[#1E293B]" />
            ) : (
              <Menu size={22} className="text-[#1E293B]" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 top-[calc(3.5rem+37px)] bg-black/30 backdrop-blur-sm z-40"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="lg:hidden fixed right-0 top-[3.5rem] h-[calc(100vh-3.5rem)] w-80 max-w-[90vw] bg-white shadow-2xl z-50 overflow-y-auto"
            >
              <div className="p-5">
                {navLinks.map((link) => {
                  if (link.dropdown) {
                    return (
                      <div key={link.href}>
                        <button
                          className="w-full flex items-center justify-between px-3 py-3 text-[#1E293B] font-semibold rounded-lg hover:bg-slate-50 transition-colors"
                          onClick={() =>
                            setMobileServicesOpen(!mobileServicesOpen)
                          }
                        >
                          {link.label}
                          <ChevronDown
                            size={16}
                            className={`transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
                          />
                        </button>
                        <AnimatePresence>
                          {mobileServicesOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden pl-3"
                            >
                              {link.dropdown.map((item) => (
                                <Link
                                  key={item.href}
                                  href={item.href}
                                  className="block px-3 py-2.5 text-sm text-slate-600 hover:text-[#C62828] font-medium"
                                >
                                  {item.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`block px-3 py-3 font-semibold rounded-lg transition-colors ${
                        pathname === link.href
                          ? "text-[#C62828] bg-red-50"
                          : "text-[#1E293B] hover:bg-slate-50"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}

                <div className="mt-5 pt-5 border-t border-slate-100 space-y-3">
                  <a
                    href={bookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-white font-semibold text-sm"
                    style={{ background: "#25D366" }}
                  >
                    <WhatsAppIcon size={18} />
                    Book on WhatsApp
                  </a>
                  <div className="text-xs text-slate-500 text-center space-y-1">
                    <p className="flex items-center justify-center gap-1">
                      <Clock size={11} />
                      Mon–Sat: 7:00 AM – 6:00 PM
                    </p>
                    <p className="flex items-center justify-center gap-1">
                      <Mail size={11} />
                      {LAB_EMAIL}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
