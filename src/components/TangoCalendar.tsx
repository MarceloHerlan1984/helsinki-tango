import { useEffect, useMemo, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import listPlugin from "@fullcalendar/list";
import enGbLocale from "@fullcalendar/core/locales/en-gb";
import fiLocale from "@fullcalendar/core/locales/fi";
import type {
  EventClickArg,
  EventInput,
  EventSourceInput,
} from "@fullcalendar/core";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CALENDAR_SOURCES, type CalendarKey } from "@/config/calendars";

type Props = {
  /** Which public Google Calendars to show (see src/config/calendars.ts). */
  sources: CalendarKey[];
  /** "month": events by month. "week": opening hours grid, for renters. */
  view: "month" | "week";
  language: "en" | "fi";
};

const TEXT = {
  en: {
    busy: "Booked",
    loading: "Loading calendar…",
    error:
      "The calendar could not be loaded right now. Please try again later.",
    location: "Location",
    allDay: "All day",
  },
  fi: {
    busy: "Varattu",
    loading: "Ladataan kalenteria…",
    error: "Kalenteria ei voitu ladata juuri nyt. Yritä myöhemmin uudelleen.",
    location: "Paikka",
    allDay: "Koko päivä",
  },
} as const;

/** Studio opening hours shown in the week grid. */
const DAY_START = "10:00:00";
const DAY_END = "24:00:00";

const useIsPhone = () => {
  const query = "(max-width: 767px)";
  const [isPhone, setIsPhone] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches,
  );
  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setIsPhone(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);
  return isPhone;
};

type Selected = {
  title: string;
  start: Date | null;
  end: Date | null;
  allDay: boolean;
  description?: string;
  location?: string;
};

/**
 * In the week grid, a timed event lasting more than a day (a festival
 * weekend) would cover whole columns and hide the milongas inside it.
 * Show it as a bar in the all-day row instead.
 */
const asBannerIfMultiDay = (event: EventInput): EventInput => {
  if (
    event.allDay ||
    typeof event.start !== "string" ||
    typeof event.end !== "string"
  ) {
    return event;
  }
  const start = new Date(event.start);
  const end = new Date(event.end);
  if (end.getTime() - start.getTime() < 20 * 60 * 60 * 1000) return event;
  const day = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const lastDay = new Date(end);
  if (end.getHours() || end.getMinutes())
    lastDay.setDate(lastDay.getDate() + 1);
  return { ...event, allDay: true, start: day(start), end: day(lastDay) };
};

const URL_PATTERN = /(https?:\/\/[^\s]+)/g;
const IS_URL = /^https?:\/\//;

/** Plain text with line breaks, URLs turned into links. */
const RichText = ({ text }: { text: string }) => (
  <p className="whitespace-pre-line break-words">
    {text.split(URL_PATTERN).map((part, i) =>
      IS_URL.test(part) ? (
        <a
          key={i}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:opacity-70"
        >
          {part}
        </a>
      ) : (
        part
      ),
    )}
  </p>
);

const formatWhen = (event: Selected, language: "en" | "fi") => {
  if (!event.start) return "";
  const locale = language === "fi" ? "fi-FI" : "en-GB";
  const day = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const time = new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
  });
  if (event.allDay) {
    const last = event.end ? new Date(event.end.getTime() - 1) : event.start;
    const sameDay = last.toDateString() === event.start.toDateString();
    return sameDay
      ? `${day.format(event.start)} · ${TEXT[language].allDay}`
      : `${day.format(event.start)} – ${day.format(last)}`;
  }
  const end = event.end;
  if (!end) return `${day.format(event.start)} · ${time.format(event.start)}`;
  const sameDay =
    end.toDateString() === event.start.toDateString() ||
    end.getTime() - event.start.getTime() < 12 * 60 * 60 * 1000;
  return sameDay
    ? `${day.format(event.start)} · ${time.format(event.start)}–${time.format(end)}`
    : `${day.format(event.start)} ${time.format(event.start)} – ${day.format(end)} ${time.format(end)}`;
};

/**
 * Calendar drawn by the site itself (FullCalendar) from the public Google
 * Calendars, read through /api/calendar. Only 10:00–24:00 is shown in the
 * week grid. Phones get a list.
 */
const TangoCalendar = ({ sources, view, language }: Props) => {
  const isPhone = useIsPhone();
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState<Selected | null>(null);
  const t = TEXT[language];

  const eventSources = useMemo<EventSourceInput[]>(
    () =>
      sources.map((key) => {
        const source = CALENDAR_SOURCES[key];
        return {
          id: key,
          url: "/api/calendar",
          extraParams: { cal: key },
          color: source.color,
          textColor: "#ffffff",
          classNames: [`tch-source-${key}`],
          eventDataTransform: (raw: EventInput) => {
            const event = source.details ? raw : { ...raw, title: t.busy };
            return view === "week" ? asBannerIfMultiDay(event) : event;
          },
        };
      }),
    [sources, t.busy, view],
  );

  const initialView = isPhone
    ? view === "week"
      ? "listWeek"
      : "listMonth"
    : view === "week"
      ? "timeGridWeek"
      : "dayGridMonth";

  const onEventClick = (info: EventClickArg) => {
    info.jsEvent.preventDefault();
    if (info.event.source?.id === "studio") return;
    setSelected({
      title: info.event.title,
      start: info.event.start,
      end: info.event.end,
      allDay: info.event.allDay,
      description: info.event.extendedProps.description,
      location: info.event.extendedProps.location,
    });
  };

  return (
    <div className="tch-calendar rounded-3xl border border-border bg-card p-4 shadow-xl md:p-8">
      {failed && (
        <p role="alert" className="mb-4 text-[1.5rem] text-muted-foreground">
          {t.error}
        </p>
      )}
      <div aria-busy={loading}>
        <FullCalendar
          key={initialView}
          plugins={[dayGridPlugin, timeGridPlugin, listPlugin]}
          initialView={initialView}
          locales={[enGbLocale, fiLocale]}
          locale={language === "fi" ? "fi" : "en-gb"}
          firstDay={1}
          height="auto"
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "",
          }}
          eventSources={eventSources}
          slotMinTime={DAY_START}
          slotMaxTime={DAY_END}
          scrollTime={DAY_START}
          slotDuration="00:30:00"
          expandRows
          dayMaxEvents={4}
          eventDisplay="block"
          nowIndicator={false}
          eventTimeFormat={{
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }}
          slotLabelFormat={{
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }}
          displayEventEnd={view === "week"}
          eventClick={onEventClick}
          eventSourceFailure={() => setFailed(true)}
          eventSourceSuccess={(content) => {
            setFailed(false);
            return content;
          }}
          loading={setLoading}
          noEventsText={language === "fi" ? "Ei tapahtumia" : "No events"}
        />
      </div>
      {loading && (
        <p className="mt-4 text-[1.4rem] text-muted-foreground">{t.loading}</p>
      )}

      <Dialog
        open={!!selected}
        onOpenChange={(open) => !open && setSelected(null)}
      >
        <DialogContent className="max-h-[85vh] overflow-y-auto">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="text-[2.2rem] leading-tight">
                  {selected.title}
                </DialogTitle>
                <DialogDescription className="text-[1.5rem]">
                  {formatWhen(selected, language)}
                </DialogDescription>
              </DialogHeader>
              {selected.location && (
                <p className="text-[1.5rem]">
                  <span className="text-muted-foreground">{t.location}: </span>
                  {selected.location}
                </p>
              )}
              {selected.description && (
                <div className="text-[1.5rem] leading-[1.7] text-muted-foreground">
                  <RichText text={selected.description} />
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TangoCalendar;
