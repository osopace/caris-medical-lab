import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export default function TermsPage() {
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
            <span className="text-[#1E293B] font-medium">Terms of Service</span>
          </nav>
          <h1 className="text-4xl font-black text-[#0A1628] mb-3">Terms of Service</h1>
          <p className="text-slate-500">Last updated: January 2024</p>
        </div>
      </section>
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 lg:px-6">
          <p className="text-slate-600 leading-relaxed">
            By using Caris Medical Lab services, you agree to our terms of service. We provide
            accurate diagnostic services for informational purposes. Always consult a qualified
            healthcare professional for medical advice. Contact info@carismedicallab.com for questions.
          </p>
        </div>
      </section>
    </>
  );
}
