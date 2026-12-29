import type { StickyFeature } from "@/components/StickyFeatureShowcase";

import { rentalHourlyRates } from "./rentalRates";

export { rentalHourlyRates };

export const studioFeatures: StickyFeature[] = [
  {
    number: "01",
    title: "84 m² Open Studio",
    description:
      "A spacious open floor designed for dance classes, rehearsals, workshops and other movement-based activities.",
    image: "/classes/g18.jpg",
    imageAlt: "84 m² dance studio at Tango Club Helsinki in Helsinki",
  },
  {
    number: "02",
    title: "Professional Wooden Floor",
    description:
      "A professional wooden dance floor designed for comfortable movement and regular dance use.",
    image: "/heroRent2.jpg",
    imageAlt: "Professional wooden dance floor at Tango Club Helsinki",
  },
  {
    number: "03",
    title: "Large Wall Mirrors",
    description:
      "Large wall mirrors provide clear visibility for training, teaching, choreography and rehearsals.",
    image: "/classes/g17.jpg",
    imageAlt: "Large mirrors inside the Tango Club Helsinki dance studio",
  },
  {
    number: "04",
    title: "Programmable LED Lighting",
    description:
      "Nine programmable LED lights allow you to create different atmospheres for classes, rehearsals and creative projects.",
    image: "/classes/g14.jpg",
    imageAlt: "Programmable LED lighting inside Tango Club Helsinki studio",
  },
  {
    number: "05",
    title: "Lounge & Refreshments",
    description:
      "A comfortable lounge area with a coffee machine, microwave and refrigerator is available for studio users.",
    image: "/classes/g9.jpg",
    imageAlt: "Lounge area inside Tango Club Helsinki studio",
  },
  {
    number: "06",
    title: "Barres, Tables & Chairs",
    description:
      "Two fixed and four portable ballet barres, plus 10 tables and 30 chairs for workshops, courses and events.",
    image: "/classes/g27.jpeg",
    imageAlt: "Dancer in heels at a portable barre at Tango Club Helsinki",
  },
];

export const faqs = [
  {
    question: "How much does it cost to rent the studio?",
    answer:
      `Group rentals are €${rentalHourlyRates.group} per hour, on weekdays and at weekends, for dance classes, rehearsals, workshops and other group activities. Studio use for individual training or private tango lessons is €${rentalHourlyRates.individual} per hour on weekdays and €${rentalHourlyRates.weekend} per hour at weekends. Private events and special requests are priced according to the type and duration of the booking.`,
  },
  {
    question: "How many people can the studio accommodate?",
    answer:
      "The studio is 84 m² and can accommodate different group sizes depending on the activity. For example, couple dancing requires more space per person than solo dance or fitness activities. Contact us if you are planning a specific class or event and we can help you estimate the suitable capacity.",
  },
  {
    question: "Can I rent the studio for a weekly class?",
    answer:
      "Yes. The studio is available for recurring weekly bookings. Please contact us with your preferred day, time and type of activity so we can check availability and discuss the arrangement.",
  },
  {
    question: "Can I use the studio for private lessons?",
    answer:
      `Yes. Individual training and private lessons can be booked during the available rental hours. The rate for individual training or private tango lessons is €${rentalHourlyRates.individual} per hour on weekdays and €${rentalHourlyRates.weekend} per hour at weekends.`,
  },
  {
    question: "Can I use the studio for photography or filming?",
    answer:
      "Yes. The studio can be used for photography, filming and content creation. The programmable LED lighting, large mirrors and open 84 m² floor make it suitable for a variety of creative projects. Please contact us for private events or special productions.",
  },
  {
    question: "Can I rent the studio on weekends?",
    answer:
      `Yes, weekend rentals are available depending on our schedule and cost €${rentalHourlyRates.weekend} per hour. Private events and special requests are priced according to the type and duration of the booking. Choose a free time in the calendar on this page to send a request.`,
  },
  {
    question: "Can I cancel my booking?",
    answer:
      "Yes. Bookings can be cancelled free of charge up to 24 hours before the scheduled rental. Cancellations made less than 24 hours before the booking, including same-day cancellations, are charged in full.",
  },
  {
    question: "What equipment is available in the studio?",
    answer:
      "The studio has a professional wooden dance floor, large wall mirrors, programmable LED lighting, a comfortable lounge area, coffee machine, microwave, refrigerator, private shower, good ventilation, two fixed and four portable ballet barres, 10 tables, 30 chairs and small gym equipment for warm-up.",
  },
  {
    question: "What kind of shoes can I wear?",
    answer:
      "Clean indoor shoes or socks. Dance heels and flamenco shoes are welcome, as long as they are only used indoors. Please do not wear outdoor shoes on the dance floor. If you use other hard-soled shoes, such as tap or Irish dance shoes, ask us before you book.",
  },
  {
    question: "How do I request a booking?",
    answer:
      "Use the Request a Booking button on this page and complete the booking form with your preferred date, time and activity. We'll check availability and get back to you with the details.",
  },
];

export const studioGallery = [
  {
    src: "/heroRent.jpg",
    alt: "Dance studio for rent at Tango Club Helsinki",
  },
  {
    src: "/classes/g22.jpg",
    alt: "Dance class at Tango Club Helsinki studio in Helsinki",
  },
  {
    src: "/classes/g8.jpg",
    alt: "Couples dancing inside Tango Club Helsinki studio",
  },
  {
    src: "/classes/g11.jpg",
    alt: "Dance training session at Tango Club Helsinki",
  },
  {
    src: "/classes/g17.jpg",
    alt: "Dancers using the studio space at Tango Club Helsinki",
  },
];
