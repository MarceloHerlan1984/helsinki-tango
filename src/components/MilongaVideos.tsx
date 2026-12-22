import AppearOnScroll from "@/components/AppearOnScroll";

export type MilongaVideo = {
  youtubeId: string;
  /** Accessible title of the player, in the page's language. */
  title: string;
};

type Props = {
  title: string;
  description?: string;
  videos: MilongaVideo[];
};

/**
 * YouTube videos from our milongas, two per row (one on phones).
 * Uses youtube-nocookie and lazy loading so the players don't slow down
 * the page until the visitor scrolls to them.
 */
const MilongaVideos = ({ title, description, videos }: Props) => (
  <div className="mt-24 w-full md:mt-32">
    <header className="mx-auto mb-10 max-w-2xl text-center">
      <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl dark:text-neutral-50">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
          {description}
        </p>
      )}
    </header>

    <AppearOnScroll>
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
        {videos.map((video) => (
          <iframe
            key={video.youtubeId}
            className="aspect-video w-full rounded-[var(--radius)]"
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
            title={video.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ))}
      </div>
    </AppearOnScroll>
  </div>
);

export default MilongaVideos;
