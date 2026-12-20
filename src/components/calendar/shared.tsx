import { useEffect, useState } from "react";
import type {
  DayHeaderContentArg,
  EventContentArg,
  EventInput,
} from "@fullcalendar/core";
import enGbLocale from "@fullcalendar/core/locales/en-gb";
import fiLocale from "@fullcalendar/core/locales/fi";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { BUSY_COLOR, kindOf } from "@/config/eventColors";
import type { CalendarKey } from "@/config/calendars";

export type Language = "en" | "fi";

export const TEXT = {
  en: {
    busy: "Booked",
    loading: "Loading calendar…",
    error:
      "The calendar could not be loaded right now. Please try again later.",
    location: "Location",
    allDay: "All day",
    noEvents: "No events",
    week: "Week",
    legend: "Colours",
  },
  fi: {
    busy: "Varattu",
    loading: "Ladataan kalenteria…",
    error: "Kalenteria ei voitu ladata juuri nyt. Yritä myöhemmin uudelleen.",
    location: "Paikka",
    allDay: "Koko päivä",
    noEvents: "Ei tapahtumia",
    week: "Viikko",
    legend: "Värit",
  },
} as const;

/** Studio opening hours shown in the time grids. */
export const DAY_START = "10:00:00";
export const DAY_END = "24:00:00";

export const LOCALES = [enGbLocale, fiLocale];
export const localeCode = (language: Language) =>
  language === "fi" ? "fi" : "en-gb";
export const intlLocale = (language: Language) =>
  language === "fi" ? "fi-FI" : "en-GB";

export const TIME_FORMAT = {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
} as const;

export const useIsPhone = () => {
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

/** Colour (by kind of class/event) and title for one event from /api/calendar. */
export const styleEvent = (
  event: EventInput,
  source: CalendarKey,
  language: Language,
): EventInput => {
  if (source === "studio") {
    return {
      ...event,
      title: TEXT[language].busy,
      backgroundColor: BUSY_COLOR.background,
      borderColor: BUSY_COLOR.background,
      textColor: BUSY_COLOR.text,
      classNames: ["tch-busy"],
      extendedProps: { ...event.extendedProps, busy: true },
    };
  }
  const kind = kindOf(String(event.title ?? ""));
  return {
    ...event,
    backgroundColor: kind.background,
    borderColor: kind.background,
    textColor: kind.text,
    classNames: [`tch-kind-${kind.key}`],
  };
};

/**
 * In a time grid, a timed event lasting more than a day (a festival
 * weekend) would cover whole columns and hide the milongas inside it.
 * Show it as a bar in the all-day row instead.
 */
export const asBannerIfMultiDay = (event: EventInput): EventInput => {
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
  const lastDay = new Date(end);
  if (end.getHours() || end.getMinutes())
    lastDay.setDate(lastDay.getDate() + 1);
  return {
    ...event,
    allDay: true,
    start: isoDay(start),
    end: isoDay(lastDay),
    extendedProps: {
      ...event.extendedProps,
      realStart: event.start,
      realEnd: event.end,
    },
  };
};

export const isoDay = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;

/** Column header: weekday on top, date underneath ("Monday" / "4.1."). */
export const DayHeader = ({
  arg,
  language,
}: {
  arg: DayHeaderContentArg;
  language: Language;
}) => {
  const locale = intlLocale(language);
  const weekday = new Intl.DateTimeFormat(locale, { weekday: "long" }).format(
    arg.date,
  );
  const date = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "numeric",
  }).format(arg.date);
  return (
    <span className="tch-day-header">
      <span className="tch-day-name">{weekday}</span>
      <span className="tch-day-date">{date}</span>
    </span>
  );
};

export type SelectedEvent = {
  title: string;
  start: Date | null;
  end: Date | null;
  allDay: boolean;
  description?: string;
  location?: string;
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

const formatWhen = (event: SelectedEvent, language: Language) => {
  if (!event.start) return "";
  const locale = intlLocale(language);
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

/** Builds the dialog data from a clicked FullCalendar event. */
export const toSelected = (event: {
  title: string;
  start: Date | null;
  end: Date | null;
  allDay: boolean;
  extendedProps: Record<string, unknown>;
}): SelectedEvent => {
  const { realStart, realEnd, description, location } = event.extendedProps;
  const hasReal = typeof realStart === "string" && typeof realEnd === "string";
  return {
    title: event.title,
    start: hasReal ? new Date(realStart) : event.start,
    end: hasReal ? new Date(realEnd) : event.end,
    allDay: hasReal ? false : event.allDay,
    description: typeof description === "string" ? description : undefined,
    location: typeof location === "string" ? location : undefined,
  };
};

export const EventDialog = ({
  selected,
  onClose,
  language,
}: {
  selected: SelectedEvent | null;
  onClose: () => void;
  language: Language;
}) => (
  <Dialog open={!!selected} onOpenChange={(open) => !open && onClose()}>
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
              <span className="text-muted-foreground">
                {TEXT[language].location}:{" "}
              </span>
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
);

/** Time-grid event: name first (bold), time underneath. Not for list views. */
export const renderEventContent = (arg: EventContentArg) => {
  return (
    <span className="tch-ev">
      <span className="tch-ev-title">{arg.event.title}</span>
      {arg.timeText && <span className="tch-ev-time">{arg.timeText}</span>}
    </span>
  );
};
