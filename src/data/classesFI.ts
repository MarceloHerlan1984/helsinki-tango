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
    title: "Tango Barre – tekniikka ja koreografia",
    weekday: "Tiistai",
    time: "klo 16.30–18.00",
    location: "Kuortaneenkatu 13, 2. krs, Helsinki",
    level: "Alkeistaso",
    image: "/classes/g27.jpeg",
  },
  {
    id: "c2",
    title: "Tango Barre – tekniikka, adornot ja koreografia",
    weekday: "Tiistai",
    time: "klo 18.00–19.30",
    location: "Kuortaneenkatu 13, 2. krs, Helsinki",
    level: "Keskitaso–edistyneet",
    image: "/classes/g29.jpg",
  },
  {
    id: "c3",
    title: "Neotango",
    weekday: "Torstai",
    time: "klo 18.00–19.00",
    location: "Kuortaneenkatu 13, 2. krs, Helsinki",
    level: "Alkeistaso",
    image: "/classes/g14.jpg",
  },
  {
    id: "c4",
    title: "Argentiinalainen tango",
    weekday: "Torstai",
    time: "klo 19.00–20.00",
    location: "Kuortaneenkatu 13, 2. krs, Helsinki",
    level: "Alkeistaso",
    image: "/classes/g25.jpg",
  },
  {
    id: "c5",
    title: "Tango Barre",
    weekday: "Sunnuntai",
    time: "klo 15.00–16.30",
    location: "Kuortaneenkatu 13, 2. krs, Helsinki",
    level: "Kaikille tasoille",
    image: "/classes/g27.jpeg",
  },
  {
    id: "c6",
    title: "Neotango",
    weekday: "Sunnuntai",
    time: "klo 17.00–18.00",
    location: "Kuortaneenkatu 13, 2. krs, Helsinki",
    level: "Keskitaso–edistyneet",
    image: "/classes/g7.jpg",
  },
];

export const pricing = [
  {
    name: "Tutustumistunti",
    price: "15 €",
    note: "Ensimmäinen tunti uusille oppilaille",
  },
  {
    name: "Kertamaksu",
    price: "22 €",
    note: "Yksittäinen tunti, kaikille tasoille",
  },
  {
    name: "Tango Barre",
    price: "30 €",
    note: "90 minuuttia",
  },

  {
    name: "Kuukausikortti",
    price: "80 €",
    note: "Yksi viikkoryhmä (4–5 tuntia)",
  },
  {
    name: "Kuukausikortti",
    price: "150 €",
    note: "Kaksi viikkoryhmää (8–10 tuntia)",
  },
  {
    name: "Parikortti",
    price: "150 €",
    note: "Parille · yksi viikkoryhmä",
  },
  {
    name: "Parikortti",
    price: "290 €",
    note: "Parille · kaksi viikkoryhmää",
  },
  {
    name: "Nuorisoalennus",
    price: "-50 %",
    note: "Alle 23-vuotiaat opiskelijat",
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
    title: "Perinteinen milonga – tammikuu",
    youtubeId: "fJWvg5fbCQQ",
  },
  {
    id: "2",
    title: "Perinteinen milonga – maaliskuu",
    youtubeId: "q98iyNblXXk",
  },
  { id: "3", title: "Kooste jatkotason tunnilta", youtubeId: "BCCTW5nYgeY" },
  {
    id: "4",
    title: "Kooste naisten tekniikan tunnilta",
    youtubeId: "U21DrfRx8zc",
  },
  {
    id: "5",
    title: "Neolonga – helmikuu",
    youtubeId: "6wPGggj0HQM",
  },
  { id: "6", title: "Milongatunti", youtubeId: "q8zzjbl4DIo" },
  { id: "8", title: "Kooste jatkotason tunnilta", youtubeId: "TL1tfkoPeMg" },
  { id: "7", title: "Adornot naisille", youtubeId: "lfXaxC2SDrs" },
  { id: "9", title: "Neolonga – helmikuu", youtubeId: "gfq252DZvAU" },
];
