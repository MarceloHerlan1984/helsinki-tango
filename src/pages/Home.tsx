import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import heroPhoto from "@/assets/herophoto.jpeg";
import { supabase } from "@/integrations/supabase/client";
import { format } from "date-fns";
import video from "@/assets/hero1.mp4";
import Classes from "./Classes";
import Services from "./Services";
import FAQ from "./FAQ";
import UpcomingMilongas from "@/components/UpcomingMilongas";

const homeJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "DanceSchool",
    name: "Tango Club Helsinki",
    url: "https://www.tangoclubhelsinki.com",
    description:
      "Argentine tango school in Helsinki offering beginner and advanced tango classes, milongas, workshops, festivals and private lessons.",
    image: "https://www.tangoclubhelsinki.com/og-image.jpg",
    email: "tangoclubhelsinki@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kuortaneenkatu 13, 2nd Floor",
      postalCode: "00520",
      addressLocality: "Helsinki",
      addressCountry: "FI",
    },
    areaServed: "Helsinki",
    priceRange: "€€",
    sameAs: [
      "https://www.instagram.com/neotangohelsinki/",
      "https://www.facebook.com/TangoClubHki/",
      "https://www.youtube.com/@neotangohelsinki",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    name: "Tango Club Helsinki Dance Studio",
    url: "https://www.tangoclubhelsinki.com/rent",
    description:
      "Dance studio rental in Helsinki for rehearsals, tango classes, workshops, private training and events.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kuortaneenkatu 13, 2nd Floor",
      postalCode: "00520",
      addressLocality: "Helsinki",
      addressCountry: "FI",
    },
    areaServed: "Helsinki",
    priceRange: "€10–€20/hour",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Tango Club Helsinki",
    url: "https://www.tangoclubhelsinki.com",
  },
];

type EventRow = {
  id: string;
  title: string;
  date: string;
  location: string | null;
  image: string | null;
};

const Home = () => {
  const [events, setEvents] = useState<EventRow[]>([]);

  useEffect(() => {
    document.title = "TANGO CLUB HELSINKI";
    (async () => {
      const today = new Date().toISOString().slice(0, 10);
      const { data } = await supabase
        .from("events")
        .select("id,title,date,location,image")
        .gte("date", today)
        .order("date", { ascending: true })
        .limit(3);
      if (data) setEvents(data);
    })();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Argentine Tango Classes in Helsinki | Tango Club Helsinki"
        description="Learn Argentine Tango in Helsinki with Tango Club Helsinki. Weekly beginner and advanced classes, milongas, workshops, private lessons and special events."
        path="/"
        jsonLd={homeJsonLd}
      />
      <Header />

      {/* Hero */}
      <section className="relative w-full">
        <div className="px-6 md:px-[calc(18vw-10rem)]">
          <div className="max-w-[138rem] mx-auto pt-12 md:pt-20 pb-20 md:pb-32">
            <div className="grid lg:grid-cols-[1fr_0.9fr] gap-12 lg:gap-20 items-center">
              {/* Left */}
              <div>
                <AppearOnScroll delay={0}>
                  <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-8">
                    Argentine Tango · Helsinki · Finland
                  </p>
                </AppearOnScroll>

                <AppearOnScroll delay={100}>
                  <h1 className="text-[4.4rem] md:text-[7rem] lg:text-[8.5rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
                    Argentine Tango Classes in Helsinki
                  </h1>
                </AppearOnScroll>

                <AppearOnScroll delay={200}>
                  <p className="text-[1.8rem] md:text-[2rem] leading-[1.6] text-muted-foreground max-w-[58rem] mb-12">
                    Tango Club Helsinki is Argentine tango school offering weekly beginner and advanced classes,
                    milongas, workshops, private lessons and special events.
                  </p>
                </AppearOnScroll>

                <AppearOnScroll delay={300}>
                  <div className="flex flex-wrap gap-4">
                    <Link
                      to="/classes"
                      className="inline-flex items-center justify-center text-[1.6rem] font-medium px-10 h-[56px] rounded-full bg-foreground text-background hover:opacity-90 transition-opacity"
                    >
                      Classes
                    </Link>

                    <Link
                      to="/events"
                      className="inline-flex items-center justify-center text-[1.6rem] font-medium px-10 h-[56px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
                    >
                      Events
                    </Link>
                  </div>
                </AppearOnScroll>
              </div>

              {/* Right */}
              <AppearOnScroll delay={350}>
                <div className="relative overflow-hidden rounded-[32px] aspect-[4/5] lg:aspect-[3/4]">
                  <img src={heroPhoto} alt="Argentine Tango" className="w-full h-full object-cover" />
                </div>
              </AppearOnScroll>
            </div>
          </div>
        </div>
        <div className="overflow-hidden border-y border-border py-4 mt-12 mb-12">
          <div className="flex w-max animate-marquee gap-12 whitespace-nowrap text-[1.5rem] text-muted-foreground">
            <span>✓ Weekly Tango Classes</span>
            <span>✓ Beginners Welcome</span>
            <span>✓ Argentine Tango in Helsinki</span>
            <span>✓ Weekly Milongas</span>
            <span>✓ Private Lessons</span>
            <span>✓ International Community</span>
            <span>✓ Workshops</span>

            {/* Duplicado para el loop */}
            <span>✓ Weekly Tango Classes</span>
            <span>✓ Beginners Welcome</span>
            <span>✓ Argentine Tango in Helsinki</span>
            <span>✓ Weekly Milongas</span>
            <span>✓ Private Lessons</span>
            <span>✓ International Community</span>
            <span>✓ Workshops</span>
          </div>
        </div>

        <div className="px-6 md:px-[calc(18vw-10rem)]">
          <div className="max-w-[138rem] mx-auto">
            <AppearOnScroll delay={400}>
              <div className="relative w-full aspect-[9/16] md:aspect-[16/9] overflow-hidden rounded-[var(--radius)]">
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover object-[50%_25%]"
                >
                  <source src="/hero1.mp4" type="video/mp4" />
                </video>
              </div>
            </AppearOnScroll>
          </div>
        </div>
      </section>

      <Section className="pt-20 md:pt-28">
        <div className="w-full max-w-[100rem]">
          <AppearOnScroll delay={0}>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Argentine Tango · Helsinki · Finland
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[3.6rem] md:text-[5.6rem] font-semibold leading-[1.15] tracking-[-0.01em] mb-10">
              The Home of Argentine Tango in Helsinki
            </h2>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <div className="space-y-6 text-[1.8rem] leading-[1.8] text-muted-foreground">
              <p>
                Tango Club Helsinki is one of Finland's leading Argentine tango schools, offering weekly tango classes,
                traditional milongas, Neotango events, workshops with international teachers and private lessons in
                Helsinki.
              </p>

              <p>
                Whether you're taking your first steps or have years of experience, you'll find beginner courses,
                intermediate and advanced classes, social dance evenings and a welcoming international community dancing
                every week.
              </p>

              <p>
                Our studio is located in
                <strong> Kuortaneenkatu 13B, 2 Floor, Helsinki</strong>, where we organize regular classes, festivals
                and special events throughout the year.
              </p>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <AppearOnScroll className="w-full mt-4 ">
          <img
            src="/classes/g9.jpg"
            alt="Beginner Argentine Tango class in Helsinki"
            loading="eager"
            decoding="async"
            className="w-full rounded-[var(--radius)] object-cover"
            style={{ aspectRatio: "16/9" }}
          />
        </AppearOnScroll>
      </Section>

      {/* Upcoming events strip */}

      <UpcomingMilongas />

      <Footer />
    </div>
  );
};

export default Home;
