import HeaderFI from "@/pages/FI/HeaderFI";
import FooterFI from "@/pages/FI/FooterFI";
import SEO from "@/components/SEO";
import { ArticleContent } from "@/components/ArticleComponents";

const Tietosuojaseloste = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Tietosuojaseloste | Tango Club Helsinki"
        description="Tango Club Helsinki -studion tietosuojaseloste: mitä tietoja keräämme, mihin niitä käytämme ja mitkä ovat oikeutesi."
        path="/fi/tietosuojaseloste"
        noIndex
      />
      <HeaderFI />

      <div className="box-content max-w-[80rem] px-6 md:px-[calc(18vw-10rem)] mx-auto mt-[4rem] mb-[8rem]">
        <header className="mb-[4rem] text-center">
          <h1 className="text-[3.4rem] md:text-[4.2rem] lg:text-[5rem] font-semibold tracking-[-0.01em] leading-[1.2] mb-[1rem]">
            Tietosuojaseloste
          </h1>
        </header>

        <ArticleContent>
          <p>
            Tango Club Helsinki huolehtii yksityisyytesi suojasta. Tässä
            tietosuojaselosteessa kerrotaan, miten keräämme, käytämme ja
            suojaamme henkilötietojasi, kun vierailet verkkosivuillamme,
            ilmoittaudut tunneille tai tapahtumiin, vuokraat studiomme tai otat
            meihin yhteyttä.
          </p>

          <h2>Keräämämme tiedot</h2>

          <p>
            Keräämme vain henkilötietoja, jotka annat meille vapaaehtoisesti
            ilmoittautumis- tai yhteydenottolomakkeilla tai varauspyynnön
            yhteydessä.
          </p>

          <ul>
            <li>Nimi</li>
            <li>Sähköpostiosoite</li>
            <li>Puhelinnumero (valinnainen)</li>
            <li>Varaus- tai ilmoittautumistiedot</li>
            <li>Muut tiedot, jotka haluat sisällyttää viestiisi</li>
          </ul>

          <h2>Tietojen käyttö</h2>

          <p>Käytämme tietojasi ainoastaan seuraaviin tarkoituksiin:</p>

          <ul>
            <li>Tuntien ja tapahtumien ilmoittautumisten käsittely</li>
            <li>Studion vuokrauspyyntöjen käsittely</li>
            <li>Yhteydenottoihin vastaaminen</li>
            <li>Varaustasi koskevien tärkeiden tietojen välittäminen</li>
            <li>Suomen lainsäädännön ja kirjanpitovaatimusten noudattaminen</li>
          </ul>

          <h2>Käsittelyn oikeusperuste</h2>

          <p>
            Käsittelemme henkilötietojasi EU:n yleisen tietosuoja-asetuksen
            (GDPR) mukaisesti. Käsittelyn oikeusperusteena voi tilanteesta
            riippuen olla suostumuksesi, sopimuksen täytäntöönpano tai
            oikeutettu etumme Tango Club Helsinki -studion toiminnan
            harjoittamiseen.
          </p>

          <h2>Tietojen säilytys</h2>

          <p>
            Tietosi säilytetään turvallisesti, ja niihin on pääsy vain
            valtuutetuilla henkilöillä. Säilytämme henkilötietoja vain niin
            kauan kuin palvelujemme tarjoaminen tai lakisääteisten velvoitteiden
            täyttäminen sitä edellyttää.
          </p>

          <h2>Kolmansien osapuolten palvelut</h2>

          <p>
            Käytämme luotettavia kolmansien osapuolten palveluita
            verkkosivustomme ylläpitämiseen sekä ilmoittautumisten ja
            studiovarausten hallintaan. Näihin voivat kuulua verkkohotelli-,
            tietokanta- ja sähköpostipalvelut, Tally, Google Calendar, Google
            Maps ja vastaavat palveluntarjoajat. Nämä palvelut käsittelevät tietoja omien
            tietosuojakäytäntöjensä ja sovellettavan tietosuojalainsäädännön
            mukaisesti.
          </p>

          <h2>Evästeet</h2>

          <p>
            Verkkosivustomme saattaa käyttää välttämättömiä evästeitä ja
            anonyymiä analytiikkaa käyttökokemuksen parantamiseksi. Voit hallita
            tai poistaa evästeet käytöstä selaimesi asetuksista.
          </p>

          <h2>Oikeutesi</h2>

          <p>GDPR:n mukaan sinulla on oikeus:</p>

          <ul>
            <li>Saada pääsy henkilötietoihisi</li>
            <li>Korjata virheelliset tiedot</li>
            <li>Pyytää tietojesi poistamista soveltuvin osin</li>
            <li>Rajoittaa tiettyä tietojen käsittelyä tai vastustaa sitä</li>
            <li>Saada kopio henkilötiedoistasi</li>
            <li>Peruuttaa suostumuksesi milloin tahansa</li>
          </ul>

          <h2>Valokuvat ja videot</h2>

          <p>
            Tuntien, workshopien ja tapahtumien aikana voidaan toisinaan ottaa
            valokuvia ja videoita markkinointitarkoituksiin. Jos et halua
            esiintyä valokuvissa tai videoissa, ilmoitathan siitä
            henkilökunnallemme ennen tapahtumaa.
          </p>

          <h2>Muutokset tähän selosteeseen</h2>

          <p>
            Saatamme päivittää tätä tietosuojaselostetta aika ajoin. Kaikki
            muutokset julkaistaan tällä sivulla yhdessä päivitetyn päiväyksen
            kanssa.
          </p>

          <h2>Yhteystiedot</h2>

          <p>
            Jos sinulla on kysyttävää tästä tietosuojaselosteesta tai
            henkilötietojesi käsittelystä, ota meihin yhteyttä:
          </p>

          <ul>
            <li>Sähköposti: dancehelsinki1@gmail.com</li>
            <li>Sijainti: Kuortaneenkatu 13B, 2. krs, Helsinki, Suomi</li>
          </ul>
        </ArticleContent>
      </div>

      <FooterFI />
    </div>
  );
};

export default Tietosuojaseloste;
