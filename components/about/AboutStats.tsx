import { AnimatedSection } from "@/components/ui/AnimatedSection";

const stats = [
  { value: "20+", label: "Years of Excellence" },
  { value: "50K+", label: "Tests Conducted" },
  { value: "15K+", label: "Patients Served" },
  { value: "98%", label: "Accuracy Rate" },
];

export function AboutStats() {
  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <AnimatedSection key={stat.label} delay={i * 0.1}>
              <div className="text-center p-6 rounded-2xl bg-[#F8FAFC] border border-slate-100">
                <p
                  className="text-3xl md:text-4xl font-black mb-1"
                  style={{
                    background: "linear-gradient(135deg, #C62828, #00C2A8)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {stat.value}
                </p>
                <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
