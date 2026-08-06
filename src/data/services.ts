export type ServicesType = {
  id: string;
  title: string;
  description: string;

  image: string;
};

export const services: ServicesType[] = [
  {
    id: "wedding",
    title: "Wedding Choreography",
    description:
      "Create an unforgettable first dance with a choreography designed around your music and your story.",
    image: "/classes/barre1.jpg",
  },
  {
    id: "corporate",
    title: "Corporate Events",
    description:
      "Interactive tango experiences for companies, conferences and team-building events.",
    image: "/classes/barre1.jpg",
  },
  {
    id: "private",
    title: "Private Lessons",
    description:
      "One-on-one coaching tailored to your goals, whether you're a beginner or an experienced dancer.",
    image: "/classes/barre1.jpg",
  },
];

export const corporateFaqs = [
  {
    question: "What types of corporate events do you perform at?",
    answer:
      "We perform at corporate parties, Christmas celebrations, gala dinners, conferences, client events, product launches and private company functions throughout Finland.",
  },
  {
    question: "How long is the performance?",
    answer:
      "A standard Argentine tango performance includes three choreographed dances and lasts approximately 12 minutes. If you choose a package that combines a live performance with an interactive tango lesson, the total experience lasts around 45 minutes.",
  },
  {
    question: "Can guests participate?",
    answer:
      "Absolutely. Our interactive tango experience invites guests to learn a few simple tango steps in a relaxed and entertaining atmosphere. No previous dance experience is needed.",
  },
  {
    question: "Do you perform outside Helsinki?",
    answer:
      "Yes. We are based in Helsinki and regularly travel throughout Finland for corporate events, galas and private functions.",
  },
  {
    question: "How much space do you need?",
    answer:
      "We can adapt our performance to almost any venue, from hotel ballrooms and conference centers to restaurants and private event spaces.",
  },
  {
    question: "Can the performance be customized?",
    answer:
      "Yes. We can tailor the music, performance style and duration to suit your event and audience.",
  },
  {
    question: "How do we book a corporate performance?",
    answer:
      "Simply request a quote through our booking form. We'll discuss your event and recommend the best entertainment package for your guests.",
  },
];
