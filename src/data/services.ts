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
