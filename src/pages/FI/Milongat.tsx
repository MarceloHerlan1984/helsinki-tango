import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HeaderFI from "@/pages/FI/HeaderFI";
import FooterFI from "@/pages/FI/FooterFI";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import {
  sanityClient,
  sanityEnabled,
  urlFor,
  milongasQuery,
  type SanityMilonga,
} from "@/lib/sanity";
import { format } from "date-fns";
import { fi } from "date-fns/locale";
import { toHelsinki } from "@/lib/helsinkiTime";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/data/milongasFI";
import PhotoGallery from "@/components/PhotGallery";
import MilongaVideos from "@/components/MilongaVideos";
import InviteFriend from "@/components/InviteFriend";
import MilongaCardActions from "@/components/MilongaCardActions";

type MilongaCard = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  date: string;
  time: string | null;
  endTime: string | null;
  address: string | null;
  location: string | null;
  image: string | null;
};

function fromSanity(m: SanityMilonga): MilongaCard | null {
  const slug = m.slug?.current;
  if (!slug) return null;
  return {
    id: m._id,
    slug,
    title: m.title,
    description: m.shortDescription ?? null,
    date: m.date,
    time: m.startTime ?? null,
    endTime: m.endTime ?? null,
    address:
      [m.venueName, m.streetAddress, m.city].filter(Boolean).join(", ") ||
      null,
    location: [m.venueName, m.city].filter(Boolean).join(" · ") || null,
    image: m.coverImage
      ? urlFor(m.coverImage).width(1200).fit("max").auto("format").url()
      : null,
  };
}

/** "Tammikuu 2027": date-fns devuelve los meses fineses en minúscula. */
const monthLabel = (d: Date) => {
  const label = format(d, "LLLL yyyy", { locale: fi });
  return label.charAt(0).toUpperCase() + label.slice(1);
};

const Milongat = () => {
  const [selectedMonth, setSelectedMonth] = useState<string>("all");
  const [items, setItems] = useState<MilongaCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      if (!sanityEnabled || !sanityClient) {
        setLoading(false);
        return;
      }
      try {
        const data = await sanityClient.fetch<SanityMilonga[]>(milongasQuery);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const upcoming = (data ?? [])
          .filter((m) => new Date(m.date) >= today)
          .map(fromSanity)
          .filter(Boolean) as MilongaCard[];
        setItems(upcoming);
      } catch (err) {
        console.warn("Sanity milongas fetch failed:", err);
      }
      setLoading(false);
    })();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Perinteiset milongat Helsingissä | Tango Club Helsinki"
        description="Perinteiset milongat Helsingissä: argentiinalaista tangoa, vierailevia DJ:itä ja lämminhenkisiä tanssi-iltoja Tango Club Helsinki -studiolla."
        path="/fi/milongat"
      />
      <HeaderFI />

      <Section className="pt-20 md:pt-28">
        <div className="w-full text-left mb-16">
          <AppearOnScroll delay={0}>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Milongat
            </p>
          </AppearOnScroll>
          <AppearOnScroll delay={100}>
            <>
              <h1 className="text-[3.6rem] md:text-[5.6rem] font-semibold leading-[1.15] tracking-[-0.01em] max-w-[90rem]">
                Perinteiset milongat Helsingissä
              </h1>
              <p className="mt-8 max-w-4xl text-[1.8rem] leading-[1.8] text-muted-foreground">
                Tutustu perinteisiin argentiinalaisen tangon milongoihin
                Helsingissä. Tanssi paikallisten ja kansainvälisten
                tango-harrastajien kanssa, nauti kokeneiden DJ:iden huolella
                valitsemasta musiikista ja koe Tango Club Helsinki -studion
                lämminhenkinen tunnelma.
              </p>
            </>
          </AppearOnScroll>
        </div>

        {loading ? (
          <p className="text-[1.6rem] text-muted-foreground w-full text-left">
            Ladataan…
          </p>
        ) : items.length === 0 ? (
          <p className="text-[1.8rem] text-muted-foreground w-full text-left">
            Ei tulevia milongoja tällä hetkellä. Tarkista pian uudelleen.
          </p>
        ) : (
          (() => {
            // Build unique months chronologically from milongas
            const monthMap = new Map<string, Date>();
            [...items]
              .sort(
                (a, b) =>
                  new Date(a.date).getTime() - new Date(b.date).getTime(),
              )
              .forEach((m) => {
                const d = toHelsinki(m.date);
                const key = monthLabel(d);
                if (!monthMap.has(key)) {
                  monthMap.set(key, new Date(d.getFullYear(), d.getMonth(), 1));
                }
              });
            const months = Array.from(monthMap.keys());

            const filteredItems =
              selectedMonth === "all"
                ? items
                : items.filter(
                    (m) =>
                      monthLabel(toHelsinki(m.date)) === selectedMonth,
                  );

            // Group filtered milongas by month (chronological)
            const grouped = new Map<string, MilongaCard[]>();
            [...filteredItems]
              .sort(
                (a, b) =>
                  new Date(a.date).getTime() - new Date(b.date).getTime(),
              )
              .forEach((m) => {
                const key = monthLabel(toHelsinki(m.date));
                if (!grouped.has(key)) grouped.set(key, []);
                grouped.get(key)!.push(m);
              });

            const renderCard = (m: MilongaCard) => (
              <div key={m.id}>
              <Link to={`/milongas/${m.slug}`} className="group">
                <div className="relative w-full aspect-[19/10] overflow-hidden rounded-[var(--radius)] bg-black mb-6">
                  {m.image && (
                    <img
                      src={m.image}
                      alt={`${m.title} - Perinteinen argentiinalaisen tangon milonga Helsingissä`}
                      className="object-cover w-full h-full object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <p className="text-[1.3rem] uppercase tracking-[0.2rem] text-muted-foreground mb-3">
                  {format(toHelsinki(m.date), "cccc d.M.yyyy", { locale: fi })}
                  {m.time ? ` · klo ${m.time.replace(":", ".")}` : ""}
                </p>
                <h2 className="text-[3rem] md:text-[3.6rem] font-semibold leading-[1.15] mb-3">
                  {m.title}
                </h2>
                {m.location && (
                  <p className="text-[1.6rem] text-muted-foreground">
                    {m.location}
                  </p>
                )}
                {m.description && (
                  <p className="text-[1.5rem] text-muted-foreground mt-3 line-clamp-3">
                    {m.description}
                  </p>
                )}
              </Link>
                <MilongaCardActions
                  slug={m.slug}
                  title={m.title}
                  date={m.date}
                  startTime={m.time}
                  endTime={m.endTime}
                  location={m.address}
                  className="mt-5"
                />
              </div>
            );

            return (
              <div className="w-full">
                {/* Month filter chips */}
                <div className="w-full mb-16 -mx-6 md:mx-0 px-6 md:px-0 overflow-x-auto scrollbar-hide">
                  <div className="flex gap-3 min-w-max md:flex-wrap">
                    {["all", ...months].map((m) => {
                      const isActive = selectedMonth === m;
                      const label = m === "all" ? "Kaikki milongat" : m;
                      return (
                        <button
                          key={m}
                          onClick={() => setSelectedMonth(m)}
                          className={`px-5 py-2 rounded-full border text-[1.4rem] whitespace-nowrap transition-all duration-300 ${
                            isActive
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-transparent text-foreground border-border hover:border-foreground/40"
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {selectedMonth === "all" ? (
                  <div className="flex flex-col gap-20">
                    {Array.from(grouped.entries()).map(([month, list]) => (
                      <div key={month}>
                        <h3 className="text-[2rem] md:text-[2.4rem] font-semibold mb-10 text-left">
                          {month}
                        </h3>
                        <div className="grid w-full gap-x-12 gap-y-20 md:grid-cols-2 text-left">
                          {list.map(renderCard)}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid w-full gap-x-12 gap-y-20 md:grid-cols-2 text-left">
                    {filteredItems.map(renderCard)}
                  </div>
                )}
              </div>
            );
          })()
        )}
      </Section>

      <Section className="py-16">
        <div className="">
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Mitä on milonga?
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Milonga on tanssi-ilta, jossa tanssitaan argentiinalaista tangoa.
            Sana tarkoittaa myös nopeaa ja leikkisää tanssia, joka on yksi
            tangomusiikin kolmesta rytmistä tangon ja valsin rinnalla. Siksi
            milongassa voi tanssia milongaa.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Musiikki soi muutaman kappaleen sarjoina, joita kutsutaan tandoiksi.
            Tandojen välissä kuullaan lyhyt välisoitto, cortina, jonka aikana
            vaihdetaan tanssiparia. Voit tulla yksin tai parin kanssa. Jos tango
            on sinulle uutta, aloita{" "}
            <Link
              to="/fi/alkeiskurssit"
              className="underline underline-offset-4 text-foreground"
            >
              alkeiskurssilta
            </Link>
            .
          </p>
        </div>
      </Section>

      <Section className="py-16">
        <div className="">
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Miksi tanssia Tango Club Helsinki -studiolla?
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Tango Club Helsinki tarjoaa yhden Suomen lämminhenkisimmistä
            ympäristöistä argentiinalaiselle tangolle. Perinteiset milongamme
            kokoavat yhteen paikallisia tanssijoita, kansainvälisiä vieraita ja
            kokeneita tangoharrastajia ystävällisessä ilmapiirissä, jossa kaikki
            voivat nauttia sosiaalisesta tanssista.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Jokainen milonga järjestetään huolellisesti, ja kiinnitämme huomiota
            laadukkaaseen musiikkiin, miellyttäviin tanssiolosuhteisiin ja
            argentiinalaisen tangon perinteiden kunnioittamiseen. Vuoden aikana
            vieraiksemme saapuu myös DJ:itä, opettajia ja esiintyjiä, jotka
            tekevät illoista unohtumattomia kaikentasoisille tanssijoille.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Helsingissä sijaitseva Tango Club Helsinki on kasvanut
            kansainväliseksi kohtaamispaikaksi, jossa tanssijat Suomesta ja
            ulkomailta jakavat intohimonsa tangoon, tutustuvat uusiin ihmisiin
            ja nauttivat unohtumattomista hetkistä tanssilattialla.
          </p>
        </div>
      </Section>
      <Section className="py-16">
        <div className="">
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Milonga Traditional Elegante
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Argentiinalaisessa tangossa ei ole kyse vain tanssimisesta – kyse on
            myös kunnioituksesta, yhteydestä ja tanssilattian jakamisesta muiden
            kanssa. Perinteisissä milongoissa noudatetaan sosiaalisia tapoja,
            jotka auttavat luomaan kaikille miellyttävän ja nautinnollisen
            kokemuksen.
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Tanssi tanssisuuntaan
              </h3>
              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Parit liikkuvat vastapäivään tanssilattiaa kiertäen, ylläpitäen
                tasaista virtausta ja kunnioittaen ympärillä tanssivien tilaa.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Kunnioita muita pareja
              </h3>
              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Sosiaalinen tango perustuu yhteistyöhön. Suurempia liikkeitä ja
                kuvioita, jotka häiritsevät lähellä tanssivia pareja, tulisi
                välttää ruuhkaisella tanssilattialla.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Tanssi yksi tanda yhdessä
              </h3>
              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Perinteisesti tanssiparit tanssivat kokonaisen kolmen tai neljän
                kappaleen tandan yhdessä ja vaihtavat paria cortinan aikana.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">Cabeceo</h3>
              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Monissa perinteisissä milongoissa tanssijat kutsuvat toisiaan
                tanssimaan katsekontaktin ja hienovaraisen nyökkäyksen avulla.
                Tätä kutsutaan <em>cabeceoksi</em>. Vaikka se ei ole kaikkialla
                pakollinen, se on edelleen yksi argentiinalaisen tangon
                arvostetuimmista perinteistä.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Nauti musiikista
              </h3>
              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Tangossa on kyse musiikin tulkinnasta, ei ulkoa opeteltujen
                askelkuvioiden suorittamisesta. Orkesterin kuunteleminen ja
                yhteyden löytäminen tanssipariin ovat tärkeämpiä kuin
                monimutkaisten kuvioiden esittäminen.
              </p>
            </div>
          </div>
        </div>
      </Section>
      <Section className="py-16">
        <div className="">
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Neolongat – moderni tangokokemus
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Perinteisten milongojemme rinnalla Tango Club Helsinki järjestää
            ylpeänä myös neolongoja – moderneja sosiaalisen tangon tapahtumia,
            joissa argentiinalaisen tangon ydin yhdistyy nykyaikaiseen
            musiikkiin ja luovaan improvisaatioon. Tanssijat voivat tutkia uusia
            musiikillisia maisemia säilyttäen samalla sosiaalisen tangon ytimen
            muodostavan yhteyden, syleilyn ja kommunikoinnin.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Neolonga on avarakatseinen sosiaalisen tanssin tapahtuma, jossa
            kuulet elektronista tangoa, vaihtoehtoista musiikkia,
            maailmanmusiikkia ja huolella valittuja moderneja kappaleita
            nykyaikaisten tango-orkestereiden rinnalla. Se tarjoaa rennon
            ilmapiirin, joka kannustaa luovuuteen, musiikilliseen tutkimiseen ja
            omaan ilmaisuun.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Olitpa jo intohimoinen neotangon ystävä tai yksinkertaisesti utelias
            tutustumaan argentiinalaisen tangon toiseen puoleen, neolongoissamme
            ovat tervetulleita kaikentasoiset tanssijat ystävälliseen
            kansainväliseen yhteisöön.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Tango Club Helsinki järjestää säännöllisesti neolongoja, joissa
            esiintyy kansainvälisiä DJ:itä ja joissa on teemallisia iltoja sekä
            ainutlaatuinen tunnelma, josta on tullut yksi Suomen modernin
            tangokulttuurin kohokohdista.
          </p>
        </div>
      </Section>

      <Section>
        <>
          <PhotoGallery
            title="Kuvagalleria milongoistamme"
            description="Koe perinteisten argentiinalaisten tangoiltojemme tunnelma Helsingissä."
            images={[
              {
                src: "/classes/g4.jpg",
                alt: "Perinteisen argentiinalaisen tangon tanssijoita Helsingissä",
              },
              {
                src: "/classes/g7.jpg",
                alt: "Neotango-tanssia Tango Club Helsinki -studiolla",
              },
              {
                src: "/classes/g14.jpg",
                alt: "Perinteisen argentiinalaisen tangon tanssijoita Helsingissä",
              },
              {
                src: "/classes/g9.jpg",
                alt: "Neotango-tanssia Tango Club Helsinki -studiolla",
              },
              {
                src: "/milongas/milonga1.jpg",
                alt: "Perinteisen argentiinalaisen tangon tanssijoita Helsingissä",
              },
              {
                src: "/milongas/milonga2.jpg",
                alt: "Neotango-tanssia Tango Club Helsinki -studiolla",
              },
              {
                src: "/milongas/milonga3.jpg",
                alt: "Perinteisen argentiinalaisen tangon tanssijoita Helsingissä",
              },
              {
                src: "/milongas/milonga5.jpg",
                alt: "Neotango-tanssia Tango Club Helsinki -studiolla",
              },
              {
                src: "/milongas/milonga11.jpg",
                alt: "Neotango-tanssia Tango Club Helsinki -studiolla",
              },
            ]}
          />

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-6 w-full">
            <Link
              to="/fi/galleria"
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
              Kaikki kuvat
            </Link>

            <InviteFriend />
          </div>

          <MilongaVideos
            title="Videoita milongoistamme"
            description="Katso, miltä tanssilattialla näyttää perinteisissä milongissamme ja neolongissamme Helsingissä."
            videos={[
              {
                youtubeId: "fJWvg5fbCQQ",
                title: "Perinteinen milonga Tango Club Helsingissä, tammikuu",
              },
              {
                youtubeId: "q98iyNblXXk",
                title: "Perinteinen milonga Tango Club Helsingissä, maaliskuu",
              },
              {
                youtubeId: "O4SKfM8dC6M",
                title: "Neolonga Tango Club Helsingissä",
              },
              {
                youtubeId: "lEGUTYk7Zmk",
                title: "Neotangoa tanssimassa Helsingissä",
              },
            ]}
          />
        </>
      </Section>

      <Section className="py-16">
        <div className="">
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Perinteisen milongan musiikki
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Musiikki on jokaisen perinteisen milongan sydän. Illan aikana
            tanssijat nauttivat huolella valituista tangoista, joissa kuullaan
            argentiinalaisen tangon kulta-ajan suuria orkestereita, kuten Carlos
            Di Sarli, Juan D'Arienzo, Aníbal Troilo ja Osvaldo Pugliese sekä
            monia muita tangon historiaa muovanneita legendaarisia muusikoita.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Perinteinen tangoilta vuorottelee yleensä tangon, valssin ja
            milongan välillä, jolloin tanssijat pääsevät kokemaan erilaisia
            rytmejä ja musiikillisia ilmaisuja. Tandien välissä lyhyt cortina
            merkitsee kokonaisuuden päättymistä ja antaa tanssijoille
            mahdollisuuden kiittää tanssipariaan ennen uuden tanssiparin
            kutsumista seuraavaan tandaan.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Tango Club Helsinki -studiolla DJ:mme suunnittelevat jokaisen
            soittolistan huolellisesti luodakseen tasapainoisen ja
            nautinnollisen illan, jossa musiikillisuus, yhteys ja sosiaalinen
            tanssi yhdistyvät aidoksi argentiinalaisen tangon kokemukseksi.
          </p>
        </div>
      </Section>

      <Section className="py-16">
        <div className="">
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Kuka voi osallistua tanssi-iltoihimme?
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Kaikki ovat tervetulleita. Milongamme kokoavat yhteen vasta-alkajia,
            kokeneita sosiaalisen tanssin harrastajia, ammattiopettajia ja
            kansainvälisiä vieraita, joita yhdistää intohimo argentiinalaiseen
            tangoon. Asuitpa Helsingissä tai olet vierailemassa Suomessa, sinua
            odottaa lämmin ja osallistava tangoyhteisö.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Jos osallistut ensimmäistä kertaa milongaan, sinun ei tarvitse
            huolehtia siitä, että tuntisit kaikki perinteet. Yhteisömme on
            ystävällinen ja kannustava, joten voit rentoutua, seurata muita ja
            nauttia ensimmäisestä sosiaalisen tangon kokemuksestasi.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Monet tanssijoistamme osallistuvat myös viikoittaisille
            argentiinalaisen tangon tunneillemme ja yksityistunneille, joten
            Tango Club Helsinki on paikka, jossa voit jatkuvasti kehittää
            tanssitaitoasi ja samalla tulla osaksi elävää kansainvälistä
            yhteisöä.
          </p>
        </div>
      </Section>
      <Section>
        <div className="text-center w-full max-w-[80rem] mx-auto">
          <h2 className="text-[4rem] md:text-[5.6rem] font-semibold tracking-[-0.01em] leading-[1.1] mb-10">
            Usein kysyttyä milongoista
          </h2>
          <p className="text-[1.8rem] text-muted-foreground leading-[1.9] max-w-[70rem] mx-auto">
            Kaikki, mitä sinun tulee tietää ennen perinteiseen argentiinalaisen
            tangon milongaan osallistumista Helsingissä: mitä odottaa, mitä
            pukea päälle, tangon etiketti ja kuinka nauttia ensimmäisestä
            sosiaalisesta tanssi-illastasi Tango Club Helsinki -studiolla.
          </p>
        </div>
      </Section>

      {/* FAQ Accordion */}
      <Section>
        <div className="max-w-[80rem] w-full mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-b border-border"
              >
                <AccordionTrigger className="text-[1.8rem] font-medium text-left hover:no-underline py-8 w-full">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[1.8rem] leading-[1.9] text-muted-foreground pb-8 w-full">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      {/* Still Have Questions */}
      <Section>
        <div className="text-center max-w-[70rem] mx-auto border-t border-border pt-[4rem]">
          <h3 className="text-[3.2rem] font-semibold leading-[1.2] mb-8">
            Onko sinulla vielä kysyttävää?
          </h3>
          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-12">
            Autamme mielellämme! Lähetä meille viesti sähköpostitse tai ota
            yhteyttä Instagramissa, Facebookissa tai TikTokissa. Vastaamme
            sinulle mahdollisimman pian.
          </p>

          <a
            href="/fi/yhteystiedot"
            className="inline-block  px-8 py-3 text-[1.6rem] font-medium bg-foreground text-background rounded-lg hover:opacity-90 transition-opacity"
          >
            Ota yhteyttä
          </a>
        </div>
      </Section>

      <FooterFI />
    </div>
  );
};

export default Milongat;
