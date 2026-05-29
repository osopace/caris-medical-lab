import { AnimatedSection } from "./AnimatedSection";

interface Props {
  tag?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export function SectionHeader({ tag, title, subtitle, centered = true, light = false }: Props) {
  return (
    <AnimatedSection className={`mb-12 ${centered ? "text-center" : ""}`}>
      {tag && (
        <span
          className={`inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3 ${
            light
              ? "bg-white/15 text-white"
              : "bg-red-50 text-[#C62828]"
          }`}
        >
          {tag}
        </span>
      )}
      <h2
        className={`text-3xl md:text-[2.25rem] font-extrabold leading-tight mb-3 ${
          light ? "text-white" : "text-[#0A1628]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base md:text-lg max-w-2xl ${centered ? "mx-auto" : ""} ${
            light ? "text-slate-300" : "text-slate-500"
          }`}
        >
          {subtitle}
        </p>
      )}
    </AnimatedSection>
  );
}
