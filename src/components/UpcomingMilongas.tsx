import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import MilongaCardActions from "@/components/MilongaCardActions";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
// Sólo el tipo: los import de tipo se borran al compilar, así que esta línea
// no arrastra el cliente de Sanity al bundle inicial. Los valores se cargan
// dinámicamente dentro del efecto.
import type { SanityMilonga } from "@/lib/sanity";

type UrlFor = typeof import("@/lib/sanity").urlFor;

type MilongaCard = {
  id: string;
  slug: string;
  title: string;
  date: string;
  time: string | null;
  endTime: string | null;
  address: string | null;
  location: string | null;
  image: string | null;
};

function fromSanity(m: SanityMilonga, urlFor: UrlFor): MilongaCard | null {
  const slug = m.slug?.current;
  if (!slug) return null;
  return {
    id: m._id,
    slug,
    title: m.title,
    date: m.date,
    time: m.startTime ?? null,
    endTime: m.endTime ?? null,
    address:
      [m.venueName, m.streetAddress, m.city].filter(Boolean).join(", ") ||
      null,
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
      /*
        @sanity/client arrastra rxjs y ronda los 190 kB. Esta sección no muestra
        nada hasta que la consulta responde —más abajo devuelve null si no hay
        milongas—, así que no tiene sentido que su código viaje en la carga
        inicial de la portada.
      */
      const { sanityClient, sanityEnabled, urlFor, milongasQuery } =
        await import("@/lib/sanity");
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
          .map((m) => fromSanity(m, urlFor))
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
    <Section className="pt-20 md:pt-22">
      <h2
        className="text-[hsl(var(--editorial-text))] w-full mb-12 pb-4 border-b border-border text-left"
        style={{
          letterSpacing: "0.2rem",
          textTransform: "uppercase",
          fontSize: "1.4rem",
          fontWeight: 600,
        }}
      >
        Tango Events & Milongas in Helsinki
      </h2>

      <AppearOnScroll className="mb-14">
        <div>
          <h3>
            Tango Club Helsinki brings unique Argentine tango experiences to
            Helsinki with international DJs, world-class tango performances and
            special events throughout the year. Our tango events in Helsinki
            welcome dancers from Finland and around the world, creating
            unforgettable evenings of music, connection and authentic tango
            culture.
          </h3>
        </div>
      </AppearOnScroll>

      <div className="grid w-full gap-12 md:grid-cols-2 lg:grid-cols-3 text-left">
        {items.map((m) => (
          <div key={m.id} className="group flex h-full flex-col">
            <Link to={`/milongas/${m.slug}`} className="flex flex-1 flex-col">
              <div className="relative w-full overflow-hidden rounded-[var(--radius)] mb-5">
                {m.image && (
                  <img loading="lazy"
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

              <h3 className="text-[2.4rem] md:text-[2.8rem] font-semibold leading-tight mb-4">
                {m.title}
              </h3>
            </Link>
            <MilongaCardActions
              slug={m.slug}
              title={m.title}
              date={m.date}
              startTime={m.time}
              endTime={m.endTime}
              location={m.address}
              className="mb-6"
            />
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-6 w-full">
        <Link
          to="/milongas"
          className="
         inline-flex items-center justify-center
         w-full sm:w-auto
         text-[1.6rem]
         font-medium
         px-8 md:px-12
         h-[56px]
         rounded-full
         border border-foreground
         text-foreground
         hover:bg-foreground
         hover:text-background`
         transition-colors
       "
        >
          All Milongas
        </Link>

      </div>
    </Section>
  );
}
