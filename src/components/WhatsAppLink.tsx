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
    className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 ${className}`}
  >
    <MessageCircle aria-hidden="true" className="size-5 shrink-0 text-sage dark:text-primary-foreground" />
    {children}
  </a>
);

export default WhatsAppLink;
