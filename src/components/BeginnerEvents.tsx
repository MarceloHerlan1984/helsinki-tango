import { useEffect, useState } from "react";
import { format } from "date-fns";
import { toHelsinki } from "@/lib/helsinkiTime";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import EditorialCard from "@/components/editorial/EditorialCard";
import EditorialLink from "@/components/editorial/EditorialLink";
import {
  sanityClient,
  sanityEnabled,
  eventsByLevelQuery,
  EVENT_TYPE_LABELS,
  type EventLevel,
  type SanityEvent,
} from "@/lib/sanity";

interface BeginnerEventsProps {
  /** Sanity event level to fetch. Defaults to "beginner". */
  level?: EventLevel;
  title?: string;
  description?: string;
  /** Max number of events rendered. Defaults to all. */
  limit?: number;
  className?: string;
}

const sectionTitle =
  "text-[hsl(var(--editorial-text))] w-full mb-12 pb-6 border-b border-border text-left text-[3.6rem] md:text-[4rem] font-semibold leading-[1.2] tracking-[-0.01em]";

function formatDate(startDate: string, endDate?: string) {
  const start = toHelsinki(startDate);
  if (!endDate) return format(start, "EEEE d MMMM yyyy");
  const end = toHelsinki(endDate);
  if (format(start, "yyyy-MM-dd") === format(end, "yyyy-MM-dd")) {
    return format(start, "EEEE d MMMM yyyy");
  }
  return `${format(start, "d MMM")} – ${format(end, "d MMM yyyy")}`;
}

function formatTime(startDate: string, endDate?: string) {
  const start = toHelsinki(startDate);
  const startTime = format(start, "HH:mm");
  if (!endDate) return startTime;
  const end = toHelsinki(endDate);
  if (format(start, "yyyy-MM-dd") !== format(end, "yyyy-MM-dd")) return startTime;
  return `${startTime} – ${format(end, "HH:mm")}`;
}

export default function BeginnerEvents({
  level = "beginner",
  title = "Upcoming Beginner Classes & Workshops",
  description = "Ready to take your first step? Choose the option that best fits your schedule and learning style.",
  limit,
  className,
}: BeginnerEventsProps) {
  const [events, setEvents] = useState<SanityEvent[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      if (!sanityEnabled || !sanityClient) {
        if (active) setReady(true);
        return;
      }
      try {
        const data = await sanityClient.fetch<SanityEvent[]>(eventsByLevelQuery, {
          level,
        });
        if (active) setEvents(data ?? []);
      } catch (err) {
        console.warn("Sanity beginner events fetch failed:", err);
      }
      if (active) setReady(true);
    })();
    return () => {
      active = false;
    };
  }, [level]);

  if (!ready || events.length === 0) return null;

  const items = typeof limit === "number" ? events.slice(0, limit) : events;

  return (
    <Section className={className}>
      <h2 className={sectionTitle}>{title}</h2>

      <AppearOnScroll className="mb-14 w-full">
        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground text-left">
          {description}
        </p>
      </AppearOnScroll>

      <div className="grid w-full gap-8 lg:grid-cols-3 text-left">
        {items.map((event) => {
          const typeLabel = event.eventType
            ? EVENT_TYPE_LABELS[event.eventType]
            : (event.categories?.[0] ?? "Beginner");

          return (
            <EditorialCard key={event._id} className="flex flex-col">
              <p className="text-[1.3rem] uppercase tracking-[0.25rem] text-muted-foreground mb-4">
                {typeLabel}
              </p>

              <h3 className="text-[2.8rem] font-semibold leading-[1.2] mb-5">
                {event.title}
              </h3>

              <p className="text-[1.5rem] text-muted-foreground mb-2">
                {formatDate(event.startDate, event.endDate)}
              </p>
              <p className="text-[1.5rem] text-muted-foreground mb-6">
                {formatTime(event.startDate, event.endDate)}
              </p>

              {event.shortDescription && (
                <p className="text-[1.7rem] leading-[1.8] text-muted-foreground mb-8">
                  {event.shortDescription}
                </p>
              )}

              {event.price && (
                <p className="text-[2rem] font-semibold mb-8">{event.price}</p>
              )}

              <div className="mt-auto pt-2">
                {event.registrationUrl ? (
                  <EditorialLink href={event.registrationUrl}>
                    Register Now
                  </EditorialLink>
                ) : (
                  <EditorialLink to={`/events/${event.slug?.current ?? event._id}`}>
                    View Details
                  </EditorialLink>
                )}
              </div>
            </EditorialCard>
          );
        })}
      </div>
    </Section>
  );
}
