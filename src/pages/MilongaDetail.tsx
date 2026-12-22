import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { format } from "date-fns";
import { fromHelsinki, toHelsinki } from "@/lib/helsinkiTime";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import RichText from "@/components/RichText";
import SEO from "@/components/SEO";
import {
  sanityClient,
  sanityEnabled,
  urlFor,
  milongaBySlugQuery,
  type SanityMilonga,
} from "@/lib/sanity";
import EventActions from "@/components/EventActions";
import { siteUrl } from "@/lib/calendarLinks";

const sectionHeadingCls =
  "text-[1.4rem] uppercase tracking-[0.2rem] text-muted-foreground mb-6 pb-4 border-b border-border";

const MilongaDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [milonga, setMilonga] = useState<SanityMilonga | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    (async () => {
      if (!sanityEnabled || !sanityClient) {
        setLoading(false);
        return;
      }
      try {
        const data = await sanityClient.fetch<SanityMilonga | null>(
          milongaBySlugQuery,
          { slug },
        );
        setMilonga(data);
      } catch (err) {
        console.warn("Sanity milonga fetch failed:", err);
      }
      setLoading(false);
    })();
  }, [slug]);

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

  if (!milonga) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <Section className="pt-20">
          <div className="w-full text-left">
            <h1 className="text-[3.6rem] font-semibold mb-6">
              Milonga not found
            </h1>
            <Link to="/milongas" className="text-[1.6rem] underline">
              ← Back to milongas
            </Link>
          </div>
        </Section>
        <Footer />
      </div>
    );
  }

  const cover = milonga.coverImage
    ? urlFor(milonga.coverImage).width(1600).fit("max").auto("format").url()
    : null;

  const gallery = (milonga.gallery ?? [])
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
    .filter(Boolean) as { src: string; key: string }[];

  const fullAddress = [milonga.streetAddress, milonga.city]
    .filter(Boolean)
    .join(", ");
  const timeRange = [milonga.startTime, milonga.endTime]
    .filter(Boolean)
    .join(" – ");

  const [sh, sm] = (milonga.startTime ?? "20:00").split(":");
  const start = fromHelsinki(milonga.date, Number(sh) || 20, Number(sm) || 0);
  let end: Date | undefined;
  if (milonga.endTime) {
    const [eh, em] = milonga.endTime.split(":");
    end = fromHelsinki(milonga.date, Number(eh) || 0, Number(em) || 0);
    if (end <= start) end.setDate(end.getDate() + 1);
  }
  const calendarEvent = {
    title: milonga.title,
    description: milonga.shortDescription ?? undefined,
    location:
      [milonga.venueName, fullAddress].filter(Boolean).join(" · ") || undefined,
    start,
    end,
    defaultDurationMinutes: 240,
    url: siteUrl(`/milongas/${milonga.slug?.current ?? slug}`),
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={`${milonga.title} — Milonga in Helsinki`}
        description={
          milonga.shortDescription ??
          `Milonga on ${format(toHelsinki(milonga.date), "MMMM d, yyyy")}${milonga.venueName ? ` at ${milonga.venueName}` : ""}.`
        }
        path={`/milongas/${milonga.slug?.current ?? ""}`}
        image={cover ?? undefined}
      />
      <Header />

      {/* Hero */}
      <Section className="pt-20 md:pt-28">
        <div className="w-full text-left mb-12">
          <AppearOnScroll>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              {format(toHelsinki(milonga.date), "EEEE, MMMM d")}
              {timeRange ? ` · ${timeRange}` : ""}
              {milonga.venueName ? ` · ${milonga.venueName}` : ""}
            </p>
          </AppearOnScroll>
          <AppearOnScroll delay={100}>
            <h1 className="text-[4.2rem] md:text-[7rem] font-semibold leading-[1.05] tracking-[-0.02em] uppercase">
              {milonga.title}
            </h1>
          </AppearOnScroll>
          {milonga.shortDescription && (
            <AppearOnScroll delay={150}>
              <p className="mt-6 text-[1.8rem] md:text-[2rem] text-muted-foreground max-w-[80rem] leading-[1.6]">
                {milonga.shortDescription}
              </p>
            </AppearOnScroll>
          )}

          <AppearOnScroll delay={200}>
            <div className="mt-8">
              <EventActions
                event={calendarEvent}
                registrationUrl={milonga.registrationUrl}
              />
              {milonga.facebookUrl && (
                <a
                  href={milonga.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 text-[1.4rem] underline text-muted-foreground hover:text-foreground"
                >
                  View Facebook Event
                </a>
              )}
            </div>
          </AppearOnScroll>
        </div>

        {cover && (
          <AppearOnScroll delay={200}>
            <div className="w-full aspect-[16/9] overflow-hidden rounded-[var(--radius)] bg-muted">
              <img
                src={cover}
                alt={milonga.title}
                className="w-full h-full object-cover"
              />
            </div>
          </AppearOnScroll>
        )}
      </Section>

      {/* About + Info */}
      <Section>
        <div className="grid w-full gap-16 lg:grid-cols-[1.4fr_1fr] text-left">
          <div>
            <h2 className={sectionHeadingCls}>About the milonga</h2>
            {milonga.description && milonga.description.length > 0 ? (
              <RichText value={milonga.description} />
            ) : (
              <div className="text-[1.8rem] leading-[1.8] text-foreground/90">
                {milonga.shortDescription || "More details coming soon."}
              </div>
            )}
          </div>

          <aside>
            <h2 className={sectionHeadingCls}>Info</h2>
            <dl className="space-y-5 text-[1.6rem]">
              <div>
                <dt className="text-muted-foreground text-[1.3rem] uppercase tracking-[0.15rem] mb-1">
                  Date
                </dt>
                <dd>{format(toHelsinki(milonga.date), "EEEE, MMMM d, yyyy")}</dd>
              </div>
              {timeRange && (
                <div>
                  <dt className="text-muted-foreground text-[1.3rem] uppercase tracking-[0.15rem] mb-1">
                    Time
                  </dt>
                  <dd>{timeRange}</dd>
                </div>
              )}
              {milonga.venueName && (
                <div>
                  <dt className="text-muted-foreground text-[1.3rem] uppercase tracking-[0.15rem] mb-1">
                    Venue
                  </dt>
                  <dd>{milonga.venueName}</dd>
                </div>
              )}
              {fullAddress && (
                <div>
                  <dt className="text-muted-foreground text-[1.3rem] uppercase tracking-[0.15rem] mb-1">
                    Address
                  </dt>
                  <dd>{fullAddress}</dd>
                </div>
              )}
              {milonga.djName && (
                <div>
                  <dt className="text-muted-foreground text-[1.3rem] uppercase tracking-[0.15rem] mb-1">
                    DJ
                  </dt>
                  <dd>{milonga.djName}</dd>
                </div>
              )}
              {milonga.showCouple && (
                <div>
                  <dt className="text-muted-foreground text-[1.3rem] uppercase tracking-[0.15rem] mb-1">
                    Show
                  </dt>
                  <dd>{milonga.showCouple}</dd>
                </div>
              )}
            </dl>
          </aside>
        </div>
      </Section>

      {/* Gallery */}
      {gallery.length > 0 && (
        <Section>
          <div className="w-full text-left">
            <h2 className={sectionHeadingCls}>Gallery</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gallery.map((g) => (
                <div
                  key={g.key}
                  className="aspect-[4/3] overflow-hidden rounded-[var(--radius)] bg-muted"
                >
                  <img
                    loading="lazy"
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

      {/* Save or share, for readers who reached the end of the page */}
      <Section>
        <div className="w-full max-w-[68rem] rounded-[var(--radius)] border border-border p-8 text-left">
          <h2 className="text-[2.4rem] font-semibold mb-6">{milonga.title}</h2>
          <EventActions
            event={calendarEvent}
            registrationUrl={milonga.registrationUrl}
          />
        </div>
      </Section>

      <Footer />
    </div>
  );
};

export default MilongaDetail;
