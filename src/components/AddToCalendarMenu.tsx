import { Calendar } from "lucide-react";
import { useLocation } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { localeOf } from "@/config/i18nRoutes";
import {
  downloadIcs,
  googleCalendarUrl,
  outlookCalendarUrl,
  type CalendarEventInput,
} from "@/lib/calendarLinks";
import { cn } from "@/lib/utils";

const LABEL = { en: "Add to Calendar", fi: "Lisää kalenteriin" } as const;

export const outlineButton =
  "inline-flex items-center justify-center gap-2 text-[1.6rem] font-medium h-[56px] px-8 rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export const iconButton =
  "inline-flex items-center justify-center h-11 w-11 rounded-full border border-border text-foreground hover:bg-foreground hover:text-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground";

interface AddToCalendarMenuProps {
  event: CalendarEventInput;
  /** "icon" shows only the calendar icon, for small cards. */
  variant?: "button" | "icon";
  className?: string;
  /** Added to the label when a page has several, e.g. the course group. */
  group?: string;
}

export default function AddToCalendarMenu({
  event,
  variant = "button",
  className,
  group,
}: AddToCalendarMenuProps) {
  const { pathname } = useLocation();
  const base = LABEL[localeOf(pathname)];
  const label = group ? `${base} – ${group}` : base;
  const outlook = outlookCalendarUrl(event);
  const open = (href: string) =>
    window.open(href, "_blank", "noopener,noreferrer");
  const item = "text-[1.5rem] py-3 cursor-pointer";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(variant === "icon" ? iconButton : outlineButton, className)}
        aria-label={`${label}: ${event.title}`}
        title={variant === "icon" ? label : undefined}
      >
        <Calendar className="w-5 h-5" aria-hidden="true" />
        {variant === "button" && label}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="text-[1.5rem] min-w-[22rem]">
        <DropdownMenuItem className={item} onSelect={() => open(googleCalendarUrl(event))}>
          Google Calendar
        </DropdownMenuItem>
        <DropdownMenuItem className={item} onSelect={() => downloadIcs(event)}>
          Apple Calendar
        </DropdownMenuItem>
        <DropdownMenuItem
          className={item}
          onSelect={() => (outlook ? open(outlook) : downloadIcs(event))}
        >
          Outlook
        </DropdownMenuItem>
        <DropdownMenuItem className={item} onSelect={() => downloadIcs(event)}>
          iCal (.ics)
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
