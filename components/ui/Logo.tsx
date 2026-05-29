import Image from "next/image";

export function CarisLogo({
  height = 44,
  variant = "light",
}: {
  height?: number;
  variant?: "light" | "dark";
}) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        style={{ height, width: height }}
        className="relative shrink-0"
      >
        <Image
          src="/caris-logo-real.png"
          alt="Caris Medical Lab"
          fill
          className={`object-contain ${variant === "light" ? "mix-blend-multiply" : ""}`}
          priority
        />
      </div>

      <div className="leading-none">
        <span
          className={`block font-black text-[1.1rem] tracking-[0.09em] ${
            variant === "dark" ? "text-white" : "text-[#0A1628]"
          }`}
        >
          CARIS
        </span>
        <span
          className={`block text-[0.58rem] font-bold tracking-[0.22em] uppercase mt-0.5 ${
            variant === "dark" ? "text-slate-400" : "text-slate-500"
          }`}
        >
          MEDICAL LAB
        </span>
      </div>
    </div>
  );
}
