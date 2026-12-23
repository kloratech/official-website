/**
 * The live address of the site. Set NEXT_PUBLIC_SITE_URL when the domain changes
 * (for example to https://www.kloratech.com); no code needs editing.
 */
const configuredSite = process.env.NEXT_PUBLIC_SITE_URL || "https://www.itwadura.com";
const parsed = new URL(configuredSite);
if (!["http:", "https:"].includes(parsed.protocol) || parsed.username || parsed.password || parsed.pathname !== "/" || parsed.search || parsed.hash) {
  throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTP(S) origin without a path, query, or credentials.");
}
export const SITE_URL = parsed.origin;

export const COMPANY = "Kloratech";
export const GITHUB_URL = "https://github.com/kloratech";

/** Shown on the site and in the contact form's error message. */
export const CONTACT_EMAIL = "deeghayuarandara12@gmail.com";

/** Digits only, with country code. WhatsApp links stay hidden until this is set. */
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || "";

export function whatsappLink(text?: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
