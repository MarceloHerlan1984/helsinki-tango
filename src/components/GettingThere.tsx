import AppearOnScroll from "@/components/AppearOnScroll";
import Img from "@/components/Img";
import {
  ENTRANCE_PHOTOS,
  ENTRANCE_VIDEOS,
  GETTING_THERE_TEXT,
  PARKING_MAP_URL,
  WALKING_ROUTE_URL,
  type GettingThereLang,
} from "@/config/gettingThere";

/**
 * "Cómo llegar" de la página de contacto: pasos desde Pasila, parking,
 * fotos de la fachada y video. Todo el contenido está en
 * `src/config/gettingThere.ts`; las fotos, el video y el paso de la entrada
 * no se muestran hasta que se completan ahí.
 */
const GettingThere = ({ lang }: { lang: GettingThereLang }) => {
  const t = GETTING_THERE_TEXT[lang];
  const steps = [...t.steps, ...(t.entranceStep ? [t.entranceStep] : []), t.lastStep];
  const linkClass =
    "mt-8 inline-block text-[1.7rem] underline underline-offset-4 transition-opacity hover:opacity-60";

  return (
    <div id="getting-there" className="mt-24 w-full scroll-mt-32 md:mt-32">
      <h2 className="mb-12 text-[3.2rem] font-semibold leading-tight tracking-tight md:text-[4.5rem]">
        {t.heading}
      </h2>

      <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <h3 className="mb-2 text-[2.2rem] font-semibold">{t.walkHeading}</h3>
          <p className="mb-8 text-[1.7rem] text-muted-foreground">{t.walkTime}</p>

          <ol className="space-y-6">
            {steps.map((step, i) => (
              <li key={step} className="flex gap-5 text-[1.7rem] leading-[1.7]">
                <span
                  aria-hidden="true"
                  className="w-8 shrink-0 font-semibold tabular-nums text-muted-foreground"
                >
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <a href={WALKING_ROUTE_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {t.routeLink}
          </a>
        </div>

        <div>
          <h3 className="mb-8 text-[2.2rem] font-semibold">{t.parkingHeading}</h3>
          <div className="space-y-5 text-[1.7rem] leading-[1.7]">
            {t.parking.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <a href={PARKING_MAP_URL[lang]} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {t.parkingLink}
          </a>
        </div>
      </div>

      {ENTRANCE_PHOTOS.length > 0 && (
        <AppearOnScroll>
          <div className="mt-20">
            <h3 className="mb-8 text-[2.2rem] font-semibold">{t.photosHeading}</h3>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {ENTRANCE_PHOTOS.map((photo) => (
                <figure key={photo.src}>
                  <Img
                    src={photo.src}
                    alt={photo.caption[lang]}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="aspect-square w-full rounded-[var(--radius)] object-cover"
                  />
                  <figcaption className="mt-3 text-[1.5rem] text-muted-foreground">
                    {photo.caption[lang]}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </AppearOnScroll>
      )}

      {ENTRANCE_VIDEOS.length > 0 && (
        <div className="mt-20">
          <h3 className="mb-8 text-[2.2rem] font-semibold">{t.videoHeading}</h3>
          <div className="grid max-w-[76rem] grid-cols-2 gap-4 sm:gap-8">
            {ENTRANCE_VIDEOS.map((video) => (
              <figure key={video.youtubeId}>
                <iframe
                  className="aspect-[9/16] w-full rounded-[var(--radius)]"
                  src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                  title={video.title[lang]}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
                <figcaption className="mt-3 text-[1.5rem] text-muted-foreground">
                  {video.title[lang]}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default GettingThere;
