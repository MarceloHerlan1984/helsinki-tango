import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Img from "@/components/Img";

export type StickyFeature = {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

type StickyFeatureShowcaseProps = {
  eyebrow?: string;
  heading?: ReactNode;
  intro?: string;
  features: StickyFeature[];
};

export default function StickyFeatureShowcase({
  eyebrow,
  heading,
  intro,
  features,
}: StickyFeatureShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const featureRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = featureRefs.current.map((element, index) => {
      if (!element) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveIndex(index);
          }
        },
        {
          rootMargin: "-35% 0px -35% 0px",
          threshold: 0,
        },
      );

      observer.observe(element);

      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, [features]);

  if (!features.length) return null;

  return (
    <section className="py-32 md:py-40">
      <div className="max-w-7xl mx-auto px-8">
        {/* Section heading */}
        {(eyebrow || heading || intro) && (
          <div className="max-w-3xl mb-24">
            {eyebrow && (
              <p className="uppercase tracking-[0.35em] text-[1.4rem] text-muted-foreground mb-6">
                {eyebrow}
              </p>
            )}

            {heading && (
              <h2 className="font-serif text-[4.5rem] md:text-[6.5rem] leading-[1.05] tracking-tight">
                {heading}
              </h2>
            )}

            {intro && (
              <p className="mt-10 text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground max-w-3xl">
                {intro}
              </p>
            )}
          </div>
        )}

        {/* DESKTOP */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Scrolling content */}
          <div>
            {features.map((feature, index) => (
              <div
                key={feature.number}
                ref={(element) => {
                  featureRefs.current[index] = element;
                }}
                className="min-h-[65vh] flex items-center py-16 first:pt-0"
              >
                <div
                  className={`max-w-xl transition-opacity duration-500 ${
                    activeIndex === index ? "opacity-100" : "opacity-35"
                  }`}
                >
                  <div className="flex items-center gap-5 mb-8">
                    <span className="text-[1.3rem] tracking-[0.25em] text-muted-foreground">
                      {feature.number}
                    </span>

                    <div className="h-px w-12 bg-border" />
                  </div>

                  <h3 className="text-[3.2rem] md:text-[4rem] leading-[1.1] font-medium tracking-tight">
                    {feature.title}
                  </h3>

                  <p className="mt-7 text-[1.8rem] leading-[1.8] text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Sticky image */}
          <div>
            <div className="sticky top-24 h-[70vh] overflow-hidden rounded-[var(--radius)]">
              {features.map((feature, index) => (
                <Img
                  key={feature.number}
                  src={feature.image}
                  alt={feature.imageAlt}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                    activeIndex === index ? "opacity-100" : "opacity-0"
                  }`}
                  loading={index === 0 ? "eager" : "lazy"}
              sizes="100vw"
            />
              ))}

              <div className="absolute bottom-6 right-6 rounded-full bg-black/50 px-4 py-2 text-sm text-white backdrop-blur-sm">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(features.length).padStart(2, "0")}
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE */}
        <div className="lg:hidden">
          {features.map((feature) => (
            <div key={feature.number} className="mb-24 last:mb-0">
              {/* Text */}
              <div className="max-w-xl">
                <div className="flex items-center gap-5 mb-6">
                  <span className="text-[1.3rem] tracking-[0.25em] text-muted-foreground">
                    {feature.number}
                  </span>

                  <div className="h-px w-12 bg-border" />
                </div>

                <h3 className="text-[3rem] md:text-[3.6rem] leading-[1.1] font-medium tracking-tight">
                  {feature.title}
                </h3>

                <p className="mt-6 text-[1.7rem] leading-[1.8] text-muted-foreground">
                  {feature.description}
                </p>
              </div>

              {/* Image directly below text */}
              <div className="mt-10 overflow-hidden rounded-[var(--radius)]">
                <Img
                  src={feature.image}
                  alt={feature.imageAlt}
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
              sizes="100vw"
            />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
