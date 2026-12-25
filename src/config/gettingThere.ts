/** Contenido de la sección "Cómo llegar" (/contact y /fi/yhteystiedot). */

export type GettingThereLang = "en" | "fi";

type EntrancePhoto = {
  /** Ruta dentro de `public/`, por ejemplo "/entrance/facade.jpg". */
  src: string;
  /** Se muestra debajo de la foto y se usa como texto alternativo. */
  caption: Record<GettingThereLang, string>;
};

/** Fotos de la fachada, en el orden en que se ven al llegar. */
export const ENTRANCE_PHOTOS: EntrancePhoto[] = [
  {
    src: "/entrance/street-sign.jpg",
    caption: {
      en: "Look for the blue Kuortaneenkatu 13 sign",
      fi: "Etsi sininen Kuortaneenkatu 13 -kyltti",
    },
  },
  {
    src: "/entrance/entrance-b.jpg",
    caption: {
      en: "The entrance is under the canopy, to the left of the loading dock",
      fi: "Sisäänkäynti on katoksen alla, lastauslaiturin vasemmalla puolella",
    },
  },
  {
    src: "/entrance/door-b.jpg",
    caption: {
      en: "Door B: the lift is next to the stairs. Don't take the stairs, they are a dead end",
      fi: "B-ovi: hissi on portaiden vieressä. Älä käytä portaita, sillä ne päättyvät umpikujaan",
    },
  },
];

type EntranceVideo = {
  /** ID del Short de YouTube: lo que va después de "/shorts/". */
  youtubeId: string;
  title: Record<GettingThereLang, string>;
};

/** Videos verticales de la entrada. Lista vacía = no se muestra la sección. */
export const ENTRANCE_VIDEOS: EntranceVideo[] = [
  {
    youtubeId: "DeA4c5qX3dw",
    title: { en: "The entrance in summer", fi: "Sisäänkäynti kesällä" },
  },
  {
    youtubeId: "nZTw65Ke2po",
    title: { en: "The entrance in winter", fi: "Sisäänkäynti talvella" },
  },
];

/** El destino es el patio de la puerta B, del lado de Teollisuuskatu. */
export const WALKING_ROUTE_URL =
  "https://www.google.com/maps/dir/?api=1&origin=Pasila+station+Helsinki&destination=60.1962,24.94096&travelmode=walking";

/** Mapa oficial de la ciudad con las plazas de parking alrededor del estudio. */
const parkingMap = (lang: GettingThereLang) =>
  `https://palvelukartta.hel.fi/${lang}/embed/area?parkingSpaces=1%2C2%2C3%2C4%2C5%2C6&city=helsinki&bbox=60.1950,24.9370,60.1980,24.9450`;

export const PARKING_MAP_URL: Record<GettingThereLang, string> = {
  en: parkingMap("en"),
  fi: parkingMap("fi"),
};

type Text = {
  heading: string;
  walkHeading: string;
  walkTime: string;
  steps: string[];
  /** Por qué puerta se entra. Vacío = no se muestra. No poner códigos de puerta. */
  entranceStep: string;
  lastStep: string;
  routeLink: string;
  parkingHeading: string;
  parking: string[];
  parkingLink: string;
  photosHeading: string;
  videoHeading: string;
};

/*
  Horario de parking: mapa de servicios de Helsinki, Kuortaneenkatu 5–7,
  "ma-pe 9-21" (consultado en diciembre de 2026).
*/
export const GETTING_THERE_TEXT: Record<GettingThereLang, Text> = {
  en: {
    heading: "How to find us",
    walkHeading: "Walking from Pasila station",
    walkTime: "Around 10–15 minutes",
    steps: [
      "Go up to the main station hall, exit onto the Pasilansilta bridge towards Itä-Pasila (east) and cross Ratapihantie.",
      "Turn right and walk down Ratapihantie, with the buildings on your left, to the corner of Teollisuuskatu.",
      "Turn left and follow the path beside Teollisuuskatu for about 300 metres, passing under the footbridge.",
      "At the blue Kuortaneenkatu 13 sign and the spiral staircase, turn left into the yard with the KIINNIKETALO sign.",
    ],
    entranceStep: "Go in through door B: the glass door under the canopy, to the left of the loading dock.",
    lastStep: "Take the lift, next to the stairs, to the 2nd floor. Don't use the stairs: they are a dead end.",
    routeLink: "Open the walking route in Google Maps",
    parkingHeading: "Free evening and weekend parking",
    parking: [
      "Street parking on Kuortaneenkatu, near numbers 5–7, is normally free after 21:00 on weekdays and all day on Saturdays and Sundays.",
      "Paid hours are Monday to Friday, 9:00–21:00.",
      "Hours can differ from one street to the next, so always check the sign where you park.",
    ],
    parkingLink: "See street parking on the City of Helsinki map",
    photosHeading: "What the entrance looks like",
    videoHeading: "Watch how to get in",
  },
  fi: {
    heading: "Näin löydät meille",
    walkHeading: "Kävellen Pasilan asemalta",
    walkTime: "Noin 10–15 minuuttia",
    steps: [
      "Nouse aseman pääaulaan, poistu Pasilansillalle Itä-Pasilan suuntaan ja ylitä Ratapihantie.",
      "Käänny oikealle ja kävele Ratapihantietä, rakennukset vasemmalla puolellasi, Teollisuuskadun kulmaan.",
      "Käänny vasemmalle ja seuraa Teollisuuskadun vieressä kulkevaa väylää noin 300 metriä kävelysillan ali.",
      "Käänny sinisen Kuortaneenkatu 13 -kyltin ja kierreportaiden kohdalla vasemmalle pihaan, jossa on KIINNIKETALO-kyltti.",
    ],
    entranceStep: "Tule sisään B-ovesta: lasiovi on katoksen alla, lastauslaiturin vasemmalla puolella.",
    lastStep: "Nouse 2. kerrokseen hissillä, joka on portaiden vieressä. Älä käytä portaita: ne päättyvät umpikujaan.",
    routeLink: "Avaa kävelyreitti Google Mapsissa",
    parkingHeading: "Ilmainen pysäköinti iltaisin ja viikonloppuisin",
    parking: [
      "Kadunvarsipysäköinti Kuortaneenkadulla numeroiden 5–7 kohdalla on yleensä maksutonta arkisin klo 21 jälkeen sekä lauantaisin ja sunnuntaisin koko päivän.",
      "Pysäköinti on maksullista maanantaista perjantaihin klo 9–21.",
      "Ajat voivat vaihdella kaduittain, joten tarkista aina pysäköintipaikan liikennemerkki.",
    ],
    parkingLink: "Katso kadunvarsipysäköinti Helsingin palvelukartalta",
    photosHeading: "Tältä sisäänkäynti näyttää",
    videoHeading: "Katso, miten pääset sisään",
  },
};
