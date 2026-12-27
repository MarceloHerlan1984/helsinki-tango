import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import { useLocation } from "react-router-dom";
import AddToCalendarMenu from "@/components/AddToCalendarMenu";
import { localeOf } from "@/config/i18nRoutes";
import { useToast } from "@/hooks/use-toast";
import type { CalendarEventInput } from "@/lib/calendarLinks";

export type { CalendarEventInput };

type Props = {
  event: CalendarEventInput;
  /** One calendar button per group, instead of one for the whole event. */
  calendarGroups?: { label: string; event: CalendarEventInput }[];
  registrationUrl?: string | null;
  registerLabel?: string;
  showRegister?: boolean;
  showShare?: boolean;
  className?: string;
};

const btnBase =
  "inline-flex items-center justify-center gap-2 text-[1.6rem] font-medium h-[56px] px-8 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const btnPrimary = `${btnBase} bg-foreground text-background hover:opacity-90`;
const btnOutline = `${btnBase} border border-foreground text-foreground hover:bg-foreground hover:text-background`;

export default function EventActions({
  event,
  calendarGroups,
  registrationUrl,
  registerLabel = "Register",
  showRegister = true,
  showShare = true,
  className,
}: Props) {
  const { toast } = useToast();
  const { pathname } = useLocation();
  const fi = localeOf(pathname) === "fi";
  const [copied, setCopied] = useState(false);

  const shareUrl =
    event.url ?? (typeof window !== "undefined" ? window.location.href : "");

  const onShare = async () => {
    const data = {
      title: event.title,
      text: event.description ?? event.title,
      url: shareUrl,
    };
    try {
      if (typeof navigator !== "undefined" && "share" in navigator) {
        await navigator.share(data);
        return;
      }
    } catch {
      // user cancelled or share failed — fall through to copy
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast({
        title: fi ? "Linkki kopioitu" : "Link copied",
        description: shareUrl,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: "Could not share", variant: "destructive" });
    }
  };

  return (
    <div className={`flex flex-wrap gap-4 ${className ?? ""}`}>
      {showRegister && registrationUrl && (
        <a
          href={registrationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={btnPrimary}
          aria-label={`${registerLabel} for ${event.title}`}
        >
          {registerLabel}
        </a>
      )}

      {calendarGroups?.length ? (
        calendarGroups.map((g) => (
          <AddToCalendarMenu key={g.label} event={g.event} group={g.label} />
        ))
      ) : (
        <AddToCalendarMenu event={event} />
      )}

      {showShare && (
        <button
          type="button"
          onClick={onShare}
          className={btnOutline}
          aria-label={`Share ${event.title}`}
        >
          {copied ? (
            <Check className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Share2 className="w-5 h-5" aria-hidden="true" />
          )}
          {fi ? "Jaa" : "Share"}
        </button>
      )}
    </div>
  );
}
