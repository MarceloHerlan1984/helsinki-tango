export type DanceClass = {
  id: string;
  title: string;
  weekday: string;
  time: string;
  location: string;
  level: string;
  image: string;
  href?: string;
  note?: string;
};

const classLocation = "Kuortaneenkatu 13B, 2nd floor, 00520 Helsinki";

export const weeklyClasses: DanceClass[] = [
  {
    id: "c1",
    title: "Women Technique",
    weekday: "Tuesday",
    time: "16:00–17:00",
    location: classLocation,
    level: "Beg/Int level",
    image: "/classes/g27.jpeg",
  },
  {
    id: "c2",
    title: "Tango Barre",
    weekday: "Tuesday",
    time: "17:00–18:00",
    location: classLocation,
    level: "Beginner level",
    image: "/classes/g27.jpeg",
  },
  {
    id: "c3",
    title: "Tango Barre Choreography",
    weekday: "Tuesday",
    time: "18:00–19:30",
    location: classLocation,
    level: "Advanced level",
    image: "/classes/g29.jpg",
  },
  {
    id: "c4",
    title: "Tango Beginners Course (8 weeks)",
    weekday: "Thursday",
    time: "18:00–19:00",
    location: classLocation,
    level: "Beginners",
    note: "Starts 7 January 2027",
    image: "/classes/g10.jpg",
    href: "/beginner-classes",
  },
  {
    id: "c5",
    title: "Neotango",
    weekday: "Thursday",
    time: "19:00–20:00",
    location: classLocation,
    level: "Improvers",
    image: "/classes/g14.jpg",
  },
  {
    id: "c6",
    title: "Tango Barre",
    weekday: "Sunday",
    time: "13:30–15:00",
    location: classLocation,
    level: "Advanced",
    image: "/classes/g27.jpeg",
  },
  {
    id: "c7",
    title: "Tango Beginners Course (8 weeks)",
    weekday: "Sunday",
    time: "15:00–16:00",
    location: classLocation,
    level: "Beginners",
    note: "Starts 10 January 2027",
    image: "/classes/g10.jpg",
    href: "/beginner-classes",
  },
  {
    id: "c8",
    title: "Neotango",
    weekday: "Sunday",
    time: "16:00–17:00",
    location: classLocation,
    level: "Beginner",
    image: "/classes/g14.jpg",
  },
  {
    id: "c9",
    title: "Tango Argentino",
    weekday: "Sunday",
    time: "17:00–18:00",
    location: classLocation,
    level: "Int/Adv",
    image: "/classes/g7.jpg",
  },
];

export const pricing = [
  {
    name: "Try-out Lesson",
    price: "€15",
    note: "First class for new students",
  },
  {
    name: "Single Class",
    price: "€25",
    note: "Drop-in, all levels",
  },
  {
    name: "Tango Barre",
    price: "€30",
    note: "90 minutes",
  },
  {
    name: "Monthly Package",
    price: "€80",
    note: "1 weekly group (4 classes, valid 1 month)",
  },
  {
    name: "Monthly Package",
    price: "€150",
    note: "2 weekly groups (8 classes, valid 2 months)",
  },
];

export const youthDiscount = {
  name: "Youth Discount",
  price: "-50%",
  note: "Students under 23",
};

export const galleryImages = [
  "/src/assets/blog-1.avif",
  "/src/assets/blog-2.avif",
  "/src/assets/blog-3.avif",
  "/src/assets/blog-4.avif",
  "/src/assets/blog-5.avif",
  "/src/assets/blog-6.avif",
  "/src/assets/blog-7.avif",
  "/src/assets/blog-8.avif",
  "/src/assets/blog-9.avif",
];

export const videos = [
  {
    id: "1",
    title: "Milonga Traditional  — January ",
    youtubeId: "fJWvg5fbCQQ",
  },
  {
    id: "2",
    title: "Milonga Traditional  — March",
    youtubeId: "q98iyNblXXk",
  },
  { id: "3", title: "Resume lesson Improvers", youtubeId: "BCCTW5nYgeY" },
  {
    id: "4",
    title: "Ladies Technique Resume",
    youtubeId: "U21DrfRx8zc",
  },
  {
    id: "5",
    title: "Neolonga — February",
    youtubeId: "6wPGggj0HQM",
  },
  { id: "6", title: "Milonga Lesson", youtubeId: "q8zzjbl4DIo" },
  { id: "8", title: "Resume Improvers lesson", youtubeId: "TL1tfkoPeMg" },
  { id: "7", title: "Adornos for ladies", youtubeId: "lfXaxC2SDrs" },
  { id: "9", title: "Neolonga February", youtubeId: "gfq252DZvAU" },
];
