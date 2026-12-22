import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BeginnerCoursePromo from "@/components/BeginnerCoursePromo";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import LazyVideo from "@/components/LazyVideo";
import image from "/og-image.jpg";

import UpcomingMilongas from "@/components/UpcomingMilongas";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Img from "@/components/Img";
import { rentalHourlyRates } from "@/data/rentStudio";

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
      streetAddress: "Kuortaneenkatu 13B, 2nd Floor",
      postalCode: "00520",
      addressLocality: "Helsinki",
      addressCountry: "FI",
    },
    areaServed: {
      "@type": "City",
      name: "Helsinki",
    },
    priceRange: "€€",
    sameAs: [
      "https://www.instagram.com/neotangohelsinki/",
      "https://www.facebook.com/TangoClubHki/",
      "https://www.youtube.com/@neotangohelsinki",
      "https://www.tiktok.com/@tangoneohelsinki",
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
      streetAddress: "Kuortaneenkatu 13B, 2nd Floor",
      postalCode: "00520",
      addressLocality: "Helsinki",
      addressCountry: "FI",
    },
    areaServed: "Helsinki",
    priceRange: `€${rentalHourlyRates.individual}–€${rentalHourlyRates.group} / hour on weekdays; custom pricing for weekends & events`,
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Tango Club Helsinki",
    url: "https://www.tangoclubhelsinki.com",
  },
];

const sectionTitle =
  "text-[hsl(var(--editorial-text))] w-full mb-12 pb-4 border-b border-border text-left uppercase font-semibold";

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Tango Helsinki | Argentine Tango Classes, Milongas & Events"
        description="Learn Argentine tango in Helsinki. Weekly classes, milongas, workshops and a beginners course starting in January. Try a class for €15."
        path="/"
        jsonLd={homeJsonLd}
        image={image}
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
                    Tango Lessons · Milongas · Tango Shows
                  </p>
                </AppearOnScroll>

                <AppearOnScroll delay={100}>
                  <h1 className="text-[4.4rem] md:text-[7rem] lg:text-[8.5rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
                    Argentine Tango in Helsinki
                  </h1>
                </AppearOnScroll>

                <AppearOnScroll delay={200}>
                  <p className="text-[1.8rem] md:text-[2rem] leading-[1.6] text-muted-foreground max-w-[58rem] mb-10">
                    Tango Club Helsinki is the home of Argentine tango in
                    Helsinki, offering weekly tango classes, milongas,
                    workshops, private lessons and special events for beginner,
                    intermediate and advanced dancers
                  </p>
                </AppearOnScroll>

                <BeginnerCoursePromo locale="en" />

                <AppearOnScroll delay={300}>
                  <div className="flex flex-wrap gap-4">
                    <Link
                      to="/classes"
                      className="inline-flex items-center justify-center text-[1.6rem] font-medium px-10 h-[56px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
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
              {/*
                Esta foto es el elemento LCP de la portada y por eso NO va
                envuelta en <AppearOnScroll>: ese componente la arranca en
                opacity 0 y la revela recién cuando React montó y el observador
                disparó, más 350 ms de espera y 400 ms de transición. En móvil
                eso empujaba el LCP casi un segundo, sin que nadie llegue a ver
                la animación: para cuando ocurre, el visitante ya está mirando
                el hueco vacío.
              */}
              <div className="relative overflow-hidden rounded-[32px] aspect-[4/5] lg:aspect-[3/4]">
                <Img
                  src="/herophoto.jpeg"
                  alt="Argentine Tango"
                  width={1091}
                  height={1862}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover"
                  sizes="100vw"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="overflow-hidden border-y border-border py-4 mt-12 mb-12">
          <div className="flex w-max animate-marquee gap-12 whitespace-nowrap text-[1.5rem] text-muted-foreground">
            <span>✓ Regular Tango Classes</span>
            <span>✓ Beginners Welcome</span>
            <span>✓ Argentine Tango in Helsinki</span>
            <span>✓ Tango Schedule</span>
            <span>✓ Private Lessons</span>
            <span>✓ Group Lessons</span>
            <span>✓ Workshops</span>
            <span>✓ Try out Classes</span>
            <span>✓ Neotango</span>
            <span>✓ Tango Barre</span>
            <span>✓ Tango Queens</span>
          </div>
        </div>

        {/*
          El video no se muestra en celular a propósito: son 7 MB para un loop
          decorativo, contra 519 kB que pesa toda la página. Además iOS bloquea
          el autoplay en Modo de Bajo Consumo aunque el video vaya muted y
          playsInline, así que en el peor caso se pagaban los datos para ver un
          fotograma quieto.

          `hidden` no es sólo cosmético: un elemento con display:none nunca
          intersecta, así que el IntersectionObserver de LazyVideo no dispara y
          el <source> no se monta. En móvil no se baja ni el mp4 ni el poster.
        */}
        <div className="hidden md:block px-6 md:px-[calc(18vw-10rem)]">
          <div className="max-w-[138rem] mx-auto">
            <AppearOnScroll delay={400}>
              <div className="relative w-full md:aspect-[16/9] overflow-hidden rounded-[var(--radius)] bg-muted">
                <LazyVideo
                  src="/hero1.mp4"
                  poster="/hero1-poster.jpg"
                  loadOn="hover"
                  className="absolute inset-0 w-full h-full object-cover object-[50%_25%]"
                />

              </div>
            </AppearOnScroll>
          </div>
        </div>
      </section>

      <Section className="pt-10 md:pt-18">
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
                Whether you're taking your first steps or have years of
                experience, you'll find beginner courses, intermediate and
                advanced classes, social dance evenings and a welcoming
                international community dancing every week.
              </p>

              <p>
                Our studio is located in
                <strong> Kuortaneenkatu 13B, 2 Floor, Helsinki</strong>, where
                we organize regular tango argentino lessons, festivals and
                special events throughout the year.
              </p>

              <p>No dance experience? Try Argentine Tango!</p>
            </div>
          </AppearOnScroll>
        </div>
      </Section>

      <Section>
        <AppearOnScroll className="w-full mt-4 ">
          <Img
            src="/classes/g9.jpg"
            alt="Beginner Argentine Tango class in Helsinki"
            loading="eager"
            decoding="async"
            className="w-full rounded-[var(--radius)] object-cover"
            style={{ aspectRatio: "16/9" }}
            sizes="100vw"
          />
        </AppearOnScroll>
      </Section>
      {/* mb: own space below, so the button never touches the next heading
          when the upcoming-milongas strip is empty or still loading. */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-6 mb-12 md:mb-20 lg:mb-32 w-full">
        <Link
          to="/classes"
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
          Book Your First Tango Class
        </Link>
      </div>
      {/* Upcoming events strip */}
      <UpcomingMilongas />

      {/* classes*/}
      <Section>
        <h2
          className={sectionTitle}
          style={{ letterSpacing: "0.2rem", fontSize: "1.4rem" }}
        >
          Weekly Argentine Tango Classes in Helsinki
        </h2>
        <p>
          We offer beginner, intermediate and advanced Argentine tango classes
          throughout the week, along with Milonga, Vals and Neotango lessons.
          Whether you're taking your first steps or looking to improve your
          technique, musicality and connection, our experienced teachers offer a
          structured learning path for every level. You'll also have regular
          opportunities to practice your dancing at milongas, workshops and
          special events with our welcoming international community.
        </p>

        <AppearOnScroll className="w-full mt-16 ">
          <Img
            src="/classes/g18.jpg"
            alt="Beginner Argentine Tango class in Helsinki"
            loading="eager"
            decoding="async"
            className="w-full rounded-[var(--radius)] object-cover"
            style={{ aspectRatio: "16/9" }}
            sizes="100vw"
          />
        </AppearOnScroll>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border p-6">
            <h4 className="text-xl font-semibold">Tango Fundamentals</h4>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Learn the foundations of Argentine tango, including posture,
              walking technique, embrace and the basic principles of movement.
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <h4 className="text-xl font-semibold">Connection & Embrace</h4>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Develop comfortable partner connection, communication and
              awareness to create a more natural and enjoyable dance.
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <h4 className="text-xl font-semibold">Musicality & Rhythm</h4>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Understand Argentine tango music, rhythm and phrasing to express
              yourself and dance with greater confidence.
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <h4 className="text-xl font-semibold">Steps & Improvisation</h4>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Learn how to combine movements, navigate the dance floor and
              create your own tango instead of memorizing routines.
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <h4 className="text-xl font-semibold">Technique & Style</h4>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Improve balance, body control and movement quality while
              developing your personal tango style.
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <h4 className="text-xl font-semibold">Social Dancing & Milongas</h4>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Prepare to enjoy real tango experiences at milongas and social
              dance events in Helsinki's tango community.
            </p>
          </div>
        </div>
      </Section>

      <Section className="mt-10">
        <AppearOnScroll>
          <div>
            <h2
              className="text-[hsl(var(--editorial-text))] w-full mb-12 pb-4 border-b border-border text-left"
              style={{
                letterSpacing: "0.2rem",
                textTransform: "uppercase",
                fontSize: "1.4rem",
                fontWeight: 600,
              }}
            >
              Why Choose Tango Club Helsinki?
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <div className="rounded-xl border p-6">
                <h3 className="text-xl font-semibold">
                  Argentine Tango School in Helsinki
                </h3>
                <p className="mt-3 text-muted-foreground">
                  Tango Club Helsinki is a place to learn and enjoy Argentine
                  tango in Helsinki. We offer regular tango classes, workshops
                  and social dance events for beginners and experienced dancers.
                </p>
              </div>

              <div className="rounded-xl border p-6">
                <h3 className="text-xl font-semibold">
                  A Welcoming Tango Community
                </h3>
                <p className="mt-3 text-muted-foreground">
                  Join a friendly international tango community in Helsinki
                  where local and international dancers meet, practice and share
                  their passion for Argentine tango.
                </p>
              </div>

              <div className="rounded-xl border p-6">
                <h3 className="text-xl font-semibold">
                  Classes, Milongas & Tango Events
                </h3>
                <p className="mt-3 text-muted-foreground">
                  Improve your technique, musicality and connection through
                  tango lessons, practice sessions and regular milongas in
                  Helsinki.
                </p>
              </div>
            </div>
          </div>
        </AppearOnScroll>
      </Section>

      <Section>
        <h2
          className={sectionTitle}
          style={{ letterSpacing: "0.2rem", fontSize: "1.4rem" }}
        >
          Start Argentine Tango Today
        </h2>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="mb-8">
              Anyone can learn Argentine Tango in Helsinki.
            </h3>

            <p className="mb-6">
              You don't need any previous dance experience to get started. Our
              beginner-friendly tango classes are designed to help you learn
              step by step with experienced Argentine tango teachers in a
              relaxed and welcoming atmosphere.
            </p>

            <p className="mb-6">
              Argentine Tango improves balance, musicality, posture and
              connection with your partner while helping you meet new people and
              become part of Helsinki's international tango community.
            </p>

            <ul className="space-y-4 mt-10">
              <li>✓ No partner required</li>
              <li>✓ Perfect for complete beginners</li>
              <li>✓ Friendly international community</li>
              <li>✓ Weekly tango classes all year round</li>
            </ul>

            <div className="mt-10 flex gap-4 flex-wrap">
              <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-6 w-full">
                <Link
                  to="/classes"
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
                  Join a Class
                </Link>
              </div>
            </div>
          </div>

          <AppearOnScroll>
            <Img
              loading="lazy"
              src="/classes/g1.jpg"
              alt="Beginner Argentine Tango class in Helsinki"
              className="rounded-[32px] object-cover w-full"
              sizes="100vw"
            />
          </AppearOnScroll>
        </div>
      </Section>
      {/* FAQ Section */}
      <Section>
        <div className="max-w-[80rem] w-full mx-auto">
          <AppearOnScroll>
            <div>
              <div className="text-center max-w-[70rem] mx-auto mb-[4rem]">
                <h2 className="text-[3rem] md:text-[3.6rem] font-bold">
                  Frequently Asked Questions About Tango Helsinki
                </h2>
              </div>

              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="faq-1" className="border-b border-border">
                  <AccordionTrigger className="text-[1.8rem] md:text-[2rem] font-medium text-left hover:no-underline py-6">
                    Do I need a partner to join tango classes in Helsinki?
                  </AccordionTrigger>

                  <AccordionContent className="text-[1.6rem] leading-[1.8] text-muted-foreground pb-6">
                    No. You can join our Argentine tango classes with or without
                    a partner. We rotate partners during lessons when
                    appropriate and create a welcoming environment where
                    everyone can learn and practice.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="faq-2" className="border-b border-border">
                  <AccordionTrigger className="text-[1.8rem] md:text-[2rem] font-medium text-left hover:no-underline py-6">
                    I've never danced before. Can I start tango?
                  </AccordionTrigger>

                  <AccordionContent className="text-[1.6rem] leading-[1.8] text-muted-foreground pb-6">
                    Absolutely. Our beginner tango classes in Helsinki are
                    designed for people with no previous dance experience. You
                    will learn step by step in a friendly and supportive
                    environment.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="faq-3" className="border-b border-border">
                  <AccordionTrigger className="text-[1.8rem] md:text-[2rem] font-medium text-left hover:no-underline py-6">
                    Where can I dance tango in Helsinki?
                  </AccordionTrigger>

                  <AccordionContent className="text-[1.6rem] leading-[1.8] text-muted-foreground pb-6">
                    Tango Club Helsinki organizes weekly classes, traditional
                    milongas, neotango events and special tango experiences
                    where dancers can practice and enjoy Argentine tango in
                    Helsinki.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="faq-4" className="border-b border-border">
                  <AccordionTrigger className="text-[1.8rem] md:text-[2rem] font-medium text-left hover:no-underline py-6">
                    Do you organize milongas and tango events?
                  </AccordionTrigger>

                  <AccordionContent className="text-[1.6rem] leading-[1.8] text-muted-foreground pb-6">
                    Yes. We organize regular milongas, workshops and special
                    events with an international tango community, including
                    guest DJs and professional tango performances.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="faq-5" className="border-b border-border">
                  <AccordionTrigger className="text-[1.8rem] md:text-[2rem] font-medium text-left hover:no-underline py-6">
                    Can I take private tango lessons?
                  </AccordionTrigger>

                  <AccordionContent className="text-[1.6rem] leading-[1.8] text-muted-foreground pb-6">
                    Yes. We offer private tango lessons for individuals and
                    couples, adapted to your goals, whether you are a complete
                    beginner or looking to improve your technique.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Footer />
    </div>
  );
};

export default Home;
