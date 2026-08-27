import Section from "@/components/Section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Note: unlike the English FAQ component, this one renders no footer.
// The page that embeds it is responsible for its own <FooterFI />.
const UseinKysytyt = () => {
  const faqs = [
    {
      question: "Mikä on kuukausikortti?",
      answer:
        "Kuukausikortti on yhden kuukauden ilmoittautuminen tietylle viikoittain kokoontuvalle ryhmälle. Se sisältää kaikki valitun kuukauden aikana kyseisen kurssin aikataulun mukaiset tunnit (yleensä 4–5 tuntia kuukauden kalenterista riippuen). Kuukausikortti on voimassa kuukauden ensimmäisestä viimeiseen päivään. Se on tarkoitettu yhdelle tietylle ryhmälle, eikä sitä voi käyttää joustavasti muiden tuntien tai yksityistuntien korvaamiseen.",
    },
    {
      question:
        "Voinko osallistua useampaan kuin yhteen viikoittaiseen ryhmään?",
      answer:
        "Kyllä! Voit ilmoittautua kahdelle tai kolmelle viikoittain kokoontuvalle ryhmälle. Useamman kuukausikortin ostajille tarjoamme alennettuja hintoja. Kahdessa ryhmässä on yleensä 8–10 tuntia kuukaudessa ja kolmessa ryhmässä 12–15 tuntia kuukaudessa kuukauden aikataulusta riippuen.",
    },
    {
      question: "Mitä jos en pääse tunnille?",
      answer:
        "Kuukausikortin maksu varaa paikkasi tietystä ryhmästä. Poissaoloja ei voi korvata, hyvittää tai siirtää, vaan ne kuuluvat kurssiin.",
    },
    {
      question: "Voinko käydä useammalla tunnilla viikossa?",
      answer:
        "Totta kai! Voit ilmoittautua useampaan viikoittaiseen ryhmään, esimerkiksi alkeistasolle ja Tango Barre -tunnille tai keskitason ja edistyneiden ryhmiin. Useamman kuukausikurssin ilmoittautumisista tarjoamme myös alennettuja hintoja.",
    },

    {
      question: "Tarvitsenko parin tunneille osallistumiseen?",
      answer:
        "Et. Voit osallistua oman parin kanssa tai ilman paria. Vaihdamme tanssipareja tunnin aikana tarpeen mukaan ja pyrimme pitämään viejien ja seuraajien määrän tasapainossa, jotta kaikki pääsevät harjoittelemaan riittävästi.",
    },
    {
      question: "En ole koskaan tanssinut. Voinko aloittaa?",
      answer:
        "Totta kai! Alkeiskurssimme sopivat myös ilman aiempaa tanssikokemusta. Opit askel askeleelta lämminhenkisessä ja kannustavassa ilmapiirissä.",
    },
    {
      question: "Mitä tunnille kannattaa pukea?",
      answer:
        "Pue mukavat vaatteet, joissa voit liikkua vapaasti. Suosittelemme sileäpohjaisia kenkiä, mutta ensimmäisille tunneille et tarvitse ammattilaistason tangokenkiä.",
    },
    {
      question: "Mitä eroa on argentiinalaisella tangolla ja Neotangolla?",
      answer:
        "Argentiinalaista tangoa tanssitaan perinteisesti klassisten tango-orkesterien musiikkiin, kun taas Neotangossa käytetään modernia musiikkia, kuten elektronista, vaihtoehtoista, indie- ja nykyajan musiikkia. Se antaa enemmän vapautta musiikin tulkintaan ja liikkeeseen.",
    },
    {
      question: "Kuinka kauan tangon oppiminen kestää?",
      answer:
        "Tanssit jo ensimmäisellä tunnillasi. Kuten minkä tahansa taidon kanssa, kehittyminen vaatii säännöllistä harjoittelua, mutta useimmat opiskelijat tuntevat olonsa mukavaksi seuratanssissa alkeiskurssin jälkeen.",
    },
    {
      question: "Voinko aloittaa, vaikka kurssi on jo alkanut?",
      answer:
        "Totta kai! Järjestämme kahdesti kuukaudessa Tango from Zero -intensiivikurssin vasta-alkajille. Kurssilla käydään läpi tärkeimmät perusteet, ja sen jälkeen voit liittyä luottavaisin mielin tavalliseen alkeiskurssiin.",
    },
    {
      question: "Järjestättekö milongoja ja muita tanssitapahtumia?",
      answer:
        "Kyllä! Järjestämme säännöllisesti perinteisiä milongoja, neolongia, workshopeja ja muita tapahtumia, joissa voi harjoitella, tavata muita tanssijoita ja nauttia tangoyhteisöstä.",
    },
    {
      question: "Missä tunnit järjestetään?",
      answer:
        "Tunnit järjestetään Tango Club Helsinki -studiolla osoitteessa Kuortaneenkatu 13, 2. krs, Helsinki. Studiolle on helppo saapua julkisilla liikennevälineillä.",
    },
    {
      question: "Voinko ottaa yksityistunteja?",
      answer:
        "Kyllä. Tarjoamme yksityistunteja yksittäisille tanssijoille ja pareille. Yksityistunnit suunnitellaan tavoitteidesi mukaan, olitpa vasta-alkaja, valmistautumassa tapahtumaan tai halusitpa kehittää tekniikkaasi.",
    },

    {
      question: "Mitä Tango Barre on?",
      answer:
        "Tango Barre on argentiinalaisesta tangosta inspiroitunut ainutlaatuinen liikuntatunti. Se yhdistää ryhtiä, tasapainoa, koordinaatiota, liikkuvuutta ja voimaa kehittäviä harjoituksia elegantteihin tangoliikkeisiin. Et tarvitse paria tai aiempaa tanssikokemusta. Se on hauska ja tehokas tapa kehittää kehonhallintaa ja samalla nauttia tangon ytimestä.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <Section>
        <div className="text-center w-full max-w-[80rem] mx-auto">
          <h2 className="text-[4rem] md:text-[5.6rem] font-semibold tracking-[-0.01em] leading-[1.1] mb-10">
            Kysyttävää ennen ensimmäistä tuntiasi?
          </h2>
          <p className="text-[1.8rem] text-muted-foreground leading-[1.9] max-w-[70rem] mx-auto">
            Löydä vastaukset yleisimpiin kysymyksiin tangotunneista,
            alkeiskursseista, yksityistunneista, milongoista ja siitä, miten
            pääset alkuun Tango Club Helsinki -studiolla.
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
            Vieläkö jokin mietityttää?
          </h3>
          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-12">
            Autamme mielellämme! Lähetä meille viesti sähköpostitse tai ota
            yhteyttä Instagramissa, Facebookissa tai TikTokissa. Vastaamme
            mahdollisimman pian.
          </p>

          <a
            href="/fi/yhteystiedot"
            className="inline-block  px-8 py-3 text-[1.6rem] font-medium bg-foreground text-background rounded-lg hover:opacity-90 transition-opacity"
          >
            Ota yhteyttä
          </a>
        </div>
      </Section>
    </div>
  );
};

export default UseinKysytyt;
