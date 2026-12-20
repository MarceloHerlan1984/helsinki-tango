import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Section from "@/components/Section";
import SEO from "@/components/SEO";

const CALENDAR_ID =
  "71d8442f7ba6c748480aeabb71dbcec26e29ad33d976fbd6b97bf813af897c76@group.calendar.google.com";

const calendarUrl = (mode: "WEEK" | "AGENDA") =>
  `https://calendar.google.com/calendar/embed?src=${encodeURIComponent(CALENDAR_ID)}&ctz=Europe/Helsinki&mode=${mode}&wkst=2&showTitle=0&showPrint=0&showCalendars=0&showTz=0`;

const Sala = () => {
  return (
    <>
      <SEO
        title="Disponibilidad de la sala | Tango Club Helsinki"
        description="Consulta las horas libres y reservadas de la sala de Tango Club Helsinki en Pasila. Disponibilidad semanal actualizada y contacto para solicitar tu reserva."
        path="/sala"
      />
      <Header />

      <main>
        <Section className="py-20 lg:py-32">
          <div className="w-full max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-5 text-sm uppercase tracking-[0.35em] text-muted-foreground">
                Sala
              </p>
              <h1 className="mb-10 text-5xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-7xl">
                Disponibilidad de la sala
              </h1>
              <p className="text-lg leading-8 text-muted-foreground md:text-xl">
                Los bloques de color son horas reservadas. Los espacios en
                blanco están libres.
              </p>
              <p className="mt-5 text-lg leading-8 text-muted-foreground md:text-xl">
                ¿Encontraste un horario libre?{" "}
                <Link
                  to="/contact"
                  className="font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-60"
                >
                  Contáctanos para reservar
                </Link>
                .
              </p>
            </div>

            <div className="mt-12 overflow-hidden rounded-3xl border border-border bg-card shadow-xl">
              <iframe
                title="Calendario de disponibilidad de la sala, vista de agenda"
                src={calendarUrl("AGENDA")}
                className="h-[700px] w-full md:hidden"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <iframe
                title="Calendario de disponibilidad de la sala, vista semanal"
                src={calendarUrl("WEEK")}
                className="hidden h-[800px] w-full md:block"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </>
  );
};

export default Sala;
