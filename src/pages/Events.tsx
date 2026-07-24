import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import { supabase } from "@/integrations/supabase/client";
import { sanityClient, sanityEnabled, urlFor, eventsQuery, type SanityEvent } from "@/lib/sanity";
import { format } from "date-fns";

type EventCard = {
  id: string;
  href: string;
  title: string;
  description: string | null;
  date: string; // ISO
  time: string | null;
  location: string | null;
  image: string | null;
};

function fromSanity(e: SanityEvent): EventCard {
  const start = new Date(e.startDate);
  return {
    id: e._id,
    href: `/events/${e._id}`,
    title: e.title,
    description: e.shortDescription ?? e.description ?? null,
    date: e.startDate,
    time: format(start, "HH:mm"),
    location: e.location ?? e.venue ?? null,
    image: e.coverImage ? urlFor(e.coverImage).width(1200).fit("max").auto("format").url() : null,
  };
}

const Events = () => {
  const [selectedMonth, setSelectedMonth] = useState<string>("all");
  const [events, setEvents] = useState<EventCard[]>([]);
  const [loading, setLoading] = useState(true);

  console.log(import.meta.env.VITE_SANITY_PROJECT_ID);
  console.log(import.meta.env.VITE_SANITY_DATASET);
  console.log(import.meta.env.VITE_SANITY_API_VERSION);

  useEffect(() => {
    document.title = "Tango Events & Milongas in Helsinki — Tango Club Helsinki";

    (async () => {
      // 1) Try Sanity first
      if (sanityEnabled && sanityClient) {
        try {
          const data = await sanityClient.fetch<SanityEvent[]>(eventsQuery);
          console.log("[Sanity] events fetched:", data);
          if (data && data.length > 0) {
            setEvents(data.map(fromSanity));
            setLoading(false);
            return;
          }
        } catch (err) {
          console.warn("Sanity fetch failed, falling back:", err);
        }
      }

      // 2) Fallback: existing Supabase events
      const today = new Date().toISOString().slice(0, 10);
      const { data } = await supabase
        .from("events")
        .select("id,title,description,date,time,location,image")
        .gte("date", today)
        .order("date", { ascending: true });
      if (data) {
        setEvents(
          data.map((e) => ({
            id: e.id,
            href: `/events/${e.id}`,
            title: e.title,
            description: e.description,
            date: e.date,
            time: e.time,
            location: e.location,
            image: e.image,
          })),
        );
      }
      setLoading(false);
    })();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Tango Events & Milongas in Helsinki — Tango Club Helsinki"
        description="Upcoming Argentine tango and neotango events, workshops and milongas in Helsinki. Sign up and reserve your spot."
        path="/events"
      />
      <Header />

      <Section className="pt-20 md:pt-28">
        <div className="w-full text-left mb-16">
          <AppearOnScroll delay={0}>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">Events</p>
          </AppearOnScroll>
          <AppearOnScroll delay={100}>
            <h1 className="text-[3.6rem] md:text-[5.6rem] font-semibold leading-[1.15] tracking-[-0.01em] max-w-[90rem]">
              Special Workshops
            </h1>
          </AppearOnScroll>
        </div>

        {loading ? (
          <p className="text-[1.6rem] text-muted-foreground w-full text-left">Loading…</p>
        ) : events.length === 0 ? (
          <p className="text-[1.8rem] text-muted-foreground w-full text-left">
            No upcoming events right now. Check back soon.
          </p>
        ) : (
          (() => {
            // Build unique months chronologically from events
            const monthMap = new Map<string, Date>();
            [...events]
              .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
              .forEach((e) => {
                const d = new Date(e.date);
                const key = format(d, "MMMM yyyy");
                if (!monthMap.has(key)) {
                  monthMap.set(key, new Date(d.getFullYear(), d.getMonth(), 1));
                }
              });
            const months = Array.from(monthMap.keys());

            const filteredEvents =
              selectedMonth === "all"
                ? events
                : events.filter((e) => format(new Date(e.date), "MMMM yyyy") === selectedMonth);

            // Group filtered events by month (chronological)
            const grouped = new Map<string, EventCard[]>();
            [...filteredEvents]
              .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
              .forEach((e) => {
                const key = format(new Date(e.date), "MMMM yyyy");
                if (!grouped.has(key)) grouped.set(key, []);
                grouped.get(key)!.push(e);
              });

            const renderCard = (e: EventCard) => (
              <Link key={e.id} to={e.href} className="group">
                <div className="relative w-full aspect-[1.91/1]  overflow-hidden rounded-[var(--radius)] bg-black mb-6">
                  {e.image && (
                    <img
                      src={e.image}
                      alt={e.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <p className="text-[1.3rem] uppercase tracking-[0.2rem] text-muted-foreground mb-3">
                  {format(new Date(e.date), "EEEE, MMMM d")}
                  {e.time ? ` · ${e.time}` : ""}
                </p>
                <h2 className="text-[3rem] md:text-[3.6rem] font-semibold leading-[1.15] mb-3">{e.title}</h2>
                {e.location && <p className="text-[1.6rem] text-muted-foreground">{e.location}</p>}
              </Link>
            );

            return (
              <div className="w-full">
                {/* Month filter chips */}
                <div className="w-full mb-16 -mx-6 md:mx-0 px-6 md:px-0 overflow-x-auto scrollbar-hide">
                  <div className="flex gap-3 min-w-max md:flex-wrap">
                    {["all", ...months].map((m) => {
                      const isActive = selectedMonth === m;
                      const label = m === "all" ? "All Events" : m;
                      return (
                        <button
                          key={m}
                          onClick={() => setSelectedMonth(m)}
                          className={`px-5 py-2 rounded-full border text-[1.4rem] whitespace-nowrap transition-all duration-300 ${
                            isActive
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-transparent text-foreground border-border hover:border-foreground/40"
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {selectedMonth === "all" ? (
                  <div className="flex flex-col gap-20">
                    {Array.from(grouped.entries()).map(([month, list]) => (
                      <div key={month}>
                        <h3 className="text-[2rem] md:text-[2.4rem] font-semibold mb-10 text-left">{month}</h3>
                        <div className="grid w-full gap-x-12 gap-y-20 md:grid-cols-2 text-left">
                          {list.map(renderCard)}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid w-full gap-x-12 gap-y-20 md:grid-cols-2 text-left">
                    {filteredEvents.map(renderCard)}
                  </div>
                )}
              </div>
            );
          })()
        )}
      </Section>

      <Footer />
    </div>
  );
};

export default Events;
