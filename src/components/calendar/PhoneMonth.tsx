import type { CSSProperties } from "react";
import type { EventInput } from "@fullcalendar/core";
import {
  intlLocale,
  isoDay,
  toSelected,
  type Language,
  type SelectedEvent,
} from "./shared";

const DAY_MS = 24 * 60 * 60 * 1000;

const addDays = (d: Date, days: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + days);

/** Reads "YYYY-MM-DD" as a local day; the browser would read it as UTC. */
const parseLocal = (value: string) =>
  new Date(value.length === 10 ? `${value}T00:00:00` : value);

const daysBetween = (from: Date, to: Date) =>
  Math.round((to.getTime() - from.getTime()) / DAY_MS);

/** Shorter name for a narrow cell; the full title is shown on tap. */
const shortTitle = (title: string) =>
  title
    .replace(/\([^)]*\)/g, "")
    .replace(/\s*\b(Tango Club )?Helsinki\b/gi, "")
    .replace(/^\s*Argentine\s+/i, "")
    .replace(/^\s*Tango (?=Beginners)/i, "")
    .replace(/\s*\b\d+-Week( Intensive)?\b/i, "")
    .replace(/^\s*A Special\s+/i, "")
    .split(/\s+[–|](?:\s+|$)/)[0]
    .trim() || title;

type Item = {
  key: string;
  raw: EventInput;
  start: Date;
  end: Date;
};

/** The same event data that the dialog gets on larger screens. */
const select = ({ raw, start, end }: Item): SelectedEvent =>
  toSelected({
    title: String(raw.title ?? ""),
    start,
    end,
    allDay: Boolean(raw.allDay),
    extendedProps: {
      description: raw.description,
      location: raw.location,
      ...raw.extendedProps,
    },
  });

const colors = (raw: EventInput): CSSProperties => ({
  background: raw.backgroundColor,
  color: raw.textColor,
});

/**
 * The whole month as one table that fits a phone screen: weekdays across the
 * top, dates under them and each class or event as a coloured block. Weeks
 * with more events get more of the height.
 */
const PhoneMonth = ({
  month,
  weeks,
  events,
  language,
  onSelect,
}: {
  month: Date;
  weeks: Date[];
  events: EventInput[];
  language: Language;
  onSelect: (event: SelectedEvent) => void;
}) => {
  const locale = intlLocale(language);
  const weekday = new Intl.DateTimeFormat(locale, { weekday: "short" });
  const fullDay = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const time = new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
  });
  const today = isoDay(new Date());

  const items: Item[] = events
    .filter((e) => typeof e.start === "string")
    .map((raw, i) => {
      const start = parseLocal(raw.start as string);
      return {
        key: String(raw.id ?? i),
        raw,
        start,
        end: typeof raw.end === "string" ? parseLocal(raw.end) : start,
      };
    });

  const rows = weeks.map((week) => {
    const days = Array.from({ length: 7 }, (_, i) => addDays(week, i));
    const next = addDays(week, 7);
    const bars = items
      .filter((e) => e.raw.allDay && e.start < next && e.end > week)
      .map((item) => {
        const from = Math.max(0, daysBetween(week, item.start));
        const to = Math.min(7, daysBetween(week, item.end));
        return { item, from, span: Math.max(1, to - from) };
      });
    const cells = days.map((day) => ({
      day,
      list: items.filter(
        (e) => !e.raw.allDay && isoDay(e.start) === isoDay(day),
      ),
    }));
    const most = Math.max(...cells.map((c) => c.list.length));
    return { week, bars, cells, weight: 1 + most + bars.length * 0.4 };
  });

  return (
    <div className="tch-phone-month">
      <div className="tch-phone-weekdays" aria-hidden>
        {rows[0].cells.map(({ day }) => (
          <span key={isoDay(day)}>{weekday.format(day)}</span>
        ))}
      </div>
      {rows.map(({ week, bars, cells, weight }) => (
        <div
          key={isoDay(week)}
          className="tch-phone-week"
          style={{ flexGrow: weight }}
        >
          <div className="tch-phone-dates">
            {cells.map(({ day }) => (
              <time
                key={isoDay(day)}
                dateTime={isoDay(day)}
                data-other={day.getMonth() !== month.getMonth() || undefined}
                data-today={isoDay(day) === today || undefined}
              >
                {day.getDate()}
              </time>
            ))}
          </div>
          {bars.map(({ item, from, span }) => (
            <div key={item.key} className="tch-phone-bars">
              <button
                type="button"
                className="tch-phone-bar"
                style={{
                  ...colors(item.raw),
                  gridColumn: `${from + 1} / span ${span}`,
                }}
                aria-label={String(item.raw.title)}
                onClick={() => onSelect(select(item))}
              >
                {shortTitle(String(item.raw.title))}
              </button>
            </div>
          ))}
          <div className="tch-phone-cells">
            {cells.map(({ day, list }) => (
              <div
                key={isoDay(day)}
                data-other={day.getMonth() !== month.getMonth() || undefined}
              >
                {list.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className="tch-phone-event"
                    style={colors(item.raw)}
                    aria-label={`${fullDay.format(item.start)}, ${time.format(item.start)}–${time.format(item.end)}, ${item.raw.title}`}
                    onClick={() => onSelect(select(item))}
                  >
                    <b>{time.format(item.start)}</b>
                    <span>{shortTitle(String(item.raw.title))}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default PhoneMonth;
