import { ReactNode, useEffect, useState } from "react";
import AddToCalendarMenu from "@/components/AddToCalendarMenu";
import InviteFriend from "@/components/InviteFriend";
import type { CalendarEventInput } from "@/lib/calendarLinks";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  BookingService,
  buildTallyEmbedUrl,
  resolveBookingCopy,
} from "@/config/booking";
import { localeOf } from "@/config/i18nRoutes";
import { useLocation } from "react-router-dom";

export type BookingShare = {
  url?: string;
  title?: string;
  message?: string;
  label?: string;
};

const DONE = {
  en: {
    title: "You're registered!",
    text: "Thank you, we'll confirm your place by email. Save the date and bring a friend along:",
  },
  fi: {
    title: "Ilmoittautuminen vastaanotettu!",
    text: "Kiitos, vahvistamme paikkasi sähköpostilla. Tallenna päivä kalenteriin ja ota kaveri mukaan:",
  },
} as const;

/** Tally tells the page through postMessage that its form was sent. */
const isTallySubmit = (event: MessageEvent) => {
  if (!/^https:\/\/([a-z0-9-]+\.)?tally\.so$/.test(event.origin)) return false;
  const data = event.data;
  if (typeof data === "string") return data.includes("Tally.FormSubmitted");
  return data?.event === "Tally.FormSubmitted";
};

interface BookingModalProps {
  service?: BookingService;

  eventTitle?: string;
  eventDate?: string;
  eventTime?: string;
  eventId?: string;
  price?: string;

  trigger: ReactNode;

  title?: string;
  description?: string;
  calendarEvent?: CalendarEventInput;
  /** One calendar button per group, instead of one for the whole event. */
  calendarGroups?: { label: string; event: CalendarEventInput }[];
  share?: BookingShare;
}

const BookingModal = ({
  service,
  eventTitle,
  eventDate,
  eventTime,
  eventId,
  price,
  trigger,
  title,
  description,
  calendarEvent,
  calendarGroups,
  share,
}: BookingModalProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const { pathname } = useLocation();
  const done = DONE[localeOf(pathname)];

  useEffect(() => {
    if (!isOpen) {
      setSent(false);
      return;
    }
    const onMessage = (event: MessageEvent) => {
      if (isTallySubmit(event)) setSent(true);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [isOpen]);

  // Sin estos fallbacks, un call site que no pasa title/description abre el
  // modal con la cabecera vacía y deja el iframe sin nombre accesible.
  const fallback = resolveBookingCopy(localeOf(pathname), service, eventTitle);
  const resolvedTitle = title ?? fallback.title;
  const resolvedDescription = description ?? fallback.description;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent className="max-w-[56rem] w-[calc(100vw-2rem)] max-h-[90dvh] overflow-y-auto overscroll-contain">
        <DialogHeader>
          <DialogTitle className="text-[2.6rem] font-semibold leading-tight">
            {resolvedTitle}
          </DialogTitle>

          <DialogDescription className="text-[1.5rem] leading-relaxed">
            {resolvedDescription}
          </DialogDescription>
        </DialogHeader>

        {sent && (
          <div
            role="status"
            className="rounded-[var(--radius)] border border-border bg-card p-6 mt-2"
          >
            <p className="text-[2rem] font-semibold mb-2">{done.title}</p>
            <p className="text-[1.5rem] leading-relaxed text-muted-foreground mb-5">
              {done.text}
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              {calendarEvent &&
                (calendarGroups ?? [{ label: undefined, event: calendarEvent }]).map(
                  (g) => (
                    <AddToCalendarMenu
                      key={g.label ?? "event"}
                      event={g.event}
                      group={g.label}
                      className="h-[48px] text-[1.5rem]"
                    />
                  ),
                )}
              <InviteFriend
                {...share}
                className="h-[48px] text-[1.5rem]"
              />
            </div>
          </div>
        )}

        {isOpen && (
          <iframe
            key={`${service}-${eventId ?? "default"}`}
            src={buildTallyEmbedUrl(
              service,
              eventTitle,
              eventDate,
              eventTime,
              eventId,
              price,
            )}
            title={resolvedTitle}
            loading="lazy"
            className="w-full h-[65dvh] md:h-[60vh] border-0 mt-2"
            allow="clipboard-write"
          />
        )}
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;
