import { MessageCircle } from "lucide-react";

interface WhatsAppCommunityProps {
  title?: string;
  description?: string;
  inviteLink?: string;
  variant?: "button" | "card";
}

const DEFAULT_INVITE_LINK = "https://chat.whatsapp.com/your-community-invite-link";

export function WhatsAppCommunity({
  title = "Join the Tango Helsinki Community",
  description = "Get event updates, meet dancers and stay connected with the Argentine tango community in Helsinki.",
  inviteLink = DEFAULT_INVITE_LINK,
  variant = "card",
}: WhatsAppCommunityProps) {
  const handleClick = () => {
    window.open(inviteLink, "_blank", "noopener,noreferrer");
  };

  const buttonContent = (
    <>
      <MessageCircle className="h-5 w-5" />
      <span>Join WhatsApp Community</span>
    </>
  );

  if (variant === "button") {
    return (
      <button
        onClick={handleClick}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:scale-[1.02] hover:bg-[#128C7E] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 focus:ring-offset-background"
        aria-label="Join WhatsApp Community"
      >
        {buttonContent}
      </button>
    );
  }

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-md sm:p-8">
      <div className="absolute inset-0 bg-gradient-to-br from-[#25D366]/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#25D366]/10 text-[#25D366] transition-transform duration-300 group-hover:scale-110">
            <MessageCircle className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-xl font-medium text-foreground">
              {title}
            </h3>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
          </div>
        </div>
        <button
          onClick={handleClick}
          className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:scale-[1.02] hover:bg-[#128C7E] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 focus:ring-offset-card sm:w-auto"
          aria-label="Join WhatsApp Community"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Join WhatsApp Community</span>
        </button>
      </div>
    </div>
  );
}
