// Single source of truth for private lesson prices (one or two people, same price, 60 min each,
// studio rental included). Used by both language versions, FAQs and structured data.
export const privateLessonSingle = 90;

export const privateLessonPackages = [
  { lessons: 3, price: 255, validMonths: 2 },
  { lessons: 5, price: 400, validMonths: 3 },
  { lessons: 10, price: 700, validMonths: 6 },
] as const;

const perLesson = (p: { lessons: number; price: number }) =>
  Math.round(p.price / p.lessons);

export const privateLessonsEN = {
  heading: "Private Tango Lesson Prices in Helsinki",
  intro:
    "Private lessons for one or two people, same price. 60 minutes each, studio rental included.",
  singleLabel: "Single lesson",
  packageLabel: (n: number) => `${n} lessons`,
  perLesson: (p: { lessons: number; price: number }) =>
    `€${perLesson(p)} per lesson`,
  valid: (m: number) => `Valid for ${m} months`,
  singleNote: "60 minutes, for one or two people",
  cta: "Book a Private Lesson",
  ctaTitle: "Book a Private Tango Lesson",
  ctaDescription:
    "Tell us which lesson or package you would like, your experience and your availability.",
  faqHeading: "Private Tango Lessons: Questions and Answers",
  faqs: [
    {
      question: "How much do private tango lessons cost in Helsinki?",
      answer: `A single private lesson costs €${privateLessonSingle} for 60 minutes, studio rental included. The price is the same for one or two people. Packages: ${privateLessonPackages
        .map((p) => `${p.lessons} lessons €${p.price}`)
        .join(", ")}.`,
    },
    {
      question: "How long is a private lesson?",
      answer: "Each private lesson lasts 60 minutes.",
    },
    {
      question: "Is the studio rental included in the price?",
      answer:
        "Yes. The studio rental is included in the price of every private lesson and package.",
    },
    {
      question: "How long are the lesson packages valid?",
      answer: privateLessonPackages
        .map((p) => `${p.lessons} lessons: ${p.validMonths} months`)
        .join("; ") + ".",
    },
    {
      question: "Where do the private lessons take place?",
      answer:
        "Private lessons take place at Tango Club Helsinki, Kuortaneenkatu 13B, 2nd floor, Helsinki.",
    },
    {
      question: "How do I book a private lesson?",
      answer:
        "Use the Book a Private Lesson button or contact us with your preferred package and availability, and we will agree a time.",
    },
  ],
};

export const privateLessonsFI = {
  heading: "Tangon yksityistuntien hinnat Helsingissä",
  intro:
    "Yksityistunnit yhdelle tai kahdelle, sama hinta. 60 minuuttia per tunti, studion vuokra sisältyy hintaan.",
  singleLabel: "Yksittäinen tunti",
  packageLabel: (n: number) => `${n} tuntia`,
  perLesson: (p: { lessons: number; price: number }) =>
    `${perLesson(p)} € / tunti`,
  valid: (m: number) => `Voimassa ${m} kuukautta`,
  singleNote: "60 minuuttia, yhdelle tai kahdelle",
  cta: "Varaa yksityistunti",
  ctaTitle: "Varaa tangon yksityistunti",
  ctaDescription:
    "Kerro, minkä tunnin tai paketin haluat, kokemuksesi ja sopivat ajankohdat.",
  faqHeading: "Yksityistunnit: usein kysytyt kysymykset",
  faqs: [
    {
      question: "Paljonko tangon yksityistunnit maksavat Helsingissä?",
      answer: `Yksittäinen yksityistunti maksaa ${privateLessonSingle} € / 60 minuuttia, studion vuokra sisältyy hintaan. Hinta on sama yhdelle tai kahdelle. Paketit: ${privateLessonPackages
        .map((p) => `${p.lessons} tuntia ${p.price} €`)
        .join(", ")}.`,
    },
    {
      question: "Kuinka pitkä yksityistunti on?",
      answer: "Yksi yksityistunti kestää 60 minuuttia.",
    },
    {
      question: "Sisältyykö studion vuokra hintaan?",
      answer:
        "Kyllä. Studion vuokra sisältyy jokaisen yksityistunnin ja paketin hintaan.",
    },
    {
      question: "Kuinka kauan tuntipaketit ovat voimassa?",
      answer: privateLessonPackages
        .map((p) => `${p.lessons} tuntia: ${p.validMonths} kuukautta`)
        .join("; ") + ".",
    },
    {
      question: "Missä yksityistunnit pidetään?",
      answer:
        "Yksityistunnit pidetään Tango Club Helsingissä, Kuortaneenkatu 13B, 2. kerros, Helsinki.",
    },
    {
      question: "Miten varaan yksityistunnin?",
      answer:
        "Käytä Varaa yksityistunti -painiketta tai ota yhteyttä ja kerro haluamasi paketti ja sopivat ajankohdat, niin sovimme ajan.",
    },
  ],
};

export const privateLessonsFaqJsonLd = (faqs: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
});
