import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import { pricing, weeklyClasses } from "@/data/classes";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import FAQ from "./FAQ";

const sectionTitle =
  "text-[hsl(var(--editorial-text))] w-full mb-12 pb-4 border-b border-border text-left uppercase font-semibold";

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

const Classes = () => {
  useEffect(() => {
    document.title = "Argentine Tango Classes in Helsinki — Tango Club Helsinki";
  }, []);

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
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Argentine Tango Classes · Helsinki
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h1 className="text-[3.6rem] md:text-[5.6rem] font-semibold leading-[1.15] tracking-[-0.01em] mb-10">
              Learn Argentine Tango in Helsinki
            </h1>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <div className="space-y-6 text-[1.8rem] leading-[1.8] text-muted-foreground">
              <p>
                We offer weekly beginner classes, intermediate and advanced courses, private lessons, Neotango classes
                and special workshops with international teachers throughout the year.
              </p>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <AppearOnScroll className="w-full mt-4 ">
          <img
            src="/classes/g10.jpg"
            alt="Beginner Argentine Tango class in Helsinki"
            loading="eager"
            decoding="async"
            className="w-full rounded-[var(--radius)] object-cover"
            style={{ aspectRatio: "16/9" }}
          />
        </AppearOnScroll>
      </Section>

      {/* Calendar */}
      {/* Weekly Schedule */}
      <Section>
        <h2 className={sectionTitle} style={{ letterSpacing: "0.2rem", fontSize: "1.4rem" }}>
          Weekly Argentine Tango Classes in Helsinki
        </h2>
        <p>
          We offer beginner, intermediate and advanced Argentine tango classes throughout the week, together with
          Milonga, Vals and Neotango lessons that help students expand their dancing and explore different styles. Our
          welcoming international community makes it easy to learn at your own pace, meet new people and enjoy one of
          the world's most beautiful social dances. Whether you're looking for your first Argentine tango class in
          Helsinki or want to continue developing your technique, Tango Club Helsinki offers a structured learning path
          with experienced teachers and regular opportunities to practice at milongas, workshops and special events.
        </p>
        <div className="mt-12 inline-flex rounded-full border border-border px-5 py-2 text-[1.4rem] uppercase tracking-[0.15rem] text-muted-foreground">
          Autumn Season · August 17 – December 13, 2026
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full mt-10">
          {/* Tuesday */}
          <div className="rounded-[2rem] border border-border p-8 bg-card">
            <h3 className="text-[2.8rem] font-semibold mb-8 text-center">Tuesday</h3>

            <div className="space-y-6">
              <div className="border-t border-border pt-5">
                <p className="text-[1.3rem] uppercase tracking-widest text-muted-foreground">16:00 – 17:00</p>

                <h4 className="text-[2rem] font-semibold">Women Technique</h4>

                <p className="text-[1.5rem] text-muted-foreground">Beg/Int level</p>
              </div>

              <div className="border-t border-border pt-5">
                <p className="text-[1.3rem] uppercase tracking-widest text-muted-foreground">17:00 – 18:00</p>

                <h4 className="text-[2rem] font-semibold">Tango Barre</h4>

                <p className="text-[1.5rem] text-muted-foreground">Beginner level</p>
              </div>

              <div className="border-t border-border pt-5">
                <p className="text-[1.3rem] uppercase tracking-widest text-muted-foreground">18:00 – 19:30</p>

                <h4 className="text-[2rem] font-semibold">Tango Barre Choreography</h4>

                <p className="text-[1.5rem] text-muted-foreground">Advance level</p>
              </div>
            </div>
          </div>

          {/* Thursday */}
          <div className="rounded-[2rem] border border-border p-8 bg-card">
            <h3 className="text-[2.8rem] font-semibold mb-8 text-center">Thursday</h3>

            <div className="space-y-6">
              <div className="border-t border-border pt-5">
                <p className="text-[1.3rem] uppercase tracking-widest text-muted-foreground">18:00 – 19:00</p>

                <h4 className="text-[2rem] font-semibold">Neotango</h4>

                <p className="text-[1.5rem] text-muted-foreground">Beginners</p>
              </div>

              <div className="border-t border-border pt-5">
                <p className="text-[1.3rem] uppercase tracking-widest text-muted-foreground">19:00 – 20:00</p>

                <h4 className="text-[2rem] font-semibold">Neotango</h4>

                <p className="text-[1.5rem] text-muted-foreground">Improvers</p>
              </div>
            </div>
          </div>

          {/* Sunday */}
          <div className="rounded-[2rem] border border-border p-8 bg-card">
            <h3 className="text-[2.8rem] font-semibold mb-8 text-center">Sunday</h3>

            <div className="space-y-6">
              <div className="border-t border-border pt-5">
                <p className="text-[1.3rem] uppercase tracking-widest text-muted-foreground">14:00 – 15:30</p>

                <h4 className="text-[2rem] font-semibold">Tango Barre</h4>

                <p className="text-[1.5rem] text-muted-foreground">Advance</p>
              </div>

              <div className="border-t border-border pt-5">
                <p className="text-[1.3rem] uppercase tracking-widest text-muted-foreground">16:00 – 17:00</p>

                <h4 className="text-[2rem] font-semibold">Tango Argentino</h4>

                <p className="text-[1.5rem] text-muted-foreground">Begginer</p>
              </div>
              <div className="border-t border-border pt-5">
                <p className="text-[1.3rem] uppercase tracking-widest text-muted-foreground">17:00 – 18:00</p>

                <h4 className="text-[2rem] font-semibold">Tango Argentino</h4>

                <p className="text-[1.5rem] text-muted-foreground">Int/adv</p>
              </div>
            </div>
          </div>
        </div>
      </Section>
      <Section>
        <AppearOnScroll className="w-full mt-12 mb-16">
          <img
            src="/classes/g26.jpg"
            alt="Beginner Argentine Tango class in Helsinki"
            loading="eager"
            decoding="async"
            className="w-full rounded-[var(--radius)] object-cover"
            style={{ aspectRatio: "16/9" }}
          />
        </AppearOnScroll>
      </Section>

      {/* Pricing */}
      <Section>
        <h2 className={sectionTitle} style={{ letterSpacing: "0.2rem", fontSize: "1.4rem" }}>
          Pricing
        </h2>

        <div className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pricing.map((plan) => (
            <div
              key={plan.name}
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

              <p className="relative z-10 text-[1.4rem] uppercase tracking-[0.15rem] text-muted-foreground">
                {plan.name}
              </p>

              <p
                className="
            relative z-10
            text-[3.6rem]
            font-semibold
            leading-none
            transition-transform duration-300
            group-hover:scale-110
          "
              >
                {plan.price}
              </p>

              <p className="relative z-10 text-[1.5rem] text-muted-foreground">{plan.note}</p>
            </div>
          ))}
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
      <Section className="pt-20">
        <div className="max-w-[90rem]">
          <h2
            className={sectionTitle}
            style={{
              letterSpacing: "0.2rem",
              fontSize: "1.4rem",
            }}
          >
            Why Choose Tango Club Helsinki?
          </h2>

          <div className="space-y-6 text-[1.8rem] leading-[1.8] text-muted-foreground">
            <p>
              Tango Club Helsinki offers Argentine Tango classes for complete beginners, intermediate and advanced
              dancers in a welcoming international community. Our teaching focuses on connection, musicality, body
              awareness and comfortable social dancing.
            </p>

            <p>
              Students can join weekly group classes, private lessons, Neotango courses and special workshops taught by
              international guest teachers. Throughout the year we also organize traditional milongas, neolongas and
              festivals, giving students plenty of opportunities to practice and become part of the Helsinki tango
              community.
            </p>
          </div>
        </div>
      </Section>
      <FAQ />
    </div>
  );
};

export default Classes;
