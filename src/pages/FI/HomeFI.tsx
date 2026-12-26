import HeaderFI from "@/pages/FI/HeaderFI";
import { rentalHourlyRates } from "@/data/rentStudio";
import SEO from "@/components/SEO";
import AppearOnScroll from "@/components/AppearOnScroll";
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import BeginnerCoursePromo from "@/components/BeginnerCoursePromo";
import Section from "@/components/Section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import milonga1 from "/classes/g8.jpg";
import milonga2 from "/classes/g7.jpg";
import milonga3 from "/classes/g4.jpg";
import image from "/og-image.jpg";
import FooterFI from "./FooterFI";
import Img from "@/components/Img";
import LazyVideo from "@/components/LazyVideo";


const homeJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "DanceSchool",
    name: "Tango Club Helsinki",
    url: "https://www.tangoclubhelsinki.com/fi",
    description:
      "Argentiinalaisen tangon koulu Helsingissä. Viikoittaiset tangokurssit, alkeiskurssit, milongat, työpajat ja yksityistunnit kaiken tasoisille tanssijoille.",
    image: "https://www.tangoclubhelsinki.com/og-image.jpg",
    email: "tangoclubhelsinki@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kuortaneenkatu 13B, 2nd Floor",
      postalCode: "00520",
      addressLocality: "Helsinki",
      addressCountry: "FI",
    },
    areaServed: {
      "@type": "City",
      name: "Helsinki",
    },
    priceRange: "€€",
    sameAs: [
      "https://www.instagram.com/neotangohelsinki/",
      "https://www.facebook.com/TangoClubHki/",
      "https://www.youtube.com/@neotangohelsinki",
      "https://www.tiktok.com/@tangoneohelsinki",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    name: "Tango Club Helsinki Dance Studio",
    url: "https://www.tangoclubhelsinki.com/fi/studion-vuokraus",
    description:
      "Tanssistudion vuokraus Helsingissä harjoitteluun, tanssitunneille, työpajoihin, yksityistunteihin ja tapahtumiin.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kuortaneenkatu 13B, 2nd Floor",
      postalCode: "00520",
      addressLocality: "Helsinki",
      addressCountry: "FI",
    },
    areaServed: "Helsinki",
    priceRange: `${rentalHourlyRates.individual}–${rentalHourlyRates.group} € / tunti arkisin; viikonloput ja tapahtumat hinnoitellaan tapauskohtaisesti`,
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Tango Club Helsinki",
    url: "https://www.tangoclubhelsinki.com/fi",
    inLanguage: "fi",
  },
];

const sectionTitle =
  "text-[hsl(var(--editorial-text))] w-full mb-12 pb-4 border-b border-border text-left uppercase font-semibold";

type EventRow = {
  id: string;
  title: string;
  date: string;
  location: string | null;
  image: string | null;
};

export default function HomeFI() {
  const { hash } = useLocation();

  // <ScrollToTop /> lleva cada página arriba; con ancla, se baja a la sección.
  useEffect(() => {
    if (!hash) return;
    const timer = window.setTimeout(
      () => document.getElementById(hash.slice(1))?.scrollIntoView(),
      100,
    );
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Argentiinalainen tango Helsingissä – kurssit ja milongat"
        description="Argentiinalaisen tangon kurssit, milongat ja yksityistunnit Helsingissä. Alkeiskurssit alkavat tammikuussa. Kokeiletunti 15 €. Tervetuloa!"
        path="/fi"
        jsonLd={homeJsonLd}
        image={image}
      />

      <HeaderFI />

      {/* Hero */}
      <section className="relative w-full">
        <div className="px-6 md:px-[calc(18vw-10rem)]">
          <div className="max-w-[138rem] mx-auto pt-12 md:pt-20 pb-20 md:pb-32">
            <div className="grid lg:grid-cols-[1fr_0.9fr] gap-12 lg:gap-20 items-center">
              {/* Left */}
              <div>
                <AppearOnScroll delay={0}>
                  <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-8">
                    Argentiinalainen tango · Helsinki · Suomi
                  </p>
                </AppearOnScroll>

                <AppearOnScroll delay={100}>
                  <h1 className="text-[4.2rem] md:text-[6.2rem] lg:text-[5.6rem] xl:text-[6.6rem] 2xl:text-[7rem] [overflow-wrap:normal] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
                    Argentiinalainen
                    <br />
                    tango
                    <br />
                    Helsingissä
                  </h1>
                </AppearOnScroll>

                <AppearOnScroll delay={200}>
                  <p className="text-[1.8rem] md:text-[2rem] leading-[1.6] text-muted-foreground max-w-[58rem] mb-10">
                    Tango Club Helsinki tarjoaa viikoittaisia argentiinalaisen
                    tangon kursseja, alkeiskursseja, milongoja, työpajoja ja
                    yksityistunteja Helsingin sydämessä. Opi tanssimaan
                    kokeneiden opettajien johdolla ja liity ystävälliseen
                    kansainväliseen tanssiyhteisöön.
                  </p>
                </AppearOnScroll>

                <BeginnerCoursePromo locale="fi" />

                <AppearOnScroll delay={300}>
                  <div className="flex flex-wrap gap-4">
                    <Link
                      to="/fi/tunnit"
                      className="inline-flex items-center justify-center text-[1.6rem] font-medium px-10 h-[56px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
                    >
                      Tangokurssit
                    </Link>

                    <Link
                      to="/fi/tapahtumat"
                      className="inline-flex items-center justify-center text-[1.6rem] font-medium px-10 h-[56px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
                    >
                      Tapahtumat
                    </Link>
                  </div>
                </AppearOnScroll>
              </div>

              {/* Right */}
              {/*
                Esta foto es el elemento LCP de la portada y por eso NO va
                envuelta en <AppearOnScroll>: ese componente la arranca en
                opacity 0 y la revela recién cuando React montó y el observador
                disparó, más 350 ms de espera y 400 ms de transición. En móvil
                eso empujaba el LCP casi un segundo, sin que nadie llegue a ver
                la animación: para cuando ocurre, el visitante ya está mirando
                el hueco vacío.
              */}
              <div className="relative overflow-hidden rounded-[32px] aspect-[3/5] lg:h-[72rem]">
                <Img
                  src="/herophoto.jpeg"
                  alt="Argentiinalainen tango Helsingissä"
                  width={1091}
                  height={1862}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover"
                  sizes="100vw"
                />
              </div>
            </div>
          </div>
        </div>

        {/*
          El video no se muestra en celular a propósito: son 7 MB para un loop
          decorativo, contra 519 kB que pesa toda la página. Además iOS bloquea
          el autoplay en Modo de Bajo Consumo aunque el video vaya muted y
          playsInline, así que en el peor caso se pagaban los datos para ver un
          fotograma quieto.

          `hidden` no es sólo cosmético: un elemento con display:none nunca
          intersecta, así que el IntersectionObserver de LazyVideo no dispara y
          el <source> no se monta. En móvil no se baja ni el mp4 ni el poster.
        */}
        <div className="hidden md:block px-6 md:px-[calc(18vw-10rem)]">
          <div className="max-w-[138rem] mx-auto">
            <AppearOnScroll delay={400}>
              <div className="relative w-full md:aspect-[16/9] overflow-hidden rounded-[var(--radius)] bg-muted">
                <LazyVideo
                  src="/hero1.mp4"
                  poster="/hero1-poster.jpg"
                  loadOn="hover"
                  className="absolute inset-0 w-full h-full object-cover object-[50%_25%]"
                />
              </div>
            </AppearOnScroll>
          </div>
        </div>
      </section>


      {/* Home the argtine tango */}
      <Section className="pt-10 md:pt-18">
        <div className="w-full max-w-[100rem]">
          <AppearOnScroll delay={0}>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Argentiinalainen tango · Helsinki · Suomi
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[3.6rem] md:text-[5.6rem] font-semibold leading-[1.15] tracking-[-0.01em] mb-10">
              Helsingin argentiinalaisen tangon koti
            </h2>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <div className="space-y-6 text-[1.8rem] leading-[1.8] text-muted-foreground">
              <p>
                Tango Club Helsinki tarjoaa korkeatasoisia argentiinalaisen
                tangon kursseja kaiken tasoisille tanssijoille. Olitpa
                aloittelija tai kokenut tanssija, löydät meiltä viikoittaiset
                tunnit, milongat, työpajat ja inspiroivan yhteisön.
              </p>

              <p>
                Studiomme sijaitsee osoitteessa
                <strong> Kuortaneenkatu 13B, Helsinki</strong>. Järjestämme
                säännöllisesti alkeiskursseja, jatkotunteja, neotango-iltoja
                sekä kansainvälisiä tango-opettajia ja tapahtumia ympäri vuoden.
              </p>

              <p>
                {" "}
                Argentiinalainen tango on paljon enemmän kuin tanssi – se on
                musiikkia, yhteyttä, improvisaatiota ja elämyksiä, jotka tuovat
                ihmisiä yhteen.
              </p>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <AppearOnScroll className="w-full mt-4 ">
          <Img
            src="/classes/g9.jpg"
            alt="Beginner Argentine Tango class in Helsinki"
            loading="eager"
            decoding="async"
            className="w-full rounded-[var(--radius)] object-cover"
            style={{ aspectRatio: "16/9" }}
            sizes="100vw"
          />
        </AppearOnScroll>
      </Section>
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-6 w-full">
        <Link
          to="/fi/tunnit"
          className="
      inline-flex items-center justify-center
      w-full sm:w-auto
      text-[1.6rem]
      font-medium
      px-8 md:px-12
      h-[56px]
      rounded-full
      border border-foreground
      text-foreground
      hover:bg-foreground
      hover:text-background
      transition-colors
    "
        >
          Aloita nyt
        </Link>
      </div>

      {/* Mitä argentiinalainen tango on */}
      <Section>
        <div id="mita-on-argentiinalainen-tango" className="w-full scroll-mt-40">
          <h2 className="text-[3.2rem] md:text-[4.4rem] font-semibold leading-[1.15] tracking-[-0.01em] mb-10">
            Mitä argentiinalainen tango on?
          </h2>
          <div className="max-w-[80rem] space-y-6 text-[1.8rem] leading-[1.8] text-muted-foreground">
            <p>
              Argentiinalainen tango on improvisoitu paritanssi, joka syntyi
              1800-luvun lopulla Buenos Airesin ja Montevideon satamakaupungeissa.
              Tanssissa ei ole valmista koreografiaa: viejä ehdottaa liikettä,
              seuraaja vastaa siihen, ja musiikki ohjaa molempia. Unesco lisäsi
              tangon ihmiskunnan aineettoman kulttuuriperinnön luetteloon vuonna
              2009.
            </p>
            <p>
              Samaan perheeseen kuuluu kolme rytmiä: tango, vals ja nopeampi
              milonga. Milonga tarkoittaa myös tanssi-iltaa, jossa tangoa
              tanssitaan. Tutustu tuleviin{" "}
              <Link
                to="/fi/milongat"
                className="underline underline-offset-4 text-foreground"
              >
                milongoihin Helsingissä
              </Link>
              .
            </p>
          </div>

          <h3 className="text-[2.6rem] font-semibold mt-16 mb-8">
            Argentiinalainen ja suomalainen tango – mitä eroa?
          </h3>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border p-8">
              <h4 className="text-[2rem] font-semibold mb-4">
                Argentiinalainen tango
              </h4>
              <ul className="space-y-3 text-[1.7rem] leading-[1.7] text-muted-foreground">
                <li>Askeleet, tauot ja suunnat improvisoidaan musiikkiin.</li>
                <li>Pari voi pysähtyä, kääntyä ja koristella liikettä.</li>
                <li>Ote vaihtelee tiiviistä avoimeen.</li>
                <li>Tanssitaan milongoissa.</li>
              </ul>
            </div>
            <div className="rounded-2xl border p-8">
              <h4 className="text-[2rem] font-semibold mb-4">
                Suomalainen tango
              </h4>
              <ul className="space-y-3 text-[1.7rem] leading-[1.7] text-muted-foreground">
                <li>Perustuu tasaisesti etenevään perusaskeleeseen.</li>
                <li>Pari liikkuu jatkuvasti eteenpäin tanssilattialla.</li>
                <li>Ote on tavallisesti tiivis koko tanssin ajan.</li>
                <li>Tanssitaan tanssilavoilla muiden lavatanssien rinnalla.</li>
              </ul>
            </div>
          </div>

          <h3 className="text-[2.6rem] font-semibold mt-16 mb-8">
            Näin pääset alkuun
          </h3>
          <ol className="max-w-[80rem] list-decimal pl-8 space-y-4 text-[1.8rem] leading-[1.8] text-muted-foreground">
            <li>
              Tule kokeiletunnille. Se maksaa 15 €, etkä tarvitse paria tai
              tanssikenkiä.
            </li>
            <li>
              Jatka kahdeksan viikon alkeiskurssille, jolla opit kävelyn, otteen
              ja ensimmäiset käännökset.
            </li>
            <li>Harjoittele practicoissa ja lähde ensimmäiseen milongaasi.</li>
          </ol>
          <div className="flex flex-wrap gap-4 mt-10">
            <Link
              to="/fi/aloittelijat"
              className="inline-flex items-center justify-center text-[1.6rem] font-medium px-10 h-[56px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
            >
              Opas aloittelijalle
            </Link>
            <Link
              to="/fi/paritanssikurssi"
              className="inline-flex items-center justify-center text-[1.6rem] font-medium px-10 h-[56px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
            >
              Etsitkö paritanssikurssia?
            </Link>
          </div>
        </div>
      </Section>

      {/* Upcoming events strip */}
      <Section className="pt-20 md:pt-22">
        <h2
          className="text-[hsl(var(--editorial-text))] w-full mb-12 pb-4 border-b border-border text-left"
          style={{
            letterSpacing: "0.2rem",
            textTransform: "uppercase",
            fontSize: "1.4rem",
            fontWeight: 600,
          }}
        >
          Milongat ja argentiinalaisen tangon tapahtumat Helsingissä
        </h2>

        <AppearOnScroll className="mb-14">
          <div>
            <h3>
              Tango Club Helsinki järjestää perinteisiä milongoja,
              neotango-iltoja, työpajoja ja kansainvälisiä tangotapahtumia
              ympäri vuoden. Tapahtumamme kokoavat yhteen tanssijoita
              Helsingistä, muualta Suomesta ja eri puolilta maailmaa. Koe aito
              argentiinalaisen tangon tunnelma, huippuluokan DJ:t, vierailevat
              opettajat ja lämmin tanssiyhteisö.
            </h3>
          </div>
        </AppearOnScroll>

        <div className="mt-16">
          {/* Mobile */}
          <div className="block lg:hidden">
            <img
              src={milonga1}
              alt="Milonga Helsinki"
              className="w-full h-[48rem] object-cover rounded-[32px]"
              loading="lazy"
            />
          </div>

          {/* Desktop */}
          <div className="hidden lg:grid grid-cols-3 gap-6">
            <div className="overflow-hidden rounded-[32px]">
              <img
                src={milonga1}
                alt="Milonga Helsinki"
                className="w-full h-[42rem] object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
            </div>

            <div className="overflow-hidden rounded-[32px]">
              <img
                src={milonga2}
                alt="Argentiinalainen tango Helsinki"
                className="w-full h-[42rem] object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
            </div>

            <div className="overflow-hidden rounded-[32px]">
              <img
                src={milonga3}
                alt="Tango Club Helsinki Milonga"
                className="w-full h-[42rem] object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-6 w-full">
          <Link
            to="/fi/milongat"
            className="
         inline-flex items-center justify-center
         w-full sm:w-auto
         text-[1.6rem]
         font-medium
         px-8 md:px-12
         h-[56px]
         rounded-full
         border border-foreground
         text-foreground
         hover:bg-foreground
         hover:text-background`
         transition-colors
       "
          >
            Kaikki milongat
          </Link>
        </div>
      </Section>

      <Section>
        <h2
          className={sectionTitle}
          style={{ letterSpacing: "0.2rem", fontSize: "1.4rem" }}
        >
          Viikoittaiset argentiinalaisen tangon kurssit Helsingissä
        </h2>

        <p>
          Etsitkö argentiinalaisen tangon kursseja Helsingissä? Tango Club
          Helsinki tarjoaa viikoittaisia tunteja aloittelijoille, keskitason
          tanssijoille ja edistyneille. Opetuksessa keskitytään hyvään
          perustekniikkaan, musiikillisuuteen, pariyhteyteen ja luonnolliseen
          liikkeeseen, jotta voit nauttia tanssimisesta alusta alkaen.
        </p>

        <p className="mt-6">
          Tarjoamme alkeiskursseja, viikoittaisia jatkotunteja,
          Neotango-tunteja, Tango Barrea sekä säännöllisiä milongoja ja
          työpajoja. Voit aloittaa ilman aiempaa tanssikokemusta tai kehittää jo
          olemassa olevia taitojasi kokeneiden opettajien ohjauksessa.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border p-6">
            <h4 className="text-xl font-semibold">Alkeiskurssit</h4>

            <p className="mt-3 text-muted-foreground leading-relaxed">
              Aloita argentiinalainen tango turvallisesti askel askeleelta ilman
              aiempaa kokemusta.
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <h4 className="text-xl font-semibold">Yhteys & Paritekniikka</h4>

            <p className="mt-3 text-muted-foreground leading-relaxed">
              Kehitä tasapainoa, yhteyttä pariin ja luonnollista liikkumista
              musiikin mukana.
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <h4 className="text-xl font-semibold">Musiikillisuus</h4>

            <p className="mt-3 text-muted-foreground leading-relaxed">
              Opi tulkitsemaan argentiinalaisen tangon musiikkia ja tanssimaan
              itsevarmasti erilaisiin orkestereihin.
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <h4 className="text-xl font-semibold">Improvisaatio</h4>

            <p className="mt-3 text-muted-foreground leading-relaxed">
              Opi rakentamaan oma tanssisi luonnollisesti sen sijaan, että
              muistaisit valmiita koreografioita.
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <h4 className="text-xl font-semibold">Tekniikka</h4>

            <p className="mt-3 text-muted-foreground leading-relaxed">
              Kehitä kehonhallintaa, tasapainoa ja liikelaatua jokaisella
              tunnilla.
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <h4 className="text-xl font-semibold">Milongat</h4>

            <p className="mt-3 text-muted-foreground leading-relaxed">
              Harjoittele oppimaasi oikeissa milongoissa ja tule osaksi
              Helsingin aktiivista tangoyhteisöä.
            </p>
          </div>
        </div>
        <AppearOnScroll className="w-full mt-16">
          <Img
            src="/classes/g18.jpg"
            alt="Argentiinalaisen tangon kurssi Helsingissä"
            loading="eager"
            decoding="async"
            className="w-full rounded-[var(--radius)] object-cover"
            style={{ aspectRatio: "16/9" }}
            sizes="100vw"
          />
        </AppearOnScroll>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-8 w-full">
          <Link
            to="/fi/tunnit"
            className="inline-flex items-center justify-center w-full sm:w-auto text-[1.6rem] font-medium px-8 md:px-12 h-[56px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
          >
            Katso kaikki kurssit
          </Link>
        </div>
      </Section>

      <Section>
        <h2
          className={sectionTitle}
          style={{ letterSpacing: "0.2rem", fontSize: "1.4rem" }}
        >
          Miksi Valita Tango Club Helsinki?
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          <div className="rounded-2xl border p-8">
            <h3 className="text-2xl font-semibold mb-4">
              Aloittelijaystävällinen
            </h3>

            <p className="text-muted-foreground leading-relaxed">
              Voit aloittaa ilman aiempaa tanssikokemusta tai omaa paria.
              Kurssimme sopivat kaikenikäisille ja etenevät selkeästi askel
              askeleelta.
            </p>
          </div>

          <div className="rounded-2xl border p-8">
            <h3 className="text-2xl font-semibold mb-4">
              Kansainväliset opettajat
            </h3>

            <p className="text-muted-foreground leading-relaxed">
              Opettajillamme on vuosien kokemus argentiinalaisen tangon
              opettamisesta Suomessa ja kansainvälisesti.
            </p>
          </div>

          <div className="rounded-2xl border p-8">
            <h3 className="text-2xl font-semibold mb-4">
              Aktiivinen tangoyhteisö
            </h3>

            <p className="text-muted-foreground leading-relaxed">
              Viikoittaiset tunnit, milongat, työpajat ja tapahtumat tarjoavat
              mahdollisuuden harjoitella ja tutustua uusiin ihmisiin.
            </p>
          </div>

          <div className="rounded-2xl border p-8">
            <h3 className="text-2xl font-semibold mb-4">Kaikille Tasoille</h3>

            <p className="text-muted-foreground leading-relaxed">
              Tarjoamme kursseja aloittelijoille, keskitason tanssijoille ja
              edistyneille sekä yksityistunteja henkilökohtaiseen oppimiseen.
            </p>
          </div>

          <div className="rounded-2xl border p-8">
            <h3 className="text-2xl font-semibold mb-4">
              Moderni tanssistudio
            </h3>

            <p className="text-muted-foreground leading-relaxed">
              Tilava ja viihtyisä studio Helsingin Vallilassa tarjoaa
              erinomaiset puitteet oppimiseen ja tanssimiseen.
            </p>
          </div>

          <div className="rounded-2xl border p-8">
            <h3 className="text-2xl font-semibold mb-4">
              Enemmän kuin Tanssikoulu
            </h3>

            <p className="text-muted-foreground leading-relaxed">
              Tango Club Helsinki on yhteisö, jossa voit oppia, kehittyä ja
              löytää uusia ystäviä yhteisen harrastuksen parissa.
            </p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-6 w-full">
          <Link
            to="/fi/tunnit"
            className="
      inline-flex items-center justify-center
      w-full sm:w-auto
      text-[1.6rem]
      font-medium
      px-8 md:px-12
      h-[56px]
      rounded-full
      border border-foreground
      text-foreground
      hover:bg-foreground
      hover:text-background
      transition-colors
    "
          >
            Aloita nyt
          </Link>
        </div>
      </Section>

      <Section>
        <h2
          className={sectionTitle}
          style={{ letterSpacing: "0.2rem", fontSize: "1.4rem" }}
        >
          Aloita argentiinalainen tango tänään
        </h2>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="mb-8">
              Jokainen voi oppia tanssimaan argentiinalaista tangoa.
            </h3>

            <p className="mb-6">
              Et tarvitse aiempaa tanssikokemusta aloittaaksesi. Kurssimme on
              suunniteltu niin, että opit rauhallisesti askel askeleelta
              ammattitaitoisten opettajien johdolla.
            </p>

            <p className="mb-6">
              Argentiinalainen tango kehittää tasapainoa, musiikillisuutta,
              kehonhallintaa ja yhteyttä parin kanssa. Samalla tutustut uusiin
              ihmisiin ja pääset osaksi aktiivista tanssiyhteisöä Helsingissä.
            </p>

            <ul className="space-y-4 mt-10">
              <li>✓ Ei tarvitse omaa paria</li>

              <li>✓ Aloittelijoille ja kaikille tasoille</li>

              <li>✓ Ystävällinen kansainvälinen yhteisö</li>

              <li>✓ Viikoittaiset tunnit ympäri vuoden</li>
            </ul>

            <div className="mt-10 flex gap-4 flex-wrap">
              <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-6 w-full">
                <Link
                  to="/fi/tunnit"
                  className="
      inline-flex items-center justify-center
      w-full sm:w-auto
      text-[1.6rem]
      font-medium
      px-8 md:px-12
      h-[56px]
      rounded-full
      border border-foreground
      text-foreground
      hover:bg-foreground
      hover:text-background
      transition-colors
    "
                >
                  Aloita nyt
                </Link>
              </div>
            </div>
          </div>

          <AppearOnScroll>
            <img
              loading="lazy"
              src={"/classes/g1.jpg"}
              alt="Argentiinalaisen tangon alkeiskurssi Helsingissä"
              className="rounded-[32px] object-cover w-full"
            />
          </AppearOnScroll>
        </div>
      </Section>

      {/* Tanssisalin vuokraus */}
      <Section>
        <div className="w-full rounded-2xl border p-8 md:p-12">
          <h2 className="text-[3rem] md:text-[3.6rem] font-semibold leading-[1.15] mb-6">
            Tanssisalin vuokraus Pasilassa
          </h2>
          <p className="max-w-[80rem] text-[1.8rem] leading-[1.8] text-muted-foreground mb-10">
            Vuokraamme 84 m²:n tanssisalia tunteihin, harjoituksiin, työpajoihin
            ja kuvauksiin. Salissa on puulattia, suuret peilit ja
            LED-valaistus. Hinta arkisin alkaen {rentalHourlyRates.individual} €
            tunnilta.
          </p>
          <Link
            to="/fi/studion-vuokraus"
            className="inline-flex items-center justify-center text-[1.6rem] font-medium px-10 h-[56px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
          >
            Katso sali ja hinnat
          </Link>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section>
        <div className="max-w-[80rem] w-full mx-auto">
          <AppearOnScroll>
            <div>
              <div className="text-center max-w-[70rem] mx-auto mb-[4rem]">
                <h2 className="text-[3rem] md:text-[3.6rem] font-bold">
                  Usein kysytyt kysymykset argentiinalaisesta tangosta
                  Helsingissä
                </h2>
              </div>

              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="faq-1" className="border-b border-border">
                  <AccordionTrigger className="text-[1.8rem] md:text-[2rem] font-medium text-left hover:no-underline py-6">
                    Tarvitsenko oman parin?
                  </AccordionTrigger>

                  <AccordionContent className="text-[1.6rem] leading-[1.8] text-muted-foreground pb-6">
                    Et tarvitse. Voit osallistua argentiinalaisen tangon
                    kursseille myös ilman omaa paria. Vaihdamme pareja tunneilla
                    tarvittaessa, jotta kaikki pääsevät harjoittelemaan rennossa
                    ja kannustavassa ilmapiirissä.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="faq-2" className="border-b border-border">
                  <AccordionTrigger className="text-[1.8rem] md:text-[2rem] font-medium text-left hover:no-underline py-6">
                    Voinko aloittaa ilman aiempaa tanssikokemusta?
                  </AccordionTrigger>

                  <AccordionContent className="text-[1.6rem] leading-[1.8] text-muted-foreground pb-6">
                    Kyllä. Alkeiskurssimme on suunniteltu täysin
                    aloittelijoille. Opit perusteet askel askeleelta kokeneiden
                    opettajien johdolla.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="faq-3" className="border-b border-border">
                  <AccordionTrigger className="text-[1.8rem] md:text-[2rem] font-medium text-left hover:no-underline py-6">
                    Mikä on argentiinalainen tango?
                  </AccordionTrigger>

                  <AccordionContent className="text-[1.6rem] leading-[1.8] text-muted-foreground pb-6">
                    Argentiinalainen tango on Buenos Airesista lähtöisin oleva
                    paritanssi, joka perustuu improvisaatioon, musiikillisuuteen
                    ja hyvään yhteyteen tanssiparin kanssa.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="faq-4" className="border-b border-border">
                  <AccordionTrigger className="text-[1.8rem] md:text-[2rem] font-medium text-left hover:no-underline py-6">
                    Mikä on argentiinalaisen tangon ja suomalaisen tangon ero?
                  </AccordionTrigger>

                  <AccordionContent className="text-[1.6rem] leading-[1.8] text-muted-foreground pb-6">
                    Argentiinalainen tango perustuu improvisaatioon,
                    musiikillisuuteen ja parin väliseen yhteyteen. Suomalainen
                    tango etenee tasaisemmin perusaskeleen varassa, ja sitä
                    tanssitaan tanssilavoilla muiden lavatanssien rinnalla. Molemmilla on oma ainutlaatuinen
                    historiansa ja tanssityylinsä.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="faq-5" className="border-b border-border">
                  <AccordionTrigger className="text-[1.8rem] md:text-[2rem] font-medium text-left hover:no-underline py-6">
                    Missä Tango Club Helsinki sijaitsee?
                  </AccordionTrigger>

                  <AccordionContent className="text-[1.6rem] leading-[1.8] text-muted-foreground pb-6">
                    Studiomme sijaitsee osoitteessa Kuortaneenkatu 13B,
                    Helsingissä. Sinne on helppo saapua julkisilla
                    liikennevälineillä sekä autolla.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="faq-6" className="border-b border-border">
                  <AccordionTrigger className="text-[1.8rem] md:text-[2rem] font-medium text-left hover:no-underline py-6">
                    Kuinka paljon tangokurssi maksaa?
                  </AccordionTrigger>

                  <AccordionContent className="text-[1.6rem] leading-[1.8] text-muted-foreground pb-6">
                    Kurssien hinnat vaihtelevat kurssin pituuden ja sisällön
                    mukaan. Ajantasaiset hinnat löydät kurssisivultamme.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="faq-7" className="border-b border-border">
                  <AccordionTrigger className="text-[1.8rem] md:text-[2rem] font-medium text-left hover:no-underline py-6">
                    Järjestättekö milongoja ja tangoiltoja?
                  </AccordionTrigger>

                  <AccordionContent className="text-[1.6rem] leading-[1.8] text-muted-foreground pb-6">
                    Kyllä. Järjestämme säännöllisesti perinteisiä milongoja,
                    neotango-iltoja, työpajoja sekä kansainvälisiä
                    tango-tapahtumia Helsingissä.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="faq-8" className="border-b border-border">
                  <AccordionTrigger className="text-[1.8rem] md:text-[2rem] font-medium text-left hover:no-underline py-6">
                    Voinko varata yksityistunnin?
                  </AccordionTrigger>

                  <AccordionContent className="text-[1.6rem] leading-[1.8] text-muted-foreground pb-6">
                    Kyllä. Tarjoamme yksityistunteja yksittäisille oppilaille,
                    pareille sekä hääpareille. Opetus suunnitellaan aina
                    tavoitteidesi mukaan.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="faq-9" className="border-b border-border">
                  <AccordionTrigger className="text-[1.8rem] md:text-[2rem] font-medium text-left hover:no-underline py-6">
                    Mitä minun kannattaa pukea ensimmäiselle tunnille?
                  </AccordionTrigger>

                  <AccordionContent className="text-[1.6rem] leading-[1.8] text-muted-foreground pb-6">
                    Mukavat vaatteet ja kengät, joissa on helppo liikkua,
                    riittävät ensimmäiselle tunnille. Erillisiä tanssikenkiä ei
                    tarvita aloittaessa.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem
                  value="faq-10"
                  className="border-b border-border"
                >
                  <AccordionTrigger className="text-[1.8rem] md:text-[2rem] font-medium text-left hover:no-underline py-6">
                    Kuinka usein järjestätte alkeiskursseja?
                  </AccordionTrigger>

                  <AccordionContent className="text-[1.6rem] leading-[1.8] text-muted-foreground pb-6">
                    Järjestämme alkeiskursseja useita kertoja vuoden aikana sekä
                    viikoittaisia tunteja uusille oppilaille.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </AppearOnScroll>
        </div>
        <FooterFI />
      </Section>
    </div>
  );
}
