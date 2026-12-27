import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import { useProgressiveReveal } from "@/hooks/useProgressiveReveal";
import Img from "@/components/Img";

const images = [
  "/classes/g1.jpg",
  "/classes/g2.jpg",
  "/classes/g3.jpg",
  "/classes/g4.jpg",
  "/classes/g5.jpg",
  "/classes/g7.jpg",
  "/classes/g8.jpg",
  "/classes/g9.jpg",
  "/classes/g10.jpg",
  "/classes/g11.jpg",
  "/milongas/milonga1.jpg",
  "/milongas/milonga2.jpg",
  "/milongas/milonga3.jpg",
  "/milongas/milonga4.jpg",
  "/neolongas/g12.jpg",
  "/neolongas/neolonga1.jpg",
  "/neolongas/neolonga3.jpg",
  "/milongas/milonga5.jpg",
  "/milongas/milonga7.jpg",
  "/milongas/milonga8.jpg",
  "/milongas/milonga9.jpg",
  "/classes/g17.jpg",
  "/classes/g18.jpg",
  "/classes/g30.jpeg",
  "/classes/g31.jpeg",
  "/classes/g32.jpeg",
  "/classes/g33.jpeg",
  "/classes/g35.jpeg",

  "/classes/g37.jpeg",
  "/classes/g38.jpeg",
  "/classes/g39.jpeg",
  "/classes/g22.jpg",
];

const Gallery = () => {
  // Las 3 primeras (hero + fila secundaria) van siempre; el resto entra de a tandas.
  const rest = images.slice(3);
  const { count, sentinelRef, done } = useProgressiveReveal(rest.length);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Gallery — Tango Club Helsinki | Argentine Tango in Helsinki"
        description="Photo gallery from Tango Club Helsinki — classes, milongas and events at our 84 m² dance studio in Helsinki."
        path="/gallery"
      />
      <Header />
      <Section className="pt-20 md:pt-30 pb-10">
        <div className="max-w-[120rem] mx-auto">
          <AppearOnScroll>
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              Gallery
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h1 className="text-[3.6rem] sm:text-[5rem] md:text-[7rem] font-semibold tracking-[-0.02em] leading-[1.05] mb-10">
              Argentine Tango
              <br />
              Gallery
            </h1>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <p className="text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground">
              Discover the atmosphere of Tango Club Helsinki through moments
              captured during Argentine Tango classes, Neotango workshops,
              milongas, performances and international festivals. Every
              photograph reflects our passion for dance, connection, musicality
              and the vibrant community that comes together every week in
              Helsinki.
            </p>
          </AppearOnScroll>
        </div>
      </Section>

      <Section className="pt-20 md:pt-22">
        <div className="w-full">
          {/* Hero */}
          <div className="relative overflow-hidden rounded-[32px] aspect-[16/9]">
            <Img
              src={images[0]}
              alt=""
              sizes="100vw"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>

          {/* Secondary row */}
          <div className="grid md:grid-cols-2 gap-6">
            {images.slice(1, 3).map((src, i) => (
              <div
                key={i}
                className="relative overflow-hidden rounded-[32px] aspect-[4/5]"
              >
                <Img
                  loading="lazy"
                  decoding="async"
                  src={src}
                  alt="Argentine Tango class at Tango Club Helsinki"
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            ))}
          </div>

          {/* Remaining */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {rest.slice(0, count).map((src) => (
              <div
                key={src}
                className="relative overflow-hidden rounded-[28px] aspect-square"
              >
                <Img
                  loading="lazy"
                  decoding="async"
                  src={src}
                  alt=""
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            ))}
          </div>
          {/*
            Centinela de la tanda siguiente. Va fuera de la grilla para no
            ocupar una celda, y sin alto propio: sólo marca una posición.
          */}
          {!done && <div ref={sentinelRef} aria-hidden="true" />}
        </div>
      </Section>
      <Section className="py-20 md:py-32">
        <div className="max-w-[120rem] mx-auto">
          <AppearOnScroll>
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              Life at Tango Club Helsinki
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[3rem] sm:text-[4rem] md:text-[5.4rem] font-semibold tracking-[-0.02em] leading-[1.1] mb-12">
              More Than Just Dance Classes
            </h2>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <div className="grid lg:grid-cols-2 gap-16 text-[1.8rem] leading-[1.85] text-muted-foreground">
              <div className="space-y-8">
                <p>
                  Tango Club Helsinki is home to a growing community of dancers
                  who share a passion for Argentine Tango, Neotango and social
                  dancing. Throughout the year we organise weekly classes,
                  private lessons, workshops, milongas and international events
                  that bring together dancers from Finland and around the world.
                </p>

                <p>
                  Our gallery captures authentic moments from everyday classes,
                  beginner courses, performances, Tango Barre training, social
                  evenings and festivals. Every image reflects the welcoming
                  atmosphere that has made Tango Club Helsinki one of Finland's
                  most active Argentine Tango communities.
                </p>
              </div>

              <div className="space-y-8">
                <p>
                  Located in Helsinki, our 84 m² dance studio provides a
                  comfortable space for learning, practising and connecting
                  through dance. Whether you are taking your first tango steps
                  or have years of experience, you will find an inspiring
                  environment where technique, musicality and creativity come
                  together.
                </p>

                <p>
                  We invite you to explore these moments and experience the
                  unique atmosphere of Tango Club Helsinki by joining one of our
                  classes, workshops or social events.
                </p>
              </div>
            </div>
          </AppearOnScroll>
        </div>
      </Section>

      <Footer />
    </div>
  );
};

export default Gallery;
