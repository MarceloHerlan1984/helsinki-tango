import { useMemo, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import listPlugin from "@fullcalendar/list";
import type {
  EventClickArg,
  EventInput,
  EventSourceInput,
} from "@fullcalendar/core";
import type { CalendarKey } from "@/config/calendars";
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
  localeCode,
  styleEvent,
  toSelected,
  useIsPhone,
  type Language,
  type SelectedEvent,
} from "./shared";

/**
 * Week grid (10:00–24:00) of studio bookings plus our own classes and
 * events, for people who want to rent the studio. Phones get a list.
 */
const StudioWeekCalendar = ({
  sources,
  language,
}: {
  sources: CalendarKey[];
  language: Language;
}) => {
  const isPhone = useIsPhone();
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState<SelectedEvent | null>(null);
  const t = TEXT[language];

  const eventSources = useMemo<EventSourceInput[]>(
    () =>
      sources.map((key) => ({
        id: key,
        url: "/api/calendar",
        extraParams: { cal: key },
        eventDataTransform: (raw: EventInput) =>
          asBannerIfMultiDay(styleEvent(raw, key, language)),
      })),
    [sources, language],
  );

  const onEventClick = (info: EventClickArg) => {
    info.jsEvent.preventDefault();
    if (info.event.extendedProps.busy) return;
    setSelected(toSelected(info.event));
  };

  const initialView = isPhone ? "listWeek" : "timeGridWeek";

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
          plugins={[timeGridPlugin, listPlugin]}
          initialView={initialView}
          locales={LOCALES}
          locale={localeCode(language)}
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
          slotDuration="00:30:00"
          expandRows
          nowIndicator={false}
          dayHeaderContent={(arg) =>
            isPhone ? undefined : <DayHeader arg={arg} language={language} />
          }
          eventTimeFormat={TIME_FORMAT}
          slotLabelFormat={TIME_FORMAT}
          displayEventEnd
          eventClick={onEventClick}
          eventContent={isPhone ? undefined : renderEventContent}
          eventSourceFailure={() => setFailed(true)}
          eventSourceSuccess={(content) => {
            setFailed(false);
            return content;
          }}
          loading={setLoading}
          noEventsText={t.noEvents}
        />
      </div>
      {loading && (
        <p className="mt-4 text-[1.4rem] text-muted-foreground">{t.loading}</p>
      )}
      <EventDialog
        selected={selected}
        onClose={() => setSelected(null)}
        language={language}
      />
    </div>
  );
};

export default StudioWeekCalendar;
