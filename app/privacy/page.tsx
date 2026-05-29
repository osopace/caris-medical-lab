import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export default function PrivacyPage() {
  return (
    <>
      <section
        className="pt-[98px] pb-10"
        style={{ background: "linear-gradient(140deg, #FFF5F5 0%, #FFEBEE 60%, #FFF8F8 100%)" }}
      >
        <div className="max-w-4xl mx-auto px-4 lg:px-6">
          <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-6">
            <Link href="/" className="hover:text-[#C62828] flex items-center gap-1"><Home size={12} />Home</Link>
            <ChevronRight size={12} />
            <span className="text-[#1E293B] font-medium">Privacy Policy</span>
          </nav>
          <h1 className="text-4xl font-black text-[#0A1628] mb-3">Privacy Policy</h1>
          <p className="text-slate-500">Last updated: January 2024</p>
        </div>
      </section>
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 lg:px-6 prose prose-slate max-w-none">
          <p className="text-slate-600 leading-relaxed">
            Caris Medical Lab is committed to protecting your privacy. All personal information and
            test results are handled with the utmost confidentiality and are never shared with third
            parties without your explicit consent. Please contact us at info@carismedicallab.com
            for any privacy-related concerns.
          </p>
        </div>
      </section>
    </>
  );
}
