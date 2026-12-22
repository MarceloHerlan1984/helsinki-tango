import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";

import BookingButton from "@/components/BookingButton";
import { Link } from "react-router-dom";
import { BOOKING_SERVICES } from "@/config/booking";
import FAQSection from "./FAQSection";
import { neotangoFaqs } from "@/data/beginner";
import Img from "@/components/Img";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.tangoclubhelsinki.com/neotango#service",

    name: "Neotango Classes in Helsinki",

    serviceType: "Neotango Classes",

    description:
      "Weekly Neotango classes, Neolongas, workshops and international Neotango festivals in Helsinki for beginners and experienced Argentine Tango dancers.",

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
      audienceType: "Beginner and experienced Argentine Tango dancers",
    },

    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "EUR",
      url: "https://www.tangoclubhelsinki.com/neotango",
    },

    image: "https://www.tangoclubhelsinki.com/og-image.jpg",
  },

  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://www.tangoclubhelsinki.com/neotango#breadcrumb",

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
        name: "Neotango",
        item: "https://www.tangoclubhelsinki.com/neotango",
      },
    ],
  },
];
function Neotango() {
  return (
    <>
      <SEO
        title="Neotango Helsinki | Modern Argentine Tango Classes & Events"
        description="Neotango in Helsinki: modern Argentine tango to electronic music. 5-week Sunday intensive from 10 Jan 2027, plus classes, workshops and social nights."
        path="/neotango"
        jsonLd={jsonLd}
      />
      <Header />
      <Section className="pt-20 md:pt-28">
        <AppearOnScroll>
          <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
            Neotango
          </p>
        </AppearOnScroll>

        <AppearOnScroll delay={100}>
          <h1 className="text-[3.8rem] md:text-[6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-20 max-w-[90rem]">
            Modern Argentine
            <br />
            Tango in Helsinki
            <span className="ml-2 inline-block w-3 h-3 bg-red-500 rounded-full"></span>
          </h1>
        </AppearOnScroll>

        <AppearOnScroll delay={200}>
          <p className="text-[1.9rem] leading-[1.8] text-muted-foreground max-w-[90rem] mb-20">
            Discover Neotango, where the connection and elegance of Argentine
            tango meet contemporary music, creativity and freedom of movement.
            Join Finland's leading Neotango community through weekly classes,
            social events, workshops and international festivals.
          </p>
        </AppearOnScroll>

        <AppearOnScroll delay={300}>
          <BookingButton
            service={BOOKING_SERVICES.tryOut}
            title="Book a Neotango Class"
            description="Join our Neotango community in Helsinki. No partner or previous dance experience required."
          >
            Book a Try Out Class
          </BookingButton>
        </AppearOnScroll>
      </Section>
      <Section className="pt-8">
        <AppearOnScroll>
          <Img
            src="/classes/g7.jpg"
            alt="Couple dancing Neotango in Helsinki"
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
                About Neotango
              </p>

              <h2 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
                What is
                <br />
                Neotango?
              </h2>

              <div className="space-y-8 text-[1.9rem] leading-[1.9] text-muted-foreground">
                <p>
                  Neotango is a modern interpretation of Argentine tango that
                  embraces creativity while preserving the connection,
                  improvisation and musicality that make tango unique.
                </p>

                <p>
                  Instead of dancing exclusively to traditional tango
                  orchestras, Neotango explores contemporary music including
                  electronic tango, ambient, trip-hop, world music and carefully
                  selected modern tracks that inspire new ways of moving
                  together.
                </p>

                <p>
                  It is not about replacing traditional tango—it is about
                  expanding its possibilities. Dancers are encouraged to
                  experiment, express themselves freely and discover new musical
                  experiences while keeping the embrace and communication at the
                  heart of every dance.
                </p>
              </div>
            </div>
          </AppearOnScroll>
          <AppearOnScroll delay={150}>
            <Img
              loading="lazy"
              src="/classes/g29.jpg"
              alt="Couple dancing Neotango in Helsinki"
              className="w-full rounded-[var(--radius)] object-cover"
              sizes="100vw"
            />
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <div className="text-center max-w-[80rem] mx-auto mb-24">
          <AppearOnScroll>
            <>
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
                Why Neotango?
              </p>

              <h2 className="text-[4rem] md:text-[5.6rem] font-semibold tracking-[-0.02em] leading-[1.05] mb-10">
                Why Dance
                <br />
                Neotango?
              </h2>

              <p className="text-[1.9rem] leading-[1.8] text-muted-foreground">
                Neotango offers a fresh way to experience Argentine tango while
                preserving its embrace, connection and improvisation. It is
                creative, welcoming and constantly evolving.
              </p>
            </>
          </AppearOnScroll>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
          <AppearOnScroll>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <h3 className="text-[2.4rem] font-semibold mb-6">
                Creative Freedom
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Explore new movements, musical interpretation and personal
                expression while keeping the connection that makes Argentine
                tango unique.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <h3 className="text-[2.4rem] font-semibold mb-6">
                Contemporary Music
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Dance to electronic tango, ambient, trip-hop, world music and
                modern compositions carefully selected for social dancing.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <h3 className="text-[2.4rem] font-semibold mb-6">
                Welcoming Community
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Meet dancers from Finland and around the world through weekly
                classes, workshops, festivals and regular Neotango social
                events.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={300}>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <h3 className="text-[2.4rem] font-semibold mb-6">
                For Every Dancer
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Whether you're completely new to tango or an experienced dancer,
                Neotango offers endless opportunities to learn, experiment and
                grow.
              </p>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <div className="max-w-[90rem] mx-auto text-center mb-20">
          <AppearOnScroll>
            <>
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
                Weekly Classes
              </p>

              <h2 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
                Join Our Weekly
                <br />
                Neotango Classes
              </h2>

              <p className="text-[1.9rem] leading-[1.8] text-muted-foreground">
                Whether you're taking your very first steps or already have
                tango experience, our weekly classes help you develop
                musicality, improvisation and confidence on the dance floor.
              </p>
            </>
          </AppearOnScroll>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <AppearOnScroll>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <p className="text-[1.4rem] uppercase tracking-[0.25rem] text-muted-foreground mb-4">
                Sundays
              </p>

              <h3 className="text-[3rem] font-semibold mb-4">Beginners</h3>

              <p className="text-[1.8rem] text-muted-foreground mb-6">
                16:00 – 17:00
              </p>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Perfect if you're new to Neotango or Argentine tango. Learn the
                fundamentals of connection, walking, musicality and
                improvisation in a relaxed and welcoming environment.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={150}>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <p className="text-[1.4rem] uppercase tracking-[0.25rem] text-muted-foreground mb-4">
                Thursdays
              </p>

              <h3 className="text-[3rem] font-semibold mb-4">
                Intermediate & Improvers
              </h3>

              <p className="text-[1.8rem] text-muted-foreground mb-6">
                19:00 – 20:00
              </p>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Expand your vocabulary, explore contemporary music, improve
                improvisation and develop a deeper understanding of Neotango.
              </p>
            </div>
          </AppearOnScroll>
        </div>

        <AppearOnScroll>
          <div className="flex flex-wrap justify-center gap-6 mt-20">
            <BookingButton
              service={BOOKING_SERVICES.tryOut}
              title="Book a Neotango Class"
              description="Join our weekly Neotango classes in Helsinki."
            >
              Book a Try Out Class
            </BookingButton>

            <Link
              to="/events"
              className="inline-flex items-center justify-center text-[1.6rem] font-medium px-8 h-[50px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
            >
              Neotango Intensives
            </Link>

            <Link
              to="/milongas"
              className="inline-flex items-center justify-center text-[1.6rem] font-medium px-8 h-[50px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
            >
              Upcoming Neolongas
            </Link>
          </div>
        </AppearOnScroll>
      </Section>

      <Section>
        <div className="max-w-[90rem] mx-auto">
          <AppearOnScroll>
            <div className="text-center mb-20">
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
                Experience
              </p>

              <h2 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
                Experience
                <br />a Neolonga
              </h2>

              <p className="text-[1.9rem] leading-[1.8] text-muted-foreground max-w-[75rem] mx-auto">
                A Neolonga is more than a dance event—it's an atmosphere where
                contemporary music, creativity and connection come together.
                Experience the energy of our community through these videos and
                moments captured on the dance floor.
              </p>
            </div>
          </AppearOnScroll>

          {/* Videos */}

          <AppearOnScroll delay={100}>
            <div className="grid lg:grid-cols-2 gap-8 mb-16">
              <iframe
                className="w-full aspect-video rounded-[var(--radius)]"
                src="https://www.youtube-nocookie.com/embed/O4SKfM8dC6M?si=9IYdR4U33lKsciz1"
                title="Neolonga at Tango Club Helsinki"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />

              <iframe
                className="w-full aspect-video rounded-[var(--radius)]"
                src="https://www.youtube-nocookie.com/embed/lEGUTYk7Zmk?si=It6BcJzCTrCricDm"
                title="Neotango Social Dancing"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />

              <iframe
                className="w-full aspect-video rounded-[var(--radius)]"
                src="https://www.youtube-nocookie.com/embed/6wPGggj0HQM"
                title="Neolonga at Tango Club Helsinki, February"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />

              <iframe
                className="w-full aspect-video rounded-[var(--radius)]"
                src="https://www.youtube-nocookie.com/embed/gfq252DZvAU"
                title="Neolonga night in Helsinki, February"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </AppearOnScroll>

          {/* Gallery */}

          <AppearOnScroll delay={200}>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
              <Img
                loading="lazy"
                src="/classes/g14.jpg"
                alt="Neolonga dancers in Helsinki"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              <Img
                loading="lazy"
                src="/milongas/milonga1.jpg"
                alt="Modern tango social dancing"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              <Img
                loading="lazy"
                src="/neolongas/neolonga3.jpg"
                alt="Neotango halloween in Helsinki"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              <Img
                loading="lazy"
                src="/neolongas/g12.jpg"
                alt="Couples dancing Neotango"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              <Img
                loading="lazy"
                src="/neolongas/neolonga1.jpg"
                alt="Neotango couple dancing under blue and pink lights"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              <Img
                loading="lazy"
                src="/milongas/milonga2.jpg"
                alt="Neolonga embrace in pink light at Tango Club Helsinki"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              <Img
                loading="lazy"
                src="/milongas/milonga4.jpg"
                alt="Dancers at a neolonga night in Helsinki"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              <Img
                loading="lazy"
                src="/milongas/milonga8.jpg"
                alt="Close embrace at a Helsinki neolonga"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              <Img
                loading="lazy"
                src="/milongas/milonga9.jpg"
                alt="Neotango dancers under coloured lights"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              <Img
                loading="lazy"
                src="/classes/g4.jpg"
                alt="Couple dancing neotango in red light"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              <Img
                loading="lazy"
                src="/classes/g5.jpg"
                alt="Neotango embrace at Tango Club Helsinki"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              <Img
                loading="lazy"
                src="/classes/g9.jpg"
                alt="Full dance floor at a neolonga in purple light"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
            </div>
          </AppearOnScroll>

          {/* CTA */}

          <AppearOnScroll delay={300}>
            <div className="flex flex-wrap justify-center gap-6">
              <Link
                to="/milongas"
                className="inline-flex items-center justify-center text-[1.6rem] font-medium px-8 h-[50px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
              >
                Upcoming Neolongas
              </Link>

              <Link
                to="/events"
                className="inline-flex items-center justify-center text-[1.6rem] font-medium px-8 h-[50px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
              >
                Upcoming Workshops
              </Link>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <AppearOnScroll>
            <div>
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
                International Festivals
              </p>

              <h2 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
                Aurora
                <br />
                Neotango Festival
              </h2>

              <div className="space-y-8 text-[1.9rem] leading-[1.9] text-muted-foreground">
                <p>
                  Aurora Neotango Festival is Finland's first international
                  Neotango festival and one of Tango Club Helsinki's most
                  ambitious projects. Created to bring together dancers,
                  teachers and DJs from across Europe, Aurora has quickly become
                  a unique meeting place for everyone who loves contemporary
                  Argentine tango.
                </p>

                <p>
                  Whether you're completely new to Neotango or already an
                  experienced Argentine tango dancer, Aurora offers the perfect
                  opportunity to grow. Beginners can discover Neotango from the
                  very first step with internationally recognised teachers,
                  while intermediate and advanced dancers explore more complex
                  musicality, technique and creative improvisation through
                  specialised workshops.
                </p>

                <p>
                  Beyond the workshops, Aurora is an unforgettable social
                  experience. Dance until late at inspiring Neolongas with
                  internationally acclaimed DJs from different parts of Europe,
                  discover new music and share the dance floor with a welcoming
                  international community.
                </p>

                <p>
                  Following the success of its inaugural edition, Aurora returns
                  for its second year, continuing to establish Finland as an
                  important destination for Neotango in Northern Europe.
                </p>

                <p>
                  Together with Baltic Neotango Festival in Tallinn, Estonia,
                  Tango Club Helsinki now organises two international Neotango
                  festivals, creating unique opportunities for dancers to learn
                  from world-class artists, experience exceptional music and
                  become part of an international community that extends far
                  beyond weekly classes.
                </p>
              </div>

              <div className="mt-12">
                <Link
                  to="/events"
                  className="inline-flex items-center justify-center text-[1.6rem] font-medium px-8 h-[50px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
                >
                  See Upcoming Events
                </Link>
              </div>
            </div>
          </AppearOnScroll>
          <AppearOnScroll delay={150}>
            <>
              <div className="mx-auto max-w-[38rem] overflow-hidden rounded-[var(--radius)] shadow-xl">
                <iframe
                  className="w-full aspect-[9/16]"
                  src="https://www.youtube.com/embed/O4SKfM8dC6M?si=w8ovcuzBhBDnKCzM"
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
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <AppearOnScroll>
            <div>
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
                Meet Your Teacher
              </p>

              <h2 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
                Learn from an
                <br />
                International Neotango Teacher
              </h2>

              <div className="space-y-8 text-[1.9rem] leading-[1.9] text-muted-foreground">
                <p>
                  Born in Buenos Aires, Alejandro Herlan has spent more than a
                  decade teaching, performing and DJing Argentine Tango and
                  Neotango throughout Europe. His approach combines the
                  authenticity of traditional tango with the creativity and
                  musical diversity of modern tango.
                </p>

                <p>
                  Alejandro has taught workshops and festivals in Finland,
                  Estonia, Sweden, Norway, Poland, France and many other
                  countries, sharing his passion for connection, musicality and
                  improvisation with dancers of all levels.
                </p>

                <p>
                  As the founder and organiser of Aurora Neotango Festival,
                  Baltic Neotango Festival and numerous international events, he
                  continues to help grow the Neotango community in Northern
                  Europe while bringing internationally recognised artists to
                  Helsinki.
                </p>

                <p>
                  Whether you're taking your very first Neotango class or
                  looking to deepen your dancing, you'll learn in a welcoming
                  environment where creativity, technique and the joy of social
                  dancing come together.
                </p>
              </div>

              <div className="mt-12">
                <Link
                  to="/alejandro-herlan"
                  className="inline-flex items-center justify-center text-[1.6rem] font-medium px-8 h-[50px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
                >
                  Meet Alejandro
                </Link>
              </div>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={150}>
            <div>
              <Img
                loading="lazy"
                src="/herophoto.jpeg"
                alt="Alejandro Herlan teaching Neotango in Helsinki"
                className="w-full h-[70rem] object-cover rounded-[var(--radius)]"
                sizes="100vw"
              />
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <AppearOnScroll>
          <div className="relative overflow-hidden rounded-[var(--radius)]">
            <Img
              loading="lazy"
              src="/classes/g8.jpg"
              alt="Neotango dancers at Tango Club Helsinki"
              className="w-full h-[60rem] object-cover"
              sizes="100vw"
            />

            <div className="absolute inset-0 bg-black/45 flex items-center justify-center px-10">
              <div className="text-center max-w-[80rem]">
                <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-white/80 mb-6">
                  Join Our Community
                </p>

                <h2 className="text-white text-[4.2rem] md:text-[6.5rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
                  Start Your
                  <br />
                  Neotango Journey
                </h2>

                <p className="text-[1.9rem] leading-[1.9] text-white/90 max-w-[65rem] mx-auto mb-14">
                  Whether you're discovering Neotango for the first time or
                  you're already an experienced Argentine tango dancer, you'll
                  find inspiring teachers, welcoming dancers and unforgettable
                  social events at Tango Club Helsinki.
                </p>

                <div className="flex flex-wrap justify-center gap-6">
                  <BookingButton
                    service={BOOKING_SERVICES.tryOut}
                    title="Book a Neotango Class"
                    description="Join our weekly Neotango classes in Helsinki."
                  >
                    Book a Try Out Class
                  </BookingButton>

                  <Link
                    to="/milongas"
                    className="inline-flex items-center justify-center text-[1.6rem] font-medium px-8 h-[50px] rounded-full border border-white text-white hover:bg-white hover:text-black transition-colors"
                  >
                    Upcoming Neolongas
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </AppearOnScroll>
      </Section>

      <FAQSection
        title="Frequently Asked Questions"
        description="Everything you need to know about our Neotango classes, Neolongas and Aurora Neotango Festival."
        faqs={neotangoFaqs}
        buttonText="Book a Try Out Class"
        bookingService={BOOKING_SERVICES.tryOut}
        ctaTitle="Ready to Experience Neotango?"
        ctaDescription="Join our welcoming community in Helsinki. Whether you're taking your first steps or already dance Argentine Tango, we'd love to welcome you."
      />
      <Footer />
    </>
  );
}

export default Neotango;
