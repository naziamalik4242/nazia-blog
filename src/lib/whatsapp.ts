import { site } from "@/lib/site";

export function getWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message ?? site.whatsapp.defaultMessage);
  return `https://wa.me/${site.whatsapp.international}?text=${text}`;
}
