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
import { toHelsinki } from "@/lib/helsinkiTime";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/data/milongas";
import PhotoGallery from "@/components/PhotGallery";
import MilongaVideos from "@/components/MilongaVideos";
import InviteFriend from "@/components/InviteFriend";
import MilongaCardActions from "@/components/MilongaCardActions";

type MilongaCard = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  date: string;
  time: string | null;
  endTime: string | null;
  address: string | null;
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
    endTime: m.endTime ?? null,
    address:
      [m.venueName, m.streetAddress, m.city].filter(Boolean).join(", ") ||
      null,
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
        title="Milongas in Helsinki – Argentine Tango Social Nights"
        description="Upcoming milongas in Helsinki: traditional Argentine tango nights with guest DJs at Tango Club Helsinki, Kuortaneenkatu 13B. See dates and entry prices."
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
            <>
              <h1 className="text-[3.6rem] md:text-[5.6rem] font-semibold leading-[1.15] tracking-[-0.01em] max-w-[90rem]">
                Traditional Milongas in Helsinki
              </h1>
              <p className="mt-8 max-w-4xl text-[1.8rem] leading-[1.8] text-muted-foreground">
                Discover traditional Argentine tango milongas in Helsinki. Dance
                with local and international tango enthusiasts, enjoy carefully
                selected music by experienced DJs and experience the welcoming
                atmosphere of Tango Club Helsinki.
              </p>
            </>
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
        ) : (
          (() => {
            // Build unique months chronologically from milongas
            const monthMap = new Map<string, Date>();
            [...items]
              .sort(
                (a, b) =>
                  new Date(a.date).getTime() - new Date(b.date).getTime(),
              )
              .forEach((m) => {
                const d = toHelsinki(m.date);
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
                    (m) =>
                      format(toHelsinki(m.date), "MMMM yyyy") === selectedMonth,
                  );

            // Group filtered milongas by month (chronological)
            const grouped = new Map<string, MilongaCard[]>();
            [...filteredItems]
              .sort(
                (a, b) =>
                  new Date(a.date).getTime() - new Date(b.date).getTime(),
              )
              .forEach((m) => {
                const key = format(toHelsinki(m.date), "MMMM yyyy");
                if (!grouped.has(key)) grouped.set(key, []);
                grouped.get(key)!.push(m);
              });

            const renderCard = (m: MilongaCard) => (
              <div key={m.id}>
              <Link to={`/milongas/${m.slug}`} className="group">
                <div className="relative w-full aspect-[19/10] overflow-hidden rounded-[var(--radius)] bg-black mb-6">
                  {m.image && (
                    <img
                      src={m.image}
                      alt={`${m.title} - Traditional Argentine tango milonga in Helsinki`}
                      className="object-cover w-full h-full object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <p className="text-[1.3rem] uppercase tracking-[0.2rem] text-muted-foreground mb-3">
                  {format(toHelsinki(m.date), "EEEE, MMMM d")}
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
                <MilongaCardActions
                  slug={m.slug}
                  title={m.title}
                  date={m.date}
                  startTime={m.time}
                  endTime={m.endTime}
                  location={m.address}
                  className="mt-5"
                />
              </div>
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
          })()
        )}
      </Section>

      <Section className="py-16">
        <div className="">
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Why Dance at Tango Club Helsinki?
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Tango Club Helsinki offers one of the most welcoming environments
            for Argentine tango in Finland. Our traditional milongas bring
            together local dancers, international visitors and experienced tango
            enthusiasts in a friendly atmosphere where everyone can enjoy social
            dancing.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Every milonga is carefully organized with quality music, comfortable
            dancing conditions and respect for the traditions of Argentine
            tango. Throughout the year we also welcome guest DJs, teachers and
            performers, creating memorable evenings for dancers of all levels.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Located in Helsinki, Tango Club Helsinki has become an international
            meeting place where dancers from Finland and abroad share their
            passion for tango, make new friends and enjoy unforgettable evenings
            on the dance floor.
          </p>
        </div>
      </Section>
      <Section className="py-16">
        <div className="">
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Milonga Traditional Elegante
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Argentine tango is not only about dancing—it's also about respect,
            connection and sharing the dance floor with others. Traditional
            milongas follow a set of social codes that help create a comfortable
            and enjoyable experience for everyone.
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Dance in the Line of Dance
              </h3>
              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Couples move counterclockwise around the dance floor,
                maintaining a steady flow and respecting the space of the
                dancers around them.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Respect Other Couples
              </h3>
              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Social tango is based on cooperation. Large movements and
                figures that disturb nearby dancers should be avoided on a
                crowded floor.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Dance One Tanda Together
              </h3>
              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Traditionally, partners dance an entire tanda of three or four
                songs together before changing partners during the cortina.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">The Cabeceo</h3>
              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                In many traditional milongas, dancers invite each other using
                eye contact and a subtle nod, known as the <em>cabeceo</em>.
                While not mandatory everywhere, it remains one of the most
                respected traditions in Argentine tango.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Enjoy the Music
              </h3>
              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Tango is about musical interpretation rather than memorized
                steps. Listening to the orchestra and connecting with your
                partner are more important than performing complicated figures.
              </p>
            </div>
          </div>
        </div>
      </Section>
      <Section className="py-16">
        <div className="">
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Neolongas – A Modern Tango Experience
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Alongside our traditional milongas, Tango Club Helsinki proudly
            hosts Neolongas—modern social tango events that combine the essence
            of Argentine tango with contemporary music and creative
            improvisation. Dancers explore new musical landscapes while
            maintaining the connection, embrace and communication that define
            social tango.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            A Neolonga is an open-minded social dance where you'll hear
            electronic tango, alternative music, world music and carefully
            selected modern tracks alongside contemporary tango orchestras. It
            offers a relaxed atmosphere that encourages creativity, musical
            exploration and personal expression.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Whether you're already passionate about neotango or simply curious
            to discover a different side of Argentine tango, our Neolongas
            welcome dancers of all levels in a friendly international community.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Tango Club Helsinki organizes regular Neolongas featuring
            international DJs, themed evenings and a unique atmosphere that has
            become one of the highlights of Finland's modern tango scene.
          </p>
        </div>
      </Section>

      <Section>
        <>
          <PhotoGallery
            title="Gallery from Our Milongas"
            description="Experience the atmosphere of our traditional Argentine tango evenings in Helsinki."
            images={[
              {
                src: "/classes/g4.jpg",
                alt: "Traditional Argentine tango dancers in Helsinki",
              },
              {
                src: "/classes/g7.jpg",
                alt: "neotango dancing at Tango Club Helsinki",
              },
              {
                src: "/classes/g14.jpg",
                alt: "Traditional Argentine tango dancers in Helsinki",
              },
              {
                src: "/classes/g9.jpg",
                alt: "neotango dancing at Tango Club Helsinki",
              },
              {
                src: "/milongas/milonga1.jpg",
                alt: "Traditional Argentine tango dancers in Helsinki",
              },
              {
                src: "/milongas/milonga2.jpg",
                alt: "neotango dancing at Tango Club Helsinki",
              },
              {
                src: "/milongas/milonga3.jpg",
                alt: "Traditional Argentine tango dancers in Helsinki",
              },
              {
                src: "/milongas/milonga5.jpg",
                alt: "neotango dancing at Tango Club Helsinki",
              },
              {
                src: "/milongas/milonga11.jpg",
                alt: "neotango dancing at Tango Club Helsinki",
              },
            ]}
          />

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-6 w-full">
            <Link
              to="/gallery"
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
        hover:text-background
        transition-colors
      "
            >
              All Photos
            </Link>

            <InviteFriend />
          </div>

          <MilongaVideos
            title="Videos from Our Milongas"
            description="See the dance floor come alive at our traditional milongas and neolongas in Helsinki."
            videos={[
              {
                youtubeId: "fJWvg5fbCQQ",
                title: "Traditional milonga at Tango Club Helsinki, January",
              },
              {
                youtubeId: "q98iyNblXXk",
                title: "Traditional milonga at Tango Club Helsinki, March",
              },
              {
                youtubeId: "O4SKfM8dC6M",
                title: "Neolonga at Tango Club Helsinki",
              },
              {
                youtubeId: "lEGUTYk7Zmk",
                title: "Neotango social dancing in Helsinki",
              },
            ]}
          />
        </>
      </Section>

      <Section className="py-16">
        <div className="">
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            The Music of a Traditional Milonga
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Music is at the heart of every traditional milonga. Throughout the
            evening, dancers enjoy carefully selected tandas featuring the great
            orchestras of the Golden Age of Argentine tango, including Carlos Di
            Sarli, Juan D'Arienzo, Aníbal Troilo, Osvaldo Pugliese and many
            other legendary musicians who shaped tango history.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            A traditional tango evening usually alternates between tango, vals
            and milonga, allowing dancers to experience different rhythms and
            musical expressions. Between tandas, a short cortina signals the end
            of the set and gives dancers the opportunity to thank their partner
            before inviting someone new for the next tanda.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            At Tango Club Helsinki, our DJs carefully curate every playlist to
            create a balanced and enjoyable evening where musicality, connection
            and social dancing come together in an authentic Argentine tango
            experience.
          </p>
        </div>
      </Section>

      <Section className="py-16">
        <div className="">
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Who Can Join Our Dance Social Events?
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Everyone is welcome. Our milongas bring together complete beginners,
            experienced social dancers, professional teachers and international
            visitors who share a passion for Argentine tango. Whether you live
            in Helsinki or are visiting Finland, you'll find a warm and
            inclusive tango community waiting for you.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            If you're attending your first milonga, don't worry about knowing
            every tradition. Our community is friendly and supportive, making it
            easy to relax, observe and enjoy your first social tango experience.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Many of our dancers also participate in our weekly Argentine tango
            classes and private lessons, making Tango Club Helsinki a place
            where you can continue developing your dancing while becoming part
            of a vibrant international community.
          </p>
        </div>
      </Section>
      <Section>
        <div className="text-center w-full max-w-[80rem] mx-auto">
          <h2 className="text-[4rem] md:text-[5.6rem] font-semibold tracking-[-0.01em] leading-[1.1] mb-10">
            Frequently Asked Questions About Milongas
          </h2>
          <p className="text-[1.8rem] text-muted-foreground leading-[1.9] max-w-[70rem] mx-auto">
            Everything you need to know before attending a traditional Argentine
            tango milonga in Helsinki, including what to expect, what to wear,
            tango etiquette, and how to enjoy your first social dance at Tango
            Club Helsinki.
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

      <Footer />
    </div>
  );
};

export default Milongas;
