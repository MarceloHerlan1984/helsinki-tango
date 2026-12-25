import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube, Music2, Mail } from "lucide-react";
import Img from "@/components/Img";
const linkCls =
  "text-[1.4rem] inline-block [transition:background-position_600ms_cubic-bezier(0.45,0,0.55,1)] bg-current [background-image:linear-gradient(90deg,rgba(203,48,223,0.5)_0%,rgba(254,44,85,0.5)_46%,hsl(var(--foreground))_54%,hsl(var(--foreground))_100%)] bg-[length:220%_100%] bg-[position:100%_0] bg-clip-text text-transparent hover:bg-[position:0%_0]";

function FooterFI() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="max-w-[138rem] mx-auto px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* BRAND */}
          <div className="flex flex-col gap-6 items-center lg:items-start">
            <Link to="/fi">
              <Img
                loading="lazy"
                src="/footerimage.png"
                alt="Tango Club Helsinki – argentiinalaisen tangon koulu Helsingissä"
                className="w-60 h-auto"
                sizes="150px"
              />
            </Link>

            <p className="text-[1.5rem] leading-[1.8] text-muted-foreground text-center lg:text-left max-w-[30rem]">
              Argentiinalaisen tangon tunteja, yksityistunteja, workshopeja,
              milongoja ja kansainvälisiä tango-tapahtumia Helsingissä.
            </p>

            <p className="text-[1.4rem] leading-[1.8] text-muted-foreground text-center lg:text-left">
              Kuortaneenkatu 13B, 2. krs
              <br />
              00520 Helsinki, Suomi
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
                aria-label="Sähköposti"
                className="transition-all duration-300 hover:text-cyan-400 hover:scale-110"
              >
                <Mail size={20} />
                <span className="sr-only">Sähköposti</span>
              </a>
            </div>
          </div>

          {/* OPPI */}
          <div className="flex flex-col gap-4 items-center lg:items-start">
            <h3 className="text-[1.2rem] uppercase tracking-[0.2em] text-muted-foreground">
              OPPI
            </h3>

            <Link to="/fi/tunnit" className={linkCls}>
              Tangotunnit
            </Link>

            <Link to="/fi/alkeiskurssit" className={linkCls}>
              Alkeistunnit
            </Link>

            <Link to="/fi/paritanssikurssi" className={linkCls}>
              Paritanssikurssi
            </Link>

            <Link to="/fi/yksityistunnit" className={linkCls}>
              Yksityistunnit
            </Link>

            <Link to="/fi/neotango" className={linkCls}>
              Neotango
            </Link>

            <Link to="/fi/tango-barre" className={linkCls}>
              Tango Barre
            </Link>

            <Link to="/fi/tapahtumat" className={linkCls}>
              Workshopit
            </Link>
          </div>

          {/* PALVELUT */}
          <div className="flex flex-col gap-4 items-center lg:items-start">
            <h3 className="text-[1.2rem] uppercase tracking-[0.2em] text-muted-foreground">
              PALVELUT
            </h3>

            <Link to="/fi/haatanssi" className={linkCls}>
              Häätanssi
            </Link>

            <Link to="/fi/yritystilaisuudet" className={linkCls}>
              Yritystilaisuudet
            </Link>

            <Link to="/fi/studion-vuokraus" className={linkCls}>
              Tanssistudion vuokraus
            </Link>

            <Link to="/fi/milongat" className={linkCls}>
              Milongat
            </Link>

            <Link to="/fi/yhteystiedot" className={linkCls}>
              Yhteystiedot
            </Link>
          </div>

          {/* TUTUSTU */}
          <div className="flex flex-col gap-4 items-center lg:items-start">
            <h3 className="text-[1.2rem] uppercase tracking-[0.2em] text-muted-foreground">
              TUTUSTU
            </h3>

            <Link to="/fi/tietoa-meista" className={linkCls}>
              Tango Club Helsinki
            </Link>

            <Link to="/fi/historiamme" className={linkCls}>
              Historiamme
            </Link>

            <Link to="/fi/galleria" className={linkCls}>
              Galleria
            </Link>

            <Link to="/fi/videot" className={linkCls}>
              Videot
            </Link>

            <Link to="/fi/tietosuojaseloste" className={linkCls}>
              Tietosuojaseloste
            </Link>

            <Link to="/fi/kayttoehdot" className={linkCls}>
              Käyttöehdot
            </Link>

            <Link to="/" className={linkCls}>
              English
            </Link>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-border mt-12 pt-6 text-center">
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
