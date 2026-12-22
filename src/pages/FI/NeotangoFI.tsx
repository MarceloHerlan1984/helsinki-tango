import HeaderFI from "@/pages/FI/HeaderFI";
import FooterFI from "@/pages/FI/FooterFI";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";

import BookingButton from "@/components/BookingButton";
import { Link } from "react-router-dom";
import { BOOKING_SERVICES } from "@/config/booking";
import FAQSection from "../FAQSection";
import { neotangoFaqs } from "@/data/beginnerFI";
import Img from "@/components/Img";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.tangoclubhelsinki.com/neotango#service",

    name: "Neotango-tunnit Helsingissä",

    serviceType: "Neotango Classes",

    description:
      "Viikoittaiset Neotango-tunnit, neolongat, työpajat ja kansainväliset Neotango-festivaalit Helsingissä aloittelijoille ja kokeneille argentiinalaisen tangon tanssijoille.",

    provider: {
      "@type": "DanceSchool",
      "@id": "https://www.tangoclubhelsinki.com/#dance-school",
      name: "Tango Club Helsinki",
      url: "https://www.tangoclubhelsinki.com",
    },

    areaServed: {
      "@type": "City",
      name: "Helsinki",
    },

    audience: {
      "@type": "Audience",
      audienceType:
        "Aloittelijat ja kokeneet argentiinalaisen tangon tanssijat",
    },

    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "EUR",
      url: "https://www.tangoclubhelsinki.com/neotango",
    },

    image: "https://www.tangoclubhelsinki.com/og-image.jpg",
  },

  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://www.tangoclubhelsinki.com/neotango#breadcrumb",

    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Etusivu",
        item: "https://www.tangoclubhelsinki.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Neotango",
        item: "https://www.tangoclubhelsinki.com/neotango",
      },
    ],
  },
];
function NeotangoFI() {
  return (
    <>
      <SEO
        title="Neotango Helsinki | Modernin argentiinalaisen tangon tunnit"
        description="Tutustu Neotangoon Helsingissä. Opi modernia argentiinalaista tangoa elektronisen musiikin, luovan liikkeen, tuntien, työpajojen ja tanssi-iltojen parissa."
        path="/fi/neotango"
        jsonLd={jsonLd}
      />
      <HeaderFI />
      <Section className="pt-20 md:pt-28">
        <AppearOnScroll>
          <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
            Neotango
          </p>
        </AppearOnScroll>

        <AppearOnScroll delay={100}>
          <h1 className="text-[3.8rem] md:text-[6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-20 max-w-[90rem]">
            Modernia argentiinalaista
            <br />
            tangoa Helsingissä
            <span className="ml-2 inline-block w-3 h-3 bg-red-500 rounded-full"></span>
          </h1>
        </AppearOnScroll>

        <AppearOnScroll delay={200}>
          <p className="text-[1.9rem] leading-[1.8] text-muted-foreground max-w-[90rem] mb-20">
            Tutustu Neotangoon, jossa argentiinalaisen tangon yhteys ja
            eleganssi kohtaavat nykymusiikin, luovuuden ja liikkeen vapauden.
            Liity Suomen johtavaan Neotango-yhteisöön viikoittaisilla tunneilla,
            tanssi-illoissa, työpajoissa ja kansainvälisillä festivaaleilla.
          </p>
        </AppearOnScroll>

        <AppearOnScroll delay={300}>
          <BookingButton
            service={BOOKING_SERVICES.tryOut}
            title="Varaa Neotango-tunti"
            description="Liity Neotango-yhteisöömme Helsingissä. Et tarvitse paria tai aiempaa tanssikokemusta."
          >
            Varaa kokeilutunti
          </BookingButton>
        </AppearOnScroll>
      </Section>
      <Section className="pt-8">
        <AppearOnScroll>
          <Img
            src="/classes/g7.jpg"
            alt="Pari tanssimassa Neotangoa Helsingissä"
            className="w-full rounded-[var(--radius)] object-cover"
            sizes="100vw"
          />
        </AppearOnScroll>
      </Section>
      <Section>
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <AppearOnScroll>
            <div>
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
                Tietoa Neotangosta
              </p>

              <h2 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
                Mitä on
                <br />
                Neotango?
              </h2>

              <div className="space-y-8 text-[1.9rem] leading-[1.9] text-muted-foreground">
                <p>
                  Neotango on argentiinalaisen tangon moderni tulkinta, joka
                  antaa tilaa luovuudelle mutta säilyttää yhteyden,
                  improvisaation ja musiikillisuuden, jotka tekevät tangosta
                  ainutlaatuisen.
                </p>

                <p>
                  Sen sijaan että tanssittaisiin pelkästään perinteisten
                  tango-orkestereiden tahtiin, Neotango tutkii nykymusiikkia:
                  elektronista tangoa, ambientia, trip-hopia, maailmanmusiikkia
                  ja huolella valittuja moderneja kappaleita, jotka innostavat
                  liikkumaan yhdessä uudella tavalla.
                </p>

                <p>
                  Kyse ei ole perinteisen tangon korvaamisesta, vaan sen
                  mahdollisuuksien laajentamisesta. Tanssijoita kannustetaan
                  kokeilemaan, ilmaisemaan itseään vapaasti ja löytämään uusia
                  musiikillisia kokemuksia, kun taas syleily ja kommunikaatio
                  pysyvät jokaisen tanssin ytimessä.
                </p>
              </div>
            </div>
          </AppearOnScroll>
          <AppearOnScroll delay={150}>
            <Img
              loading="lazy"
              src="/classes/g29.jpg"
              alt="Pari tanssimassa Neotangoa Helsingissä"
              className="w-full rounded-[var(--radius)] object-cover"
              sizes="100vw"
            />
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <div className="text-center max-w-[80rem] mx-auto mb-24">
          <AppearOnScroll>
            <>
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
                Miksi Neotango?
              </p>

              <h2 className="text-[4rem] md:text-[5.6rem] font-semibold tracking-[-0.02em] leading-[1.05] mb-10">
                Miksi tanssia
                <br />
                Neotangoa?
              </h2>

              <p className="text-[1.9rem] leading-[1.8] text-muted-foreground">
                Neotango tarjoaa tuoreen tavan kokea argentiinalainen tango
                säilyttäen samalla sen syleilyn, yhteyden ja improvisaation. Se
                on luova, avoin ja jatkuvasti kehittyvä.
              </p>
            </>
          </AppearOnScroll>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
          <AppearOnScroll>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <h3 className="text-[2.4rem] font-semibold mb-6">
                Luovaa vapautta
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Tutki uusia liikkeitä, musiikin tulkintaa ja omaa ilmaisua
                säilyttäen samalla sen yhteyden, joka tekee argentiinalaisesta
                tangosta ainutlaatuisen.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <h3 className="text-[2.4rem] font-semibold mb-6">
                Nykymusiikkia
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Tanssi elektronisen tangon, ambientin, trip-hopin,
                maailmanmusiikin ja modernien sävellysten tahtiin, jotka on
                valittu huolella sosiaaliseen tanssiin.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <h3 className="text-[2.4rem] font-semibold mb-6">
                Lämminhenkinen yhteisö
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Tapaa tanssijoita Suomesta ja ympäri maailmaa viikoittaisilla
                tunneilla, työpajoissa, festivaaleilla ja säännöllisissä
                Neotango-tanssi-illoissa.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={300}>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <h3 className="text-[2.4rem] font-semibold mb-6">
                Jokaiselle tanssijalle
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Olitpa täysin uusi tangon parissa tai kokenut tanssija, Neotango
                tarjoaa loputtomasti mahdollisuuksia oppia, kokeilla ja
                kehittyä.
              </p>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <div className="max-w-[90rem] mx-auto text-center mb-20">
          <AppearOnScroll>
            <>
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
                Viikoittaiset tunnit
              </p>

              <h2 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
                Tule mukaan viikoittaisille
                <br />
                Neotango-tunneillemme
              </h2>

              <p className="text-[1.9rem] leading-[1.8] text-muted-foreground">
                Otatpa vasta ensimmäisiä askeleitasi tai onko sinulla jo
                tangokokemusta, viikoittaiset tuntimme auttavat sinua
                kehittämään musiikillisuutta, improvisaatiota ja itsevarmuutta
                tanssilattialla.
              </p>
            </>
          </AppearOnScroll>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <AppearOnScroll>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <p className="text-[1.4rem] uppercase tracking-[0.25rem] text-muted-foreground mb-4">
                Sunnuntai
              </p>

              <h3 className="text-[3rem] font-semibold mb-4">Alkeistaso</h3>

              <p className="text-[1.8rem] text-muted-foreground mb-6">
                16:00 – 17:00
              </p>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Täydellinen valinta, jos Neotango tai argentiinalainen tango on
                sinulle uutta. Opi yhteyden, kävelyn, musiikillisuuden ja
                improvisaation perusteet rennossa ja lämminhenkisessä
                ympäristössä.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={150}>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <p className="text-[1.4rem] uppercase tracking-[0.25rem] text-muted-foreground mb-4">
                Torstai
              </p>

              <h3 className="text-[3rem] font-semibold mb-4">
                Keskitaso ja jatkavat
              </h3>

              <p className="text-[1.8rem] text-muted-foreground mb-6">
                19:00 – 20:00
              </p>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Laajenna liikevalikoimaasi, tutki nykymusiikkia, kehitä
                improvisaatiota ja syvennä ymmärrystäsi Neotangosta.
              </p>
            </div>
          </AppearOnScroll>
        </div>

        <AppearOnScroll>
          <div className="flex flex-wrap justify-center gap-6 mt-20">
            <BookingButton
              service={BOOKING_SERVICES.tryOut}
              title="Varaa Neotango-tunti"
              description="Tule mukaan viikoittaisille Neotango-tunneillemme Helsingissä."
            >
              Varaa kokeilutunti
            </BookingButton>

            <Link
              to="/fi/tapahtumat"
              className="inline-flex items-center justify-center text-[1.6rem] font-medium px-8 h-[50px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
            >
              Neotango-intensiivit
            </Link>

            <Link
              to="/fi/milongat"
              className="inline-flex items-center justify-center text-[1.6rem] font-medium px-8 h-[50px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
            >
              Tulevat neolongat
            </Link>
          </div>
        </AppearOnScroll>
      </Section>

      <Section>
        <div className="max-w-[90rem] mx-auto">
          <AppearOnScroll>
            <div className="text-center mb-20">
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
                Koe
              </p>

              <h2 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
                Koe
                <br />
                neolonga
              </h2>

              <p className="text-[1.9rem] leading-[1.8] text-muted-foreground max-w-[75rem] mx-auto">
                Neolonga on enemmän kuin tanssitapahtuma – se on tunnelma, jossa
                nykymusiikki, luovuus ja yhteys kohtaavat. Koe yhteisömme
                energia näiden videoiden ja tanssilattialta tallennettujen
                hetkien kautta.
              </p>
            </div>
          </AppearOnScroll>

          {/* Videos */}

          <AppearOnScroll delay={100}>
            <div className="grid lg:grid-cols-2 gap-8 mb-16">
              <iframe
                className="w-full aspect-video rounded-[var(--radius)]"
                src="https://www.youtube-nocookie.com/embed/O4SKfM8dC6M?si=9IYdR4U33lKsciz1"
                title="Neolonga Tango Club Helsinki -studiolla"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />

              <iframe
                className="w-full aspect-video rounded-[var(--radius)]"
                src="https://www.youtube-nocookie.com/embed/lEGUTYk7Zmk?si=It6BcJzCTrCricDm"
                title="Neotangon sosiaalista tanssia"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />

              <iframe
                className="w-full aspect-video rounded-[var(--radius)]"
                src="https://www.youtube-nocookie.com/embed/6wPGggj0HQM"
                title="Neolonga Tango Club Helsingissä, helmikuu"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />

              <iframe
                className="w-full aspect-video rounded-[var(--radius)]"
                src="https://www.youtube-nocookie.com/embed/gfq252DZvAU"
                title="Neolonga-ilta Helsingissä, helmikuu"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </AppearOnScroll>

          {/* Gallery */}

          <AppearOnScroll delay={200}>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
              <Img
                loading="lazy"
                src="/classes/g14.jpg"
                alt="Neolongan tanssijoita Helsingissä"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              <Img
                loading="lazy"
                src="/milongas/milonga1.jpg"
                alt="Modernin tangon sosiaalista tanssia"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              <Img
                loading="lazy"
                src="/neolongas/neolonga3.jpg"
                alt="Neotangon halloween Helsingissä"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              <Img
                loading="lazy"
                src="/neolongas/g12.jpg"
                alt="Pareja tanssimassa Neotangoa"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              <Img
                loading="lazy"
                src="/neolongas/neolonga1.jpg"
                alt="Neotangopari tanssii sinisessä ja pinkissä valossa"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              <Img
                loading="lazy"
                src="/milongas/milonga2.jpg"
                alt="Neolongan syleily pinkissä valossa Tango Club Helsingissä"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              <Img
                loading="lazy"
                src="/milongas/milonga4.jpg"
                alt="Tanssijoita neolonga-illassa Helsingissä"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              <Img
                loading="lazy"
                src="/milongas/milonga8.jpg"
                alt="Läheinen syleily helsinkiläisessä neolongassa"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              <Img
                loading="lazy"
                src="/milongas/milonga9.jpg"
                alt="Neotangotanssijoita värivaloissa"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              <Img
                loading="lazy"
                src="/classes/g4.jpg"
                alt="Pari tanssii neotangoa punaisessa valossa"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              <Img
                loading="lazy"
                src="/classes/g5.jpg"
                alt="Neotangosyleily Tango Club Helsingissä"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />

              <Img
                loading="lazy"
                src="/classes/g9.jpg"
                alt="Täysi tanssilattia neolongassa violetissa valossa"
                className="rounded-[var(--radius)] object-cover w-full aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
            </div>
          </AppearOnScroll>

          {/* CTA */}

          <AppearOnScroll delay={300}>
            <div className="flex flex-wrap justify-center gap-6">
              <Link
                to="/fi/milongat"
                className="inline-flex items-center justify-center text-[1.6rem] font-medium px-8 h-[50px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
              >
                Tulevat neolongat
              </Link>

              <Link
                to="/fi/tapahtumat"
                className="inline-flex items-center justify-center text-[1.6rem] font-medium px-8 h-[50px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
              >
                Tulevat työpajat
              </Link>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <AppearOnScroll>
            <div>
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
                Kansainväliset festivaalit
              </p>

              <h2 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
                Aurora
                <br />
                Neotango Festival
              </h2>

              <div className="space-y-8 text-[1.9rem] leading-[1.9] text-muted-foreground">
                <p>
                  Aurora Neotango Festival on Suomen ensimmäinen kansainvälinen
                  Neotango-festivaali ja yksi Tango Club Helsinki -studion
                  kunnianhimoisimmista hankkeista. Se luotiin kokoamaan yhteen
                  tanssijoita, opettajia ja DJ:itä eri puolilta Eurooppaa, ja
                  siitä on nopeasti tullut ainutlaatuinen kohtaamispaikka
                  kaikille, jotka rakastavat modernia argentiinalaista tangoa.
                </p>

                <p>
                  Olitpa täysin uusi Neotangon parissa tai jo kokenut
                  argentiinalaisen tangon tanssija, Aurora tarjoaa erinomaisen
                  tilaisuuden kehittyä. Aloittelijat voivat tutustua Neotangoon
                  aivan ensimmäisestä askeleesta lähtien kansainvälisesti
                  tunnettujen opettajien johdolla, kun taas keskitason ja
                  edistyneet tanssijat tutkivat monimutkaisempaa
                  musiikillisuutta, tekniikkaa ja luovaa improvisaatiota
                  erikoistyöpajoissa.
                </p>

                <p>
                  Työpajojen lisäksi Aurora on unohtumaton sosiaalinen kokemus.
                  Tanssi myöhään yöhön inspiroivissa neolongissa
                  kansainvälisesti arvostettujen, eri puolilta Eurooppaa
                  saapuvien DJ:iden tahtiin, löydä uutta musiikkia ja jaa
                  tanssilattia lämminhenkisen kansainvälisen yhteisön kanssa.
                </p>

                <p>
                  Ensimmäisen vuoden menestyksen jälkeen Aurora palaa toista
                  kertaa ja vakiinnuttaa Suomen asemaa tärkeänä
                  Neotango-kohteena Pohjois-Euroopassa.
                </p>

                <p>
                  Yhdessä Tallinnassa, Virossa järjestettävän Baltic Neotango
                  Festivalin kanssa Tango Club Helsinki järjestää nyt kaksi
                  kansainvälistä Neotango-festivaalia. Ne luovat tanssijoille
                  ainutlaatuisia tilaisuuksia oppia maailmanluokan artisteilta,
                  kokea poikkeuksellista musiikkia ja tulla osaksi
                  kansainvälistä yhteisöä, joka ulottuu paljon viikoittaisia
                  tunteja pidemmälle.
                </p>
              </div>

              <div className="mt-12">
                <Link
                  to="/fi/tapahtumat"
                  className="inline-flex items-center justify-center text-[1.6rem] font-medium px-8 h-[50px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
                >
                  Katso tulevat tapahtumat
                </Link>
              </div>
            </div>
          </AppearOnScroll>
          <AppearOnScroll delay={150}>
            <>
              <div className="mx-auto max-w-[38rem] overflow-hidden rounded-[var(--radius)] shadow-xl">
                <iframe
                  className="w-full aspect-[9/16]"
                  src="https://www.youtube.com/embed/O4SKfM8dC6M?si=w8ovcuzBhBDnKCzM"
                  title="Tango Barre -koreografia"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </>
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <AppearOnScroll>
            <div>
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
                Tutustu opettajaasi
              </p>

              <h2 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
                Opi kansainväliseltä
                <br />
                Neotango-opettajalta
              </h2>

              <div className="space-y-8 text-[1.9rem] leading-[1.9] text-muted-foreground">
                <p>
                  Buenos Airesissa syntynyt Alejandro Herlan on opettanut,
                  esiintynyt ja toiminut DJ:nä argentiinalaisen tangon ja
                  Neotangon parissa yli vuosikymmenen ajan eri puolilla
                  Eurooppaa. Hänen lähestymistavassaan yhdistyvät perinteisen
                  tangon aitous sekä modernin tangon luovuus ja musiikillinen
                  monipuolisuus.
                </p>

                <p>
                  Alejandro on opettanut työpajoissa ja festivaaleilla Suomessa,
                  Virossa, Ruotsissa, Norjassa, Puolassa, Ranskassa ja monissa
                  muissa maissa jakaen intohimonsa yhteyteen, musiikillisuuteen
                  ja improvisaatioon kaikentasoisten tanssijoiden kanssa.
                </p>

                <p>
                  Aurora Neotango Festivalin, Baltic Neotango Festivalin ja
                  lukuisten kansainvälisten tapahtumien perustajana ja
                  järjestäjänä hän kasvattaa edelleen Neotango-yhteisöä
                  Pohjois-Euroopassa ja tuo kansainvälisesti tunnettuja
                  artisteja Helsinkiin.
                </p>

                <p>
                  Olitpa menossa aivan ensimmäiselle Neotango-tunnillesi tai
                  haluatpa syventää tanssiasi, opit lämminhenkisessä
                  ympäristössä, jossa luovuus, tekniikka ja sosiaalisen tanssin
                  ilo kohtaavat.
                </p>
              </div>

              <div className="mt-12">
                <Link
                  to="/alejandro-herlan"
                  className="inline-flex items-center justify-center text-[1.6rem] font-medium px-8 h-[50px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
                >
                  Tutustu Alejandroon
                </Link>
              </div>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={150}>
            <div>
              <Img
                loading="lazy"
                src="/herophoto.jpeg"
                alt="Alejandro Herlan opettamassa Neotangoa Helsingissä"
                className="w-full h-[70rem] object-cover rounded-[var(--radius)]"
                sizes="100vw"
              />
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <AppearOnScroll>
          <div className="relative overflow-hidden rounded-[var(--radius)]">
            <Img
              loading="lazy"
              src="/classes/g8.jpg"
              alt="Neotangon tanssijoita Tango Club Helsinki -studiolla"
              className="w-full h-[60rem] object-cover"
              sizes="100vw"
            />

            <div className="absolute inset-0 bg-black/45 flex items-center justify-center px-10">
              <div className="text-center max-w-[80rem]">
                <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-white/80 mb-6">
                  Liity yhteisöömme
                </p>

                <h2 className="text-white text-[4.2rem] md:text-[6.5rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
                  Aloita oma
                  <br />
                  Neotango-matkasi
                </h2>

                <p className="text-[1.9rem] leading-[1.9] text-white/90 max-w-[65rem] mx-auto mb-14">
                  Löydätpä Neotangon ensimmäistä kertaa tai oletpa jo kokenut
                  argentiinalaisen tangon tanssija, sinua odottavat inspiroivat
                  opettajat, lämminhenkiset tanssijat ja unohtumattomat
                  tanssi-illat Tango Club Helsinki -studiolla.
                </p>

                <div className="flex flex-wrap justify-center gap-6">
                  <BookingButton
                    service={BOOKING_SERVICES.tryOut}
                    title="Varaa Neotango-tunti"
                    description="Tule mukaan viikoittaisille Neotango-tunneillemme Helsingissä."
                  >
                    Varaa kokeilutunti
                  </BookingButton>

                  <Link
                    to="/fi/milongat"
                    className="inline-flex items-center justify-center text-[1.6rem] font-medium px-8 h-[50px] rounded-full border border-white text-white hover:bg-white hover:text-black transition-colors"
                  >
                    Tulevat neolongat
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </AppearOnScroll>
      </Section>

      <FAQSection
        title="Usein kysytyt kysymykset"
        description="Kaikki mitä sinun tulee tietää Neotango-tunneistamme, neolongista ja Aurora Neotango Festivalista."
        faqs={neotangoFaqs}
        buttonText="Varaa kokeilutunti"
        bookingService={BOOKING_SERVICES.tryOut}
        ctaTitle="Oletko valmis kokemaan Neotangon?"
        ctaDescription="Liity lämminhenkiseen yhteisöömme Helsingissä. Otitpa vasta ensimmäisiä askeleitasi tai tanssitpa jo argentiinalaista tangoa, toivotamme sinut lämpimästi tervetulleeksi."
      />
      <FooterFI />
    </>
  );
}

export default NeotangoFI;
