import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { buildWhatsAppUrl } from "@/lib/utils";

interface Props {
  message?: string;
  title?: string;
  subtitle?: string;
}

export function BookingCTA({
  message = "Hello Caris Lab, I would like to book a test.",
  title = "Ready to Book?",
  subtitle = "Book any of our tests quickly on WhatsApp.",
}: Props) {
  const waUrl = buildWhatsAppUrl(message);

  return (
    <div
      className="rounded-2xl p-5 text-white"
      style={{ background: "linear-gradient(135deg, #0A1628, #0F2137)" }}
    >
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <p className="text-slate-300 text-sm mb-4">{subtitle}</p>
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-white text-sm font-semibold transition-opacity hover:opacity-90"
        style={{ background: "#25D366" }}
      >
        <WhatsAppIcon size={16} />
        Book Now
      </a>
    </div>
  );
}
