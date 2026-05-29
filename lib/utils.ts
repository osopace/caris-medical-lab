export const WHATSAPP_NUMBER = "2349118405139";
export const WHATSAPP_DISPLAY = "09118405139";
export const LAB_ADDRESS = "57 Odunsi Street, Bariga, Lagos, Nigeria";
export const LAB_EMAIL = "info@carismedicallab.com";
export const LAB_PHONE_1 = "09118405139";
export const LAB_PHONE_2 = "08037140984";
export const LAB_HOURS = "Mon - Sat: 7:00 AM - 6:00 PM";
export const LAB_HOURS_SUNDAY = "Sunday: 9:00 AM - 2:00 PM";

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

export function buildBookingMessage(params: {
  service?: string;
  name?: string;
  phone?: string;
  date?: string;
  notes?: string;
}): string {
  const lines = ["Hello Caris Lab, I would like to book a test."];
  if (params.service) lines.push(`Test: ${params.service}`);
  if (params.name) lines.push(`Name: ${params.name}`);
  if (params.phone) lines.push(`Phone: ${params.phone}`);
  if (params.date) lines.push(`Preferred Date: ${params.date}`);
  if (params.notes) lines.push(`Additional Info: ${params.notes}`);
  return lines.join("\n");
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}
