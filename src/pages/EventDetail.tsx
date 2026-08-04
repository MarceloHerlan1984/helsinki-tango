import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { z } from "zod";
import { format, differenceInSeconds } from "date-fns";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import RichText from "@/components/RichText";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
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

const EventDetail = () => {
  // Route param may be a slug (preferred) or a legacy Sanity/Supabase id.
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const [event, setEvent] = useState<EventRow | null>(null);
  const [regCount, setRegCount] = useState<number>(0);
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
      // 1) Try Sanity first
      if (sanityEnabled && sanityClient) {
        try {
          const s = await sanityClient.fetch<SanityEvent | null>(
            eventBySlugOrIdQuery,
            { key: id },
          );
          if (s) {
            const start = new Date(s.startDate);
            const mapped: EventRow = {
              id: s._id,
              title: s.title,
              description: s.description ?? null,
              date: s.startDate,
              time: format(start, "HH:mm"),
              location: s.location ?? s.venue ?? null,
              image: s.coverImage
                ? urlFor(s.coverImage).width(1600).fit("max").auto("format").url()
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
                      src: urlFor(g).width(1200).fit("max").auto("format").url(),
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
            document.title = `${s.title} — LI Space`;
            setLoading(false);
            return;
          }
        } catch (err) {
          console.warn("Sanity event fetch failed:", err);
        }
      }

      // 2) Fallback to Supabase (only for legacy uuid-based links)
      const isUuid =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
      if (!isUuid) {
        setEvent(null);
        setLoading(false);
        return;
      }
      const [{ data: ev }, { data: count }] = await Promise.all([
        supabase.from("events").select("*").eq("id", id).maybeSingle(),
        supabase.rpc("event_registration_count", { _event_id: id }),
      ]);
      setEvent(ev as EventRow | null);
      if (typeof count === "number") setRegCount(count);
      if (ev) document.title = `${(ev as EventRow).title} — LI Space`;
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
    event?.capacity != null ? Math.max(0, event.capacity - regCount) : null;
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
    const { error } = await supabase.from("registrations").insert({
      event_id: id,
      first_name,
      last_name,
      email,
      instagram,
      message: message || null,
    });
    setSubmitting(false);
    if (error) {
      toast({
        title: "Could not register",
        description: error.message,
        variant: "destructive",
      });
      return;
    }
    toast({ title: "You're in!", description: "We'll be in touch by email." });
    setForm({
      first_name: "",
      last_name: "",
      email: "",
      instagram: "",
      message: "",
    });
    setAgreed(false);
    setRegCount((c) => c + 1);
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

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <Section className="pt-20 md:pt-28">
        <div className="w-full text-left mb-12">
          <AppearOnScroll>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              {format(new Date(event.date), "EEEE, MMMM d")}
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
                  event={{
                    title: event.title,
                    description:
                      extras.shortDescription ?? event.description ?? undefined,
                    location:
                      [extras.venue || event.location, extras.address]
                        .filter(Boolean)
                        .join(", ") || undefined,
                    start: event.date,
                    end: extras.endDate ?? undefined,
                  }}
                  registrationUrl={registrationUrl}
                  registerLabel={full ? "Sold out" : "Register"}
                />
              </div>
            </AppearOnScroll>
          )}
        </div>

        {event.image && (
          <AppearOnScroll delay={200}>
            <div className="w-full aspect-[1.91/1] overflow-hidden rounded-[var(--radius)] bg-muted">
              <img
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
                    src={g.src}
                    alt=""
                    className="w-full h-full object-cover"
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
        <div className="w-full max-w-[68rem] text-left">
          <h2 className={sectionHeadingCls}>
            {registrationUrl ? "Register" : "Sign up"}
          </h2>
          {registrationUrl ? (
            <a
              href={registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-[1.6rem] font-medium h-[56px] leading-[56px] px-10 bg-foreground text-background rounded-full hover:opacity-90 transition-all"
            >
              {full ? "Sold out" : "Register"}
            </a>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "-10000px",
                  width: 1,
                  height: 1,
                  opacity: 0,
                }}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  className={inputCls}
                  placeholder="First name *"
                  value={form.first_name}
                  onChange={(e) =>
                    setForm({ ...form, first_name: e.target.value })
                  }
                  required
                />
                <input
                  className={inputCls}
                  placeholder="Last name *"
                  value={form.last_name}
                  onChange={(e) =>
                    setForm({ ...form, last_name: e.target.value })
                  }
                  required
                />
              </div>
              <input
                className={inputCls}
                type="email"
                placeholder="Email *"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
              <input
                className={inputCls}
                placeholder="social media (optional)"
                value={form.instagram}
                onChange={(e) =>
                  setForm({ ...form, instagram: e.target.value })
                }
              />
              <textarea
                className={`${inputCls} h-auto py-3`}
                rows={4}
                placeholder="Message (optional)"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />

              <label className="flex items-start gap-3 text-[1.4rem] text-muted-foreground">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-1 w-5 h-5"
                />
                <span>
                  I agree to the{" "}
                  <Link to="/privacy" className="underline">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>

              <button
                type="submit"
                disabled={submitting || full}
                className="w-full md:w-auto text-[1.6rem] font-medium h-[56px] px-10 bg-foreground text-background rounded-full hover:opacity-90 transition-all disabled:opacity-50"
              >
                {full
                  ? "Fully booked"
                  : submitting
                    ? "Sending…"
                    : "Reserve my spot"}
              </button>
            </form>
          )}
        </div>
      </Section>

      <Footer />
    </div>
  );
};

export default EventDetail;
