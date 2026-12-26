import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import {
  sanityClient,
  sanityEnabled,
  urlFor,
  eventsByCategoryQuery,
  type SanityEvent,
} from "@/lib/sanity";
import { format } from "date-fns";
import { helsinkiTime, toHelsinki } from "@/lib/helsinkiTime";
import {
  Footprints,
  Users,
  ArrowLeftRight,
  Music,
  Heart,
  PartyPopper,
  Sparkles,
  UserPlus,
  Scale,
  Leaf,
  Infinity as InfinityIcon,
  Star,
  Calendar,
  Clock,
} from "lucide-react";

type EventCard = {
  id: string;
  href: string;
  title: string;
  description: string | null;
  date: string;
  time: string | null;
  location: string | null;
  image: string | null;
};

function fromSanity(e: SanityEvent): EventCard {
  return {
    id: e._id,
    href: `/events/${e._id}`,
    title: e.title,
    description: e.shortDescription ?? e.description ?? null,
    date: e.startDate,
    time: helsinkiTime(e.startDate),
    location: e.location ?? e.venue ?? null,
    image: e.coverImage
      ? urlFor(e.coverImage).width(1200).fit("max").auto("format").url()
      : null,
  };
}

const benefits = [
  {
    title: "No partner needed",
    text: "You can come alone or with a friend. We rotate partners in class so everyone dances and learns together.",
  },
  {
    title: "Beginner-friendly teachers",
    text: "Warm, patient instructors who break tango down into simple, walkable steps — no prior dance experience required.",
  },
  {
    title: "Real Argentine tango",
    text: "Learn the authentic social tango danced in Buenos Aires and at milongas around the world — musicality, connection and improvisation.",
  },
  {
    title: "A community in Helsinki",
    text: "Join a welcoming Finnish and international tango community with regular milongas, practicas and events.",
  },
];

const learnItems = [
  { icon: Footprints, title: "Walking & posture", text: "The foundation of tango — how to walk with intention, balance and elegance." },
  { icon: Users, title: "Tango embrace", text: "A comfortable, relaxed embrace that lets you connect with any partner." },
  { icon: ArrowLeftRight, title: "Leading & Following", text: "The dialogue of tango — clear proposals and attentive listening." },
  { icon: Music, title: "Musicality", text: "Hear the rhythm, melody and phrasing of tango and express it with your body." },
  { icon: Heart, title: "Connection", text: "The quiet, focused presence that makes tango feel like a conversation." },
  { icon: PartyPopper, title: "Social dancing", text: "Milonga codes and floor navigation so you feel at home on any dance floor." },
];

const whyItems = [
  { icon: Sparkles, title: "Improve posture", text: "Stand taller and move with more awareness and grace in everyday life." },
  { icon: UserPlus, title: "Meet new people", text: "Join a warm, international community of dancers in Helsinki." },
  { icon: Music, title: "Develop musicality", text: "Train your ear and body to listen and respond to music in new ways." },
  { icon: Scale, title: "Better balance", text: "Refine coordination, balance and body control at any age." },
  { icon: Leaf, title: "Reduce stress", text: "A mindful, embodied practice that leaves the day behind for a couple of hours." },
  { icon: InfinityIcon, title: "A lifelong hobby", text: "Tango is a practice you can enjoy and grow with for the rest of your life." },
];

// Reseñas reales de Google; las mismas que muestra /classes.
const testimonials = [
  {
    name: "Annika Hafren",
    lang: "en",
    href: "https://maps.app.goo.gl/gY8So5u737wXvkk78",
    text: "I highly recommend! Skilled teachers with creative ideas and interesting international guest dancers for different levels of Argentine tango. I always feel inspired after a lesson or event❣️",
  },
  {
    name: "Beata Angervo",
    lang: "fi",
    href: "https://maps.app.goo.gl/BE6ubwAoDP8vWq769",
    text: "Tango Clubilla on sydämellinen ja inspiroiva tunnelma, tasokkaita tunteja, huipputason vierailevia opettajia hienoja milongoja ja jopa festivaali matkoja ❤️, sinusta huolehditaan aina lämpimästi!",
  },
  {
    name: "Sanna Peterson",
    lang: "fi",
    href: "https://maps.app.goo.gl/A8rAqqMpdncZDA7p6",
    text: "Todella lämminhenkinen tangokoulu, jossa oppimista tukee iloinen ja hyväksyvä ilmapiiri. Pienehköt opetusryhmät, joissa jokainen saa henkilökohtaista palautetta. Ihanat osaavat opettajat, paljon myös vierailevia tähtiä. Milongoissa kaikki pääsevät tanssimaan ja kaikki ovat tervetulleita. Lämmin suositus ❤️",
  },
];

const faqs = [
  {
    q: "Do I need a dance partner to start learning tango?",
    a: "No. You can join our beginner tango classes in Helsinki alone or with a partner. We rotate partners during class, which is the fastest way to learn and how tango is traditionally taught.",
  },
  {
    q: "I have never danced before. Can I still learn Argentine tango?",
    a: "Yes. Our try-out classes and beginner intensives are designed for absolute beginners with zero dance experience. Tango is based on walking, so if you can walk, you can start learning tango.",
  },
  {
    q: "What should I wear to my first tango class in Helsinki?",
    a: "Comfortable clothes you can move in and smooth-soled shoes that let you pivot on the floor. Leather-soled shoes are ideal, but any clean indoor shoe without a heavy grip works for your first class.",
  },
  {
    q: "How long does it take to learn Argentine tango?",
    a: "After a few weeks of weekly classes most students can dance a simple tango at a beginner milonga. Real fluency and musicality develop over months and years — tango is a lifelong practice, and that's part of the beauty.",
  },
  {
    q: "Where are the classes held?",
    a: "Our beginner tango classes and workshops take place at Tango Club Helsinki's studio in central Helsinki, Finland. Full address and directions are shared when you register.",
  },
  {
    q: "How much do beginner tango classes cost?",
    a: "Try-out classes are offered at a low introductory price, and beginner intensive workshops have a fixed weekend price. See each event page for exact pricing, early-bird discounts and drop-in options.",
  },
];

const renderCard = (e: EventCard) => (
  <Link key={e.id} to={e.href} className="group">
    <div className="relative w-full aspect-[1.91/1] overflow-hidden rounded-[var(--radius)] bg-black mb-6">
      {e.image && (
        <img
          src={e.image}
          alt={e.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}
    </div>
    <p className="text-[1.3rem] uppercase tracking-[0.2rem] text-muted-foreground mb-3">
      {format(toHelsinki(e.date), "EEEE, MMMM d")}
      {e.time ? ` · ${e.time}` : ""}
    </p>
    <h3 className="text-[2.4rem] md:text-[3rem] font-semibold leading-[1.15] mb-3">
      {e.title}
    </h3>
    {e.location && (
      <p className="text-[1.5rem] text-muted-foreground">{e.location}</p>
    )}
  </Link>
);

const EventsBlock = ({
  loading,
  events,
  emptyText,
}: {
  loading: boolean;
  events: EventCard[];
  emptyText: string;
}) => {
  if (loading) {
    return (
      <p className="text-[1.6rem] text-muted-foreground w-full text-left">
        Loading…
      </p>
    );
  }
  if (events.length === 0) {
    return (
      <p className="text-[1.7rem] text-muted-foreground w-full text-left">
        {emptyText}
      </p>
    );
  }
  return (
    <div className="grid w-full gap-x-12 gap-y-20 md:grid-cols-2 text-left">
      {events.map(renderCard)}
    </div>
  );
};

const LearnArgentineTango = () => {
  const [tryouts, setTryouts] = useState<EventCard[]>([]);
  const [intensives, setIntensives] = useState<EventCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      if (!sanityEnabled || !sanityClient) {
        setLoading(false);
        return;
      }
      try {
        const [t, i] = await Promise.all([
          sanityClient.fetch<SanityEvent[]>(eventsByCategoryQuery, {
            category: "Try-out",
          }),
          sanityClient.fetch<SanityEvent[]>(eventsByCategoryQuery, {
            category: "Beginner Intensive",
          }),
        ]);
        const now = Date.now();
        const upcoming = (arr: SanityEvent[]) =>
          arr
            .filter((e) => new Date(e.startDate).getTime() >= now - 86400000)
            .map(fromSanity);
        setTryouts(upcoming(t || []));
        setIntensives(upcoming(i || []));
      } catch (err) {
        console.warn("Sanity fetch failed:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Course",
      name: "Learn Argentine Tango — Beginner Classes in Helsinki",
      description:
        "Beginner Argentine tango classes, try-out lessons and intensive weekend workshops in Helsinki, Finland. No partner and no experience needed.",
      provider: {
        "@type": "DanceSchool",
        name: "Tango Club Helsinki",
        url: "https://www.tangoclubhelsinki.com",
      },
      inLanguage: "en",
      educationalLevel: "Beginner",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Learn Argentine Tango in Helsinki – Try-Out & Workshops"
        description="Start learning Argentine tango in Helsinki. Try-out classes, weekend workshops and a weekly beginner course. No partner or experience needed."
        path="/learn-argentine-tango"
        jsonLd={jsonLd}
      />
      <Header />

      {/* HERO */}
      <Section className="pt-20 md:pt-28">
        <div className="w-full text-left mb-8">
          <AppearOnScroll delay={0}>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Beginners welcome
            </p>
          </AppearOnScroll>
          <AppearOnScroll delay={100}>
            <h1 className="text-[3.6rem] md:text-[6.4rem] font-semibold leading-[1.05] tracking-[-0.01em] max-w-[110rem] mb-8">
              Learn Argentine Tango in Helsinki
            </h1>
          </AppearOnScroll>
          <AppearOnScroll delay={200}>
            <p className="text-[1.8rem] md:text-[2.2rem] text-muted-foreground leading-[1.5] max-w-[80rem] mb-12">
              Discover the beauty of Argentine tango with beginner-friendly
              classes, intensive weekend workshops and a welcoming community —
              right in the heart of Helsinki, Finland. No partner, no
              experience, just curiosity.
            </p>
          </AppearOnScroll>
          <AppearOnScroll delay={300}>
            <div className="flex flex-wrap gap-4 mb-16">
              <a
                href="#tryouts"
                className="inline-flex items-center px-8 h-[52px] rounded-full bg-foreground text-background text-[1.5rem] font-medium hover:opacity-90 transition-opacity"
              >
                See upcoming try-out classes
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center px-8 h-[52px] rounded-full border border-border text-foreground text-[1.5rem] font-medium hover:bg-foreground hover:text-background transition-colors"
              >
                Ask us a question
              </Link>
            </div>
          </AppearOnScroll>
          <AppearOnScroll delay={400}>
            <ImagePlaceholder label="Hero Image" />
          </AppearOnScroll>
        </div>
      </Section>

      {/* BENEFITS */}
      <Section>
        <div className="w-full text-left mb-16">
          <AppearOnScroll delay={0}>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Why start with us
            </p>
          </AppearOnScroll>
          <AppearOnScroll delay={100}>
            <h2 className="text-[3rem] md:text-[4.4rem] font-semibold leading-[1.15] tracking-[-0.01em] max-w-[90rem]">
              A gentle, authentic way into tango
            </h2>
          </AppearOnScroll>
        </div>
        <div className="grid w-full gap-x-12 gap-y-16 md:grid-cols-2 text-left mb-20">
          {benefits.map((b, i) => (
            <AppearOnScroll key={b.title} delay={i * 80}>
              <div>
                <h3 className="text-[2.2rem] md:text-[2.6rem] font-semibold mb-4">
                  {b.title}
                </h3>
                <p className="text-[1.6rem] text-muted-foreground leading-[1.6]">
                  {b.text}
                </p>
              </div>
            </AppearOnScroll>
          ))}
        </div>
        <AppearOnScroll delay={0}>
          <ImagePlaceholder label="Community / Class Photo" />
        </AppearOnScroll>
      </Section>

      {/* WHAT YOU'LL LEARN */}
      <Section>
        <div className="w-full text-left mb-16">
          <AppearOnScroll delay={0}>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Foundations
            </p>
          </AppearOnScroll>
          <AppearOnScroll delay={100}>
            <h2 className="text-[3rem] md:text-[4.4rem] font-semibold leading-[1.15] tracking-[-0.01em] max-w-[90rem] mb-6">
              What you'll learn
            </h2>
          </AppearOnScroll>
          <AppearOnScroll delay={200}>
            <p className="text-[1.7rem] text-muted-foreground max-w-[70rem]">
              During your first weeks you'll learn the essential foundations of
              Argentine Tango.
            </p>
          </AppearOnScroll>
        </div>
        <div className="grid w-full gap-8 md:grid-cols-2 lg:grid-cols-3 text-left">
          {learnItems.map((item, i) => (
            <AppearOnScroll key={item.title} delay={i * 60}>
              <div className="h-full p-10 rounded-[var(--radius)] border border-border bg-card/40">
                <item.icon size={32} strokeWidth={1.5} className="mb-6 text-foreground" />
                <h3 className="text-[2rem] md:text-[2.2rem] font-semibold mb-3">
                  {item.title}
                </h3>
                <p className="text-[1.5rem] text-muted-foreground leading-[1.6]">
                  {item.text}
                </p>
              </div>
            </AppearOnScroll>
          ))}
        </div>
      </Section>

      {/* TRY-OUT CLASSES */}
      <Section className="scroll-mt-24">
        <div id="tryouts" className="w-full text-left mb-16">
          <AppearOnScroll delay={0}>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Try it out
            </p>
          </AppearOnScroll>
          <AppearOnScroll delay={100}>
            <h2 className="text-[3rem] md:text-[4.4rem] font-semibold leading-[1.15] tracking-[-0.01em] max-w-[90rem] mb-6">
              Upcoming Try-out Classes
            </h2>
          </AppearOnScroll>
          <AppearOnScroll delay={200}>
            <p className="text-[1.7rem] text-muted-foreground max-w-[70rem]">
              A single, low-commitment lesson designed to give you a real taste
              of Argentine tango. Perfect for absolute beginners.
            </p>
          </AppearOnScroll>
        </div>
        <EventsBlock
          loading={loading}
          events={tryouts}
          emptyText="No try-out classes scheduled right now — check back soon or contact us to be notified of the next one."
        />
      </Section>

      {/* BEGINNER INTENSIVES */}
      <Section>
        <div className="w-full text-left mb-16">
          <AppearOnScroll delay={0}>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Weekend workshops
            </p>
          </AppearOnScroll>
          <AppearOnScroll delay={100}>
            <h2 className="text-[3rem] md:text-[4.4rem] font-semibold leading-[1.15] tracking-[-0.01em] max-w-[90rem] mb-6">
              Beginner Intensive Workshops
            </h2>
          </AppearOnScroll>
          <AppearOnScroll delay={200}>
            <div className="text-[1.7rem] text-muted-foreground max-w-[75rem] leading-[1.7] space-y-4">
              <p className="text-foreground font-medium">
                Missed the beginning of our regular beginner course? Don't worry.
              </p>
              <p>
                Throughout the year we organize Beginner Intensive Workshops
                designed especially for people who couldn't start with the
                regular group.
              </p>
              <p>
                These workshops teach all the essential fundamentals so you can
                confidently join the weekly beginner classes afterwards.
              </p>
            </div>
          </AppearOnScroll>
        </div>
        <EventsBlock
          loading={loading}
          events={intensives}
          emptyText="No beginner intensives scheduled right now — check back soon."
        />
      </Section>

      {/* WEEKLY COURSE */}
      <Section>
        <div className="w-full grid md:grid-cols-2 gap-16 items-center text-left">
          <AppearOnScroll delay={0}>
            <div>
              <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
                Weekly beginner course
              </p>
              <h2 className="text-[3rem] md:text-[4.4rem] font-semibold leading-[1.15] tracking-[-0.01em] mb-8">
                Build your tango, one week at a time
              </h2>
              <p className="text-[1.7rem] text-muted-foreground leading-[1.7] mb-6">
                Our ongoing weekly beginner course is the heart of learning
                tango at Tango Club Helsinki. Each week we build progressively
                on walking, embrace, connection, musicality and simple figures
                — so you leave every class feeling more comfortable on the
                dance floor.
              </p>
              <ul className="space-y-3 text-[1.6rem] text-foreground mb-8">
                <li>• 60–75 minute weekly class in central Helsinki</li>
                <li>• Rotating partners — come alone or with a friend</li>
                <li>• Warm, patient, bilingual teaching (English / Finnish)</li>
                <li>• Follow-up practica to apply what you learned</li>
              </ul>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/classes"
                  className="inline-flex items-center px-8 h-[52px] rounded-full bg-foreground text-background text-[1.5rem] font-medium hover:opacity-90 transition-opacity"
                >
                  See class schedule & pricing
                </Link>
                <Link
                  to="/registration"
                  className="inline-flex items-center px-8 h-[52px] rounded-full border border-border text-foreground text-[1.5rem] font-medium hover:bg-foreground hover:text-background transition-colors"
                >
                  Register now
                </Link>
              </div>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={150}>
            <div className="rounded-[var(--radius)] border border-border bg-card/60 backdrop-blur p-10 md:p-12 shadow-sm">
              <p className="text-[1.2rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
                Weekly Beginner Course
              </p>
              <div className="flex items-center gap-4 mb-4">
                <Calendar size={22} strokeWidth={1.5} className="text-foreground" />
                <p className="text-[2.2rem] md:text-[2.6rem] font-semibold leading-tight">
                  Thursday
                </p>
              </div>
              <div className="flex items-center gap-4 mb-8">
                <Clock size={22} strokeWidth={1.5} className="text-foreground" />
                <p className="text-[2rem] md:text-[2.2rem] font-medium">
                  19:00–20:00
                </p>
              </div>
              <div className="h-px w-full bg-border mb-8" />
              <p className="text-[1.6rem] md:text-[1.7rem] font-medium mb-3">
                Beginner Argentine Tango
              </p>
              <p className="text-[1.5rem] text-muted-foreground leading-[1.6] mb-4">
                New courses start every August.
              </p>
              <p className="text-[1.5rem] text-muted-foreground leading-[1.6]">
                If you've missed the beginning of the course, you can also join
                through one of our Beginner Intensive Workshops.
              </p>
            </div>
          </AppearOnScroll>
        </div>
      </Section>

      {/* STUDENTS DANCING PLACEHOLDER */}
      <Section>
        <AppearOnScroll delay={0}>
          <ImagePlaceholder label="Students Dancing" />
        </AppearOnScroll>
      </Section>

      {/* WHY LEARN */}
      <Section>
        <div className="w-full text-left mb-16">
          <AppearOnScroll delay={0}>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Benefits
            </p>
          </AppearOnScroll>
          <AppearOnScroll delay={100}>
            <h2 className="text-[3rem] md:text-[4.4rem] font-semibold leading-[1.15] tracking-[-0.01em] max-w-[90rem]">
              Why learn Argentine Tango?
            </h2>
          </AppearOnScroll>
        </div>
        <div className="grid w-full gap-8 md:grid-cols-2 lg:grid-cols-3 text-left">
          {whyItems.map((item, i) => (
            <AppearOnScroll key={item.title} delay={i * 60}>
              <div className="h-full p-10 rounded-[var(--radius)] border border-border bg-card/40">
                <item.icon size={32} strokeWidth={1.5} className="mb-6 text-foreground" />
                <h3 className="text-[2rem] md:text-[2.2rem] font-semibold mb-3">
                  {item.title}
                </h3>
                <p className="text-[1.5rem] text-muted-foreground leading-[1.6]">
                  {item.text}
                </p>
              </div>
            </AppearOnScroll>
          ))}
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <Section>
        <div className="w-full text-left mb-16">
          <AppearOnScroll delay={0}>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Student stories
            </p>
          </AppearOnScroll>
          <AppearOnScroll delay={100}>
            <h2 className="text-[3rem] md:text-[4.4rem] font-semibold leading-[1.15] tracking-[-0.01em] max-w-[90rem]">
              What our students say
            </h2>
          </AppearOnScroll>
        </div>
        <div className="grid w-full gap-8 md:grid-cols-3 text-left">
          {testimonials.map((t, i) => (
            <AppearOnScroll key={i} delay={i * 80}>
              <div className="h-full p-10 rounded-[var(--radius)] border border-border bg-card/40 flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-16 h-16 rounded-full bg-muted/60 border border-border flex items-center justify-center text-muted-foreground text-[1.1rem] uppercase tracking-[0.15rem]"
                    aria-hidden="true"
                  >
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-[1.6rem] font-semibold leading-tight">
                      {t.name}
                    </p>
                    <p className="text-[1.3rem] text-muted-foreground">
                      <a
                        href={t.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4"
                      >
                        Google review
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex gap-1 mb-4" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={16} className="fill-foreground text-foreground" />
                  ))}
                </div>
                <p
                  lang={t.lang}
                  className="text-[1.5rem] text-muted-foreground leading-[1.7]"
                >
                  "{t.text}"
                </p>
              </div>
            </AppearOnScroll>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="w-full text-left mb-16">
          <AppearOnScroll delay={0}>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              FAQ
            </p>
          </AppearOnScroll>
          <AppearOnScroll delay={100}>
            <h2 className="text-[3rem] md:text-[4.4rem] font-semibold leading-[1.15] tracking-[-0.01em] max-w-[90rem]">
              Learning Argentine tango — your questions answered
            </h2>
          </AppearOnScroll>
        </div>
        <div className="w-full flex flex-col divide-y divide-border border-t border-b border-border">
          {faqs.map((f, i) => (
            <AppearOnScroll key={f.q} delay={i * 60}>
              <details className="group py-8 cursor-pointer">
                <summary className="flex items-start justify-between gap-8 list-none text-left">
                  <h3 className="text-[1.9rem] md:text-[2.2rem] font-semibold leading-[1.35]">
                    {f.q}
                  </h3>
                  <span className="text-[2.4rem] leading-none text-muted-foreground transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-[1.6rem] md:text-[1.7rem] text-muted-foreground leading-[1.7] max-w-[80rem]">
                  {f.a}
                </p>
              </details>
            </AppearOnScroll>
          ))}
        </div>
      </Section>

      {/* CTA with background image placeholder */}
      <Section>
        <AppearOnScroll delay={0}>
          <div className="relative w-full overflow-hidden rounded-[var(--radius)] border border-border">
            <ImagePlaceholder
              label="Final CTA Image"
              rounded={false}
              overlay
              className="!border-0 !rounded-none"
              aspect="21/9"
            />
            <div className="absolute inset-0 flex items-center">
              <div className="w-full p-12 md:p-20 text-left">
                <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-white/70 mb-6">
                  Ready to start?
                </p>
                <h2 className="text-[3rem] md:text-[5.2rem] font-semibold leading-[1.1] tracking-[-0.01em] max-w-[90rem] mb-8 text-white">
                  Take your first Argentine tango class in Helsinki
                </h2>
                <p className="text-[1.7rem] md:text-[1.9rem] text-white/80 max-w-[70rem] mb-12 leading-[1.6]">
                  Join a try-out class, sign up for a beginner intensive, or
                  register for our weekly course. Whatever you choose, we'll
                  make sure your first step into tango is a good one.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    to="/registration"
                    className="inline-flex items-center px-8 h-[56px] rounded-full bg-white text-black text-[1.6rem] font-medium hover:opacity-90 transition-opacity"
                  >
                    Register now
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center px-8 h-[56px] rounded-full border border-white/60 text-white text-[1.6rem] font-medium hover:bg-white hover:text-black transition-colors"
                  >
                    Contact us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </AppearOnScroll>
      </Section>

      <Footer />
    </div>
  );
};

export default LearnArgentineTango;
