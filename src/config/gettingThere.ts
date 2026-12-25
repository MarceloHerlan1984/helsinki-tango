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
      en: "Door B, with the stairs right behind it",
      fi: "B-ovi, jonka takana ovat heti portaat",
    },
  },
];

/** ID del Short de YouTube (lo que va después de "/shorts/"). Se muestra en vertical. Vacío = no se muestra. */
export const ENTRANCE_VIDEO_ID = "nZTw65Ke2po";

export const WALKING_ROUTE_URL =
  "https://www.google.com/maps/dir/?api=1&origin=Pasila+station+Helsinki&destination=Kuortaneenkatu+13B+00520+Helsinki&travelmode=walking";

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
      "Go up to the main station hall and exit onto the Pasilansilta bridge.",
      "Turn towards Itä-Pasila (east) and go straight along Opastinsilta to the roundabout.",
      "Turn right and follow Asemapäällikönkatu, which becomes Ratamestarinkatu.",
      "At the end, where the road curves left, our building is straight ahead: Kuortaneenkatu 13B.",
    ],
    entranceStep: "Go in through door B: the glass door under the canopy, to the left of the loading dock.",
    lastStep: "Take the stairs or the lift to the 2nd floor.",
    routeLink: "Open the walking route in Google Maps",
    parkingHeading: "Free evening and weekend parking",
    parking: [
      "Street parking on Kuortaneenkatu, near numbers 5–7, is normally free after 21:00 on weekdays and all day on Saturdays and Sundays.",
      "Paid hours are Monday to Friday, 9:00–21:00.",
      "Hours can differ from one street to the next, so always check the sign where you park.",
    ],
    parkingLink: "See street parking on the City of Helsinki map",
    photosHeading: "What the entrance looks like",
    videoHeading: "Video: the entrance in winter",
  },
  fi: {
    heading: "Näin löydät meille",
    walkHeading: "Kävellen Pasilan asemalta",
    walkTime: "Noin 10–15 minuuttia",
    steps: [
      "Nouse aseman pääaulaan ja poistu Pasilansillalle.",
      "Käänny Itä-Pasilan suuntaan ja kulje suoraan Opastinsiltaa pitkin liikenneympyrään.",
      "Käänny oikealle ja seuraa Asemapäällikönkatua, joka jatkuu Ratamestarinkatuna.",
      "Kadun lopussa, missä tie kaartuu vasemmalle, rakennuksemme on suoraan edessä: Kuortaneenkatu 13B.",
    ],
    entranceStep: "Tule sisään B-ovesta: lasiovi on katoksen alla, lastauslaiturin vasemmalla puolella.",
    lastStep: "Nouse portaita tai hissillä 2. kerrokseen.",
    routeLink: "Avaa kävelyreitti Google Mapsissa",
    parkingHeading: "Ilmainen pysäköinti iltaisin ja viikonloppuisin",
    parking: [
      "Kadunvarsipysäköinti Kuortaneenkadulla numeroiden 5–7 kohdalla on yleensä maksutonta arkisin klo 21 jälkeen sekä lauantaisin ja sunnuntaisin koko päivän.",
      "Pysäköinti on maksullista maanantaista perjantaihin klo 9–21.",
      "Ajat voivat vaihdella kaduittain, joten tarkista aina pysäköintipaikan liikennemerkki.",
    ],
    parkingLink: "Katso kadunvarsipysäköinti Helsingin palvelukartalta",
    photosHeading: "Tältä sisäänkäynti näyttää",
    videoHeading: "Video: sisäänkäynti talvella",
  },
};
