import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import Home from "./pages/Home";
import Classes from "./pages/Classes";
import Events from "./pages/Events";
import EventDetail from "./pages/EventDetail";
import Milongas from "./pages/Milongas";
import MilongaDetail from "./pages/MilongaDetail";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Videos from "./pages/Videos";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import NotFound from "./pages/NotFound";
import Services from "./pages/Services";
import RentStudio from "./pages/RentStudio";
import ScrollToTopButton from "./components/ScrollToTop";
import ScrollToTop from "./components/ScrollUp";
import Registration from "./pages/Registration";
import LearnArgentineTango from "./pages/LearnArgentineTango";
import SEOLandingRoute from "./pages/seo/SEOLandingRoute";
import HomeFI from "./pages/FI/HomeFI";
import PrivateTangoLessons from "./pages/PrivateTangoLessons";
import Beginners from "./pages/Beginners";
import BeginnerClasses from "./pages/BeginnerClasses";
import WeddingDance from "./pages/WeddingDance";
import CorporateEntertainment from "./pages/CorporateEntertainment";
import OurHistory from "./pages/OurHistory";
import Neotango from "./pages/Neotango";
import TangoBarre from "./pages/TangoBarre";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider storageKey="lispace-theme">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <ScrollToTopButton />

        <BrowserRouter>
          <ScrollToTop />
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
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/fi" element={<HomeFI />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/milongas" element={<Milongas />} />
            <Route path="/registration" element={<Registration />} />
            <Route path="/beginners" element={<Beginners />} />
            <Route path="/beginner-classes" element={<BeginnerClasses />} />
            <Route path="/wedding-dance-helsinki" element={<WeddingDance />} />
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
            {[
              "argentine-tango-helsinki",
              "tango-classes-helsinki",
              "beginner-tango-helsinki",
              "private-tango-lessons-helsinki",
              "neotango-helsinki",
              "milonga-helsinki",
              "tango-barre-helsinki",
              "wedding-dance-helsinki",
              "corporate-tango-workshops-helsinki",
              "tango-festival-helsinki",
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
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
