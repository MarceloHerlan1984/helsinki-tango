import type { ReactNode } from "react";
import Img from "@/components/Img";

export type GalleryImage = {
  src: string;
  alt: string;
};

type StudioGalleryProps = {
  eyebrow?: string;
  heading?: ReactNode;
  intro?: string;
  images: GalleryImage[];
  galleryLink?: {
    /** Texto sobre el botón; en inglés si no se indica. */
    prompt?: string;
    label: string;
    href: string;
  };
};

export default function StudioGallery({
  eyebrow,
  heading,
  intro,
  images,
  galleryLink,
}: StudioGalleryProps) {
  if (!images.length) return null;

  return (
    <section className="py-32 md:py-40">
      <div className="max-w-7xl mx-auto px-8">
        {/* Heading */}
        <div className="max-w-3xl mb-20 md:mb-24">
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

        {/* Desktop editorial gallery */}
        <div className="hidden md:grid grid-cols-12 gap-6">
          {/* Main image */}
          <div className="col-span-8 row-span-2 overflow-hidden rounded-[var(--radius)]">
            <Img
              src={images[0].src}
              alt={images[0].alt}
              className="w-full h-full min-h-[650px] object-cover transition-transform duration-700 hover:scale-[1.02]"
              loading="lazy"
              sizes="100vw"
            />
          </div>

          {/* Image 2 */}
          {images[1] && (
            <div className="col-span-4 overflow-hidden rounded-[var(--radius)]">
              <Img
                src={images[1].src}
                alt={images[1].alt}
                className="w-full h-full min-h-[310px] object-cover transition-transform duration-700 hover:scale-[1.02]"
                loading="lazy"
              sizes="100vw"
            />
            </div>
          )}

          {/* Image 3 */}
          {images[2] && (
            <div className="col-span-4 overflow-hidden rounded-[var(--radius)]">
              <Img
                src={images[2].src}
                alt={images[2].alt}
                className="w-full h-full min-h-[310px] object-cover transition-transform duration-700 hover:scale-[1.02]"
                loading="lazy"
              sizes="100vw"
            />
            </div>
          )}

          {/* Bottom row */}
          {images[3] && (
            <div className="col-span-6 overflow-hidden rounded-[var(--radius)] mt-6">
              <Img
                src={images[3].src}
                alt={images[3].alt}
                className="w-full aspect-[4/3] object-cover transition-transform duration-700 hover:scale-[1.02]"
                loading="lazy"
              sizes="100vw"
            />
            </div>
          )}

          {images[4] && (
            <div className="col-span-6 overflow-hidden rounded-[var(--radius)] mt-6">
              <Img
                src={images[4].src}
                alt={images[4].alt}
                className="w-full aspect-[4/3] object-cover transition-transform duration-700 hover:scale-[1.02]"
                loading="lazy"
              sizes="100vw"
            />
            </div>
          )}
        </div>

        {/* Mobile gallery */}
        <div className="md:hidden space-y-5">
          {images.map((image, index) => (
            <div
              key={image.src}
              className="overflow-hidden rounded-[var(--radius)]"
            >
              <Img
                src={image.src}
                alt={image.alt}
                className={`w-full object-cover ${
                  index === 0 ? "aspect-[4/3]" : "aspect-[4/3]"
                }`}
                loading={index === 0 ? "eager" : "lazy"}
              sizes="100vw"
            />
            </div>
          ))}
        </div>
        {galleryLink && (
          <div className="mt-16 flex flex-col items-center text-center">
            <p className="text-[1.7rem] md:text-[1.8rem] text-muted-foreground mb-6">
              {galleryLink.prompt ?? "Want to see more?"}
            </p>

            <a
              href={galleryLink.href}
              className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-border text-[1.5rem] font-medium hover:bg-muted/40 transition-colors"
            >
              {galleryLink.label}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
