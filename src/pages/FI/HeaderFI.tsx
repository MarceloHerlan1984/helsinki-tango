import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Instagram, Facebook, Youtube, Music2, Mail } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageToggle from "@/components/LanguageToggle";

/**
 * Finnish navigation.
 *
 * Every link must point at a `/fi/...` route: sending a Finnish visitor to an
 * English page with no warning is a bug, not an acceptable fallback. If a new
 * entry has no Finnish page yet, create the page first — see
 * scripts/i18n/extract-page.mjs and docs/strings/_PROMPT-page-files.md.
 */
const navLinks = [
  { to: "/fi/tunnit", label: "Tangotunnit" },
  { to: "/fi/alkeiskurssit", label: "Aloittelijoille" },
  { to: "/fi/yksityistunnit", label: "Yksityistunnit" },
  { to: "/fi/milongat", label: "Milongat" },
  { to: "/fi/tapahtumat", label: "Tapahtumat" },
  { to: "/fi/kalenteri", label: "Kalenteri" },
  { to: "/fi/neotango", label: "Neotango" },
  { to: "/fi/tango-barre", label: "Tango Barre" },
  { to: "/fi/palvelut", label: "Lisää palveluita" },
  { to: "/fi/studion-vuokraus", label: "Vuokraa studio" },
  { to: "/fi/yhteystiedot", label: "Yhteystiedot" },
];

const HeaderFI = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-background backdrop-blur-md border-b border-border transition-shadow duration-300 ${
        isScrolled ? "shadow-lg" : ""
      }`}
      style={{ height: "72px" }}
    >
      <div className="h-full px-6 md:px-[calc(18vw-10rem)]">
        <div className="flex items-center justify-between h-full max-w-[138rem] mx-auto gap-4">
          {/* LOGO */}
          <Link
            to="/fi"
            className="font-sans text-[16px] leading-[1.15] sm:text-[21px] font-bold text-foreground tracking-tight flex items-center"
          >
            TANGO CLUB HELSINKI
            <span className="ml-2 w-2.5 h-2.5 bg-red-500 rounded-full translate-y-1"></span>
          </Link>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-2 sm:gap-3 md:gap-5">
            <div className="hidden sm:flex">
              <ThemeToggle />
            </div>
            <LanguageToggle />
            <Link
              to="/fi/ilmoittautuminen"
              className="inline-flex items-center whitespace-nowrap text-[1.4rem] md:text-[1.5rem] font-medium px-5 h-[40px] rounded-full bg-foreground text-background hover:opacity-90 transition-opacity"
            >
              Ilmoittaudu
            </Link>

            {/* MOBILE MENU */}
            <Sheet>
              <SheetTrigger asChild>
                <button
                  className="flex items-center gap-2 p-2 text-foreground hover:text-muted-foreground transition-colors"
                  aria-label="Avaa valikko"
                >
                  <span className="hidden sm:inline text-[18px] md:text-[21px] font-medium leading-none">
                    Valikko
                  </span>

                  <div className="w-10 md:w-12 flex flex-col gap-[6px] items-center justify-center mt-[5px]">
                    <span className="w-[20px] h-[2px] bg-current block"></span>
                    <span className="w-[20px] h-[2px] bg-current block"></span>
                  </div>
                </button>
              </SheetTrigger>

              {/* PREMIUM SHEET */}
              <SheetContent
                side="right"
                className="w-full bg-background text-foreground border-l border-border backdrop-blur-xl"
              >
                <div className="h-full flex flex-col px-8 py-8 overflow-y-auto overscroll-contain">
                  {/* CLOSE BUTTON */}
                  <div className="flex items-center justify-between sm:justify-end">
                    <div className="sm:hidden">
                      <ThemeToggle />
                    </div>
                    <SheetClose asChild>
                      <button
                        type="button"
                        aria-label="Sulje valikko"
                        className="inline-flex h-12 w-12 items-center justify-center text-[1.6rem] text-foreground hover:text-muted-foreground transition-colors">
                        ✕
                      </button>
                    </SheetClose>
                  </div>

                  {/* NAV LINKS */}
                  <div className="flex flex-col items-center text-center mt-10">
                    <ul className="space-y-6">
                      {navLinks.map((link) => (
                        <li key={link.to}>
                          <SheetClose asChild>
                            <Link
                              to={link.to}
                              className="text-[2.8rem] md:text-[3.6rem] font-semibold text-foreground hover:text-muted-foreground transition-colors tracking-tight inline-block"
                            >
                              {link.label}
                            </Link>
                          </SheetClose>
                        </li>
                      ))}
                    </ul>

                    {/* SOCIALS */}
                    <div className="flex items-center gap-6 justify-center py-14">
                      <a
                        href="https://www.instagram.com/neotangohelsinki/"
                        aria-label="Instagram"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground/70 hover:text-foreground transition-all duration-300 hover:scale-110"
                      >
                        <Instagram size={18} />
                      </a>

                      <a
                        href="https://www.facebook.com/TangoClubHki/"
                        aria-label="Facebook"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground/70 hover:text-foreground transition-all duration-300 hover:scale-110"
                      >
                        <Facebook size={18} />
                      </a>

                      <a
                        href="https://www.youtube.com/@neotangohelsinki"
                        aria-label="YouTube"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground/70 hover:text-foreground transition-all duration-300 hover:scale-110"
                      >
                        <Youtube size={18} />
                      </a>

                      <a
                        href="https://www.tiktok.com/@tangoneohelsinki"
                        aria-label="TikTok"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground/70 hover:text-foreground transition-all duration-300 hover:scale-110"
                      >
                        <Music2 size={18} />
                      </a>

                      <a
                        href="mailto:tangoclubhelsinki@gmail.com"
                        aria-label="Sähköposti"
                        className="text-foreground/70 hover:text-foreground transition-all duration-300 hover:scale-110"
                      >
                        <Mail size={18} />
                      </a>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeaderFI;
