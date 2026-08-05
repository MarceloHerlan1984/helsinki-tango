import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import { supabase } from "@/integrations/supabase/client";
import {
  sanityClient,
  sanityEnabled,
  urlFor,
  eventsQuery,
  type SanityEvent,
} from "@/lib/sanity";
import { format } from "date-fns";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/data/events";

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
    href: `/events/${e.slug?.current ?? e._id}`,
    title: e.title,
    description: e.shortDescription ?? e.description ?? null,
    date: e.startDate,
    time: format(start, "HH:mm"),
    location: e.location ?? e.venue ?? null,
    image: e.coverImage
      ? urlFor(e.coverImage).width(1200).fit("max").auto("format").url()
      : null,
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
    document.title =
      "Tango Events & Milongas in Helsinki — Tango Club Helsinki";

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
        title="Tango Events, Workshops & Milongas in Helsinki | Tango Club Helsinki"
        description="Discover Argentine tango events, traditional milongas, neotango nights, workshops and international tango festivals in Helsinki."
        path="/events"
      />
      <Header />
      <Section className="pt-20 md:pt-28">
        <div className="w-full text-center mb-16">
          <AppearOnScroll delay={0}>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Events
            </p>
          </AppearOnScroll>
          <AppearOnScroll delay={100}>
            <>
              <h1 className="text-[3.6rem] md:text-[5.6rem] font-semibold leading-[1.15] tracking-[-0.01em] max-w-[90rem]">
                Tango Events, Milongas & Workshops in Helsinki
              </h1>
              <p className="mt-8 text-[1.8rem] leading-[1.7] text-muted-foreground">
                Discover upcoming Argentine tango events, traditional milongas,
                neotango nights, workshops and international festivals at Tango
                Club Helsinki. Join dancers from Finland and around the world in
                a welcoming community for all experience levels.
              </p>
            </>
          </AppearOnScroll>
        </div>

        {loading ? (
          <p className="text-[1.6rem] text-muted-foreground w-full text-left">
            Loading…
          </p>
        ) : events.length === 0 ? (
          <p className="text-[1.8rem] text-muted-foreground w-full text-left">
            No upcoming events right now. Check back soon.
          </p>
        ) : (
          (() => {
            // Build unique months chronologically from events
            const monthMap = new Map<string, Date>();
            [...events]
              .sort(
                (a, b) =>
                  new Date(a.date).getTime() - new Date(b.date).getTime(),
              )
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
                : events.filter(
                    (e) =>
                      format(new Date(e.date), "MMMM yyyy") === selectedMonth,
                  );

            // Group filtered events by month (chronological)
            const grouped = new Map<string, EventCard[]>();
            [...filteredEvents]
              .sort(
                (a, b) =>
                  new Date(a.date).getTime() - new Date(b.date).getTime(),
              )
              .forEach((e) => {
                const key = format(new Date(e.date), "MMMM yyyy");
                if (!grouped.has(key)) grouped.set(key, []);
                grouped.get(key)!.push(e);
              });

            const renderCard = (e: EventCard) => (
              <Link key={e.id} to={e.href} className="group">
                <div className="relative w-full aspect-[5/3.3]  overflow-hidden rounded-[var(--radius)] bg-black mb-6">
                  {e.image && (
                    <img
                      src={`${e.image}`}
                      alt={e.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <p className="text-[1.3rem] uppercase tracking-[0.2rem] text-muted-foreground mb-3">
                  {format(new Date(e.date), "EEEE, MMMM d")}
                  {e.time ? ` · ${e.time}` : ""}
                </p>
                <h2 className="text-[3rem] md:text-[3.6rem] font-semibold leading-[1.15] mb-3">
                  {e.title}
                </h2>
                {e.location && (
                  <p className="text-[1.6rem] text-muted-foreground">
                    {e.location}
                  </p>
                )}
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
                        <h3 className="text-[2rem] md:text-[2.4rem] font-semibold mb-10 text-left">
                          {month}
                        </h3>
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
      <Section className="pt-32 pb-10">
        <div className="">
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Why Join Tango Events in Helsinki?
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Tango Club Helsinki brings together dancers from Finland and around
            the world through a diverse calendar of Argentine tango events. From
            traditional milongas and modern neotango evenings to intensive
            workshops with international teachers, every event is designed to
            help you improve your dancing while becoming part of a welcoming
            social community.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Our events are open to all experience levels. Whether you have never
            danced before or have years of experience, you'll find opportunities
            to learn, practice, meet new people and enjoy the unique atmosphere
            of Argentine tango in Helsinki.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Throughout the year we organize weekly social dances, themed
            milongas, international workshops, performances and festivals
            featuring renowned tango teachers and DJs from Argentina and Europe.
            Every event focuses on quality teaching, great music and creating
            memorable experiences for our community.
          </p>
        </div>
      </Section>
      <Section className="py-16">
        <div className="">
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Traditional Milongas in Helsinki
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            A milonga is the heart of Argentine tango. It is where dancers meet
            to share music, embrace and social dancing in a warm and respectful
            atmosphere. At Tango Club Helsinki, our traditional milongas welcome
            both local dancers and international visitors looking for an
            authentic tango experience in Finland.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            During our milongas you'll dance to carefully selected tandas of
            tango, vals and milonga music, following the traditional structure
            of Argentine social dancing while enjoying one of Helsinki's most
            welcoming tango communities.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Whether you're visiting Helsinki or you're a regular member of our
            community, our weekly milongas are a perfect opportunity to
            practice, improve your musicality, meet new dance partners and
            experience the true spirit of Argentine tango.
          </p>
        </div>
      </Section>
      <Section className="py-16">
        <div className="">
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Neotango Nights
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Neotango offers a fresh and creative approach to Argentine tango by
            combining traditional technique with contemporary music. Our
            Neotango nights invite dancers to explore improvisation, musical
            diversity and a more open style of social dancing.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Expect carefully selected playlists featuring electronic tango,
            alternative music, world music and modern rhythms while preserving
            the connection, communication and improvisation that make Argentine
            tango so unique.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Whether you're curious about neotango or already enjoy alternative
            tango music, our events offer a relaxed environment to experiment,
            meet new people and expand your dancing beyond traditional tango.
          </p>
        </div>
      </Section>
      <Section className="py-16">
        <div className="">
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            International Tango Workshops
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Our tango workshops in Helsinki are designed for dancers who want to
            deepen their understanding of Argentine tango beyond regular weekly
            classes. Throughout the year, Tango Club Helsinki hosts intensive
            workshops led by experienced teachers from Argentina and Europe,
            covering technique, musicality, connection, improvisation and social
            dancing.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Each workshop focuses on practical skills that can immediately
            improve your dancing. Topics include walking technique, embrace,
            musical interpretation, navigation on the dance floor, milonga,
            tango vals, neotango and advanced social dancing concepts. Workshops
            are suitable for both dedicated beginners and experienced dancers
            looking to refine their technique.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            By inviting internationally recognized tango professionals, we
            create a unique opportunity for dancers in Finland to learn from
            different teaching styles without leaving Helsinki. Every workshop
            combines high-quality instruction with a friendly atmosphere that
            encourages curiosity, creativity and continuous learning.
          </p>
        </div>
      </Section>
      <Section className="py-16">
        <div className="">
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Tango Festivals in Helsinki
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Tango Club Helsinki is proud to organize international tango
            festivals that bring together dancers, teachers and DJs from across
            Europe and Argentina. These events offer several days of workshops,
            social dancing, performances and unforgettable experiences for
            everyone who loves Argentine tango.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Our festivals combine traditional tango, neotango and contemporary
            approaches to social dancing, creating an inspiring environment
            where dancers can learn from internationally respected artists while
            building lasting friendships within the global tango community.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Whether you live in Finland or travel from abroad, our festivals are
            an opportunity to experience world-class tango education,
            exceptional music, welcoming milongas and the vibrant atmosphere
            that makes Helsinki an exciting destination for Argentine tango.
          </p>
        </div>
      </Section>

      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <Section>
          <div className="text-center w-full max-w-[80rem] mx-auto">
            <h2 className="text-[4rem] md:text-[5.6rem] font-semibold tracking-[-0.01em] leading-[1.1] mb-10">
              Frequently Asked Questions About Tango Events in Helsinki
            </h2>
            <p className="text-[1.8rem] text-muted-foreground leading-[1.9] max-w-[70rem] mx-auto">
              Find answers to the most common questions about Argentine tango
              events, milongas, workshops and festivals in Helsinki. Learn how
              to register, what to expect, whether you need a partner and how to
              enjoy your first Tango Club Helsinki event.
            </p>
          </div>
        </Section>

        {/* FAQ Accordion */}
        <Section>
          <div className="max-w-[80rem] w-full mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border-b border-border"
                >
                  <AccordionTrigger className="text-[1.8rem] font-medium text-left hover:no-underline py-8 w-full">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-[1.8rem] leading-[1.9] text-muted-foreground pb-8 w-full">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Section>

        {/* Still Have Questions */}
        <Section>
          <div className="text-center max-w-[70rem] mx-auto border-t border-border pt-[4rem]">
            <h3 className="text-[3.2rem] font-semibold leading-[1.2] mb-8">
              Still have questions?
            </h3>
            <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-12">
              We're happy to help! Send us a message by email or reach out on
              Instagram, Facebook, or TikTok. We'll get back to you as soon as
              possible.
            </p>

            <a
              href="/contact"
              className="inline-block  px-8 py-3 text-[1.6rem] font-medium bg-foreground text-background rounded-lg hover:opacity-90 transition-opacity"
            >
              Contact Us
            </a>
          </div>
        </Section>
      </div>

      <Footer />
    </div>
  );
};

export default Events;
