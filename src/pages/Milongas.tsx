import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import {
  sanityClient,
  sanityEnabled,
  urlFor,
  milongasQuery,
  type SanityMilonga,
} from "@/lib/sanity";
import { format } from "date-fns";

type MilongaCard = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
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
    description: m.shortDescription ?? null,
    date: m.date,
    time: m.startTime ?? null,
    location: [m.venueName, m.city].filter(Boolean).join(" · ") || null,
    image: m.coverImage
      ? urlFor(m.coverImage).width(1200).fit("max").auto("format").url()
      : null,
  };
}

const Milongas = () => {
  const [selectedMonth, setSelectedMonth] = useState<string>("all");
  const [items, setItems] = useState<MilongaCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      if (!sanityEnabled || !sanityClient) {
        setLoading(false);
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
        setItems(upcoming);
      } catch (err) {
        console.warn("Sanity milongas fetch failed:", err);
      }
      setLoading(false);
    })();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Milongas in Helsinki — Tango Club Helsinki"
        description="Upcoming milongas in Helsinki: dates, venues, DJs and show couples. Dance Argentine tango with our community."
        path="/milongas"
      />
      <Header />

      <Section className="pt-20 md:pt-28">
        <div className="w-full text-left mb-16">
          <AppearOnScroll delay={0}>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Milongas
            </p>
          </AppearOnScroll>
          <AppearOnScroll delay={100}>
            <h1 className="text-[3.6rem] md:text-[5.6rem] font-semibold leading-[1.15] tracking-[-0.01em] max-w-[90rem]">
              Nights of tango in Helsinki.
            </h1>
          </AppearOnScroll>
        </div>

        {loading ? (
          <p className="text-[1.6rem] text-muted-foreground w-full text-left">
            Loading…
          </p>
        ) : items.length === 0 ? (
          <p className="text-[1.8rem] text-muted-foreground w-full text-left">
            No upcoming milongas right now. Check back soon.
          </p>
        ) : (() => {
          // Build unique months chronologically from milongas
          const monthMap = new Map<string, Date>();
          [...items]
            .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
            .forEach((m) => {
              const d = new Date(m.date);
              const key = format(d, "MMMM yyyy");
              if (!monthMap.has(key)) {
                monthMap.set(key, new Date(d.getFullYear(), d.getMonth(), 1));
              }
            });
          const months = Array.from(monthMap.keys());

          const filteredItems =
            selectedMonth === "all"
              ? items
              : items.filter(
                  (m) => format(new Date(m.date), "MMMM yyyy") === selectedMonth,
                );

          // Group filtered milongas by month (chronological)
          const grouped = new Map<string, MilongaCard[]>();
          [...filteredItems]
            .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
            .forEach((m) => {
              const key = format(new Date(m.date), "MMMM yyyy");
              if (!grouped.has(key)) grouped.set(key, []);
              grouped.get(key)!.push(m);
            });

          const renderCard = (m: MilongaCard) => (
            <Link key={m.id} to={`/milongas/${m.slug}`} className="group">
              <div className="relative w-full aspect-[19/10] overflow-hidden rounded-[var(--radius)] bg-black mb-6">
                {m.image && (
                  <img
                    src={m.image}
                    alt={m.title}
                    className="object-cover w-full h-full object-top transition-transform duration-500 group-hover:scale-105"
                  />
                )}
              </div>
              <p className="text-[1.3rem] uppercase tracking-[0.2rem] text-muted-foreground mb-3">
                {format(new Date(m.date), "EEEE, MMMM d")}
                {m.time ? ` · ${m.time}` : ""}
              </p>
              <h2 className="text-[3rem] md:text-[3.6rem] font-semibold leading-[1.15] mb-3">
                {m.title}
              </h2>
              {m.location && (
                <p className="text-[1.6rem] text-muted-foreground">
                  {m.location}
                </p>
              )}
              {m.description && (
                <p className="text-[1.5rem] text-muted-foreground mt-3 line-clamp-3">
                  {m.description}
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
                    const label = m === "all" ? "All Milongas" : m;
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
                  {filteredItems.map(renderCard)}
                </div>
              )}
            </div>
          );
        })()}
      </Section>

      <Footer />
    </div>
  );
};

export default Milongas;
