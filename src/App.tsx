import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import Home from "./pages/Home";
import ScrollToTopButton from "./components/ScrollToTop";
import ScrollToTop from "./components/ScrollUp";

// Cada página se descarga sólo cuando se visita. Sin esto el sitio entero
// viajaba en un único bundle de 1,6 MB: quien entraba a ver una dirección
// bajaba también el código de todas las demás páginas.
const Classes = lazy(() => import("./pages/Classes"));
const Events = lazy(() => import("./pages/Events"));
const EventDetail = lazy(() => import("./pages/EventDetail"));
const Milongas = lazy(() => import("./pages/Milongas"));
const MilongaDetail = lazy(() => import("./pages/MilongaDetail"));
const About = lazy(() => import("./pages/About"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Videos = lazy(() => import("./pages/Videos"));
const Contact = lazy(() => import("./pages/Contact"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Services = lazy(() => import("./pages/Services"));
const RentStudio = lazy(() => import("./pages/RentStudio"));
const RentalBooking = lazy(() => import("./pages/RentalBooking"));
const StudioPanel = lazy(() => import("./pages/StudioPanel"));
const Calendar = lazy(() => import("./pages/Calendar"));
const Registration = lazy(() => import("./pages/Registration"));
const LearnArgentineTango = lazy(() => import("./pages/LearnArgentineTango"));
const SEOLandingRoute = lazy(() => import("./pages/seo/SEOLandingRoute"));
const PrivateTangoLessons = lazy(() => import("./pages/PrivateTangoLessons"));
const Beginners = lazy(() => import("./pages/Beginners"));
const BeginnerClasses = lazy(() => import("./pages/BeginnerClasses"));
const WeddingDance = lazy(() => import("./pages/WeddingDance"));
const CorporateEntertainment = lazy(
  () => import("./pages/CorporateEntertainment"),
);
const OurHistory = lazy(() => import("./pages/OurHistory"));
const Neotango = lazy(() => import("./pages/Neotango"));
const TangoBarre = lazy(() => import("./pages/TangoBarre"));
const StudionVuokraus = lazy(() => import("./pages/FI/StudionVuokraus"));
const Kalenteri = lazy(() => import("./pages/FI/Kalenteri"));
const Tunnit = lazy(() => import("./pages/FI/Tunnit"));
const Yksityistunnit = lazy(() => import("./pages/FI/Yksityistunnit"));
const Historiamme = lazy(() => import("./pages/FI/Historiamme"));
const Haatanssi = lazy(() => import("./pages/FI/Haatanssi"));
const Yritystilaisuudet = lazy(() => import("./pages/FI/Yritystilaisuudet"));
const Ilmoittautuminen = lazy(() => import("./pages/FI/Ilmoittautuminen"));
const Tietosuojaseloste = lazy(() => import("./pages/FI/Tietosuojaseloste"));
const Kayttoehdot = lazy(() => import("./pages/FI/Kayttoehdot"));
const Galleria = lazy(() => import("./pages/FI/Galleria"));
const Yhteystiedot = lazy(() => import("./pages/FI/Yhteystiedot"));
const Videot = lazy(() => import("./pages/FI/Videot"));
const Alkeiskurssit = lazy(() => import("./pages/FI/Alkeiskurssit"));
const Tapahtumat = lazy(() => import("./pages/FI/Tapahtumat"));
const TietoaMeista = lazy(() => import("./pages/FI/TietoaMeista"));
const Milongat = lazy(() => import("./pages/FI/Milongat"));
const TangoBarreFI = lazy(() => import("./pages/FI/TangoBarreFI"));
const Palvelut = lazy(() => import("./pages/FI/Palvelut"));
const NeotangoFI = lazy(() => import("./pages/FI/NeotangoFI"));
const Aloittelijat = lazy(() => import("./pages/FI/Aloittelijat"));
const Paritanssikurssi = lazy(() => import("./pages/FI/Paritanssikurssi"));
const HomeFI = lazy(() => import("./pages/FI/HomeFI"));

const App = () => (
  <ThemeProvider storageKey="lispace-theme">
    <TooltipProvider>
      <Toaster />
      <ScrollToTopButton />

      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<div className="min-h-screen bg-background" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/classes" element={<Classes />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:id" element={<EventDetail />} />
            <Route path="/milongas" element={<Milongas />} />
            <Route path="/milongas/:slug" element={<MilongaDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/services" element={<Services />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/rent" element={<RentStudio />} />
            {/* Private: a customer's booking and the owner's panel */}
            <Route path="/rental-booking/:token" element={<RentalBooking />} />
            <Route path="/panel" element={<StudioPanel />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route
              path="/studio-calendar"
              element={<Navigate to="/rent#availability" replace />}
            />
            <Route
              path="/sala"
              element={<Navigate to="/rent#availability" replace />}
            />
            <Route path="/fi" element={<HomeFI />} />
            <Route path="/milongas" element={<Milongas />} />
            <Route path="/registration" element={<Registration />} />
            <Route path="/beginners" element={<Beginners />} />
            <Route path="/beginner-classes" element={<BeginnerClasses />} />
            <Route path="/wedding-dance-helsinki" element={<WeddingDance />} />
            {/* --- Finnish routes --- */}
            <Route path="/fi/studion-vuokraus" element={<StudionVuokraus />} />
            <Route path="/fi/kalenteri" element={<Kalenteri />} />
            <Route
              path="/fi/salin-saatavuus"
              element={<Navigate to="/fi/studion-vuokraus#saatavuus" replace />}
            />
            <Route
              path="/fi/sala"
              element={<Navigate to="/fi/studion-vuokraus#saatavuus" replace />}
            />
            <Route path="/fi/tunnit" element={<Tunnit />} />
            <Route path="/fi/yksityistunnit" element={<Yksityistunnit />} />
            <Route path="/fi/historiamme" element={<Historiamme />} />
            <Route path="/fi/haatanssi" element={<Haatanssi />} />
            <Route
              path="/fi/yritystilaisuudet"
              element={<Yritystilaisuudet />}
            />
            <Route path="/fi/ilmoittautuminen" element={<Ilmoittautuminen />} />
            <Route
              path="/fi/tietosuojaseloste"
              element={<Tietosuojaseloste />}
            />
            <Route path="/fi/kayttoehdot" element={<Kayttoehdot />} />
            <Route path="/fi/galleria" element={<Galleria />} />
            <Route path="/fi/yhteystiedot" element={<Yhteystiedot />} />
            <Route path="/fi/videot" element={<Videot />} />
            <Route path="/fi/alkeiskurssit" element={<Alkeiskurssit />} />
            <Route path="/fi/tapahtumat" element={<Tapahtumat />} />
            <Route path="/fi/tietoa-meista" element={<TietoaMeista />} />
            <Route path="/fi/milongat" element={<Milongat />} />
            <Route path="/fi/tango-barre" element={<TangoBarreFI />} />
            <Route path="/fi/palvelut" element={<Palvelut />} />
            <Route path="/fi/neotango" element={<NeotangoFI />} />
            <Route path="/fi/paritanssikurssi" element={<Paritanssikurssi />} />
            <Route path="/fi/aloittelijat" element={<Aloittelijat />} />
            <Route
              path="/private-tango-lesson"
              element={<PrivateTangoLessons />}
            />
            <Route path="/tango-barre-helsinki" element={<TangoBarre />} />
            <Route path="/our-story" element={<OurHistory />} />
            <Route
              path="/corporate-entertainment-helsinki"
              element={<CorporateEntertainment />}
            />
            <Route path="/neotango" element={<Neotango />} />
            <Route
              path="/learn-argentine-tango"
              element={<LearnArgentineTango />}
            />
            {/* Unificadas con sus páginas completas; el 308 está en vercel.json */}
            <Route
              path="/tango-classes-helsinki"
              element={<Navigate to="/classes" replace />}
            />
            <Route
              path="/beginner-tango-helsinki"
              element={<Navigate to="/beginners" replace />}
            />
            {[
              "argentine-tango-helsinki",
              "alejandro-herlan",
            ].map((slug) => (
              <Route
                key={slug}
                path={`/${slug}`}
                element={<SEOLandingRoute />}
              />
            ))}
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </ThemeProvider>
);

export default App;
