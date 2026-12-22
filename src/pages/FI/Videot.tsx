import { useState } from "react";
import HeaderFI from "@/pages/FI/HeaderFI";
import FooterFI from "@/pages/FI/FooterFI";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import { Play } from "lucide-react";
import { videos } from "@/data/classesFI";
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
const Videot = () => {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <SEO
        title="Videot | Tango Club Helsinki | Argentiinalainen tango ja Neotango"
        description="Katso Tango Club Helsinki -studion tango- ja Neotango-videoita – esityksiä, tunteja ja hetkiä yhteisömme parissa Helsingissä."
        path="/fi/videot"
      />
      <HeaderFI />
      <Section className="pt-20 md:pt-40 pb-16">
        <div className="max-w-[120rem] mx-auto">
          <AppearOnScroll>
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              Videot
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h1 className="text-[3.6rem] sm:text-[5rem] md:text-[7rem] font-semibold tracking-[-0.02em] leading-[1.05] mb-10">
              Argentiinalainen tango
              <br />
              Videot
            </h1>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <p className="text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground">
              Katso Tango Club Helsinki -studion esityksiä, demoja, tunteja,
              Neotango-tunteja, workshopeja ja seuratanssia. Videoillamme näet
              yhteisömme tunnelman, argentiinalaisen tangon kauneuden ja
              Neotangon luovuuden Helsingissä.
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
              Opi videoiden avulla
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[3rem] sm:text-[4rem] md:text-[5.4rem] font-semibold tracking-[-0.02em] leading-[1.1] mb-12">
              Tutustu argentiinalaisen tangon henkeen
            </h2>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <div className="grid lg:grid-cols-2 gap-16 text-[1.8rem] leading-[1.85] text-muted-foreground">
              <div className="space-y-8">
                <p>
                  Videokokoelmamme tarjoaa katsauksen Tango Club Helsinki
                  -studion arkeen. Alkeistunneista ja yksityistunneista
                  kansainvälisiin workshopeihin, esityksiin ja seuratanssiin –
                  jokainen video kertoo intohimostamme argentiinalaiseen
                  tangoon, Neotangoon ja eläväiseen yhteisöön, joka tuo
                  tanssijat yhteen Helsingissä.
                </p>

                <p>
                  Tutustut erilaisiin opetustyyleihin, musiikin tulkintaan,
                  otteeseen, kävelytekniikkaan ja improvisointiin sekä koet sen
                  lämminhenkisen ilmapiirin, joka tekee koulustamme suositun
                  kohtaamispaikan kaiken tasoisille tangotanssijoille.
                </p>
              </div>

              <div className="space-y-8">
                <p>
                  Monissa videoissa esiintyy vierailevia tanssinopettajia,
                  kansainvälisiä artisteja, milongoja, festivaaleja ja Tango
                  Club Helsingin järjestämiä erityistapahtumia. Ne tallentavat
                  aitoja hetkiä sekä tanssilattialta että sen ulkopuolelta ja
                  tuovat esiin argentiinalaisen tangon luovuuden, yhteyden ja
                  ilon.
                </p>

                <p>
                  Jos nämä videot innostavat sinua, tervetuloa mukaan
                  säännöllisille tunneillemme, workshopeihin, yksityistunneille
                  tai tanssitapahtumiin ja kokemaan argentiinalaisen tangon
                  taika Helsingissä itse.
                </p>
              </div>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={300}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-20">
              <Link
                to="/fi/tunnit"
                className="inline-flex items-center justify-center text-[1.6rem] font-medium px-10 h-[52px] w-full max-w-[280px] sm:w-auto sm:max-w-none rounded-full transition-colors bg-foreground text-background border border-foreground hover:bg-foreground/90"
              >
                Tutustu tunteihin
              </Link>

              <Link
                to="/events"
                className="inline-flex items-center justify-center text-[1.6rem] font-medium px-10 h-[52px] w-full max-w-[280px] sm:w-auto sm:max-w-none rounded-full transition-colors border border-foreground text-foreground hover:bg-foreground hover:text-background"
              >
                Tulevat tapahtumat
              </Link>
            </div>
          </AppearOnScroll>
        </div>
      </Section>

      <FooterFI />
    </div>
  );
};

export default Videot;
