import HeaderFI from "@/pages/FI/HeaderFI";
import FooterFI from "@/pages/FI/FooterFI";
import SEO from "@/components/SEO";
import { ArticleContent } from "@/components/ArticleComponents";

const Kayttoehdot = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Käyttöehdot | Tango Club Helsinki"
        description="Tango Club Helsinki -studion käyttöehdot: ilmoittautuminen, maksut, peruutukset ja tunneilla noudatettavat säännöt."
        path="/fi/kayttoehdot"
        noIndex
      />
      <HeaderFI />

      <div className="box-content max-w-[80rem] px-6 md:px-[calc(18vw-10rem)] mx-auto mt-[4rem] mb-[8rem]">
        <header className="mb-[4rem] text-center">
          <h1 className="text-[3.4rem] md:text-[4.2rem] lg:text-[5rem] font-semibold tracking-[-0.01em] leading-[1.2] mb-[1rem]">
            Käyttöehdot
          </h1>
        </header>

        <ArticleContent>
          <p>
            Nämä käyttöehdot koskevat Tango Club Helsinki -studion järjestämiä
            tunteja, workshopeja, yksityistunteja, studion vuokrausta ja
            tapahtumia. Ilmoittautumalla toimintaamme tai käyttämällä
            verkkosivustoamme hyväksyt nämä ehdot.
          </p>

          <h2>Ilmoittautuminen</h2>

          <p>
            Tuntien ja tapahtumien ilmoittautuminen tehdään verkkolomakkeellamme
            tai varausjärjestelmässämme. Paikkasi vahvistetaan, kun maksu on
            vastaanotettu, ellei toisin ole sovittu.
          </p>

          <h2>Maksut</h2>

          <p>
            Kaikki hinnat ilmoitetaan euroina (€). Maksun voi suorittaa
            pankkisiirrolla tai kunkin tapahtuman tai kurssin yhteydessä
            ilmoitetuilla maksutavoilla.
          </p>

          <h2>Peruutusehdot</h2>

          <ul>
            <li>
              Peruutuksista ei makseta hyvitystä, ellei paikallesi löydy toista
              osallistujaa.
            </li>

            <li>
              Jos Tango Club Helsinki peruuttaa tapahtuman, osallistujalle
              palautetaan maksu kokonaisuudessaan tai hän voi siirtää maksunsa
              toiseen tapahtumaan.
            </li>
          </ul>

          <h2>Yksityistunnit ja studion vuokraus</h2>

          <p>
            Yksityistunnin tai studion varauksen voi siirtää, kun muutoksesta
            ilmoitetaan vähintään 24 tuntia etukäteen. Alle 24 tuntia ennen
            varausta tehdyistä peruutuksista voidaan veloittaa koko hinta.
          </p>

          <h2>Osallistujan vastuu</h2>

          <p>
            Osallistut tunneille ja tapahtumiin omalla vastuullasi. Tango Club
            Helsinki ei vastaa tunneilla tai tapahtumissa sattuneista vammoista
            tai onnettomuuksista eikä kadonneista tavaroista tai
            henkilökohtaisesta omaisuudesta.
          </p>

          <p>
            Osallistujien odotetaan käyttäytyvän kunnioittavasti
            tanssinopettajia, henkilökuntaa ja muita tanssijoita kohtaan.
            Pidätämme oikeuden evätä osallistumisen henkilöltä, jonka käytös
            häiritsee toimintaa tai on sopimatonta.
          </p>

          <h2>Valokuvat ja videot</h2>

          <p>
            Tuntien, workshopien ja tapahtumien aikana voidaan toisinaan ottaa
            valokuvia ja videoita markkinointitarkoituksiin. Jos et halua
            esiintyä valokuvissa tai videoissa, ilmoitathan siitä järjestäjille
            ennen tapahtumaa.
          </p>

          <h2>Verkkosivuston sisältö</h2>

          <p>
            Kaikki tällä verkkosivustolla julkaistut tekstit, valokuvat, videot
            ja muut materiaalit ovat Tango Club Helsinki -studion omaisuutta,
            ellei toisin mainita, eikä niitä saa kopioida tai jäljentää ilman
            lupaa.
          </p>

          <h2>Tietosuoja</h2>

          <p>
            Verkkosivustomme kautta toimitettuja henkilötietoja käsitellään
            tietosuojaselosteemme sekä sovellettavan Suomen ja Euroopan unionin
            tietosuojalainsäädännön (GDPR) mukaisesti.
          </p>

          <h2>Sovellettava laki</h2>

          <p>
            Näihin käyttöehtoihin sovelletaan Suomen lakia. Näistä ehdoista
            aiheutuvat riita-asiat käsitellään Suomen tuomioistuimissa.
          </p>

          <h2>Yhteystiedot</h2>

          <p>
            Jos sinulla on kysyttävää näistä käyttöehdoista, ota meihin
            yhteyttä:
          </p>

          <ul>
            <li>Sähköposti: tangoclubhelsinki@gmail.com</li>
            <li>Sijainti: Kuortaneenkatu 13B, 2. krs, Helsinki, Suomi</li>
          </ul>
        </ArticleContent>
      </div>

      <FooterFI />
    </div>
  );
};

export default Kayttoehdot;
