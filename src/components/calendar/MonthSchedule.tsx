import { useEffect, useMemo, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import listPlugin from "@fullcalendar/list";
import type { EventClickArg, EventInput } from "@fullcalendar/core";
import { EVENT_KINDS, MONTH_COLORS } from "@/config/eventColors";
import {
  DAY_END,
  DAY_START,
  DayHeader,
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

const shortDate = (d: Date) => `${d.getDate()}.${d.getMonth() + 1}.`;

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
 * month, and for the chosen month one table per week with the weekdays and
 * dates across the top and the hours down the left. Phones get a list.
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
        {isPhone ? (
          <FullCalendar
            key={`list-${month.toISOString()}`}
            plugins={[listPlugin]}
            initialView="listMonth"
            initialDate={month}
            headerToolbar={false}
            locales={LOCALES}
            locale={localeCode(language)}
            firstDay={1}
            height="auto"
            events={events}
            eventTimeFormat={TIME_FORMAT}
            eventClick={onEventClick}
            noEventsText={t.noEvents}
          />
        ) : (
          <div className="space-y-10">
            {weeks.map((weekStart) => {
              const weekEnd = addDays(weekStart, 6);
              return (
                <section key={weekStart.toISOString()}>
                  <h3
                    className="mb-3 text-[1.5rem] font-medium uppercase tracking-[0.2em]"
                    style={{ color }}
                  >
                    {t.week} {shortDate(weekStart)}–{shortDate(weekEnd)}
                  </h3>
                  <FullCalendar
                    key={weekStart.toISOString()}
                    plugins={[timeGridPlugin]}
                    initialView="timeGridWeek"
                    initialDate={weekStart}
                    headerToolbar={false}
                    locales={LOCALES}
                    locale={localeCode(language)}
                    firstDay={1}
                    height="auto"
                    events={events}
                    slotMinTime={DAY_START}
                    slotMaxTime={DAY_END}
                    slotDuration="01:00:00"
                    expandRows
                    nowIndicator={false}
                    dayHeaderContent={(arg) => (
                      <DayHeader arg={arg} language={language} />
                    )}
                    dayHeaderClassNames={(arg) =>
                      isOtherMonth(arg.date) ? ["tch-other-month"] : []
                    }
                    dayCellClassNames={(arg) =>
                      isOtherMonth(arg.date) ? ["tch-other-month"] : []
                    }
                    eventTimeFormat={TIME_FORMAT}
                    slotLabelFormat={TIME_FORMAT}
                    displayEventEnd
                    eventClick={onEventClick}
                    eventContent={renderEventContent}
                  />
                </section>
              );
            })}
          </div>
        )}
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
