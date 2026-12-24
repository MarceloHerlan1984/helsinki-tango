import { useEffect, useMemo, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import type { EventClickArg, EventInput } from "@fullcalendar/core";
import { EVENT_KINDS, MONTH_COLORS } from "@/config/eventColors";
import PhoneMonth from "./PhoneMonth";
import {
  EventDialog,
  LOCALES,
  TEXT,
  TIME_FORMAT,
  asBannerIfMultiDay,
  renderEventContent,
  intlLocale,
  localeCode,
  styleEvent,
  toSelected,
  useIsPhone,
  type Language,
  type SelectedEvent,
} from "./shared";

/** How many month tabs to show, starting from the current month. */
const MONTHS_AHEAD = 6;

const firstOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1);

const addDays = (d: Date, days: number) => {
  const next = new Date(d);
  next.setDate(next.getDate() + days);
  return next;
};

/** Monday on or before the date. */
const mondayOf = (d: Date) => addDays(d, -((d.getDay() + 6) % 7));

/** Mondays of every week that has at least one day in the month. */
const weeksOf = (month: Date) => {
  const last = new Date(month.getFullYear(), month.getMonth() + 1, 0);
  const weeks: Date[] = [];
  for (let w = mondayOf(month); w <= last; w = addDays(w, 7)) weeks.push(w);
  return weeks;
};

const Legend = ({ language }: { language: Language }) => (
  <ul
    aria-label={TEXT[language].legend}
    className="mb-6 flex flex-wrap gap-x-5 gap-y-2 text-[1.4rem]"
  >
    {EVENT_KINDS.map((kind) => (
      <li key={kind.key} className="flex items-center gap-2">
        <span
          aria-hidden
          className="inline-block h-[1.2rem] w-[1.2rem] rounded-[0.3rem]"
          style={{ background: kind.background }}
        />
        {kind.label[language]}
      </li>
    ))}
  </ul>
);

/**
 * Monthly timetable of our classes and events: a coloured tab for each
 * month, and the chosen month as one table with the weekdays across the top
 * and each day's classes as coloured blocks (name and time). Phones get the
 * same month as a compact table that fits the screen without scrolling.
 */
const MonthSchedule = ({ language }: { language: Language }) => {
  const isPhone = useIsPhone();
  const t = TEXT[language];

  const months = useMemo(() => {
    const now = firstOfMonth(new Date());
    return Array.from(
      { length: MONTHS_AHEAD },
      (_, i) => new Date(now.getFullYear(), now.getMonth() + i, 1),
    );
  }, []);

  const [month, setMonth] = useState(months[0]);
  const [events, setEvents] = useState<EventInput[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState<SelectedEvent | null>(null);

  const weeks = useMemo(() => weeksOf(month), [month]);

  useEffect(() => {
    const controller = new AbortController();
    const start = weeks[0];
    const end = addDays(weeks[weeks.length - 1], 7);
    const params = new URLSearchParams({
      cal: "events",
      start: start.toISOString(),
      end: end.toISOString(),
    });

    setLoading(true);
    fetch(`/api/calendar?${params}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json() as Promise<EventInput[]>;
      })
      .then((data) => {
        setEvents(
          data.map((e) =>
            asBannerIfMultiDay(styleEvent(e, "events", language)),
          ),
        );
        setFailed(false);
        setLoading(false);
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        console.error(error);
        setFailed(true);
        setLoading(false);
      });
    return () => controller.abort();
  }, [weeks, language]);

  const onEventClick = (info: EventClickArg) => {
    info.jsEvent.preventDefault();
    setSelected(toSelected(info.event));
  };

  const monthName = (d: Date, withYear = false) =>
    new Intl.DateTimeFormat(intlLocale(language), {
      month: "long",
      ...(withYear ? { year: "numeric" } : {}),
    }).format(d);

  const color = MONTH_COLORS[month.getMonth()];
  const isOtherMonth = (d: Date) => d.getMonth() !== month.getMonth();

  if (isPhone) {
    const shortMonth = new Intl.DateTimeFormat(intlLocale(language), {
      month: "short",
    });
    return (
      <div className="tch-calendar tch-phone bg-card">
        <div
          role="tablist"
          aria-label={language === "fi" ? "Kuukaudet" : "Months"}
          className="tch-phone-tabs"
        >
          {months.map((m) => {
            const active = m.getTime() === month.getTime();
            return (
              <button
                key={m.toISOString()}
                role="tab"
                aria-selected={active}
                aria-label={monthName(m, true)}
                onClick={() => setMonth(m)}
                className="tch-month-tab"
                style={{ background: MONTH_COLORS[m.getMonth()] }}
              >
                {shortMonth.format(m).slice(0, 5)}
              </button>
            );
          })}
        </div>
        <p className="tch-phone-title" style={{ background: color }}>
          {monthName(month, true)}
          {loading && <span> · {t.loading}</span>}
        </p>
        {failed && (
          <p role="alert" className="px-3 py-1 text-[1.3rem]">
            {t.error}
          </p>
        )}
        <PhoneMonth
          month={month}
          weeks={weeks}
          events={events}
          language={language}
          onSelect={setSelected}
        />
        <ul aria-label={t.legend} className="tch-phone-legend">
          {EVENT_KINDS.map((kind) => (
            <li key={kind.key}>
              <span aria-hidden style={{ background: kind.background }} />
              {kind.label[language]}
            </li>
          ))}
        </ul>
        <EventDialog
          selected={selected}
          onClose={() => setSelected(null)}
          language={language}
        />
      </div>
    );
  }

  return (
    <div className="tch-calendar tch-schedule rounded-3xl border border-border bg-card p-4 shadow-xl md:p-8">
      {/* Month tabs */}
      <div
        role="tablist"
        aria-label={language === "fi" ? "Kuukaudet" : "Months"}
        className="mb-6 flex gap-2 overflow-x-auto pb-2"
      >
        {months.map((m) => {
          const active = m.getTime() === month.getTime();
          const c = MONTH_COLORS[m.getMonth()];
          return (
            <button
              key={m.toISOString()}
              role="tab"
              aria-selected={active}
              onClick={() => setMonth(m)}
              className="tch-month-tab shrink-0 rounded-full border-2 px-5 py-2 text-[1.5rem] font-medium capitalize transition-colors"
              style={
                active
                  ? { background: c, borderColor: c, color: "#fff" }
                  : { borderColor: c, color: "inherit" }
              }
            >
              {monthName(m)}
            </button>
          );
        })}
      </div>

      {/* Month title bar in the month's colour */}
      <div
        className="mb-6 rounded-2xl px-6 py-4 text-center font-serif text-[2.6rem] capitalize text-white md:text-[3.2rem]"
        style={{ background: color }}
      >
        {monthName(month, true)}
      </div>

      <Legend language={language} />

      {failed && (
        <p role="alert" className="mb-4 text-[1.5rem] text-muted-foreground">
          {t.error}
        </p>
      )}
      {loading && (
        <p className="mb-4 text-[1.4rem] text-muted-foreground">{t.loading}</p>
      )}

      <div aria-busy={loading}>
        <FullCalendar
          key={`month-${month.toISOString()}`}
          plugins={[dayGridPlugin]}
          initialView="dayGridMonth"
          initialDate={month}
          headerToolbar={false}
          locales={LOCALES}
          locale={localeCode(language)}
          firstDay={1}
          height="auto"
          fixedWeekCount={false}
          showNonCurrentDates
          events={events}
          eventDisplay="block"
          dayMaxEvents={false}
          dayHeaderFormat={{ weekday: "long" }}
          dayCellClassNames={(arg) =>
            isOtherMonth(arg.date) ? ["tch-other-month"] : []
          }
          eventTimeFormat={TIME_FORMAT}
          displayEventEnd
          eventClick={onEventClick}
          eventContent={renderEventContent}
        />
      </div>

      <EventDialog
        selected={selected}
        onClose={() => setSelected(null)}
        language={language}
      />
    </div>
  );
};

export default MonthSchedule;
