import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";

import RentStudioDialog from "@/components/RentStudioDialog";

const services = [
  {
    id: "wedding",
    title: "Wedding Choreography",
    description: "Create an unforgettable first dance with a choreography designed around your music and your story.",
    image: "/classes/g25.jpg",
  },
  {
    id: "corporate",
    title: "Corporate Events",
    description: "Interactive tango experiences for companies, conferences and team-building events.",
    image: "/classes/g23.jpg",
  },
  {
    id: "private",
    title: "Private Lessons",
    description: "One-on-one coaching tailored to your goals, whether you're a beginner or an experienced dancer.",
    image: "/classes/g28.jpg",
  },
  {
    id: "group",
    title: "Group Lessons",
    description:
      "Learn and grow together in a friendly, social environment. Our group classes are designed for all levels, helping you build confidence, improve your technique, and enjoy the experience of dancing with different partners.",
    image: "/classes/g20.jpg",
  },
];

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Private Tango Lessons, Wedding Dance & Corporate Tango Events | Tango Club Helsinki"
        description="Private Argentine tango lessons in Helsinki, wedding first dance choreography and corporate tango experiences with Tango Club Helsinki."
        path="/services"
      />

      <Section className="pt-20 md:pt-28">
        <AppearOnScroll>
          <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">Services</p>
        </AppearOnScroll>

        <AppearOnScroll delay={100}>
          <h1 className="  text-[3.8rem] md:text-[6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-20 max-w-[90rem]">
            Tango experiences tailored to every occasion
            <span className=" ml-2 w-3 h-3 bg-red-500 rounded-full translate-y-1"></span>
          </h1>
        </AppearOnScroll>
        {/* Desktop */}
        <div className="hidden lg:flex w-full h-[70vh] rounded-[36px] overflow-hidden">
          {services.map((service, index) => (
            <div
              key={service.id}
              onMouseEnter={() => setActive(index)}
              className={`
        relative
        basis-0
        min-w-0
        overflow-hidden
        cursor-pointer
        transition-all
        duration-700
        ease-[cubic-bezier(.22,1,.36,1)]
        ${active === index ? "flex-[5]" : "flex-1"}
      `}
            >
              <img src={service.image} alt={service.title} className="absolute inset-0 w-full h-full object-cover" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-10 text-white">
                <h2
                  className={`font-semibold transition-all duration-500 ${
                    active === index
                      ? "text-[3.6rem]"
                      : "text-[2.2rem] rotate-[-90deg] origin-bottom-left absolute bottom-12 left-14 whitespace-nowrap"
                  }`}
                >
                  {service.title}
                </h2>

                {active === index && (
                  <div className="mt-6 animate-in fade-in duration-500">
                    <p className="max-w-[42rem] text-[1.7rem] leading-[1.7] text-white/85">{service.description}</p>

                    <RentStudioDialog
                      trigger={
                        <button className="hidden m-5 sm:inline-flex items-center text-[1.4rem] md:text-[1.5rem] font-medium px-5 h-[40px] rounded-full border border-white text-white hover:bg-white hover:border-white hover:text-black transition-colors">
                          Book now
                        </button>
                      }
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Mobile */}
        <div className="lg:hidden space-y-8">
          {services.map((service) => (
            <div key={service.id} className="overflow-hidden rounded-[28px] border border-border">
              <img src={service.image} alt={service.title} className="aspect-[4/3] w-full object-cover" />

              <div className="p-8">
                <h2 className="text-[2.8rem] font-semibold mb-4">{service.title}</h2>

                <p className="text-[1.7rem] leading-[1.7] text-muted-foreground">{service.description}</p>

                <RentStudioDialog
                  trigger={
                    <button className="w-full sm:w-auto mt-6 inline-flex justify-center items-center text-[1.6rem] font-medium px-6 h-[50px] rounded-full border">
                      Book now
                    </button>
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
