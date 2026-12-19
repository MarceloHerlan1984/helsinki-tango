import { Link } from "react-router-dom";
import { useTheme } from "./ThemeProvider";
import { Instagram, Facebook, Youtube, Music2, Mail } from "lucide-react";
import Img from "@/components/Img";
const linkCls =
  "text-[1.4rem] inline-block [transition:background-position_600ms_cubic-bezier(0.45,0,0.55,1)] bg-current [background-image:linear-gradient(90deg,rgba(203,48,223,0.5)_0%,rgba(254,44,85,0.5)_46%,hsl(var(--foreground))_54%,hsl(var(--foreground))_100%)] bg-[length:220%_100%] bg-[position:100%_0] bg-clip-text text-transparent hover:bg-[position:0%_0]";

const Footer = () => {
  const { theme, setTheme } = useTheme();

  return (
    <footer className="border-t border-border mt-24">
      <div className="max-w-[138rem] mx-auto px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* BRAND */}
          <div className="flex flex-col gap-6 items-center lg:items-start">
            <Link to="/">
              <Img
                loading="lazy"
                src="/footerimage.png"
                alt="Tango Club Helsinki - Argentine Tango School in Helsinki"
                className="w-60 h-auto"
                sizes="150px"
              />
            </Link>

            <p className="text-[1.5rem] leading-[1.8] text-muted-foreground text-center lg:text-left max-w-[30rem]">
              Argentine Tango classes, private lessons, workshops, milongas and
              international events in Helsinki, Finland.
            </p>

            <p className="text-[1.4rem] leading-[1.8] text-muted-foreground text-center lg:text-left">
              Kuortaneenkatu 13B, 2nd Floor
              <br />
              00520 Helsinki, Finland
            </p>

            {/* SOCIAL ICONS */}
            <div className="flex items-center justify-center lg:justify-start gap-6">
              <a
                href="https://www.instagram.com/neotangohelsinki/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition-all duration-300 hover:text-fuchsia-400 hover:scale-110"
              >
                <Instagram size={20} />
                <span className="sr-only">Instagram</span>
              </a>

              <a
                href="https://www.facebook.com/TangoClubHki/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="transition-all duration-300 hover:text-blue-400 hover:scale-110"
              >
                <Facebook size={20} />
                <span className="sr-only">Facebook</span>
              </a>

              <a
                href="https://www.youtube.com/@neotangohelsinki"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="transition-all duration-300 hover:text-red-400 hover:scale-110"
              >
                <Youtube size={20} />
                <span className="sr-only">YouTube</span>
              </a>

              <a
                href="https://www.tiktok.com/@tangoneohelsinki"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="transition-all duration-300 hover:text-fuchsia-400 hover:scale-110"
              >
                <Music2 size={20} />
                <span className="sr-only">TikTok</span>
              </a>

              <a
                href="mailto:tangoclubhelsinki@gmail.com"
                aria-label="Email"
                className="transition-all duration-300 hover:text-cyan-400 hover:scale-110"
              >
                <Mail size={20} />
                <span className="sr-only">Email</span>
              </a>
            </div>
          </div>

          {/* LEARN */}
          <div className="flex flex-col gap-4 items-center lg:items-start">
            <h3 className="text-[1.2rem] uppercase tracking-[0.2em] text-muted-foreground">
              Learn
            </h3>

            <Link to="/classes" className={linkCls}>
              Tango Classes
            </Link>
            <Link to="/beginner-classes" className={linkCls}>
              Beginners
            </Link>

            <Link to="/private-tango-lesson" className={linkCls}>
              Private Lessons
            </Link>

            <Link to="/neotango" className={linkCls}>
              Neotango
            </Link>

            <Link to="/tango-barre-helsinki" className={linkCls}>
              Tango Barre
            </Link>

            <Link to="/events" className={linkCls}>
              Events
            </Link>
          </div>

          {/* SERVICES */}
          <div className="flex flex-col gap-4 items-center lg:items-start">
            <h3 className="text-[1.2rem] uppercase tracking-[0.2em] text-muted-foreground">
              Services
            </h3>

            <Link to="/wedding-dance-helsinki" className={linkCls}>
              Wedding Dance
            </Link>

            <Link to="/corporate-entertainment-helsinki" className={linkCls}>
              Corporate Events
            </Link>

            <Link to="/rent" className={linkCls}>
              Dance Studio Rental
            </Link>
            <Link to="/milongas" className={linkCls}>
              Milongas
            </Link>

            <Link to="/contact" className={linkCls}>
              Contact
            </Link>
          </div>

          {/* EXPLORE */}
          <div className="flex flex-col gap-4 items-center lg:items-start">
            <h3 className="text-[1.2rem] uppercase tracking-[0.2em] text-muted-foreground">
              Explore
            </h3>

            <Link to="/about" className={linkCls}>
              About Tango Club Helsinki
            </Link>
            <Link to="/our-story" className={linkCls}>
              Our History
            </Link>

            <Link to="/alejandro-herlan" className={linkCls}>
              Alejandro Herlan
            </Link>

            <Link to="/gallery" className={linkCls}>
              Gallery
            </Link>

            <Link to="/videos" className={linkCls}>
              Videos
            </Link>

            <Link to="/privacy" className={linkCls}>
              Privacy Policy
            </Link>

            <Link to="/terms" className={linkCls}>
              Terms & Conditions
            </Link>

            <Link to="/fi" className={linkCls}>
              Suomi
            </Link>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-border mt-12 pt-6 text-center">
          <p className="text-[1.3rem] text-muted-foreground">
            © {new Date().getFullYear()} Tango Club Helsinki. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
