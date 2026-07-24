import { Link } from "react-router-dom";
import { useTheme } from "./ThemeProvider";
import { Instagram, Facebook, Youtube, Music2, Mail } from "lucide-react";
const linkCls =
  "text-[1.4rem] inline-block [transition:background-position_600ms_cubic-bezier(0.45,0,0.55,1)] bg-current [background-image:linear-gradient(90deg,rgba(203,48,223,0.5)_0%,rgba(254,44,85,0.5)_46%,hsl(var(--foreground))_54%,hsl(var(--foreground))_100%)] bg-[length:220%_100%] bg-[position:100%_0] bg-clip-text text-transparent hover:bg-[position:0%_0]";

const Footer = () => {
  const { theme, setTheme } = useTheme();

  return (
    <footer className="border-t border-border mt-24">
      <div className="py-12 px-6 md:px-[calc(18vw-10rem)]">
        <div className="max-w-[138rem] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* THEME */}
            <div className="flex flex-col gap-3 items-center lg:items-start">
              <Link to="/">
                <img
                  src="/footerimage.png"
                  alt="Tango Club Helsinki"
                  className="w-60 h-auto"
                />
              </Link>
            </div>
            {/* NAVIGATION */}
            <nav className="flex flex-col gap-3 items-center lg:items-start">
              <h3 className="text-[1.2rem] uppercase tracking-[0.2em] text-muted-foreground">
                Navigation
              </h3>

              <Link to="/registration" className={linkCls}>
                Classes
              </Link>
              <Link to="/events" className={linkCls}>
                Events
              </Link>
              <Link to="/milongas" className={linkCls}>
                Milongas
              </Link>
              <Link to="/gallery" className={linkCls}>
                Gallery
              </Link>
            </nav>

            {/* SOCIAL */}
            <div className="flex items-center gap-5 flex-col justify-center">
              <h3 className="text-[1.2rem] uppercase tracking-[0.2em] text-muted-foreground">
                Follow
              </h3>

              <div className="flex items-center gap-5 flex-col justify-center">
                <a
                  href="https://www.instagram.com/neotangohelsinki/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-all duration-300 hover:text-fuchsia-400 hover:scale-110"
                >
                  <Instagram size={16} />
                </a>

                <a
                  href="https://www.facebook.com/TangoClubHki/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-all duration-300 hover:text-blue-400 hover:scale-110"
                >
                  <Facebook size={16} />
                </a>

                <a
                  href="https://www.youtube.com/@neotangohelsinki"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-all duration-300 hover:text-red-400 hover:scale-110"
                >
                  <Youtube size={16} />
                </a>

                <a
                  href="https://www.tiktok.com/@tangoneohelsinki"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-all duration-300 hover:text-fuchsia-400 hover:scale-110"
                >
                  <Music2 size={16} />
                </a>

                <a
                  href="mailto:tangoclubhelsinki@gmail.com"
                  className="transition-all duration-300 hover:text-cyan-400 hover:scale-110"
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>

            {/* LEGAL */}
            <nav className="flex flex-col gap-3 items-center lg:items-start">
              <h3 className="text-[1.2rem] uppercase tracking-[0.2em] text-muted-foreground">
                Legal
              </h3>

              <Link to="/privacy" className={linkCls}>
                Privacy Policy
              </Link>

              <Link to="/terms" className={linkCls}>
                Terms
              </Link>

              <Link to="/videos" className={linkCls}>
                Videos
              </Link>

              <p className="text-[1.3rem] text-muted-foreground mt-2">
                © {new Date().getFullYear()}
              </p>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
