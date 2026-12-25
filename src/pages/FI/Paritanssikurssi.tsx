import { Link } from "react-router-dom";
import AppearOnScroll from "@/components/AppearOnScroll";
import FeaturedBeginnerCourse from "@/components/FeaturedBeginnerCourse";
import Img from "@/components/Img";
import Section from "@/components/Section";
import SEO from "@/components/SEO";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import FooterFI from "@/pages/FI/FooterFI";
import HeaderFI from "@/pages/FI/HeaderFI";

/**
 * Página sólo en finés, sin gemela inglesa: responde a la búsqueda
 * "paritanssikurssi helsinki". Por eso no figura en ROUTE_PAIRS y su entrada
 * del sitemap está en `finnishOnlyEntries` (scripts/generate-sitemap.ts).
 */
const PATH = "/fi/paritanssikurssi";
const URL = `https://www.tangoclubhelsinki.com${PATH}`;

const sectionTitle =
  "text-[hsl(var(--editorial-text))] w-full mb-12 pb-6 border-b border-border text-left text-[3.6rem] md:text-[4rem] font-semibold leading-[1.2] tracking-[-0.01em]";
const body = "text-[1.8rem] leading-[1.9] text-muted-foreground";
const buttonCls =
  "inline-flex items-center justify-center text-[1.6rem] font-medium px-10 h-[56px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors";
const textLink = "underline underline-offset-4 text-foreground";

const reasons = [
  {
    title: "Tanssi rakentuu kävelylle",
    text: "Ensimmäisellä tunnilla opetellaan kävelemään yhdessä musiikin tahtiin. Pitkiä askelkuvioita ei tarvitse muistaa ulkoa.",
  },
  {
    title: "Viejän ja seuraajan yhteistyö",
    text: "Opit antamaan ja lukemaan pieniä kehon merkkejä. Viemisen ja seuraamisen taidosta on hyötyä muissakin paritansseissa.",
  },
  {
    title: "Voit tulla yksin",
    text: "Paria ei tarvita. Tunnilla vaihdetaan tanssiparia, ja vaihtaminen on aina vapaaehtoista.",
  },
  {
    title: "Pääset tanssimaan",
    text: "Kurssin tavoitteena on, että voit lähteä tanssimaan milongaan eli tangoiltaan kahden kuukauden jälkeen.",
  },
];

const faq = [
  {
    question: "Tarvitsenko oman tanssiparin?",
    answer:
      "Et. Voit tulla yksin tai yhdessä parin kanssa. Tunnilla vaihdetaan tanssiparia, mutta voit halutessasi tanssia koko ajan oman parisi kanssa.",
  },
  {
    question: "Sopiiko kurssi, jos en ole koskaan tanssinut?",
    answer:
      "Sopii. Alkeiskurssi alkaa aivan perusteista, eikä aiempaa tanssikokemusta tarvita.",
  },
  {
    question: "Opetatteko lavatansseja tai vakiotansseja?",
    answer:
      "Emme. Olemme erikoistuneet argentiinalaiseen tangoon ja neotangoon. Jos haluat oppia esimerkiksi humppaa, foksia tai jiveä, lavatanssikurssi on sinulle parempi vaihtoehto.",
  },
  {
    question: "Millä kielellä opetus on?",
    answer:
      "Alkeistunnit opetetaan englanniksi, joten ne sopivat sekä suomalaisille että muualta Helsinkiin muuttaneille.",
  },
  {
    question: "Mitä puen päälleni?",
    answer:
      "Mukavat vaatteet ja kengät, joilla on helppo kääntyä. Tanssikenkiä ei tarvita.",
  },
];

export default function Paritanssikurssi() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Paritanssikurssi Helsinki – aloita tangosta"
        description="Paritanssikurssi aloittelijoille Helsingissä: opi argentiinalaisen tangon perusteet 8 viikossa. Et tarvitse paria etkä kokemusta. Kokeiletunti 15 €."
        path={PATH}
        image="/classes/g40.jpg"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "@id": `${URL}#breadcrumb`,
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Etusivu",
              item: "https://www.tangoclubhelsinki.com/fi",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Paritanssikurssi",
              item: URL,
            },
          ],
        }}
      />
      <HeaderFI />

      <Section className="pt-20 md:pt-28">
        <div className="w-full max-w-[100rem]">
          <AppearOnScroll>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-8">
              Paritanssi · Aloittelijat · Helsinki
            </p>
          </AppearOnScroll>
          <AppearOnScroll delay={100}>
            <h1 className="text-[4rem] md:text-[5.8rem] font-semibold leading-[1.08] tracking-[-0.02em] mb-10">
              Paritanssikurssi aloittelijoille Helsingissä
            </h1>
          </AppearOnScroll>
          <AppearOnScroll delay={200}>
            <p className="text-[2rem] leading-[1.8] text-muted-foreground">
              Haluatko oppia paritanssia, mutta et tiedä, mistä lajista aloittaa?
              Tango Club Helsingissä aloitat argentiinalaisesta tangosta.
              Alkeiskurssilla opit kahdeksassa viikossa, miten kaksi ihmistä
              liikkuu yhdessä ilman ulkoa opeteltua koreografiaa.
            </p>
          </AppearOnScroll>
          <AppearOnScroll delay={300}>
            <div className="flex flex-wrap gap-4 mt-12">
              <Link to="/fi/alkeiskurssit" className={buttonCls}>
                Katso kurssit ja kokeiletunnit
              </Link>
              <Link to="/fi/yhteystiedot" className={buttonCls}>
                Kysy lisää
              </Link>
            </div>
          </AppearOnScroll>
        </div>
      </Section>

      <Section>
        <Img
          src="/classes/g40.jpg"
          alt="Aloittelijoita paritanssikurssilla Tango Club Helsingin studiolla"
          decoding="async"
          className="w-full rounded-[var(--radius)] object-cover"
          style={{ aspectRatio: "16 / 9" }}
          sizes="100vw"
        />
      </Section>

      <Section>
        <h2 className={sectionTitle}>Miksi aloittaa tangosta?</h2>
        <div className="grid w-full gap-8 md:grid-cols-2">
          {reasons.map((item) => (
            <div
              key={item.title}
              className="rounded-[var(--radius)] border border-border p-8 md:p-10"
            >
              <h3 className="text-[2.2rem] font-semibold mb-4">{item.title}</h3>
              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <FeaturedBeginnerCourse locale="fi" compact />

      <Section>
        <h2 className={sectionTitle}>Mikä paritanssi sopii sinulle?</h2>
        <div className="w-full max-w-[80rem] mr-auto space-y-6">
          <p className={body}>
            Paritanssi on yläkäsite monelle lajille. Lavatansseihin kuuluvat
            muun muassa valssi, humppa, foksi ja suomalainen tango. Vakio- ja
            latinalaistansseissa opetellaan lajien vakiintuneita kuvioita. Salsa
            ja bachata ovat rytmikkäitä seuratansseja.
          </p>
          <p className={body}>
            Argentiinalainen tango sopii sinulle, jos pidät improvisoinnista,
            rauhallisesta keskittymisestä ja musiikin kuuntelemisesta. Lue lisää
            siitä,{" "}
            <Link to="/fi#mita-on-argentiinalainen-tango" className={textLink}>
              mitä argentiinalainen tango on
            </Link>{" "}
            ja miten se eroaa suomalaisesta tangosta.
          </p>
          <p className={body}>
            Etsittekö tanssia omiin häihinne? Silloin{" "}
            <Link to="/fi/haatanssi" className={textLink}>
              häätanssitunnit
            </Link>{" "}
            ovat kurssia sopivampi vaihtoehto. Jos haluat edetä omaan tahtiisi,
            tutustu{" "}
            <Link to="/fi/yksityistunnit" className={textLink}>
              yksityistunteihin
            </Link>
            .
          </p>
        </div>
      </Section>

      <Section>
        <h2 className={sectionTitle}>Usein kysytyt kysymykset</h2>
        <Accordion type="single" collapsible className="w-full max-w-[80rem] mr-auto">
          {faq.map((item) => (
            <AccordionItem
              key={item.question}
              value={item.question}
              className="border-b border-border"
            >
              <AccordionTrigger className="text-[1.8rem] md:text-[2rem] font-medium text-left hover:no-underline py-6">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-[1.6rem] leading-[1.8] text-muted-foreground pb-6">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>

      <Section>
        <div className="w-full text-left">
          <h2 className={sectionTitle}>Tule kokeilemaan</h2>
          <p className={`${body} max-w-[80rem] mb-10`}>
            Kokeiletunti maksaa 15 €. Studiomme on osoitteessa Kuortaneenkatu
            13B, 2. krs, 00520 Helsinki.
          </p>
          <Link to="/fi/alkeiskurssit" className={buttonCls}>
            Varaa kokeiletunti
          </Link>
        </div>
      </Section>
      <FooterFI />
    </div>
  );
}
