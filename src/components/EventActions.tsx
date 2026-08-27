import { useState } from "react";
import { Calendar, Share2, Check } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";

export type CalendarEventInput = {
  title: string;
  description?: string | null;
  location?: string | null;
  /** ISO string or Date */
  start: string | Date;
  /** ISO string or Date. If missing, defaults to start + defaultDurationMinutes */
  end?: string | Date | null;
  /** Fallback duration when end is missing. Default 90. */
  defaultDurationMinutes?: number;
  /** URL to share and include in event body */
  url?: string;
};

type Props = {
  event: CalendarEventInput;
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

function toDate(v: string | Date): Date {
  return v instanceof Date ? v : new Date(v);
}

function resolveDates(e: CalendarEventInput) {
  const start = toDate(e.start);
  const end = e.end
    ? toDate(e.end)
    : new Date(start.getTime() + (e.defaultDurationMinutes ?? 90) * 60000);
  return { start, end };
}

// YYYYMMDDTHHmmssZ (UTC)
function toIcsUtc(d: Date): string {
  return d.toISOString().replace(/[-:]|\.\d{3}/g, "");
}

function googleUrl(e: CalendarEventInput) {
  const { start, end } = resolveDates(e);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: e.title,
    dates: `${toIcsUtc(start)}/${toIcsUtc(end)}`,
    details: [e.description, e.url].filter(Boolean).join("\n\n"),
    location: e.location ?? "",
    ctz: "Europe/Helsinki",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function outlookUrl(e: CalendarEventInput) {
  const { start, end } = resolveDates(e);
  const params = new URLSearchParams({
    path: "/calendar/action/compose",
    rru: "addevent",
    subject: e.title,
    body: [e.description, e.url].filter(Boolean).join("\n\n"),
    location: e.location ?? "",
    startdt: start.toISOString(),
    enddt: end.toISOString(),
  });
  return `https://outlook.live.com/calendar/0/deeplink/compose?${params.toString()}`;
}

function buildIcs(e: CalendarEventInput): string {
  const { start, end } = resolveDates(e);
  const uid = `${Date.now()}-${Math.random().toString(36).slice(2)}@tangoclubhelsinki`;
  const esc = (s: string) =>
    s
      .replace(/\\/g, "\\\\")
      .replace(/\n/g, "\\n")
      .replace(/,/g, "\\,")
      .replace(/;/g, "\\;");
  const desc = [e.description, e.url].filter(Boolean).join("\n\n");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Tango Club Helsinki//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${toIcsUtc(new Date())}`,
    `DTSTART:${toIcsUtc(start)}`,
    `DTEND:${toIcsUtc(end)}`,
    `SUMMARY:${esc(e.title)}`,
    desc ? `DESCRIPTION:${esc(desc)}` : "",
    e.location ? `LOCATION:${esc(e.location)}` : "",
    e.url ? `URL:${e.url}` : "",
    "END:VEVENT",
    "END:VCALENDAR",
  ]
    .filter(Boolean)
    .join("\r\n");
}

function downloadIcs(e: CalendarEventInput) {
  const ics = buildIcs(e);
  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const safe = e.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  a.href = url;
  a.download = `${safe || "event"}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 500);
}

export default function EventActions({
  event,
  registrationUrl,
  registerLabel = "Register",
  showRegister = true,
  showShare = true,
  className,
}: Props) {
  const { toast } = useToast();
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
      toast({ title: "Link copied", description: shareUrl });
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

      <DropdownMenu>
        <DropdownMenuTrigger
          className={btnOutline}
          aria-label={`Add ${event.title} to your calendar`}
        >
          <Calendar className="w-5 h-5" aria-hidden="true" />
          Add to Calendar
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          className="text-[1.5rem] min-w-[22rem]"
        >
          <DropdownMenuItem
            className="text-[1.5rem] py-3 cursor-pointer"
            onSelect={() =>
              window.open(googleUrl(event), "_blank", "noopener,noreferrer")
            }
          >
            Google Calendar
          </DropdownMenuItem>
          <DropdownMenuItem
            className="text-[1.5rem] py-3 cursor-pointer"
            onSelect={() => downloadIcs(event)}
          >
            Apple Calendar
          </DropdownMenuItem>
          <DropdownMenuItem
            className="text-[1.5rem] py-3 cursor-pointer"
            onSelect={() =>
              window.open(outlookUrl(event), "_blank", "noopener,noreferrer")
            }
          >
            Outlook
          </DropdownMenuItem>
          <DropdownMenuItem
            className="text-[1.5rem] py-3 cursor-pointer"
            onSelect={() => downloadIcs(event)}
          >
            iCal (.ics)
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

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
          Share
        </button>
      )}
    </div>
  );
}
