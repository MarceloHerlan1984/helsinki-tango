import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";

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
  "/classes/g12.jpg",

  "/classes/g15.jpg",
  "/classes/g16.jpg",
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
  useEffect(() => {
    document.title = "Gallery — Tango Club Helsinki";
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Gallery — Tango Club Helsinki | Argentine Tango in Helsinki"
        description="Photo gallery from Tango Club Helsinki — classes, milongas and events at our 84 m² dance studio in Helsinki."
        path="/gallery"
      />
      <Header />

      <Section className="pt-20 md:pt-32">
        <div className="mb-24">
          <AppearOnScroll>
            <p className="text-[1.2rem] tracking-[0.35rem] uppercase text-muted-foreground mb-6">
              Gallery
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h1 className="text-[4rem] md:text-[7rem] font-semibold tracking-[-0.04em] leading-[0.95] max-w-5xl">
              Moments from the floor.
            </h1>
          </AppearOnScroll>
        </div>

        <div className="space-y-6">
          {/* Hero */}
          <div className="relative overflow-hidden rounded-[32px] aspect-[16/9]">
            <img
              src={images[0]}
              alt=""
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
                <img
                  src={src}
                  alt=""
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            ))}
          </div>

          {/* Remaining */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {images.slice(3).map((src, i) => (
              <div
                key={i}
                className="relative overflow-hidden rounded-[28px] aspect-square"
              >
                <img
                  src={src}
                  alt=""
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Footer />
    </div>
  );
};

export default Gallery;
