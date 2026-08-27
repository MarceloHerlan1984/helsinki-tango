import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";

import BookingButton from "@/components/BookingButton";
import { Link } from "react-router-dom";
import { BOOKING_SERVICES } from "@/config/booking";
import FAQSection from "./FAQSection";
import { tangoBarreFaqs } from "@/data/beginner";
import Img from "@/components/Img";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.tangoclubhelsinki.com/tango-barre-helsinki#service",

    name: "Tango Barre Classes in Helsinki",

    serviceType: "Tango Barre Classes",

    description:
      "Weekly Tango Barre classes in Helsinki combining Argentine Tango technique, ballet-inspired movement, posture, balance, elegance and body awareness. Suitable for beginners and experienced dancers.",

    url: "https://www.tangoclubhelsinki.com/tango-barre-helsinki",

    provider: {
      "@type": "DanceSchool",
      "@id": "https://www.tangoclubhelsinki.com/#dance-school",
      name: "Tango Club Helsinki",
      url: "https://www.tangoclubhelsinki.com",
    },

    areaServed: {
      "@type": "City",
      name: "Helsinki",
    },

    audience: {
      "@type": "Audience",
      audienceType: "Adults interested in dance, movement and wellness",
    },

    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "EUR",
      url: "https://www.tangoclubhelsinki.com/tango-barre-helsinki",
    },

    image: "https://www.tangoclubhelsinki.com/og-image.jpg",
  },

  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://www.tangoclubhelsinki.com/tango-barre-helsinki#breadcrumb",

    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.tangoclubhelsinki.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Tango Barre",
        item: "https://www.tangoclubhelsinki.com/tango-barre-helsinki",
      },
    ],
  },
];

function TangoBarre() {
  return (
    <>
      <SEO
        title="Tango Barre Helsinki | Posture, Movement & Argentine Tango"
        description="Discover Tango Barre in Helsinki. A feminine movement practice focused on elegant walking, musicality, adornments, posture and expressive Argentine Tango."
        path="/tango-barre-helsinki"
        jsonLd={jsonLd}
      />
      <Header />
      <Section className="pt-20 md:pt-28">
        <div className="max-w-[95rem]">
          <AppearOnScroll>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Discover Your Elegance
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h1 className="text-[3.8rem] md:text-[6rem] lg:text-[8rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-16">
              Tango Barre
              <br />
              in Helsinki
            </h1>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <p className="text-[1.9rem] leading-[1.8] text-muted-foreground max-w-[80rem] mb-16">
              Created for women who want to move with confidence, grace and
              femininity. Tango Barre offers the time and space to explore the
              beautiful details that regular classes often can't—elegant
              walking, adornments, musicality, expressive movement and the joy
              of dancing.
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={300}>
            <div className="flex flex-wrap gap-6">
              <BookingButton
                service={BOOKING_SERVICES.tryOut}
                title="Book a Tango Barre Class"
                description="Join our weekly Tango Barre classes in Helsinki."
              >
                Book a Try Out Class
              </BookingButton>

              <Link
                to="/events"
                className="inline-flex items-center justify-center text-[1.6rem] font-medium px-8 h-[50px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
              >
                Upcoming Intensives
              </Link>
            </div>
          </AppearOnScroll>
        </div>
      </Section>

      <Section className="pt-8">
        <AppearOnScroll>
          <Img
            src="/classes/g27.jpeg"
            alt="Women practicing Tango Barre at Tango Club Helsinki"
            className="w-full rounded-[var(--radius)] object-cover"
            sizes="100vw"
          />
        </AppearOnScroll>
      </Section>
      <Section>
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <AppearOnScroll>
            <div>
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
                About Tango Barre
              </p>

              <h2 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
                Discover the
                <br />
                Beauty of Feminine Tango
              </h2>

              <div className="space-y-8 text-[1.9rem] leading-[1.9] text-muted-foreground">
                <p>
                  In regular group classes, there isn't always enough time to
                  explore the beautiful details that make dancing truly elegant.
                  Tango Barre was created to give women that time—a space
                  dedicated to refining movement, expressing femininity and
                  enjoying the artistic side of Argentine Tango.
                </p>

                <p>
                  Together we work on graceful walking, elegant posture,
                  beautiful ochos, expressive boleos, delicate adornments and
                  all the small details that bring confidence and sophistication
                  to your dancing. Every movement is explored with care, helping
                  you feel more comfortable, more expressive and more connected
                  to your body.
                </p>

                <p>
                  Each class also includes creative choreographies that combine
                  the elements of Argentine Tango in new and inspiring ways.
                  It's an opportunity to move beautifully, develop your own
                  style and simply enjoy time dedicated to yourself in a
                  supportive community of women.
                </p>
              </div>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={150}>
            <>
              <div className="mx-auto max-w-[38rem] overflow-hidden rounded-[var(--radius)] shadow-xl">
                <iframe
                  className="w-full aspect-[9/16]"
                  src="https://www.youtube.com/embed/BMWSQsKbxpY?si=mVmSKLqk3ADKkIO4"
                  title="Tango Barre choreography"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </>
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <div className="text-center max-w-[85rem] mx-auto mb-24">
          <AppearOnScroll>
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              What You'll Explore
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
              Discover the Details
              <br />
              That Make You Shine
            </h2>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <p className="text-[1.9rem] leading-[1.8] text-muted-foreground">
              Every Tango Barre class focuses on the beautiful details that
              bring confidence, elegance and femininity to your dancing.
            </p>
          </AppearOnScroll>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AppearOnScroll>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <h3 className="text-[2.2rem] font-semibold mb-5">
                Elegant Walking
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Develop graceful posture, balance and the confidence to walk
                with elegance both on and off the dance floor.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <h3 className="text-[2.2rem] font-semibold mb-5">
                Beautiful Adornments
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Learn delicate embellishments that add personality, femininity
                and expression to every movement.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <h3 className="text-[2.2rem] font-semibold mb-5">
                Ochos & Boleos
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Refine your technique while making every ocho and boleo feel
                softer, more elegant and expressive.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={300}>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <h3 className="text-[2.2rem] font-semibold mb-5">Musicality</h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Discover how music inspires movement and learn to dance with
                greater sensitivity and expression.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={400}>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <h3 className="text-[2.2rem] font-semibold mb-5">
                Creative Choreography
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Combine tango movements into beautiful choreographies that build
                confidence, memory and artistic expression.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={500}>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <h3 className="text-[2.2rem] font-semibold mb-5">
                Confidence & Grace
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Feel stronger, more feminine and more comfortable in your own
                body while enjoying every step of the journey.
              </p>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <div className="text-center max-w-[80rem] mx-auto mb-24">
          <AppearOnScroll>
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              Weekly Schedule
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
              Choose Your
              <br />
              Tango Barre Journey
            </h2>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <p className="text-[1.9rem] leading-[1.8] text-muted-foreground">
              From feminine technique to choreography, our weekly classes help
              you build confidence, elegance and expressive movement at every
              stage of your journey.
            </p>
          </AppearOnScroll>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Tuesday */}
          <AppearOnScroll>
            <div className="border border-border rounded-[var(--radius)] p-12 h-full">
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-8">
                Tuesday
              </p>

              <div className="space-y-10">
                <div>
                  <p className="text-[1.8rem] font-medium mb-2">
                    16:00 – 17:00
                  </p>

                  <h3 className="text-[2.6rem] font-semibold">
                    Tango Barre Choreo
                  </h3>

                  <p className="text-[1.7rem] text-muted-foreground mt-2">
                    Beginner / Intermediate
                  </p>
                </div>

                <div>
                  <p className="text-[1.8rem] font-medium mb-2">
                    17:00 – 18:00
                  </p>

                  <h3 className="text-[2.6rem] font-semibold">Tango Barre</h3>

                  <p className="text-[1.7rem] text-muted-foreground mt-2">
                    Beginner Level
                  </p>
                </div>

                <div>
                  <p className="text-[1.8rem] font-medium mb-2">
                    18:00 – 19:30
                  </p>

                  <h3 className="text-[2.6rem] font-semibold">
                    Tango Barre Choreography
                  </h3>

                  <p className="text-[1.7rem] text-muted-foreground mt-2">
                    Advanced Level
                  </p>
                </div>
                <div>
                  <p className="text-[1.8rem] font-medium mb-2">
                    19:30 – 21:00
                  </p>

                  <h3 className="text-[2.6rem] font-semibold">
                    Tango Barre Choreography
                  </h3>

                  <p className="text-[1.7rem] text-muted-foreground mt-2">
                    Beginner Level
                  </p>
                </div>
              </div>
            </div>
          </AppearOnScroll>

          {/* Sunday */}
          {/* Sunday */}
          <AppearOnScroll delay={150}>
            <div className="border border-border rounded-[var(--radius)] p-12 h-full flex flex-col">
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-8">
                Sunday
              </p>

              <div>
                <p className="text-[1.8rem] font-medium mb-2">14:00 – 15:30</p>

                <h3 className="text-[2.6rem] font-semibold">Tango Barre</h3>

                <p className="text-[1.7rem] text-muted-foreground mt-2 mb-8">
                  Advanced Level
                </p>

                <Img
                  loading="lazy"
                  src="/classes/g27.jpeg"
                  alt="Advanced Tango Barre class in Helsinki"
                  className="w-full h-[28rem] object-cover rounded-[var(--radius)]"
                  sizes="100vw"
                />
              </div>

              <div className="mt-10">
                <BookingButton
                  service={BOOKING_SERVICES.tryOut}
                  title="Book a Tango Barre Class"
                  description="Join our weekly Tango Barre classes in Helsinki."
                >
                  Book a Try Out Class
                </BookingButton>
              </div>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <AppearOnScroll>
            <Img
              loading="lazy"
              src="/neolongas/hanna.jpg"
              alt="Anna Koroleva-Herlan teaching Tango Barre"
              className="w-full h-[70rem] object-cover rounded-[var(--radius)]"
              sizes="100vw"
            />
          </AppearOnScroll>

          <AppearOnScroll delay={150}>
            <div>
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
                Meet Your Teacher
              </p>

              <h2 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
                Created by
                <br />
                Anna Koroleva-Herlan
              </h2>

              <div className="space-y-8 text-[1.9rem] leading-[1.9] text-muted-foreground">
                <p>
                  Tango Barre was created by Anna Koroleva-Herlan to offer women
                  a dedicated space to explore elegance, confidence and
                  expressive movement beyond the structure of regular tango
                  classes.
                </p>

                <p>
                  Her approach combines Argentine Tango technique with
                  ballet-inspired training, helping students refine posture,
                  graceful walking, adornments and musicality while developing
                  strength, body awareness and artistic expression.
                </p>

                <p>
                  Anna is also the creator of <strong>Tango Queens</strong>, a
                  unique performance project where students transform what they
                  learn in class into beautiful choreographies, celebrating
                  femininity, creativity and the joy of dancing together.
                </p>
              </div>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <div className="max-w-[85rem] mx-auto text-center">
          <AppearOnScroll>
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              Everyone Is Welcome
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
              It's Never Too Early
              <br />
              Or Too Late to Begin
            </h2>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <div className="space-y-8 text-[1.9rem] leading-[1.9] text-muted-foreground">
              <p>
                Tango Barre welcomes women of all ages, backgrounds and
                experience levels. Whether you're taking your very first dance
                class or have years of tango experience, every exercise can be
                adapted to your own pace and abilities.
              </p>

              <p>
                You don't need flexibility, previous dance experience or a
                certain level of fitness to enjoy Tango Barre. The goal isn't
                perfection—it's discovering elegant movement, feeling
                comfortable in your body and enjoying the journey in a warm and
                encouraging atmosphere.
              </p>

              <p>
                Every woman deserves a space to move with confidence, express
                herself and celebrate her own unique elegance. That's exactly
                what Tango Barre is all about.
              </p>
            </div>
          </AppearOnScroll>
        </div>
      </Section>

      <AppearOnScroll delay={300}>
        <div className=" overflow-hidden rounded-[var(--radius)] shadow-xl aspect-video">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/EjKMwZj5zKc?si=lR66PP7gr4pGvBH8"
            title="Tango Barre at Tango Club Helsinki"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </AppearOnScroll>

      <Section className="mt-12">
        <FAQSection
          title="Frequently Asked Questions"
          description="Find answers to the most common questions about Tango Barre classes, Tango Queens and getting started. Women of all ages and experience levels are welcome."
          faqs={tangoBarreFaqs}
          buttonText="Book a Try Out Class"
          bookingService={BOOKING_SERVICES.tryOut}
          ctaTitle="Discover Your Elegance with Tango Barre"
          ctaDescription="Take time for yourself, move with confidence and join a welcoming community of women. No partner or previous dance experience is required."
        />
      </Section>
      <Footer />
    </>
  );
}

export default TangoBarre;
