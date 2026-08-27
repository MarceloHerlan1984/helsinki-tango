import { useCallback, useEffect, useState } from "react";
import Img from "@/components/Img";

interface GalleryImage {
  src: string;
  alt: string;
}

interface PhotoGalleryProps {
  title?: string;
  description?: string;
  images: GalleryImage[];
}

export default function PhotoGallery({
  title,
  description,
  images,
}: PhotoGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [loaded, setLoaded] = useState<Record<number, boolean>>({});

  const isOpen = openIndex !== null;

  const close = useCallback(() => setOpenIndex(null), []);

  const next = useCallback(() => {
    setOpenIndex((i) => (i === null ? i : (i + 1) % images.length));
  }, [images.length]);

  const prev = useCallback(() => {
    setOpenIndex((i) =>
      i === null ? i : (i - 1 + images.length) % images.length,
    );
  }, [images.length]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, close, next, prev]);

  if (!images || images.length === 0) {
    return (
      <section className="w-full py-16 text-center">
        <p className="text-sm text-neutral-500">No images to display.</p>
      </section>
    );
  }

  const active = isOpen ? images[openIndex as number] : null;

  return (
    <section className="w-full px-4 py-12 sm:px-6 lg:px-8">
      {(title || description) && (
        <header className="mx-auto mb-10 max-w-2xl text-center">
          {title && (
            <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl dark:text-neutral-50">
              {title}
            </h2>
          )}
          {description && (
            <p className="mt-3 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
              {description}
            </p>
          )}
        </header>
      )}

      <ul
        className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        role="list"
      >
        {images.map((image, index) => (
          <li key={`${image.src}-${index}`} className="list-none">
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`Open image: ${image.alt}`}
              className="group relative block w-full overflow-hidden rounded-xl bg-neutral-100 shadow-sm ring-1 ring-black/5 transition-all duration-500 ease-out hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:bg-neutral-800 dark:focus-visible:ring-neutral-100"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <Img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  onLoad={() =>
                    setLoaded((prev) => ({ ...prev, [index]: true }))
                  }
                  className={`h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] ${
                    loaded[index] ? "opacity-100 blur-0" : "opacity-0 blur-md"
                  }`}
                />
              </div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-4 text-left text-sm font-medium text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {image.alt}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {isOpen && active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          onClick={close}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm animate-in fade-in duration-200"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                aria-label="Previous image"
                className="absolute left-2 z-10 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-6"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                aria-label="Next image"
                className="absolute right-2 z-10 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </>
          )}

          <figure
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-full w-full max-w-5xl flex-col items-center gap-4"
          >
            <Img loading="lazy"
              key={active.src}
              src={active.src}
              alt={active.alt}
              className="max-h-[80vh] w-auto max-w-full rounded-lg object-contain shadow-2xl transition-opacity duration-300"
              sizes="100vw"
            />
            <figcaption className="text-center text-sm text-white/80">
              {active.alt}
              {images.length > 1 && (
                <span className="ml-2 text-white/50">
                  {(openIndex as number) + 1} / {images.length}
                </span>
              )}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
