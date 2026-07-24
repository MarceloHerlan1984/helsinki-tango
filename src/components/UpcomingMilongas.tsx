import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import Section from "@/components/Section";
import {
  sanityClient,
  sanityEnabled,
  urlFor,
  milongasQuery,
  type SanityMilonga,
} from "@/lib/sanity";

type MilongaCard = {
  id: string;
  slug: string;
  title: string;
  date: string;
  time: string | null;
  location: string | null;
  image: string | null;
};

function fromSanity(m: SanityMilonga): MilongaCard | null {
  const slug = m.slug?.current;
  if (!slug) return null;
  return {
    id: m._id,
    slug,
    title: m.title,
    date: m.date,
    time: m.startTime ?? null,
    location: [m.venueName, m.city].filter(Boolean).join(" · ") || null,
    image: m.coverImage
      ? urlFor(m.coverImage).width(1600).fit("max").auto("format").url()
      : null,
  };
}

export default function UpcomingMilongas() {
  const [items, setItems] = useState<MilongaCard[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      if (!sanityEnabled || !sanityClient) {
        setReady(true);
        return;
      }
      try {
        const data = await sanityClient.fetch<SanityMilonga[]>(milongasQuery);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const upcoming = (data ?? [])
          .filter((m) => new Date(m.date) >= today)
          .map(fromSanity)
          .filter(Boolean) as MilongaCard[];
        setItems(upcoming.slice(0, 3));
      } catch (err) {
        console.warn("Sanity milongas fetch failed:", err);
      }
      setReady(true);
    })();
  }, []);

  if (!ready || items.length === 0) return null;

  return (
    <Section className="pt-20 md:pt-32">
      <h2
        className="text-[hsl(var(--editorial-text))] w-full mb-12 pb-4 border-b border-border text-left"
        style={{
          letterSpacing: "0.2rem",
          textTransform: "uppercase",
          fontSize: "1.4rem",
          fontWeight: 600,
        }}
      >
        Upcoming Milongas
      </h2>

      <div className="grid w-full gap-12 md:grid-cols-2 lg:grid-cols-3 text-left">
        {items.map((m) => (
          <div key={m.id} className="group flex h-full flex-col">
            <Link to={`/milongas/${m.slug}`} className="flex flex-1 flex-col">
              <div className="relative w-full overflow-hidden rounded-[var(--radius)] mb-5">
                {m.image && (
                  <img
                    src={m.image}
                    alt={m.title}
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      objectFit: "contain",
                    }}
                  />
                )}
              </div>

              <p className="text-[1.3rem] uppercase tracking-[0.2rem] text-muted-foreground mb-2">
                {format(new Date(m.date), "EEE, MMM d")}
                {m.time ? ` · ${m.time}` : ""}
                {m.location ? ` · ${m.location}` : ""}
              </p>

              <h3 className="text-[2.4rem] md:text-[2.8rem] font-semibold leading-tight mb-6">
                {m.title}
              </h3>

              <span className="mt-auto inline-flex self-center  items-center text-[1.4rem] font-medium px-6 h-[44px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors">
                View Details
              </span>
            </Link>
          </div>
        ))}
      </div>

      <div className="flex justify-center md:justify-center mt-16 w-full">
        <Link
          to="/milongas"
          className="inline-flex items-center text-[1.6rem] font-medium px-28 h-[56px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
        >
          View All Milongas
        </Link>
      </div>
    </Section>
  );
}
