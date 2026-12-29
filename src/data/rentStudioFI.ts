import type { StickyFeature } from "@/components/StickyFeatureShowcase";
import { rentalHourlyRates } from "./rentStudio";

export const studioFeatures: StickyFeature[] = [
  {
    number: "01",
    title: "84 m² avoin studio",
    description:
      "Tilava avoin lattiatila tanssitunneille, harjoitteluun, workshopeihin ja muihin liikuntaan ja tanssiin liittyviin toimintoihin.",
    image: "/classes/g18.jpg",
    imageAlt: "84 m² tanssisali Tango Club Helsinki -studiolla",
  },
  {
    number: "02",
    title: "Ammattitason puulattia",
    description:
      "Ammattitason puulattia, joka tarjoaa miellyttävän alustan liikkumiseen ja säännölliseen tanssiharjoitteluun.",
    image: "/heroRent2.jpg",
    imageAlt: "Ammattitason puulattia Tango Club Helsinki -studiossa",
  },
  {
    number: "03",
    title: "Suuret seinäpeilit",
    description:
      "Suuret seinäpeilit tarjoavat hyvän näkyvyyden harjoitteluun, opettamiseen, koreografioiden työstämiseen ja ryhmäharjoituksiin.",
    image: "/classes/g17.jpg",
    imageAlt: "Suuret peilit Tango Club Helsinki -studiossa",
  },
  {
    number: "04",
    title: "Ohjelmoitava LED-valaistus",
    description:
      "Yhdeksän ohjelmoitavaa LED-valoa mahdollistavat erilaiset tunnelmat tanssitunneille, harjoituksiin ja luoviin projekteihin.",
    image: "/classes/g14.jpg",
    imageAlt: "Ohjelmoitava LED-valaistus Tango Club Helsinki -studiossa",
  },
  {
    number: "05",
    title: "Oleskelutila & virvokkeet",
    description:
      "Studion käyttäjien käytössä on viihtyisä oleskelutila, jossa on kahvinkeitin, mikroaaltouuni ja jääkaappi.",
    image: "/classes/g9.jpg",
    imageAlt: "Oleskelutila Tango Club Helsinki -studiossa",
  },
  {
    number: "06",
    title: "Balettitangot, pöydät ja tuolit",
    description:
      "Kaksi kiinteää ja neljä siirrettävää balettitankoa sekä 10 pöytää ja 30 tuolia työpajoihin, kursseihin ja tapahtumiin.",
    image: "/classes/g27.jpeg",
    imageAlt: "Tanssija korkokengissä siirrettävän tangon äärellä Tango Club Helsinki -studiossa",
  },
];

export const faqs = [
  {
    question: "Kuinka paljon studion vuokraus maksaa?",
    answer:
      `Ryhmävuokrauksen hinta on arkisin ja viikonloppuisin ${rentalHourlyRates.group} € tunnilta tanssitunneille, harjoituksiin, työpajoihin ja muuhun ryhmätoimintaan. Studion käyttö yksilöharjoitteluun tai tangon yksityistunneille maksaa arkisin ${rentalHourlyRates.individual} € ja viikonloppuisin ${rentalHourlyRates.weekend} € tunnilta. Yksityistilaisuudet ja erityistoiveet hinnoitellaan varauksen tyypin ja keston mukaan.`,
  },
  {
    question: "Kuinka monta henkilöä studioon mahtuu?",
    answer:
      "Studio on kooltaan 84 m² ja siihen mahtuu eri kokoisia ryhmiä toiminnasta riippuen. Esimerkiksi paritanssi vaatii enemmän tilaa henkilöä kohden kuin soolotanssi tai muu liikunta. Jos suunnittelet tiettyä tuntia tai tapahtumaa, ota yhteyttä, niin autamme arvioimaan sopivan osallistujamäärän.",
  },
  {
    question: "Voinko vuokrata studion viikoittaista tuntia varten?",
    answer:
      "Kyllä. Studio on käytettävissä myös säännöllisiin viikoittaisiin varauksiin. Kerro meille toivomasi päivä, kellonaika ja toiminnan tyyppi, niin tarkistamme saatavuuden ja voimme sopia järjestelyistä.",
  },
  {
    question: "Voinko vuokrata studion yksityistunteja varten?",
    answer:
      `Kyllä. Yksilöharjoittelua ja yksityistunteja voi varata studion vapaiden vuokrausaikojen puitteissa. Studion käyttö yksilöharjoitteluun tai tangon yksityistunneille maksaa arkisin ${rentalHourlyRates.individual} € ja viikonloppuisin ${rentalHourlyRates.weekend} € tunnilta.`,
  },
  {
    question: "Voinko käyttää studiota valokuvaukseen tai videokuvaukseen?",
    answer:
      "Kyllä. Studiota voi käyttää valokuvaukseen, videokuvaukseen ja sisällöntuotantoon. Ohjelmoitava LED-valaistus, suuret peilit ja avoin 84 m² lattiatila sopivat monenlaisiin luoviin projekteihin. Ota yhteyttä, jos suunnittelet yksityistilaisuutta tai erityistuotantoa.",
  },
  {
    question: "Voinko vuokrata studion viikonloppuisin?",
    answer:
      `Kyllä, viikonloppuvuokrauksia on saatavilla aikataulun mukaan, ja ne maksavat ${rentalHourlyRates.weekend} € tunnilta. Yksityistilaisuudet ja erityistoiveet hinnoitellaan varauksen tyypin ja keston mukaan. Valitse vapaa aika tämän sivun kalenterista ja lähetä pyyntö.`,
  },
  {
    question: "Voinko peruuttaa varaukseni?",
    answer:
      "Kyllä. Varauksen voi peruuttaa maksutta viimeistään 24 tuntia ennen varattua aikaa. Alle 24 tuntia ennen varausta tehdyt peruutukset, mukaan lukien saman päivän peruutukset, veloitetaan kokonaisuudessaan.",
  },
  {
    question: "Mitä varusteita studiossa on?",
    answer:
      "Studiossa on ammattitason puulattia, suuret seinäpeilit, ohjelmoitava LED-valaistus, viihtyisä oleskelutila, kahvinkeitin, mikroaaltouuni, jääkaappi, yksityinen suihku, hyvä ilmanvaihto, kaksi kiinteää ja neljä siirrettävää balettitankoa, 10 pöytää, 30 tuolia sekä pieni määrä kuntosalivälineitä lämmittelyä varten.",
  },
  {
    question: "Millaisia tanssikenkiä voin käyttää?",
    answer:
      "Puhtaita sisäkenkiä tai sukkia. Korkokengät ja flamencokengät ovat tervetulleita, kunhan niitä käytetään vain sisällä. Ulkokenkiä ei saa käyttää tanssilattialla. Jos käytät muita kovapohjaisia kenkiä, kuten steppi- tai irlantilaisen tanssin kenkiä, kysy meiltä ennen varaamista.",
  },
  {
    question: "Miten voin pyytää varausta?",
    answer:
      "Käytä tällä sivulla olevaa varauspyyntöpainiketta ja täytä lomakkeeseen toivomasi päivämäärä, kellonaika ja toiminnan tyyppi. Tarkistamme saatavuuden ja palaamme asiaan yksityiskohdista.",
  },
];

export const studioGallery = [
  {
    src: "/heroRent.jpg",
    alt: "Vuokrattava tanssisali Tango Club Helsinki -studiolla",
  },
  {
    src: "/classes/g22.jpg",
    alt: "Tanssitunti Tango Club Helsinki -studiossa",
  },
  {
    src: "/classes/g8.jpg",
    alt: "Paritanssia Tango Club Helsinki -studiossa",
  },
  {
    src: "/classes/g11.jpg",
    alt: "Tanssiharjoittelu Tango Club Helsinki -studiossa",
  },
  {
    src: "/classes/g17.jpg",
    alt: "Tanssijoita Tango Club Helsinki -studiossa",
  },
];
