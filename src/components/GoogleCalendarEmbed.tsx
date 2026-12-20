type CalendarSource = { id: string; color: string };

type Props = {
  calendars: readonly CalendarSource[];
  /** View on tablets and desktops. Phones always get the agenda list. */
  desktopMode: "WEEK" | "MONTH";
  language: "en" | "fi";
  /** Accessible name for the iframe, in the page's language. */
  title: string;
};

const buildUrl = (
  calendars: readonly CalendarSource[],
  mode: "WEEK" | "MONTH" | "AGENDA",
  language: "en" | "fi",
) => {
  const params = new URLSearchParams({
    ctz: "Europe/Helsinki",
    hl: language,
    mode,
    wkst: "2",
    showTitle: "0",
    showPrint: "0",
    showCalendars: "0",
    showTz: "0",
  });
  calendars.forEach(({ id, color }) => {
    params.append("src", id);
    params.append("color", color);
  });
  return `https://calendar.google.com/calendar/embed?${params.toString()}`;
};

/**
 * Embedded Google Calendar: agenda list on phones, week or month grid
 * from the md breakpoint up.
 */
const GoogleCalendarEmbed = ({ calendars, desktopMode, language, title }: Props) => (
  <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-xl">
    <iframe
      title={title}
      src={buildUrl(calendars, "AGENDA", language)}
      className="h-[700px] w-full md:hidden"
      style={{ border: 0 }}
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
    />
    <iframe
      title={title}
      src={buildUrl(calendars, desktopMode, language)}
      className="hidden h-[800px] w-full md:block"
      style={{ border: 0 }}
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
    />
  </div>
);

export default GoogleCalendarEmbed;
