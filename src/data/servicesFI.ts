export type ServicesType = {
  id: string;
  title: string;
  description: string;

  image: string;
};

export const services: ServicesType[] = [
  {
    id: "wedding",
    title: "Häätanssin koreografia",
    description:
      "Luo unohtumaton hääparin tanssi koreografialla, joka suunnitellaan musiikkisi ja tarinasi ympärille.",
    image: "/classes/barre1.jpg",
  },
  {
    id: "corporate",
    title: "Yritystilaisuudet",
    description:
      "Interaktiivisia tangoelämyksiä yrityksille, konferensseihin ja tiiminrakennustapahtumiin.",
    image: "/classes/barre1.jpg",
  },
  {
    id: "private",
    title: "Yksityistunnit",
    description:
      "Henkilökohtaista ohjausta tavoitteidesi mukaan riippumatta siitä, oletko aloittelija tai kokenut tanssija.",
    image: "/classes/barre1.jpg",
  },
];

export const corporateFaqs = [
  {
    question: "Millaisissa yritystilaisuuksissa esiinnymme?",
    answer:
      "Esiinnymme yritysjuhlissa, pikkujouluissa, gaalaillallisilla, konferensseissa, asiakastilaisuuksissa, tuotelanseerauksissa ja yksityisissä yritystilaisuuksissa ympäri Suomea.",
  },
  {
    question: "Kuinka pitkä esitys on?",
    answer:
      "Tavallinen argentiinalaisen tangon esitys sisältää kolme koreografioitua tanssia ja kestää noin 12 minuuttia. Jos valitset paketin, jossa yhdistyvät live-esitys ja interaktiivinen tangotunti, kokonaisuus kestää noin 45 minuuttia.",
  },
  {
    question: "Voivatko vieraat osallistua?",
    answer:
      "Ehdottomasti. Interaktiivisessa tangoelämyksessämme vieraat pääsevät oppimaan muutamia helppoja tangoliikkeitä rennossa ja viihdyttävässä ilmapiirissä. Aiempaa tanssikokemusta ei tarvita.",
  },
  {
    question: "Esiinnymmekö Helsingin ulkopuolella?",
    answer:
      "Kyllä. Toimimme Helsingissä ja matkustamme säännöllisesti ympäri Suomea yritystilaisuuksiin, gaaloihin ja yksityistilaisuuksiin.",
  },
  {
    question: "Kuinka paljon tilaa tarvitsemme?",
    answer:
      "Voimme sovittaa esityksemme lähes mihin tahansa tilaan hotellien juhlasaleista ja konferenssikeskuksista ravintoloihin ja yksityisiin tapahtumatiloihin.",
  },
  {
    question: "Voiko esitystä muokata?",
    answer:
      "Kyllä. Voimme mukauttaa musiikin, esitystyylin ja keston tapahtumaasi ja yleisöösi sopiviksi.",
  },
  {
    question: "Miten varaamme yritystilaisuuden esityksen?",
    answer:
      "Pyydä tarjous varauslomakkeellamme. Keskustelemme tapahtumastasi ja suosittelemme vieraille sopivinta ohjelmapakettia.",
  },
];
