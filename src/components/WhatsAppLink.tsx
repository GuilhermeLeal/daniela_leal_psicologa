import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/practice";

type WhatsAppLinkProps = {
  className?: string;
  children?: string;
};

const WhatsAppLink = ({ className = "", children = "Agendar pelo WhatsApp" }: WhatsAppLinkProps) => (
  <a
    href={whatsappUrl}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${className}`}
  >
    <MessageCircle aria-hidden="true" className="size-5 shrink-0" />
    {children}
  </a>
);

export default WhatsAppLink;
