import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import { Play } from "lucide-react";
import { videos } from "@/data/classes";
import { motion } from "framer-motion";

const YouTubeThumbnail = ({
  youtubeId,
  title,
}: {
  youtubeId: string;
  title: string;
}) => {
  const [src, setSrc] = useState(
    `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`,
  );

  return (
    <img
      src={src}
      alt={title}
      loading="lazy"
      decoding="async"
      onError={() =>
        setSrc(`https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`)
      }
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
  );
};
const Videos = () => {
  useEffect(() => {
    document.title = "Videos — Tango Club Helsinki";
  }, []);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <SEO
        title="Videos — Tango Club Helsinki | Argentine Tango & Neotango"
        description="Watch tango and neotango videos from Tango Club Helsinki — performances, classes and community moments in Helsinki."
        path="/videos"
      />
      <Header />

      <Section className="pt-20 md:pt-28">
        <div className="w-full text-left mb-16">
          <AppearOnScroll>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Videos
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h1 className="text-[3.6rem] md:text-[5.6rem] font-semibold leading-[1.15] tracking-[-0.01em] max-w-[90rem]">
              From Tango Club Helsinki
            </h1>
          </AppearOnScroll>
        </div>

        <div className="relative overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((v) => (
              <button
                key={v.id}
                onClick={() => setSelectedVideo(v.youtubeId)}
                className="group w-full text-left"
              >
                <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-black shadow-md">
                  <YouTubeThumbnail youtubeId={v.youtubeId} title={v.title} />

                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/35 transition-colors">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg transition-transform group-hover:scale-105">
                      <Play className="ml-1 h-7 w-7 fill-black text-black" />
                    </div>
                  </div>
                </div>

                <h3 className="mt-4 text-lg md:text-xl font-semibold leading-snug">
                  {v.title}
                </h3>
              </button>
            ))}
          </div>
        </div>
      </Section>

      {selectedVideo && (
        <div
          className="fixed inset-0 z-[999] bg-black/90 flex items-center justify-center p-6"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="relative w-full max-w-[460px] md:max-w-[520px]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute -top-14 right-0 text-white text-5xl hover:opacity-70 transition"
            >
              ×
            </button>

            <div className="relative aspect-[9/16] overflow-hidden rounded-[32px]">
              <iframe
                src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1`}
                title="YouTube Short"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Videos;
