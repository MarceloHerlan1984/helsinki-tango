import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import { Play } from "lucide-react";
import { videos } from "@/data/classes";
import { Link } from "react-router-dom";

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
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <SEO
        title="Videos — Tango Club Helsinki | Argentine Tango & Neotango"
        description="Watch tango and neotango videos from Tango Club Helsinki — performances, classes and community moments in Helsinki."
        path="/videos"
      />
      <Header />
      <Section className="pt-20 md:pt-40 pb-16">
        <div className="max-w-[120rem] mx-auto">
          <AppearOnScroll>
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              Videos
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h1 className="text-[3.6rem] sm:text-[5rem] md:text-[7rem] font-semibold tracking-[-0.02em] leading-[1.05] mb-10">
              Argentine Tango
              <br />
              Videos
            </h1>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <p className="text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground">
              Watch performances, demonstrations, classes, Neotango sessions,
              workshops and social dancing from Tango Club Helsinki. Our videos
              showcase the atmosphere of our community, the beauty of Argentine
              Tango and the creativity of Neotango in Helsinki.
            </p>
          </AppearOnScroll>
        </div>
      </Section>

      <Section className="pt-20 md:pt-28">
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
      <Section className="py-20 md:py-32">
        <div className="max-w-[120rem] mx-auto">
          <AppearOnScroll>
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              Learn Through Video
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[3rem] sm:text-[4rem] md:text-[5.4rem] font-semibold tracking-[-0.02em] leading-[1.1] mb-12">
              Discover the Spirit of Argentine Tango
            </h2>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <div className="grid lg:grid-cols-2 gap-16 text-[1.8rem] leading-[1.85] text-muted-foreground">
              <div className="space-y-8">
                <p>
                  Our video collection offers a glimpse into the everyday life
                  of Tango Club Helsinki. From beginner classes and private
                  lessons to international workshops, performances and social
                  dancing, each video reflects our passion for Argentine Tango,
                  Neotango and the vibrant community that brings dancers
                  together in Helsinki.
                </p>

                <p>
                  You'll discover different teaching styles, musical
                  interpretation, embrace, walking technique and improvisation,
                  while experiencing the welcoming atmosphere that makes our
                  school a favourite meeting place for tango dancers of all
                  levels.
                </p>
              </div>

              <div className="space-y-8">
                <p>
                  Many of these videos feature guest teachers, international
                  artists, milongas, festivals and special events organised by
                  Tango Club Helsinki. They showcase authentic moments both on
                  and off the dance floor, highlighting the creativity,
                  connection and joy that define Argentine Tango.
                </p>

                <p>
                  If these videos inspire you, we invite you to join one of our
                  regular classes, workshops, private lessons or social events
                  and experience the magic of Argentine Tango in Helsinki for
                  yourself.
                </p>
              </div>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={300}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-20">
              <Link
                to="/classes"
                className="inline-flex items-center justify-center text-[1.6rem] font-medium px-10 h-[52px] w-full max-w-[280px] sm:w-auto sm:max-w-none rounded-full transition-colors bg-foreground text-background border border-foreground hover:bg-foreground/90"
              >
                Explore Classes
              </Link>

              <Link
                to="/events"
                className="inline-flex items-center justify-center text-[1.6rem] font-medium px-10 h-[52px] w-full max-w-[280px] sm:w-auto sm:max-w-none rounded-full transition-colors border border-foreground text-foreground hover:bg-foreground hover:text-background"
              >
                Upcoming Events
              </Link>
            </div>
          </AppearOnScroll>
        </div>
      </Section>

      <Footer />
    </div>
  );
};

export default Videos;
