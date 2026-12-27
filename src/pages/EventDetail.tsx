import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { z } from "zod";
import { format, differenceInSeconds } from "date-fns";
import { helsinkiTime, toHelsinki } from "@/lib/helsinkiTime";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import RichText from "@/components/RichText";
import { useToast } from "@/hooks/use-toast";
import { BOOKING_SERVICES } from "@/config/booking";
import {
  sanityClient,
  sanityEnabled,
  urlFor,
  eventBySlugOrIdQuery,
  type SanityEvent,
  type SanityPerson,
  type PortableTextBlocks,
} from "@/lib/sanity";
import EventActions from "@/components/EventActions";
import { asWeeklyClasses, siteUrl } from "@/lib/calendarLinks";
import { courseCalendarGroups } from "@/data/beginnerCourseShare";
import BookingButton from "@/components/BookingButton";
import SEO from "@/components/SEO";
import { seoDescription, seoTitle } from "@/lib/seoText";
import image from "/og-image.jpg";

type EventRow = {
  id: string;
  title: string;
  description: string | null;
  date: string;
  time: string | null;
  location: string | null;
  image: string | null;
  price: number | null;
  early_bird_price: number | null;
  early_bird_deadline: string | null;
  capacity: number | null;
};

type SanityExtras = {
  shortDescription?: string | null;
  about?: PortableTextBlocks;
  highlights?: PortableTextBlocks;
  schedule?: PortableTextBlocks;
  workshops?: PortableTextBlocks;
  milongas?: PortableTextBlocks;
  teachers?: SanityPerson[];
  djs?: SanityPerson[];
  gallery?: { src: string; key: string }[];
  venue?: string | null;
  address?: string | null;
  mapsUrl?: string | null;
  facebookUrl?: string | null;
  websiteUrl?: string | null;
  slug?: string | null;
  status?: SanityEvent["status"];
  endDate?: string | null;
};

const regSchema = z.object({
  first_name: z.string().trim().min(1, "First name is required").max(80),
  last_name: z.string().trim().min(1, "Last name is required").max(80),
  email: z.string().trim().email("Invalid email").max(255),
  instagram: z.string(),
  message: z.string().trim().max(1000).optional(),
});

const inputCls =
  "w-full text-[1.6rem] leading-[2.2rem] h-[52px] px-4 bg-white dark:bg-background border border-[#d7d7db] dark:border-border rounded-lg focus:outline-none focus:border-[hsl(var(--primary))] focus:ring-2 focus:ring-[hsl(var(--primary)/0.2)] transition-all placeholder:text-muted-foreground";

const sectionHeadingCls =
  "text-[1.4rem] uppercase tracking-[0.2rem] text-muted-foreground mb-6 pb-4 border-b border-border";

function useCountdown(target: Date | null) {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  if (!target) return null;
  const total = Math.max(0, differenceInSeconds(target, now));
  const d = Math.floor(total / 86400);
  const h = Math.floor((total % 86400) / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return { d, h, m, s, done: total === 0 };
}

function hasBlocks(v?: PortableTextBlocks) {
  return Array.isArray(v) && v.length > 0;
}

function statusLabel(s?: SanityEvent["status"]) {
  switch (s) {
    case "sold_out":
      return "Sold out";
    case "finished":
    case "past":
      return "Finished";
    case "upcoming":
      return "Upcoming";
    default:
      return null;
  }
}

const CLUB_EMAIL = "tangoclubhelsinki@gmail.com";

const EventDetail = () => {
  // Route param may be a slug (preferred) or a Sanity document id.
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const [event, setEvent] = useState<EventRow | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [registrationUrl, setRegistrationUrl] = useState<string | null>(null);
  const [priceLabel, setPriceLabel] = useState<string | null>(null);
  const [extras, setExtras] = useState<SanityExtras>({});
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    instagram: "",
    message: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot

  useEffect(() => {
    if (!id) return;
    (async () => {
      if (sanityEnabled && sanityClient) {
        try {
          const s = await sanityClient.fetch<SanityEvent | null>(
            eventBySlugOrIdQuery,
            { key: id },
          );
          if (s) {
            const mapped: EventRow = {
              id: s._id,
              title: s.title,
              description: s.description ?? null,
              date: s.startDate,
              time: helsinkiTime(s.startDate),
              location: s.location ?? s.venue ?? null,
              image: s.coverImage
                ? urlFor(s.coverImage)
                    .width(1600)
                    .fit("max")
                    .auto("format")
                    .url()
                : null,
              price: null,
              early_bird_price: null,
              early_bird_deadline: null,
              capacity: null,
            };
            setEvent(mapped);
            setRegistrationUrl(s.registrationUrl ?? null);
            setPriceLabel(s.price ?? null);
            setExtras({
              slug: s.slug?.current ?? null,
              shortDescription: s.shortDescription ?? null,
              about: s.about,
              highlights: s.highlights,
              schedule: s.schedule,
              workshops: s.workshops,
              milongas: s.milongas,
              teachers: s.teachers ?? [],
              djs: s.djs ?? [],
              gallery: (s.gallery ?? [])
                .map((g, i) => {
                  try {
                    return {
                      key: String(i),
                      src: urlFor(g)
                        .width(1200)
                        .fit("max")
                        .auto("format")
                        .url(),
                    };
                  } catch {
                    return null;
                  }
                })
                .filter(Boolean) as { src: string; key: string }[],
              venue: s.venue ?? null,
              address: s.address ?? null,
              mapsUrl: s.mapsUrl ?? null,
              facebookUrl: s.facebookUrl ?? null,
              websiteUrl: s.websiteUrl ?? null,
              status: s.status,
              endDate: s.endDate ?? null,
            });

            setLoading(false);
            return;
          }
        } catch (err) {
          console.warn("Sanity event fetch failed:", err);
        }
      }

      setEvent(null);
      setLoading(false);
    })();
  }, [id]);

  const target = event
    ? new Date(
        `${event.date}T${(event.time ?? "19:00").split("–")[0].trim().slice(0, 5)}:00`,
      )
    : null;
  const cd = useCountdown(target);

  const earlyBirdActive =
    event?.early_bird_price != null &&
    event?.early_bird_deadline != null &&
    new Date(event.early_bird_deadline) >= new Date();

  const spotsLeft =
    event?.capacity != null ? Math.max(0, event.capacity) : null;
  const full = spotsLeft === 0 || extras.status === "sold_out";
  const finished = extras.status === "finished" || extras.status === "past";

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    if (website) {
      toast({
        title: "You're in!",
        description: "We'll be in touch by email.",
      });
      return;
    }
    if (!agreed) {
      toast({
        title: "Please accept the Privacy Policy",
        variant: "destructive",
      });
      return;
    }
    const parsed = regSchema.safeParse(form);
    if (!parsed.success) {
      toast({
        title: "Check the form",
        description: parsed.error.errors[0]?.message,
        variant: "destructive",
      });
      return;
    }
    if (full) {
      toast({ title: "Sorry, this event is full", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    const { first_name, last_name, email, instagram, message } = parsed.data;
    // El sitio no tiene backend: la inscripción se envía por mail al club con
    // los datos ya cargados en el cuerpo del mensaje.
    const subject = `Registration: ${event?.title ?? "Event"}`;
    const body = [
      `Event: ${event?.title ?? ""}`,
      event?.date ? `Date: ${event.date}` : null,
      `Name: ${first_name} ${last_name}`,
      `Email: ${email}`,
      instagram ? `Instagram: ${instagram}` : null,
      message ? `\nMessage:\n${message}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    window.location.href = `mailto:${CLUB_EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSubmitting(false);
    toast({
      title: "Almost there",
      description: "We opened an email with your details — just hit send.",
    });
    setForm({
      first_name: "",
      last_name: "",
      email: "",
      instagram: "",
      message: "",
    });
    setAgreed(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <Section className="pt-20">
          <p className="text-[1.6rem] text-muted-foreground w-full text-left">
            Loading…
          </p>
        </Section>
        <Footer />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <Section className="pt-20">
          <div className="w-full text-left">
            <h1 className="text-[3.6rem] font-semibold mb-6">
              Event not found
            </h1>
            <Link to="/events" className="text-[1.6rem] underline">
              ← Back to events
            </Link>
          </div>
        </Section>
        <Footer />
      </div>
    );
  }

  const statusText = statusLabel(extras.status);

  // Canonical always points at the slug URL, never a raw document id.
  const canonicalPath = `/events/${extras.slug ?? id}`;

  const calendarGroups = courseCalendarGroups(event.title, event.date);
  const calendarEvent = asWeeklyClasses({
    title: event.title,
    description: extras.shortDescription ?? event.description ?? undefined,
    location:
      [extras.venue || event.location, extras.address]
        .filter(Boolean)
        .join(", ") || undefined,
    start: event.date,
    end: extras.endDate ?? undefined,
    url: siteUrl(`/events/${id}`),
  });
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <SEO
        title={seoTitle(event.title)}
        // La fecha va adelante: varias ediciones de una misma clase comparten
        // texto, y sin ella Google recibía descripciones idénticas.
        description={seoDescription(
          `${format(toHelsinki(event.date), "d MMM yyyy")}: ${
            extras?.shortDescription ||
            event.description ||
            `Discover ${event.title} in Helsinki.`
          }`,
        )}
        image={event.image || undefined}
        path={canonicalPath}
        type="website"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Event",
          name: event.title,
          description:
            extras?.shortDescription ||
            event.description ||
            `Discover ${event.title} in Helsinki.`,
          startDate: new Date(event.date).toISOString(),
          endDate: extras?.endDate
            ? new Date(extras.endDate).toISOString()
            : undefined,
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",

          location: {
            "@type": "Place",
            name: extras?.venue || event.location || "Tango Club Helsinki",
            address: {
              "@type": "PostalAddress",
              streetAddress: extras?.address || undefined,
              addressLocality: "Helsinki",
              addressCountry: "FI",
            },
          },

          organizer: {
            "@type": "Organization",
            name: "Tango Club Helsinki",
            url: "https://www.tangoclubhelsinki.com",
          },

          image: event.image ? [event.image] : undefined,

          url: `https://www.tangoclubhelsinki.com${canonicalPath}`,
        }}
      />
      {/* Hero */}
      <Section className="pt-20 md:pt-28">
        <div className="w-full text-left mb-12">
          <AppearOnScroll>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              {format(toHelsinki(event.date), "EEEE, MMMM d")}
              {event.time ? ` · ${event.time}` : ""}
              {event.location ? ` · ${event.location}` : ""}
              {statusText ? ` · ${statusText}` : ""}
            </p>
          </AppearOnScroll>
          <AppearOnScroll delay={100}>
            <h1 className="text-[4.2rem] md:text-[7rem] font-semibold leading-[1.05] tracking-[-0.02em] uppercase">
              {event.title}
            </h1>
          </AppearOnScroll>
          {extras.shortDescription && (
            <AppearOnScroll delay={150}>
              <p className="mt-6 text-[1.8rem] md:text-[2rem] text-muted-foreground max-w-[80rem] leading-[1.6]">
                {extras.shortDescription}
              </p>
            </AppearOnScroll>
          )}

          {!finished && (
            <AppearOnScroll delay={200}>
              <div className="mt-8">
                <EventActions
                  event={calendarEvent}
                  calendarGroups={calendarGroups}
                  registrationUrl={registrationUrl}
                  registerLabel={full ? "Sold out" : "Register"}
                />
              </div>
            </AppearOnScroll>
          )}
        </div>

        {event.image && (
          <AppearOnScroll delay={200}>
            <div className="w-full aspect-[5/3.3] overflow-hidden rounded-[var(--radius)] bg-muted">
              <img
                loading="lazy"
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
              />
            </div>
          </AppearOnScroll>
        )}
      </Section>

      {/* About + workshop info */}
      <Section>
        <div className="grid w-full gap-16 lg:grid-cols-[1.4fr_1fr] text-left">
          <div>
            <h2 className={sectionHeadingCls}>About the event</h2>
            {hasBlocks(extras.about) ? (
              <RichText value={extras.about} />
            ) : (
              <div className="text-[1.8rem] leading-[1.8] text-foreground/90 whitespace-pre-line">
                {event.description || "More details coming soon."}
              </div>
            )}
          </div>

          <aside>
            <h2 className={sectionHeadingCls}>Info</h2>
            <dl className="space-y-5 text-[1.6rem]">
              {event.time && (
                <div>
                  <dt className="text-muted-foreground text-[1.3rem] uppercase tracking-[0.15rem] mb-1">
                    Time
                  </dt>
                  <dd>{event.time}</dd>
                </div>
              )}
              {(extras.venue || event.location) && (
                <div>
                  <dt className="text-muted-foreground text-[1.3rem] uppercase tracking-[0.15rem] mb-1">
                    Venue
                  </dt>
                  <dd>{extras.venue || event.location}</dd>
                </div>
              )}
              {extras.address && (
                <div>
                  <dt className="text-muted-foreground text-[1.3rem] uppercase tracking-[0.15rem] mb-1">
                    Address
                  </dt>
                  <dd>
                    {extras.mapsUrl ? (
                      <a
                        href={extras.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:opacity-70"
                      >
                        {extras.address}
                      </a>
                    ) : (
                      extras.address
                    )}
                  </dd>
                </div>
              )}
              {event.price != null ? (
                <div>
                  <dt className="text-muted-foreground text-[1.3rem] uppercase tracking-[0.15rem] mb-1">
                    Price
                  </dt>
                  <dd>
                    {earlyBirdActive ? (
                      <>
                        <span className="text-[2.2rem] font-semibold">
                          €{Number(event.early_bird_price).toFixed(0)}
                        </span>
                        <span className="text-muted-foreground line-through ml-3">
                          €{Number(event.price).toFixed(0)}
                        </span>
                        <p className="text-[1.3rem] text-muted-foreground mt-1">
                          Early bird until{" "}
                          {format(
                            new Date(event.early_bird_deadline!),
                            "MMM d",
                          )}
                        </p>
                      </>
                    ) : (
                      <span className="text-[2.2rem] font-semibold">
                        €{Number(event.price).toFixed(0)}
                      </span>
                    )}
                  </dd>
                </div>
              ) : priceLabel ? (
                <div>
                  <dt className="text-muted-foreground text-[1.3rem] uppercase tracking-[0.15rem] mb-1">
                    Price
                  </dt>
                  <dd>
                    <span className="text-[2.2rem] font-semibold">
                      {priceLabel}
                    </span>
                  </dd>
                </div>
              ) : null}
              {statusText && (
                <div>
                  <dt className="text-muted-foreground text-[1.3rem] uppercase tracking-[0.15rem] mb-1">
                    Status
                  </dt>
                  <dd>{statusText}</dd>
                </div>
              )}
              {event.capacity != null && (
                <div>
                  <dt className="text-muted-foreground text-[1.3rem] uppercase tracking-[0.15rem] mb-1">
                    Spots
                  </dt>
                  <dd>
                    {full ? (
                      <span className="text-destructive font-semibold">
                        Fully booked
                      </span>
                    ) : (
                      <span>
                        {spotsLeft} of {event.capacity} left
                      </span>
                    )}
                  </dd>
                </div>
              )}
            </dl>
          </aside>
        </div>
      </Section>

      {/* Festival highlights */}
      {hasBlocks(extras.highlights) && (
        <Section>
          <div className="w-full text-left">
            <h2 className={sectionHeadingCls}>Festival highlights</h2>
            <RichText value={extras.highlights} />
          </div>
        </Section>
      )}

      {/* Workshop schedule */}
      {(hasBlocks(extras.workshops) || hasBlocks(extras.schedule)) && (
        <Section>
          <div className="w-full text-left grid gap-16 lg:grid-cols-2">
            {hasBlocks(extras.workshops) && (
              <div>
                <h2 className={sectionHeadingCls}>Workshops</h2>
                <RichText value={extras.workshops} />
              </div>
            )}
            {hasBlocks(extras.schedule) && (
              <div>
                <h2 className={sectionHeadingCls}>Schedule</h2>
                <RichText value={extras.schedule} />
              </div>
            )}
          </div>
        </Section>
      )}

      {/* Milongas / parties */}
      {hasBlocks(extras.milongas) && (
        <Section>
          <div className="w-full text-left">
            <h2 className={sectionHeadingCls}>Milongas &amp; parties</h2>
            <RichText value={extras.milongas} />
          </div>
        </Section>
      )}

      {/* Teachers & DJs */}
      {((extras.teachers?.length ?? 0) > 0 ||
        (extras.djs?.length ?? 0) > 0) && (
        <Section>
          <div className="w-full text-left grid gap-16 lg:grid-cols-2">
            {(extras.teachers?.length ?? 0) > 0 && (
              <div>
                <h2 className={sectionHeadingCls}>Teachers</h2>
                <ul className="grid grid-cols-2 gap-8">
                  {extras.teachers!.map((t) => (
                    <li key={t._id} className="text-left">
                      {t.photo && (
                        <div className="aspect-square w-full overflow-hidden rounded-[var(--radius)] bg-muted mb-3">
                          <img
                            loading="lazy"
                            src={urlFor(t.photo)
                              .width(600)
                              .height(600)
                              .fit("crop")
                              .url()}
                            alt={t.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <p className="text-[1.8rem] font-semibold">{t.name}</p>
                      {t.website && (
                        <a
                          href={t.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[1.4rem] text-muted-foreground underline"
                        >
                          Website
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {(extras.djs?.length ?? 0) > 0 && (
              <div>
                <h2 className={sectionHeadingCls}>DJs</h2>
                <ul className="grid grid-cols-2 gap-8">
                  {extras.djs!.map((d) => (
                    <li key={d._id} className="text-left">
                      {d.photo && (
                        <div className="aspect-square w-full overflow-hidden rounded-[var(--radius)] bg-muted mb-3">
                          <img
                            loading="lazy"
                            src={urlFor(d.photo)
                              .width(600)
                              .height(600)
                              .fit("crop")
                              .url()}
                            alt={d.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <p className="text-[1.8rem] font-semibold">{d.name}</p>
                      {d.website && (
                        <a
                          href={d.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[1.4rem] text-muted-foreground underline"
                        >
                          Website
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Section>
      )}

      {/* Gallery */}
      {(extras.gallery?.length ?? 0) > 0 && (
        <Section>
          <div className="w-full text-left">
            <h2 className={sectionHeadingCls}>Gallery</h2>
            <div className="grid gap-4 grid-cols-2 md:grid-cols-3">
              {extras.gallery!.map((g) => (
                <div
                  key={g.key}
                  className="aspect-square overflow-hidden rounded-[var(--radius)] bg-muted"
                >
                  <img
                    loading="lazy"
                    src={g.src}
                    alt={g.src}
                    className="w-full h-full object-cover "
                  />
                </div>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* Useful links */}
      {(extras.facebookUrl || extras.websiteUrl || extras.mapsUrl) && (
        <Section>
          <div className="w-full text-left">
            <h2 className={sectionHeadingCls}>Useful links</h2>
            <ul className="flex flex-wrap gap-4 text-[1.6rem]">
              {extras.websiteUrl && (
                <li>
                  <a
                    href={extras.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block h-[52px] leading-[52px] px-6 border border-border rounded-full hover:bg-muted transition-colors"
                  >
                    Website
                  </a>
                </li>
              )}
              {extras.facebookUrl && (
                <li>
                  <a
                    href={extras.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block h-[52px] leading-[52px] px-6 border border-border rounded-full hover:bg-muted transition-colors"
                  >
                    Facebook event
                  </a>
                </li>
              )}
              {extras.mapsUrl && (
                <li>
                  <a
                    href={extras.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block h-[52px] leading-[52px] px-6 border border-border rounded-full hover:bg-muted transition-colors"
                  >
                    Open in Maps
                  </a>
                </li>
              )}
            </ul>
          </div>
        </Section>
      )}

      {/* Sign up */}
      <Section>
        <div className="w-full max-w-[68rem] rounded-[var(--radius)] border border-border p-8 bg-background">
          <p className="text-[1.3rem] uppercase tracking-[0.25rem] text-muted-foreground mb-3">
            Registration
          </p>

          <h2 className="text-[3rem] font-semibold mb-4">{event.title}</h2>

          <BookingButton
            service={BOOKING_SERVICES.tryOut}
            eventId={event.id}
            eventTitle={event.title}
            eventDate={event.date}
            eventTime={event.time ?? undefined}
            price={event.price?.toString()}
            title="Event Registration"
            description="Complete the registration form below to reserve your place."
            calendarEvent={finished ? undefined : calendarEvent}
            calendarGroups={calendarGroups}
            share={{ url: calendarEvent.url, title: event.title }}
            trigger={
              <button
                type="button"
                className="inline-flex justify-center items-center gap-2 text-[1.6rem] font-medium h-[56px] px-8 rounded-full bg-foreground text-background hover:opacity-90 transition-opacity"
              >
                Register Now
              </button>
            }
          />
          {!finished && (
            <EventActions
              event={calendarEvent}
              calendarGroups={calendarGroups}
              showRegister={false}
              className="mt-4"
            />
          )}
        </div>
      </Section>

      <Footer />
    </div>
  );
};

export default EventDetail;
