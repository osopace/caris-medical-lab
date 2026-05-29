"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { CarisLogo } from "@/components/ui/Logo";
import { FacebookIcon, InstagramIcon, YoutubeIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import {
  LAB_ADDRESS,
  LAB_EMAIL,
  LAB_PHONE_1,
  LAB_PHONE_2,
  LAB_HOURS,
  LAB_HOURS_SUNDAY,
  buildWhatsAppUrl,
} from "@/lib/utils";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/tests", label: "Tests" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const serviceLinks = [
  { href: "/services/blood-tests", label: "Blood Tests" },
  { href: "/services/infection-screening", label: "Infection Screening" },
  { href: "/services/hormonal-tests", label: "Hormonal Tests" },
  { href: "/services/fertility-tests", label: "Fertility Tests" },
  { href: "/services/general-checkups", label: "General Checkups" },
  { href: "/services/corporate-screening", label: "Corporate Screening" },
];

export function Footer() {
  const waUrl = buildWhatsAppUrl("Hello Caris Lab, I have an enquiry.");

  return (
    <footer style={{ background: "#0A1628" }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <CarisLogo height={38} variant="dark" />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              Accurate diagnostics.
              <br />
              Trusted care.
            </p>
            <div className="flex items-center gap-3">
              {[
                { Icon: FacebookIcon, href: "https://facebook.com" },
                { Icon: InstagramIcon, href: "https://instagram.com" },
                { Icon: WhatsAppIcon, href: waUrl },
                { Icon: YoutubeIcon, href: "https://youtube.com" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/10 hover:bg-[#C62828] transition-colors duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-widest mb-5">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-widest mb-5">
              Our Services
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-widest mb-5">
              Contact Us
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2.5 text-sm text-slate-400">
                <Phone size={14} className="text-[#00C2A8] mt-0.5 flex-shrink-0" />
                <div>
                  <div>{LAB_PHONE_1}</div>
                  <div>{LAB_PHONE_2}</div>
                </div>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-slate-400">
                <Mail size={14} className="text-[#00C2A8] mt-0.5 flex-shrink-0" />
                {LAB_EMAIL}
              </li>
              <li className="flex items-start gap-2.5 text-sm text-slate-400">
                <MapPin size={14} className="text-[#00C2A8] mt-0.5 flex-shrink-0" />
                {LAB_ADDRESS}
              </li>
              <li className="flex items-start gap-2.5 text-sm text-slate-400">
                <Clock size={14} className="text-[#00C2A8] mt-0.5 flex-shrink-0" />
                <div>
                  <div>{LAB_HOURS}</div>
                  <div>{LAB_HOURS_SUNDAY}</div>
                </div>
              </li>
            </ul>

            <h3 className="font-bold text-white text-sm uppercase tracking-widest mb-3">
              Newsletter
            </h3>
            <p className="text-slate-400 text-xs mb-3">
              Subscribe to get health tips and lab updates.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2"
            >
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#C62828] transition-colors"
              />
              <button
                type="submit"
                className="p-2 bg-[#C62828] rounded-lg hover:bg-[#B71C1C] transition-colors flex-shrink-0"
                aria-label="Subscribe"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Caris Medical Lab. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
