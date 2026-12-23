import React from "react";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER, whatsappLink } from "@/lib/site";

/** Set NEXT_PUBLIC_WHATSAPP_NUMBER (digits only, with country code) to enable. */
export const WhatsAppButton: React.FC = () => {
  if (!WHATSAPP_NUMBER) return null;
  return (
    <a
      href={whatsappLink("Hi Kloratech, I'd like to discuss a project.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Kloratech on WhatsApp"
      className="btn btn-light fixed bottom-5 right-5 z-40 border-2 border-midnight px-4"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
};
