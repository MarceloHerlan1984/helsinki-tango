import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import { pricing, youthDiscount } from "@/data/classes";
import { Link } from "react-router-dom";
import FAQ from "./FAQ";
import {
  Carousel,
  CarouselNext,
  CarouselPrevious,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Quote, Star } from "lucide-react";
import CTA from "@/components/CTA";
import Img from "@/components/Img";
import FeaturedBeginnerCourse from "@/components/FeaturedBeginnerCourse";

const sectionTitle =
  "text-[hsl(var(--editorial-text))] w-full mb-12 pb-6 border-b border-border text-left text-[3.6rem] md:text-[4rem] font-semibold leading-[1.2] tracking-[-0.01em]";

const classesJsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Argentine Tango Classes in Helsinki",
  description:
    "Structured Argentine tango classes in Helsinki for all levels — beginners, intermediate and advanced. Tango, Milonga, Vals, Neotango and Femme Technique.",
  provider: {
    "@type": "Organization",
    name: "Tango Club Helsinki",
    sameAs: "/",
  },
  areaServed: "Helsinki",
  inLanguage: "en",
};

const testimonials = [
  {
    quote:
      "I highly recommend! Skilled teachers with creative ideas and interesting international guest dancers for different levels of Argentine tango. I always feel inspired after a lesson or event❣️",
    author: "Annika Hafren",
    rating: 5,
    source: "Google",
    verified: true,
    href: "https://maps.app.goo.gl/gY8So5u737wXvkk78",
  },
  {
    quote:
      "Tango Clubilla on sydämellinen ja inspiroiva tunnelma, tasokkaita tunteja, huipputason vierailevia opettajia  hienoja milongoja ja jopa festivaali matkoja ❤️, sinusta huolehditaan aina lämpimästi!",
    author: "Beata Angervo",
    rating: 5,
    source: "Google",
    verified: true,
    href: "https://maps.app.goo.gl/BE6ubwAoDP8vWq769",
  },
  {
    quote:
      "Todella lämminhenkinen tangokoulu, jossa oppimista tukee iloinen ja hyväksyvä ilmapiiri. Pienehköt opetusryhmät, joissa jokainen saa henkilökohtaista palautetta. Ihanat osaavat opettajat, paljon myös vierailevia tähtiä. Milongoissa kaikki pääsevät tanssimaan ja kaikki ovat tervetulleita. Lämmin suositus ❤️",
    author: "Sanna Peterson",
    rating: 5,
    source: "Google",
    verified: true,
    href: "https://maps.app.goo.gl/A8rAqqMpdncZDA7p6",
  },
];

const Classes = () => {
  useEffect(() => {}, []);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Argentine Tango Classes in Helsinki — Tango Club Helsinki"
        description="Argentine tango classes for beginners and advanced dancers in Helsinki. Weekly classes in tango, milonga, vals and neotango. Try your first class today."
        path="/classes"
        jsonLd={classesJsonLd}
      />
      <Header />
      {/* Class description */}
      <Section className="pt-20 md:pt-28">
        <div className="w-full max-w-[100rem]">
          <AppearOnScroll delay={0}>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-8">
              Argentine Tango Classes · Helsinki
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h1 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.1] tracking-[-0.01em] mb-12">
              Learn Argentine Tango in Helsinki
            </h1>
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <AppearOnScroll className="w-full mt-4 ">
          <Img
            src="/classes/g10.jpg"
            alt="Beginner Argentine Tango class in Helsinki"
            loading="eager"
            decoding="async"
            className="w-full rounded-[var(--radius)] object-cover"
            style={{ aspectRatio: "16/9" }}
            sizes="100vw"
          />
        </AppearOnScroll>
      </Section>

      <FeaturedBeginnerCourse />

      {/* Calendar */}
      {/* Weekly Schedule */}

      <Section>
        <h2 className={sectionTitle}>
          Weekly Argentine Tango Classes in Helsinki
        </h2>
        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
          We offer beginner, intermediate and advanced Argentine tango classes
          throughout the week, together with Milonga, Vals and Neotango lessons
          that help students expand their dancing and explore different styles.
          Our welcoming international community makes it easy to learn at your
          own pace, meet new people and enjoy one of the world's most beautiful
          social dances. Whether you're looking for your first Argentine tango
          class in Helsinki or want to continue developing your technique, Tango
          Club Helsinki offers a structured learning path with experienced
          teachers and regular opportunities to practice at milongas, workshops
          and special events.
        </p>
        <div className="mt-12 inline-flex rounded-full border border-border px-6 py-3 text-[1.4rem] uppercase tracking-[0.2rem] text-muted-foreground">
          Autumn Season · September 1 – December 13, 2026
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full mt-10">
          {/* Tuesday */}
          <div className="rounded-[2rem] border border-border p-10 bg-card">
            <h3 className="text-[3.2rem] font-semibold mb-10 text-center leading-[1.2]">
              Tuesday
            </h3>

            <div className="space-y-6">
              <div className="border-t border-border pt-5">
                <p className="text-[1.2rem] uppercase tracking-[0.15rem] text-muted-foreground mb-2">
                  16:00 – 17:00
                </p>

                <h4 className="text-[2.4rem] font-semibold leading-[1.3]">
                  Women Technique
                </h4>

                <p className="mt-2 text-[1.4rem] text-muted-foreground">
                  Beg/Int level
                </p>
              </div>

              <div className="border-t border-border pt-5">
                <p className="text-[1.2rem] uppercase tracking-[0.15rem] text-muted-foreground mb-2">
                  17:00 – 18:00
                </p>

                <h4 className="text-[2.4rem] font-semibold leading-[1.3]">
                  Tango Barre
                </h4>

                <p className="mt-2 text-[1.4rem] text-muted-foreground">
                  Beginner level
                </p>
              </div>

              <div className="border-t border-border pt-5">
                <p className="text-[1.2rem] uppercase tracking-[0.15rem] text-muted-foreground mb-2">
                  18:00 – 19:30
                </p>

                <h4 className="text-[2.4rem] font-semibold leading-[1.3]">
                  Tango Barre Choreography
                </h4>

                <p className="mt-2 text-[1.4rem] text-muted-foreground">
                  Advance level
                </p>
              </div>
            </div>
          </div>

          {/* Thursday */}
          <div className="rounded-[2rem] border border-border p-10 bg-card">
            <h3 className="text-[3.2rem] font-semibold mb-10 text-center leading-[1.2]">
              Thursday
            </h3>

            <div className="space-y-6">
              <div className="border-t border-border pt-5">
                <p className="text-[1.2rem] uppercase tracking-[0.15rem] text-muted-foreground mb-2">
                  18:00 – 19:00
                </p>

                <h4 className="text-[2.4rem] font-semibold leading-[1.3]">
                  Tango Argentino
                </h4>

                <p className="mt-2 text-[1.4rem] text-muted-foreground">
                  Beginners
                </p>
              </div>

              <div className="border-t border-border pt-5">
                <p className="text-[1.2rem] uppercase tracking-[0.15rem] text-muted-foreground mb-2">
                  19:00 – 20:00
                </p>

                <h4 className="text-[2.4rem] font-semibold leading-[1.3]">
                  Neotango
                </h4>

                <p className="mt-2 text-[1.4rem] text-muted-foreground">
                  Improvers
                </p>
              </div>
            </div>
          </div>

          {/* Sunday */}
          <div className="rounded-[2rem] border border-border p-10 bg-card">
            <h3 className="text-[3.2rem] font-semibold mb-10 text-center leading-[1.2]">
              Sunday
            </h3>

            <div className="space-y-6">
              <div className="border-t border-border pt-5">
                <p className="text-[1.2rem] uppercase tracking-[0.15rem] text-muted-foreground mb-2">
                  14:00 – 15:30
                </p>

                <h4 className="text-[2.4rem] font-semibold leading-[1.3]">
                  Tango Barre
                </h4>

                <p className="mt-2 text-[1.4rem] text-muted-foreground">
                  Advance
                </p>
              </div>

              <div className="border-t border-border pt-5">
                <p className="text-[1.2rem] uppercase tracking-[0.15rem] text-muted-foreground mb-2">
                  16:00 – 17:00
                </p>

                <h4 className="text-[2.4rem] font-semibold leading-[1.3]">
                  Neotango{" "}
                </h4>

                <p className="mt-2 text-[1.4rem] text-muted-foreground">
                  Begginer
                </p>
              </div>
              <div className="border-t border-border pt-5">
                <p className="text-[1.2rem] uppercase tracking-[0.15rem] text-muted-foreground mb-2">
                  17:00 – 18:00
                </p>

                <h4 className="text-[2.4rem] font-semibold leading-[1.3]">
                  Tango Argentino
                </h4>

                <p className="mt-2 text-[1.4rem] text-muted-foreground">
                  Int/adv
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>
      <Section>
        <AppearOnScroll className="w-full mt-12 mb-16">
          <Img
            src="/classes/g26.jpg"
            alt="Beginner Argentine Tango class in Helsinki"
            loading="eager"
            decoding="async"
            className="w-full rounded-[var(--radius)] object-cover"
            style={{ aspectRatio: "16/9" }}
            sizes="100vw"
          />
        </AppearOnScroll>
      </Section>

      {/* Pricing */}
      <Section>
        <h2 className={sectionTitle}>Pricing</h2>

        <div className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pricing.map((plan) => (
            <div
              key={`${plan.name}-${plan.price}`}
              className="
          group
          relative
          overflow-hidden
          rounded-[var(--radius)]
          border border-border
          p-8
          flex flex-col
          items-center
          text-center
          gap-3
          transition-all
          duration-500
          hover:-translate-y-2
          hover:shadow-2xl
        "
            >
              {/* Neon gradient background */}
              <div
                className="
            absolute inset-0
            opacity-0
            transition-opacity duration-500
            group-hover:opacity-100
            bg-gradient-to-br
            from-fuchsia-500/15
            via-purple-500/20
            to-cyan-400/15
          "
              />

              {/* Glow effect */}
              <div
                className="
            absolute inset-0
            rounded-[var(--radius)]
            opacity-0
            transition-opacity duration-500
            group-hover:opacity-100
            shadow-[0_0_40px_rgba(168,85,247,0.35)]
          "
              />

              <p className="relative z-10 text-[1.4rem] uppercase tracking-[0.2rem] text-muted-foreground">
                {plan.name}
              </p>

              <p
                className="
            relative z-10
            text-[4rem]
            font-semibold
            leading-none
            transition-transform duration-300
            group-hover:scale-110
          "
              >
                {plan.price}
              </p>

              <p className="relative z-10 text-[1.8rem] text-muted-foreground">
                {plan.note}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-full border border-accent/40 bg-accent/10 px-8 py-4 text-center">
            <p className="text-[1.4rem] font-semibold uppercase tracking-[0.16rem] text-accent">
              {youthDiscount.name}
            </p>
            <p className="text-[2rem] font-semibold text-accent">
              {youthDiscount.price}
            </p>
            <p className="text-[1.6rem] text-muted-foreground">
              {youthDiscount.note}
            </p>
          </div>
        </div>
        <AppearOnScroll delay={300} className="mt-9">
          <div className="flex flex-wrap gap-4 ">
            <Link
              to="/registration"
              className="inline-flex items-center justify-center text-[1.6rem] font-medium px-10 h-[56px] rounded-full bg-foreground text-background hover:opacity-90 transition-opacity"
            >
              Register to lessons
            </Link>
          </div>
        </AppearOnScroll>
      </Section>

      <Section>
        <h2 className={sectionTitle}>Why Learn Argentine Tango?</h2>
        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
          Argentine Tango is much more than a dance. Born in the neighborhoods
          of Buenos Aires, it is a unique form of communication built on
          connection, musicality and improvisation. Rather than memorising long
          choreographies, tango teaches you to listen, adapt and move naturally
          with another person, making every dance different and every embrace a
          new conversation.
        </p>
        <br />
        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
          Learning Argentine Tango also provides benefits that go far beyond the
          dance floor. It improves coordination, confidence and concentration
          while encouraging mindfulness and genuine human connection. Many
          people join simply looking for a new hobby, but soon discover an
          international community where friendships are formed through music,
          movement and shared experiences.
        </p>
      </Section>

      <Section className="pt-20">
        <div>
          <h2 className={sectionTitle}>Our Teaching Method</h2>

          <div className="max-w-[80rem] space-y-8 text-[1.8rem] leading-[1.9] text-muted-foreground">
            <p>
              Our teaching philosophy is built around the authentic principles
              of Argentine Tango as it is danced socially in Buenos Aires.
              Rather than focusing on memorising complicated figures, we help
              students develop the fundamental skills that make social dancing
              comfortable, enjoyable and expressive.
            </p>

            <p>
              Every class begins with the essentials: posture, balance, walking,
              embrace and connection. As students become more confident, we
              gradually introduce musicality, navigation, improvisation and
              partner communication. This structured approach allows dancers to
              build a solid foundation before exploring more complex movements
              and personal expression.
            </p>

            <p>
              We believe that every student learns differently. Our classes
              provide a supportive environment where beginners feel comfortable
              taking their first steps, while experienced dancers continue
              refining technique, musical interpretation and social dancing
              skills. Individual feedback and clear explanations help every
              student progress at their own pace.
            </p>

            <p>
              Above all, our goal is to help students become confident social
              dancers. Argentine Tango is a dance that grows through practice,
              shared experiences and connection with others. By combining
              authentic teaching, regular classes, milongas, workshops and
              international guest teachers, we create an environment where
              learning continues both inside and outside the classroom.
            </p>
          </div>
        </div>
      </Section>
      <Section className="pt-20">
        <div className="max-w-[120rem] mx-auto">
          <div className="max-w-[90rem] mb-14">
            <h2 className={sectionTitle}>Meet Our Teachers</h2>

            <p className="mt-8 max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
              Learn from experienced teachers who combine authentic Argentine
              Tango traditions with years of international teaching,
              performances and social dancing.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Alejandro */}
            <a
              href="/alejandro-herlan"
              className="group overflow-hidden rounded-[var(--radius)] border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Img
                  loading="lazy"
                  src="/classes/ale4.jpg"
                  alt="Alejandro Herlan"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="100vw"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute bottom-0 p-8 text-white">
                  <h3 className="font-serif text-[3.2rem] leading-[1.2]">
                    Alejandro Herlan
                  </h3>

                  <p className="mt-3 text-[1.4rem] uppercase tracking-[0.15rem] text-white/70">
                    Argentine Tango Teacher
                  </p>
                </div>
              </div>

              <div className="p-8">
                <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
                  Born in Buenos Aires, Alejandro has taught Argentine Tango in
                  more than sixteen countries, combining authentic tradition
                  with modern teaching methods and decades of international
                  experience.
                </p>

                <div className="mt-8 inline-flex items-center gap-2 text-[1.4rem] uppercase tracking-[0.15rem] font-medium">
                  Learn More
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </a>

            {/* Anna */}
            <a
              href="/about"
              className="group overflow-hidden rounded-[var(--radius)] border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Img
                  loading="lazy"
                  src="/classes/hanna.jpg"
                  alt="Anna Koroleva-Herlan"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="100vw"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute bottom-0 p-8 text-white">
                  <h3 className="font-serif text-[3.2rem] leading-[1.2]">
                    Anna Koroleva De Herlan
                  </h3>

                  <p className="mt-3 text-[1.4rem] uppercase tracking-[0.15rem] text-white/70">
                    Argentine Tango Teacher
                  </p>
                </div>
              </div>

              <div className="p-8">
                <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
                  Anna combines elegance, creativity and warmth, creating a
                  welcoming learning environment where students of every level
                  can grow with confidence.
                </p>

                <div className="mt-8 inline-flex items-center gap-2 text-[1.4rem] uppercase tracking-[0.15rem] font-medium">
                  Learn More
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </Section>

      <Section className="mt-10">
        <AppearOnScroll>
          <div>
            <h2 className={sectionTitle}>What You'll Learn ⭐⭐⭐⭐⭐</h2>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <div className="rounded-[var(--radius)] border p-8">
                <h3 className="text-[3.2rem] font-semibold leading-[1.2]">
                  BEGINNER
                </h3>
                <p className="mt-8 max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
                  ✓ Walking ✓ Embrace ✓ Posture ✓ Rhythm ✓ Connection
                </p>
              </div>

              <div className="rounded-[var(--radius)] border p-8">
                <h3 className="text-[3.2rem] font-semibold leading-[1.2]">
                  INTERMEDIATE
                </h3>
                <p className="mt-8 max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
                  ✓ Musicality ✓ Navigation ✓ Turns ✓ Social Dancing ✓
                  Confidence
                </p>
              </div>

              <div className="rounded-[var(--radius)] border p-8">
                <h3 className="text-[3.2rem] font-semibold leading-[1.2]">
                  ADVANCED
                </h3>
                <p className="mt-8 max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
                  ✓ Interpretation ✓ Dynamics ✓ Advanced Vocabulary ✓ Floorcraft
                  ✓ Personal Style
                </p>
              </div>
            </div>
          </div>
        </AppearOnScroll>
      </Section>

      <Section>
        <div className="space-y-20">
          <div className="grid md:grid-cols-[8rem_1fr] gap-8 items-start">
            <div className="font-serif text-[5.6rem] leading-none text-primary/30">
              01
            </div>

            <div>
              <h3 className="font-serif text-[3.2rem] leading-[1.25] mb-6">
                Take Your First Steps
              </h3>

              <p className="max-w-[70rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
                Every dancer starts somewhere. Your first classes introduce the
                embrace, walking, posture and the basic principles of Argentine
                Tango in a relaxed and supportive environment where you can
                learn at your own pace.
              </p>
            </div>
          </div>

          <div className="border-t border-border" />

          <div className="grid md:grid-cols-[8rem_1fr] gap-8 items-start">
            <div className="font-serif text-[5.6rem] leading-none text-primary/30">
              02
            </div>

            <div>
              <h3 className="font-serif text-[3.2rem] leading-[1.25] mb-6">
                Build Confidence
              </h3>

              <p className="max-w-[70rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
                As your technique develops, you'll gain confidence through
                regular classes, musicality exercises and social dancing skills.
                Every week builds naturally on the previous one, allowing you to
                progress comfortably without feeling overwhelmed.
              </p>
            </div>
          </div>

          <div className="border-t border-border" />

          <div className="grid md:grid-cols-[8rem_1fr] gap-8 items-start">
            <div className="font-serif text-[5.6rem] leading-none text-primary/30">
              03
            </div>

            <div>
              <h3 className="font-serif text-[3.2rem] leading-[1.25] mb-6">
                Join the Community
              </h3>

              <p className="max-w-[70rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
                Practice your new skills at milongas, workshops and social
                events where dancers of every level share the same dance floor.
                These experiences help transform what you learn in class into
                natural, enjoyable social dancing.
              </p>
            </div>
          </div>

          <div className="border-t border-border" />

          <div className="grid md:grid-cols-[8rem_1fr] gap-8 items-start">
            <div className="font-serif text-[5.6rem] leading-none text-primary/30">
              04
            </div>

            <div>
              <h3 className="font-serif text-[3.2rem] leading-[1.25] mb-6">
                Keep Growing
              </h3>

              <p className="max-w-[70rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
                Argentine Tango is a lifelong journey. Weekly classes, private
                lessons, international workshops and festivals provide endless
                opportunities to refine your technique, deepen your musicality
                and enjoy one of the world's most rewarding social dances.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section className="py-32">
        <div className="max-w-[120rem] mx-auto">
          <div className="max-w-[90rem] mx-auto text-center mb-28">
            <h2 className="font-serif text-[5.6rem] md:text-[7rem] leading-[1.05] tracking-tight">
              More than a dance school.
            </h2>

            <p className="mt-10 text-[1.8rem] leading-[1.9] text-muted-foreground max-w-[70rem] mx-auto">
              Tango Club Helsinki combines authentic Argentine Tango with an
              international community, world-class teachers and a welcoming
              atmosphere where dancers continue learning long after the class
              ends.
            </p>
          </div>

          <div className="grid gap-24">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <p className="uppercase tracking-[0.3rem] text-[1.4rem] text-muted-foreground mb-6">
                  Authenticity
                </p>

                <h3 className="font-serif text-[4rem] leading-[1.2]">
                  Learn from teachers connected to the birthplace of Argentine
                  Tango.
                </h3>
              </div>

              <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
                Our teaching is inspired by the social tango culture of Buenos
                Aires, combining authentic tradition with modern teaching
                methods that help students become confident social dancers.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <p className="uppercase tracking-[0.3rem] text-[1.4rem] text-muted-foreground mb-6">
                  Community
                </p>

                <h3 className="font-serif text-[4rem] leading-[1.2]">
                  A welcoming international community.
                </h3>
              </div>

              <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
                Students from Finland and around the world come together through
                weekly classes, milongas, festivals and workshops, creating
                friendships that extend far beyond the dance floor.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <p className="uppercase tracking-[0.3rem] text-[1.4rem] text-muted-foreground mb-6">
                  Experience
                </p>

                <h3 className="font-serif text-[4rem] leading-[1.2]">
                  Learn. Dance. Grow.
                </h3>
              </div>

              <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
                Weekly milongas, international guest teachers, festivals and
                regular social events give every student the opportunity to
                practice, improve and become part of one of Finland's most
                active Argentine Tango communities.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section className="py-24">
        <AppearOnScroll className="w-full max-w-[120rem] mx-auto">
          <>
            <div className="max-w-[90rem] mx-auto text-center mb-16">
              <h2 className="font-serif text-[5.6rem] md:text-[7rem] leading-[1.05] tracking-tight">
                What Our Students Say
              </h2>

              <p className="mt-10 text-[1.8rem] leading-[1.9] text-muted-foreground max-w-[70rem] mx-auto">
                Every review below comes directly from our Google Business
                Profile. Discover why students from Finland and around the world
                choose Tango Club Helsinki.
              </p>
            </div>

            <Carousel opts={{ align: "start", loop: true }} className="w-full">
              <CarouselContent>
                {testimonials.map((t, i) => (
                  <CarouselItem key={i} className="md:basis-1/2 xl:basis-1/3">
                    <a
                      href={t.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full flex-col rounded-[var(--radius)] border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-2xl"
                    >
                      <div className="mb-6 flex items-center justify-between">
                        <div className="flex gap-1">
                          {Array.from({ length: 5 }).map((_, s) => (
                            <Star
                              key={s}
                              size={16}
                              className={
                                s < (t.rating ?? 0)
                                  ? "fill-yellow-500 text-yellow-500"
                                  : "text-muted-foreground/20"
                              }
                            />
                          ))}
                        </div>

                        {t.verified && (
                          <span className="rounded-full bg-primary/10 px-3 py-1 text-[1.2rem] font-medium text-primary">
                            ✓ Verified Google Review
                          </span>
                        )}
                      </div>

                      <Quote
                        className="mb-6 text-primary/40 transition-transform duration-300 group-hover:scale-110"
                        size={30}
                      />

                      <p className="flex-1 text-[1.8rem] leading-[1.9]">
                        "{t.quote}"
                      </p>

                      <div className="mt-10 flex items-center justify-between border-t border-border pt-6">
                        <div>
                          <div className="text-[1.8rem] font-semibold">
                            {t.author}
                          </div>

                          <div className="mt-1 text-[1.4rem] text-muted-foreground">
                            {t.source}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-[1.4rem] font-medium text-primary">
                          Read Review
                          <span className="transition-transform duration-300 group-hover:translate-x-1">
                            →
                          </span>
                        </div>
                      </div>
                    </a>
                  </CarouselItem>
                ))}
              </CarouselContent>

              <div className="hidden lg:block">
                <CarouselPrevious />
                <CarouselNext />
              </div>
            </Carousel>

            <div className="mt-14 text-center">
              <a
                href="https://maps.app.goo.gl/gY8So5u737wXvkk78"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-[1.6rem] font-medium hover:underline"
              >
                ★★★★★ Read more Google Reviews
              </a>
            </div>
          </>
        </AppearOnScroll>
      </Section>
      <CTA />
      <FAQ />
    </div>
  );
};

export default Classes;
