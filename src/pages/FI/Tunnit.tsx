import { useEffect } from "react";
import HeaderFI from "@/pages/FI/HeaderFI";
import FooterFI from "@/pages/FI/FooterFI";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import { pricing, youthDiscount } from "@/data/classesFI";
import { Link } from "react-router-dom";
import UseinKysytyt from "@/pages/FI/UseinKysytyt";
import {
  Carousel,
  CarouselNext,
  CarouselPrevious,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Quote, Star } from "lucide-react";
import CTAFI from "@/pages/FI/CTAFI";
import Img from "@/components/Img";

const sectionTitle =
  "text-[hsl(var(--editorial-text))] w-full mb-12 pb-6 border-b border-border text-left text-[3.6rem] md:text-[4rem] font-semibold leading-[1.2] tracking-[-0.01em]";

const classesJsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Argentiinalaisen tangon tunnit Helsingissä",
  description:
    "Argentiinalaisen tangon tunnit Helsingissä kaikille tasoille – aloittelijoille, keskitason tanssijoille ja edistyneille. Tango, milonga, vals, neotango ja naisten tekniikka.",
  provider: {
    "@type": "Organization",
    name: "Tango Club Helsinki",
    sameAs: "https://www.tangoclubhelsinki.com/fi",
  },
  areaServed: "Helsinki",
  inLanguage: "fi",
};

const testimonials = [
  {
    quote:
      "I highly recommend! Skilled teachers with creative ideas and interesting international guest dancers for different levels of Argentine tango. I always feel inspired after a lesson or event❣️",
    author: "Annika Hafren",
    rating: 5,
    source: "Google",
    verified: true,
    href: "https://maps.app.goo.gl/gY8So5u737wXvkk78",
  },
  {
    quote:
      "Tango Clubilla on sydämellinen ja inspiroiva tunnelma, tasokkaita tunteja, huipputason vierailevia opettajia  hienoja milongoja ja jopa festivaali matkoja ❤️, sinusta huolehditaan aina lämpimästi!",
    author: "Beata Angervo",
    rating: 5,
    source: "Google",
    verified: true,
    href: "https://maps.app.goo.gl/BE6ubwAoDP8vWq769",
  },
  {
    quote:
      "Todella lämminhenkinen tangokoulu, jossa oppimista tukee iloinen ja hyväksyvä ilmapiiri. Pienehköt opetusryhmät, joissa jokainen saa henkilökohtaista palautetta. Ihanat osaavat opettajat, paljon myös vierailevia tähtiä. Milongoissa kaikki pääsevät tanssimaan ja kaikki ovat tervetulleita. Lämmin suositus ❤️",
    author: "Sanna Peterson",
    rating: 5,
    source: "Google",
    verified: true,
    href: "https://maps.app.goo.gl/A8rAqqMpdncZDA7p6",
  },
];

const Tunnit = () => {
  useEffect(() => {}, []);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Tangokurssi Helsingissä – argentiinalaisen tangon tunnit"
        description="Etsitkö tangokurssia Helsingissä? Viikoittaiset argentiinalaisen tangon tunnit aloittelijoille ja edistyneille: tango, vals, milonga ja neotango. Hinnat ja ilmoittautuminen."
        path="/fi/tunnit"
        jsonLd={classesJsonLd}
      />
      <HeaderFI />
      {/* Class description */}
      <Section className="pt-20 md:pt-28">
        <div className="w-full max-w-[100rem]">
          <AppearOnScroll delay={0}>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-8">
              Argentiinalaisen tangon tunnit · Helsinki
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h1 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.1] tracking-[-0.01em] mb-12">
              Tangokurssi Helsingissä – opi argentiinalaista tangoa
            </h1>
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <AppearOnScroll className="w-full mt-4 ">
          <Img
            src="/classes/g10.jpg"
            alt="Argentiinalaisen tangon alkeistunti Helsingissä"
            loading="eager"
            decoding="async"
            className="w-full rounded-[var(--radius)] object-cover"
            style={{ aspectRatio: "16/9" }}
            sizes="100vw"
          />
        </AppearOnScroll>
      </Section>

      {/* Calendar */}
      {/* Weekly Schedule */}

      <Section>
        <h2 className={sectionTitle}>
          Viikoittaiset argentiinalaisen tangon tunnit Helsingissä
        </h2>
        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
          Järjestämme argentiinalaisen tangon tunteja aloittelijoille,
          keskitason tanssijoille ja edistyneille pitkin viikkoa sekä milonga-,
          vals- ja neotangotunteja, jotka auttavat oppilaita laajentamaan
          tanssiaan ja tutustumaan eri tyyleihin. Lämminhenkinen kansainvälinen
          yhteisömme tekee oppimisesta helppoa omaan tahtiin: tapaat uusia
          ihmisiä ja saat nauttia yhdestä maailman kauneimmista seuratansseista.
          Etsitpä sitten ensimmäistä argentiinalaisen tangon tuntiasi
          Helsingissä tai haluatpa kehittää tekniikkaasi edelleen, Tango Club
          Helsinki tarjoaa selkeän oppimispolun, kokeneet opettajat ja
          säännöllisiä mahdollisuuksia harjoitella milongoissa, workshopeissa ja
          erikoistapahtumissa.
        </p>
        <div className="mt-12 inline-flex rounded-full border border-border px-6 py-3 text-[1.4rem] uppercase tracking-[0.2rem] text-muted-foreground">
          Syyskausi · 1.9.–13.12.2026
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full mt-10">
          {/* Tuesday */}
          <div className="rounded-[2rem] border border-border p-10 bg-card">
            <h3 className="text-[3.2rem] font-semibold mb-10 text-center leading-[1.2]">
              Tiistai
            </h3>

            <div className="space-y-6">
              <div className="border-t border-border pt-5">
                <p className="text-[1.2rem] uppercase tracking-[0.15rem] text-muted-foreground mb-2">
                  klo 16.00–17.00
                </p>

                <h4 className="text-[2.4rem] font-semibold leading-[1.3]">
                  Naisten tekniikka
                </h4>

                <p className="mt-2 text-[1.4rem] text-muted-foreground">
                  Alkeistaso–jatkotaso
                </p>
              </div>

              <div className="border-t border-border pt-5">
                <p className="text-[1.2rem] uppercase tracking-[0.15rem] text-muted-foreground mb-2">
                  klo 17.00–18.00
                </p>

                <h4 className="text-[2.4rem] font-semibold leading-[1.3]">
                  Tango Barre
                </h4>

                <p className="mt-2 text-[1.4rem] text-muted-foreground">
                  Alkeistaso
                </p>
              </div>

              <div className="border-t border-border pt-5">
                <p className="text-[1.2rem] uppercase tracking-[0.15rem] text-muted-foreground mb-2">
                  klo 18.00–19.30
                </p>

                <h4 className="text-[2.4rem] font-semibold leading-[1.3]">
                  Tango Barre -koreografia
                </h4>

                <p className="mt-2 text-[1.4rem] text-muted-foreground">
                  Edistyneet
                </p>
              </div>
            </div>
          </div>

          {/* Thursday */}
          <div className="rounded-[2rem] border border-border p-10 bg-card">
            <h3 className="text-[3.2rem] font-semibold mb-10 text-center leading-[1.2]">
              Torstai
            </h3>

            <div className="space-y-6">
              <div className="border-t border-border pt-5">
                <p className="text-[1.2rem] uppercase tracking-[0.15rem] text-muted-foreground mb-2">
                  klo 18.00–19.00
                </p>

                <h4 className="text-[2.4rem] font-semibold leading-[1.3]">
                  Tango Argentino
                </h4>

                <p className="mt-2 text-[1.4rem] text-muted-foreground">
                  Alkeistaso
                </p>
              </div>

              <div className="border-t border-border pt-5">
                <p className="text-[1.2rem] uppercase tracking-[0.15rem] text-muted-foreground mb-2">
                  klo 19.00–20.00
                </p>

                <h4 className="text-[2.4rem] font-semibold leading-[1.3]">
                  Neotango
                </h4>

                <p className="mt-2 text-[1.4rem] text-muted-foreground">
                  Jatkotaso
                </p>
              </div>
            </div>
          </div>

          {/* Sunday */}
          <div className="rounded-[2rem] border border-border p-10 bg-card">
            <h3 className="text-[3.2rem] font-semibold mb-10 text-center leading-[1.2]">
              Sunnuntai
            </h3>

            <div className="space-y-6">
              <div className="border-t border-border pt-5">
                <p className="text-[1.2rem] uppercase tracking-[0.15rem] text-muted-foreground mb-2">
                  klo 14.00–15.30
                </p>

                <h4 className="text-[2.4rem] font-semibold leading-[1.3]">
                  Tango Barre
                </h4>

                <p className="mt-2 text-[1.4rem] text-muted-foreground">
                  Edistyneet
                </p>
              </div>

              <div className="border-t border-border pt-5">
                <p className="text-[1.2rem] uppercase tracking-[0.15rem] text-muted-foreground mb-2">
                  klo 16.00–17.00
                </p>

                <h4 className="text-[2.4rem] font-semibold leading-[1.3]">
                  Neotango{" "}
                </h4>

                <p className="mt-2 text-[1.4rem] text-muted-foreground">
                  Alkeistaso
                </p>
              </div>
              <div className="border-t border-border pt-5">
                <p className="text-[1.2rem] uppercase tracking-[0.15rem] text-muted-foreground mb-2">
                  klo 17.00–18.00
                </p>

                <h4 className="text-[2.4rem] font-semibold leading-[1.3]">
                  Tango Argentino
                </h4>

                <p className="mt-2 text-[1.4rem] text-muted-foreground">
                  Keskitaso–edistyneet
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>
      <Section>
        <AppearOnScroll className="w-full mt-12 mb-16">
          <Img
            src="/classes/g26.jpg"
            alt="Argentiinalaisen tangon alkeistunti Helsingissä"
            loading="eager"
            decoding="async"
            className="w-full rounded-[var(--radius)] object-cover"
            style={{ aspectRatio: "16/9" }}
            sizes="100vw"
          />
        </AppearOnScroll>
      </Section>

      {/* Pricing */}
      <Section>
        <h2 className={sectionTitle}>Hinnasto</h2>

        <div className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pricing.map((plan) => (
            <div
              key={`${plan.name}-${plan.price}`}
              className="
          group
          relative
          overflow-hidden
          rounded-[var(--radius)]
          border border-border
          p-8
          flex flex-col
          items-center
          text-center
          gap-3
          transition-all
          duration-500
          hover:-translate-y-2
          hover:shadow-2xl
        "
            >
              {/* Neon gradient background */}
              <div
                className="
            absolute inset-0
            opacity-0
            transition-opacity duration-500
            group-hover:opacity-100
            bg-gradient-to-br
            from-fuchsia-500/15
            via-purple-500/20
            to-cyan-400/15
          "
              />

              {/* Glow effect */}
              <div
                className="
            absolute inset-0
            rounded-[var(--radius)]
            opacity-0
            transition-opacity duration-500
            group-hover:opacity-100
            shadow-[0_0_40px_rgba(168,85,247,0.35)]
          "
              />

              <p className="relative z-10 text-[1.4rem] uppercase tracking-[0.2rem] text-muted-foreground">
                {plan.name}
              </p>

              <p
                className="
            relative z-10
            text-[4rem]
            font-semibold
            leading-none
            transition-transform duration-300
            group-hover:scale-110
          "
              >
                {plan.price}
              </p>

              <p className="relative z-10 text-[1.8rem] text-muted-foreground">
                {plan.note}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-full border border-accent/40 bg-accent/10 px-8 py-4 text-center">
            <p className="text-[1.4rem] font-semibold uppercase tracking-[0.16rem] text-accent">
              {youthDiscount.name}
            </p>
            <p className="text-[2rem] font-semibold text-accent">
              {youthDiscount.price}
            </p>
            <p className="text-[1.6rem] text-muted-foreground">
              {youthDiscount.note}
            </p>
          </div>
        </div>
        <AppearOnScroll delay={300} className="mt-9">
          <div className="flex flex-wrap gap-4 ">
            <Link
              to="/fi/ilmoittautuminen"
              className="inline-flex items-center justify-center text-[1.6rem] font-medium px-10 h-[56px] rounded-full bg-foreground text-background hover:opacity-90 transition-opacity"
            >
              Ilmoittaudu tunneille
            </Link>
          </div>
        </AppearOnScroll>
      </Section>

      <Section>
        <h2 className={sectionTitle}>
          Miksi opetella argentiinalaista tangoa?
        </h2>
        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
          Argentiinalainen tango on paljon muutakin kuin tanssi. Buenos Airesin
          kaupunginosissa syntynyt tango on ainutlaatuinen vuorovaikutuksen
          muoto, joka rakentuu yhteydelle, musikaalisuudelle ja
          improvisaatiolle. Pitkien koreografioiden ulkoa opettelun sijaan tango
          opettaa kuuntelemaan, mukautumaan ja liikkumaan luontevasti toisen
          ihmisen kanssa – niin jokaisesta tanssista tulee erilainen ja
          jokaisesta otteesta uusi keskustelu.
        </p>
        <br />
        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
          Argentiinalaisen tangon opiskelu tuo hyötyjä myös tanssilattian
          ulkopuolelle. Se parantaa koordinaatiota, itsevarmuutta ja
          keskittymiskykyä sekä rohkaisee läsnäoloon ja aitoon kohtaamiseen.
          Moni tulee mukaan etsimään vain uutta harrastusta, mutta löytää pian
          kansainvälisen yhteisön, jossa ystävyydet syntyvät musiikin, liikkeen
          ja yhteisten kokemusten kautta.
        </p>
      </Section>

      <Section className="pt-20">
        <div>
          <h2 className={sectionTitle}>Opetusmenetelmämme</h2>

          <div className="max-w-[80rem] space-y-8 text-[1.8rem] leading-[1.9] text-muted-foreground">
            <p>
              Opetusfilosofiamme rakentuu argentiinalaisen tangon aitojen
              periaatteiden varaan – sellaisina kuin tangoa tanssitaan
              seuratanssina Buenos Airesissa. Monimutkaisten kuvioiden ulkoa
              opettelun sijaan autamme oppilaita kehittämään niitä perustaitoja,
              jotka tekevät seuratanssimisesta mukavaa, nautinnollista ja
              ilmaisuvoimaista.
            </p>

            <p>
              Jokainen tunti alkaa perusasioista: ryhdistä, tasapainosta,
              kävelystä, otteesta ja yhteydestä. Kun oppilaiden varmuus kasvaa,
              otamme vähitellen mukaan musikaalisuuden, lattiatajun,
              improvisaation ja parin välisen viestinnän. Tämä johdonmukainen
              eteneminen antaa tanssijoille vahvan perustan ennen
              monimutkaisempiin liikkeisiin ja omaan ilmaisuun siirtymistä.
            </p>

            <p>
              Uskomme, että jokainen oppii omalla tavallaan. Tunneillamme
              vallitsee kannustava ilmapiiri, jossa aloittelijan on helppo ottaa
              ensiaskeleensa ja jossa kokeneemmat tanssijat hiovat edelleen
              tekniikkaansa, musiikin tulkintaa ja seuratanssitaitojaan.
              Henkilökohtainen palaute ja selkeät selitykset auttavat jokaista
              etenemään omaan tahtiinsa.
            </p>

            <p>
              Ennen kaikkea tavoitteenamme on auttaa oppilaita kasvamaan
              varmoiksi seuratanssijoiksi. Argentiinalainen tango kehittyy
              harjoittelun, yhteisten kokemusten ja toisiin syntyvän yhteyden
              myötä. Yhdistämällä aidon opetuksen, säännölliset tunnit,
              milongat, workshopit ja kansainväliset vierailevat opettajat
              luomme ympäristön, jossa oppiminen jatkuu myös tanssisalin
              ulkopuolella.
            </p>
          </div>
        </div>
      </Section>
      <Section className="pt-20">
        <div className="max-w-[120rem] mx-auto">
          <div className="max-w-[90rem] mb-14">
            <h2 className={sectionTitle}>Tutustu opettajiimme</h2>

            <p className="mt-8 max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
              Opi kokeneilta opettajilta, jotka yhdistävät argentiinalaisen
              tangon aidot perinteet vuosien kansainväliseen opetus-,
              esiintymis- ja seuratanssikokemukseen.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Alejandro */}
            <a
              href="/alejandro-herlan"
              className="group overflow-hidden rounded-[var(--radius)] border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Img
                  loading="lazy"
                  src="/classes/ale4.jpg"
                  alt="Alejandro Herlan"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="100vw"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute bottom-0 p-8 text-white">
                  <h3 className="font-serif text-[3.2rem] leading-[1.2]">
                    Alejandro Herlan
                  </h3>

                  <p className="mt-3 text-[1.4rem] uppercase tracking-[0.15rem] text-white/70">
                    Argentiinalaisen tangon opettaja
                  </p>
                </div>
              </div>

              <div className="p-8">
                <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
                  Buenos Airesissa syntynyt Alejandro on opettanut
                  argentiinalaista tangoa yli kuudessatoista maassa yhdistäen
                  aidon perinteen nykyaikaisiin opetusmenetelmiin ja
                  vuosikymmenten kansainväliseen kokemukseen.
                </p>

                <div className="mt-8 inline-flex items-center gap-2 text-[1.4rem] uppercase tracking-[0.15rem] font-medium">
                  Lue lisää
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </a>

            {/* Anna */}
            <a
              href="/fi/tietoa-meista"
              className="group overflow-hidden rounded-[var(--radius)] border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Img
                  loading="lazy"
                  src="/classes/hanna.jpg"
                  alt="Anna Koroleva-Herlan"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="100vw"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute bottom-0 p-8 text-white">
                  <h3 className="font-serif text-[3.2rem] leading-[1.2]">
                    Anna Koroleva-Herlan
                  </h3>

                  <p className="mt-3 text-[1.4rem] uppercase tracking-[0.15rem] text-white/70">
                    Argentiinalaisen tangon opettaja
                  </p>
                </div>
              </div>

              <div className="p-8">
                <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
                  Anna yhdistää eleganssin, luovuuden ja lämmön ja luo
                  kannustavan oppimisympäristön, jossa kaikentasoiset oppilaat
                  voivat kehittyä itsevarmasti.
                </p>

                <div className="mt-8 inline-flex items-center gap-2 text-[1.4rem] uppercase tracking-[0.15rem] font-medium">
                  Lue lisää
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </Section>

      <Section className="mt-10">
        <AppearOnScroll>
          <div>
            <h2 className={sectionTitle}>Mitä opit</h2>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <div className="rounded-[var(--radius)] border p-8">
                <h3 className="text-[3.2rem] font-semibold leading-[1.2]">
                  ALOITTELIJA
                </h3>
                <p className="mt-8 max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
                  ✓ Kävely ✓ Ote ✓ Ryhti ✓ Rytmi ✓ Yhteys
                </p>
              </div>

              <div className="rounded-[var(--radius)] border p-8">
                <h3 className="text-[3.2rem] font-semibold leading-[1.2]">
                  KESKITASO
                </h3>
                <p className="mt-8 max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
                  ✓ Musikaalisuus ✓ Lattiataju ✓ Käännökset ✓ Seuratanssi ✓
                  Itsevarmuus
                </p>
              </div>

              <div className="rounded-[var(--radius)] border p-8">
                <h3 className="text-[3.2rem] font-semibold leading-[1.2]">
                  EDISTYNYT
                </h3>
                <p className="mt-8 max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
                  ✓ Tulkinta ✓ Dynamiikka ✓ Laaja liikevarasto ✓ Lattiataju ✓
                  Oma tyyli
                </p>
              </div>
            </div>
          </div>
        </AppearOnScroll>
      </Section>

      <Section>
        <div className="space-y-20">
          <div className="grid md:grid-cols-[8rem_1fr] gap-8 items-start">
            <div className="font-serif text-[5.6rem] leading-none text-primary/30">
              01
            </div>

            <div>
              <h3 className="font-serif text-[3.2rem] leading-[1.25] mb-6">
                Ota ensiaskeleesi
              </h3>

              <p className="max-w-[70rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
                Jokainen tanssija aloittaa jostakin. Ensimmäisillä tunneilla
                tutustutaan otteeseen, kävelyyn, ryhtiin ja argentiinalaisen
                tangon perusperiaatteisiin rennossa ja kannustavassa
                ilmapiirissä, jossa saat oppia omaan tahtiisi.
              </p>
            </div>
          </div>

          <div className="border-t border-border" />

          <div className="grid md:grid-cols-[8rem_1fr] gap-8 items-start">
            <div className="font-serif text-[5.6rem] leading-none text-primary/30">
              02
            </div>

            <div>
              <h3 className="font-serif text-[3.2rem] leading-[1.25] mb-6">
                Kasvata varmuutta
              </h3>

              <p className="max-w-[70rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
                Tekniikan kehittyessä varmuutesi kasvaa säännöllisten tuntien,
                musikaalisuusharjoitusten ja seuratanssitaitojen myötä. Jokainen
                viikko rakentuu luontevasti edellisen päälle, joten etenet
                mukavassa tahdissa ilman turhaa painetta.
              </p>
            </div>
          </div>

          <div className="border-t border-border" />

          <div className="grid md:grid-cols-[8rem_1fr] gap-8 items-start">
            <div className="font-serif text-[5.6rem] leading-none text-primary/30">
              03
            </div>

            <div>
              <h3 className="font-serif text-[3.2rem] leading-[1.25] mb-6">
                Liity yhteisöön
              </h3>

              <p className="max-w-[70rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
                Pääset harjoittelemaan uusia taitojasi milongoissa,
                workshopeissa ja tanssitapahtumissa, joissa kaikentasoiset
                tanssijat jakavat saman lattian. Nämä kokemukset muuttavat
                tunneilla opitun luontevaksi ja nautinnolliseksi seuratanssiksi.
              </p>
            </div>
          </div>

          <div className="border-t border-border" />

          <div className="grid md:grid-cols-[8rem_1fr] gap-8 items-start">
            <div className="font-serif text-[5.6rem] leading-none text-primary/30">
              04
            </div>

            <div>
              <h3 className="font-serif text-[3.2rem] leading-[1.25] mb-6">
                Jatka kehittymistä
              </h3>

              <p className="max-w-[70rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
                Argentiinalainen tango on elinikäinen matka. Viikoittaiset
                tunnit, yksityistunnit, kansainväliset workshopit ja festivaalit
                tarjoavat loputtomasti mahdollisuuksia hioa tekniikkaa, syventää
                musikaalisuutta ja nauttia yhdestä maailman palkitsevimmista
                seuratansseista.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section className="py-32">
        <div className="max-w-[120rem] mx-auto">
          <div className="max-w-[90rem] mx-auto text-center mb-28">
            <h2 className="font-serif text-[5.6rem] md:text-[7rem] leading-[1.05] tracking-tight">
              Enemmän kuin tanssikoulu.
            </h2>

            <p className="mt-10 text-[1.8rem] leading-[1.9] text-muted-foreground max-w-[70rem] mx-auto">
              Tango Club Helsinki yhdistää aidon argentiinalaisen tangon,
              kansainvälisen yhteisön, huipputason opettajat ja lämpimän
              ilmapiirin, jossa oppiminen jatkuu vielä pitkään tunnin
              päättymisen jälkeenkin.
            </p>
          </div>

          <div className="grid gap-24">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <p className="uppercase tracking-[0.3rem] text-[1.4rem] text-muted-foreground mb-6">
                  Aitous
                </p>

                <h3 className="font-serif text-[4rem] leading-[1.2]">
                  Opi opettajilta, joilla on side argentiinalaisen tangon
                  syntysijoihin.
                </h3>
              </div>

              <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
                Opetuksemme ammentaa Buenos Airesin seuratangokulttuurista ja
                yhdistää aidon perinteen nykyaikaisiin opetusmenetelmiin, jotka
                auttavat oppilaita kasvamaan varmoiksi seuratanssijoiksi.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <p className="uppercase tracking-[0.3rem] text-[1.4rem] text-muted-foreground mb-6">
                  Yhteisö
                </p>

                <h3 className="font-serif text-[4rem] leading-[1.2]">
                  Lämminhenkinen kansainvälinen yhteisö.
                </h3>
              </div>

              <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
                Oppilaat Suomesta ja ympäri maailmaa kohtaavat viikoittaisilla
                tunneilla, milongoissa, festivaaleilla ja workshopeissa, ja
                syntyvät ystävyydet kantavat pitkälle tanssilattian
                ulkopuolelle.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <p className="uppercase tracking-[0.3rem] text-[1.4rem] text-muted-foreground mb-6">
                  Kokemus
                </p>

                <h3 className="font-serif text-[4rem] leading-[1.2]">
                  Opi. Tanssi. Kasva.
                </h3>
              </div>

              <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
                Viikoittaiset milongat, kansainväliset vierailevat opettajat,
                festivaalit ja säännölliset tanssitapahtumat antavat jokaiselle
                oppilaalle mahdollisuuden harjoitella, kehittyä ja tulla osaksi
                yhtä Suomen aktiivisimmista argentiinalaisen tangon yhteisöistä.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section className="py-24">
        <AppearOnScroll className="w-full max-w-[120rem] mx-auto">
          <>
            <div className="max-w-[90rem] mx-auto text-center mb-16">
              <h2 className="font-serif text-[5.6rem] md:text-[7rem] leading-[1.05] tracking-tight">
                Mitä oppilaamme sanovat
              </h2>

              <p className="mt-10 text-[1.8rem] leading-[1.9] text-muted-foreground max-w-[70rem] mx-auto">
                Jokainen alla oleva arvostelu tulee suoraan
                Google-yritysprofiilistamme. Lue, miksi oppilaat Suomesta ja
                ympäri maailmaa valitsevat juuri Tango Club Helsinki
                -tanssikoulun.
              </p>
            </div>

            <Carousel opts={{ align: "start", loop: true }} className="w-full">
              <CarouselContent>
                {testimonials.map((t, i) => (
                  <CarouselItem key={i} className="md:basis-1/2 xl:basis-1/3">
                    <a
                      href={t.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full flex-col rounded-[var(--radius)] border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-2xl"
                    >
                      <div className="mb-6 flex items-center justify-between">
                        <div className="flex gap-1">
                          {Array.from({ length: 5 }).map((_, s) => (
                            <Star
                              key={s}
                              size={16}
                              className={
                                s < (t.rating ?? 0)
                                  ? "fill-yellow-500 text-yellow-500"
                                  : "text-muted-foreground/20"
                              }
                            />
                          ))}
                        </div>

                        {t.verified && (
                          <span className="rounded-full bg-primary/10 px-3 py-1 text-[1.2rem] font-medium text-primary">
                            ✓ Vahvistettu Google-arvostelu
                          </span>
                        )}
                      </div>

                      <Quote
                        className="mb-6 text-primary/40 transition-transform duration-300 group-hover:scale-110"
                        size={30}
                      />

                      <p className="flex-1 text-[1.8rem] leading-[1.9]">
                        ”{t.quote}”
                      </p>

                      <div className="mt-10 flex items-center justify-between border-t border-border pt-6">
                        <div>
                          <div className="text-[1.8rem] font-semibold">
                            {t.author}
                          </div>

                          <div className="mt-1 text-[1.4rem] text-muted-foreground">
                            {t.source}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-[1.4rem] font-medium text-primary">
                          Lue arvostelu
                          <span className="transition-transform duration-300 group-hover:translate-x-1">
                            →
                          </span>
                        </div>
                      </div>
                    </a>
                  </CarouselItem>
                ))}
              </CarouselContent>

              <div className="hidden lg:block">
                <CarouselPrevious />
                <CarouselNext />
              </div>
            </Carousel>

            <div className="mt-14 text-center">
              <a
                href="https://maps.app.goo.gl/gY8So5u737wXvkk78"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-[1.6rem] font-medium hover:underline"
              >
                ★★★★★ Lue lisää Google-arvosteluja
              </a>
            </div>
          </>
        </AppearOnScroll>
      </Section>
      <CTAFI />
      <UseinKysytyt />
      <FooterFI />
    </div>
  );
};

export default Tunnit;
