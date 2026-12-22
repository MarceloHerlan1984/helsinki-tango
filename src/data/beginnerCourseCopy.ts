import { beginnerCourse, type CourseGroup } from "@/data/beginnerCourse";
import type { Locale } from "@/config/i18nRoutes";

type GroupCopy = {
  label: string;
  day: string;
  buttonDay: string;
  time: string;
  starts: string;
  lastClass: string;
  registerBy: string;
  earlyBirdUntil: string;
};

type CourseCopy = {
  eyebrow: string;
  title: string;
  intro: string;
  register: string;
  completeForm: string;
  bringFriend: string;
  calendarNote: string;
  shareMessage: (when: string, starts: string) => string;
  earlyBird: string;
  regular: string;
  priceOnly: string;
  learnTitle: string;
  curriculum: readonly string[];
  goal: string;
  detailsTitle: string;
  includes: string;
  registration: string;
  locationLabel: string;
  location: string;
  groups: Record<CourseGroup["day"], GroupCopy>;
};

const { earlyBirdPrice, earlyBirdPricePerClass, regularPrice } = beginnerCourse;

const englishGroup = (group: CourseGroup): GroupCopy => ({
  label: group.label,
  day: group.day,
  buttonDay: group.day,
  time: group.time,
  starts: `Starts ${group.startLabel}`,
  lastClass: `Last class ${group.lastClassLabel}`,
  registerBy: `Register by ${group.earlyBirdDeadline}`,
  earlyBirdUntil: `Early bird €${earlyBirdPrice} until ${group.earlyBirdDeadline}`,
});

export const beginnerCourseCopy: Record<Locale, CourseCopy> = {
  en: {
    eyebrow: "Featured Beginner Course",
    title: beginnerCourse.title,
    intro: `${beginnerCourse.duration}. ${beginnerCourse.requirement}. Our goal is for you to ${beginnerCourse.goal.toLowerCase()}. The course includes ${beginnerCourse.includes.toLowerCase()}.`,
    register: "Register",
    completeForm: "Complete the form below to register.",
    bringFriend: "Bring a friend",
    calendarNote: "8 classes at Tango Club Helsinki. Comfortable clothes and shoes that turn easily.",
    shareMessage: (when, starts) =>
      `Want to learn Argentine tango with me? 8-week beginners course at Tango Club Helsinki, ${when}. ${starts}. No partner or experience needed.`,
    earlyBird: `Early bird €${earlyBirdPrice} (€${earlyBirdPricePerClass} per class)`,
    regular: `Regular price €${regularPrice}`,
    priceOnly: `€${regularPrice}`,
    learnTitle: "What You Will Learn",
    curriculum: beginnerCourse.curriculum,
    goal: `Goal: ${beginnerCourse.goal}.`,
    detailsTitle: "Course Details",
    includes: `Includes ${beginnerCourse.includes.toLowerCase()}.`,
    registration: "Registration",
    locationLabel: "Location",
    location: beginnerCourse.location,
    groups: {
      Thursdays: englishGroup(beginnerCourse.groups[0]),
      Sundays: englishGroup(beginnerCourse.groups[1]),
    },
  },
  fi: {
    eyebrow: "Seuraava alkeiskurssi",
    title: "Argentiinalaisen tangon alkeiskurssi – 8 viikkoa",
    intro:
      "Kahdeksan 60 minuutin tuntia, yksi viikossa. Et tarvitse paria etkä aiempaa kokemusta. Tavoitteena on, että voit lähteä tanssimaan milongaan kahden kuukauden jälkeen. Kurssiin sisältyvät edistymisen seuranta ja viikoittaiset harjoituskerrat (practicat).",
    register: "Ilmoittaudu",
    completeForm: "Ilmoittaudu täyttämällä alla oleva lomake.",
    bringFriend: "Ota kaveri mukaan",
    calendarNote: "8 tuntia Tango Club Helsingissä. Mukavat vaatteet ja kengät, joilla on helppo kääntyä.",
    shareMessage: (when, starts) =>
      `Lähtisitkö kanssani opettelemaan argentiinalaista tangoa? 8 viikon alkeiskurssi Tango Club Helsingissä, ${when.toLowerCase()}. ${starts}. Et tarvitse paria etkä aiempaa kokemusta.`,
    earlyBird: `Ennakkohinta ${earlyBirdPrice} € (${earlyBirdPricePerClass} € / tunti)`,
    regular: `Normaalihinta ${regularPrice} €`,
    priceOnly: `${regularPrice} €`,
    learnTitle: "Mitä opit kurssilla",
    curriculum: [
      "Kävely",
      "Perusaskel",
      "Ocho eteen ja taakse",
      "Barrida",
      "Sandwich",
      "Puolikäännökset oikealle ja vasemmalle",
      "Calesita",
    ],
    goal: "Tavoite: voit lähteä tanssimaan milongaan kahden kuukauden jälkeen.",
    detailsTitle: "Kurssin tiedot",
    includes:
      "Sisältää edistymisen seurannan ja viikoittaiset harjoituskerrat (practicat).",
    registration: "Ilmoittautuminen",
    locationLabel: "Paikka",
    location: "Kuortaneenkatu 13B, 2. krs, 00520 Helsinki",
    groups: {
      Thursdays: {
        label: "Ryhmä 1",
        day: "Torstaisin",
        buttonDay: "torstait",
        time: "klo 18.00–19.00",
        starts: "Alkaa 7.1.2027",
        lastClass: "Viimeinen tunti 25.2.2027",
        registerBy: "Ilmoittaudu viimeistään 24.12.2026",
        earlyBirdUntil: `Ennakkohinta ${earlyBirdPrice} € 24.12.2026 asti`,
      },
      Sundays: {
        label: "Ryhmä 2",
        day: "Sunnuntaisin",
        buttonDay: "sunnuntait",
        time: "klo 15.00–16.00",
        starts: "Alkaa 10.1.2027",
        lastClass: "Viimeinen tunti 28.2.2027",
        registerBy: "Ilmoittaudu viimeistään 27.12.2026",
        earlyBirdUntil: `Ennakkohinta ${earlyBirdPrice} € 27.12.2026 asti`,
      },
    },
  },
};
