export type DanceClass = {
  id: string;
  title: string;
  weekday: string;
  time: string;
  location: string;
  level: string;
  image: string;
};

export const weeklyClasses: DanceClass[] = [
  {
    id: "c1",
    title: "Tango Barre - Technique and choreography.",
    weekday: "Tuesday",
    time: "16:30 – 18:00",
    location: "Kuortaneenkatu 13, 2 floor Helsinki",
    level: "Beginner",
    image: "/classes/g27.jpeg",
  },
  {
    id: "c2",
    title: "Tango Barre - Technique, adornos and choreography.",
    weekday: "Tuesday",
    time: "18:00 – 19:30",
    location: "Kuortaneenkatu 13, 2 floor Helsinki",
    level: "Intermediate / Advanced",
    image: "/classes/g29.jpg",
  },
  {
    id: "c3",
    title: "Neo Tango",
    weekday: "Thursday",
    time: "18:00 – 19:00",
    location: "Kuortaneenkatu 13, 2 floor Helsinki",
    level: "Beginner",
    image: "/classes/g14.jpg",
  },
  {
    id: "c4",
    title: "Argentine Tango",
    weekday: "Thursday",
    time: "19:00 – 20:00",
    location: "Kuortaneenkatu 13, 2 floor Helsinki",
    level: "Beginner",
    image: "/classes/g25.jpg",
  },
  {
    id: "c5",
    title: "Tango Barre",
    weekday: "Sunday",
    time: "15:00 – 16:30",
    location: "Kuortaneenkatu 13, 2 floor Helsinki",
    level: "All Levels",
    image: "/classes/g27.jpeg",
  },
  {
    id: "c6",
    title: "Neo Tango",
    weekday: "Sunday",
    time: "17:00 – 18:00",
    location: "Kuortaneenkatu 13, 2 floor Helsinki",
    level: "Intermediate / Advanced",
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
    price: "€22",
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
    note: "1 weekly group (4–5 classes)",
  },
  {
    name: "Monthly Package",
    price: "€150",
    note: "2 weekly groups (8–10 classes)",
  },
  {
    name: "Couple Package",
    price: "€150",
    note: "Per couple · 1 weekly group",
  },
  {
    name: "Couple Package",
    price: "€290",
    note: "Per couple · 2 weekly groups",
  },
  {
    name: "Youth Discount",
    price: "-50%",
    note: "Students under 23",
  },
];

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
