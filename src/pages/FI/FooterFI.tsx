import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube, Music2, Mail } from "lucide-react";
const linkCls =
  "text-[1.4rem] inline-block [transition:background-position_600ms_cubic-bezier(0.45,0,0.55,1)] bg-current [background-image:linear-gradient(90deg,rgba(203,48,223,0.5)_0%,rgba(254,44,85,0.5)_46%,hsl(var(--foreground))_54%,hsl(var(--foreground))_100%)] bg-[length:220%_100%] bg-[position:100%_0] bg-clip-text text-transparent hover:bg-[position:0%_0]";

function FooterFI() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="max-w-[138rem] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr] gap-16 lg:gap-20 items-start">
          {/* BRAND */}
          <div className="flex flex-col items-center lg:items-start">
            <Link to="/">
              <img
                src="/footerimage.png"
                alt="Tango Club Helsinki"
                className="w-52 h-auto"
              />
            </Link>

            <div className="mt-8 text-center lg:text-left">
              <h3 className="text-[2rem] font-semibold mb-4">
                Tango Club Helsinki
              </h3>

              <p className="text-[1.5rem] leading-[1.9] text-muted-foreground">
                Kuortaneenkatu 13B, 2nd Floor
                <br />
                00520 Helsinki, Finland
              </p>

              <a
                href="mailto:tangoclubhelsinki@gmail.com"
                className="block mt-4 text-[1.5rem] text-muted-foreground hover:text-foreground transition-colors"
              >
                tangoclubhelsinki@gmail.com
              </a>
            </div>

            <div className="flex items-center gap-5 mt-8">
              <a
                href="https://www.instagram.com/neotangohelsinki/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition-all duration-300 hover:text-fuchsia-400 hover:scale-110"
              >
                <Instagram size={20} />
              </a>

              <a
                href="https://www.facebook.com/TangoClubHki/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="transition-all duration-300 hover:text-blue-400 hover:scale-110"
              >
                <Facebook size={20} />
              </a>

              <a
                href="https://www.youtube.com/@neotangohelsinki"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="transition-all duration-300 hover:text-red-400 hover:scale-110"
              >
                <Youtube size={20} />
              </a>

              <a
                href="https://www.tiktok.com/@tangoneohelsinki"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="transition-all duration-300 hover:text-fuchsia-400 hover:scale-110"
              >
                <Music2 size={20} />
              </a>

              <a
                href="mailto:tangoclubhelsinki@gmail.com"
                aria-label="Email"
                className="transition-all duration-300 hover:text-cyan-400 hover:scale-110"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* KURSSIT */}
          <div className="flex flex-col items-center lg:items-start">
            <h3 className="text-[1.2rem] uppercase tracking-[0.25em] text-muted-foreground mb-6">
              Kurssit
            </h3>

            <div className="flex flex-col space-y-5">
              <Link to="/fi/tangokurssit" className={linkCls}>
                Tangokurssit
              </Link>

              <Link to="/fi/milongat" className={linkCls}>
                Milongat
              </Link>

              <Link to="/fi/tapahtumat" className={linkCls}>
                Tapahtumat
              </Link>

              <Link to="/fi/yksityistunnit" className={linkCls}>
                Yksityistunnit
              </Link>
            </div>
          </div>

          {/* TUTUSTU */}
          <div className="flex flex-col items-center lg:items-start">
            <h3 className="text-[1.2rem] uppercase tracking-[0.25em] text-muted-foreground mb-6">
              Tutustu
            </h3>

            <div className="flex flex-col space-y-5">
              <Link to="/fi/meista" className={linkCls}>
                Meistä
              </Link>

              <Link to="/fi/galleria" className={linkCls}>
                Galleria
              </Link>

              <Link to="/fi/videot" className={linkCls}>
                Videot
              </Link>

              <Link to="/fi/palvelut" className={linkCls}>
                Palvelut
              </Link>
            </div>
          </div>

          {/* TIEDOT */}
          <div className="flex flex-col items-center lg:items-start">
            <h3 className="text-[1.2rem] uppercase tracking-[0.25em] text-muted-foreground mb-6">
              Tiedot
            </h3>

            <div className="flex flex-col space-y-5">
              <Link to="/fi/yhteystiedot" className={linkCls}>
                Yhteystiedot
              </Link>

              <Link to="/fi/studion-vuokraus" className={linkCls}>
                Studion vuokraus
              </Link>

              <Link to="/fi/tietosuojakaytanto" className={linkCls}>
                Tietosuojakäytäntö
              </Link>

              <Link to="/fi/kayttoehdot" className={linkCls}>
                Käyttöehdot
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-16 pt-8 text-center">
          <p className="text-[1.3rem] text-muted-foreground">
            © {new Date().getFullYear()} Tango Club Helsinki. Kaikki oikeudet
            pidätetään.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default FooterFI;
