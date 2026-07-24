import { Link } from "react-router-dom";
import { useTheme } from "./ThemeProvider";
import { Instagram, Facebook, Youtube, Music2, Mail } from "lucide-react";
const linkCls =
  "text-[1.4rem] inline-block [transition:background-position_600ms_cubic-bezier(0.45,0,0.55,1)] bg-current [background-image:linear-gradient(90deg,rgba(203,48,223,0.5)_0%,rgba(254,44,85,0.5)_46%,hsl(var(--foreground))_54%,hsl(var(--foreground))_100%)] bg-[length:220%_100%] bg-[position:100%_0] bg-clip-text text-transparent hover:bg-[position:0%_0]";

const Footer = () => {
  const { theme, setTheme } = useTheme();

  return (
    <footer className="border-t border-border m-10">
      {/* BRAND */}
      <div className="flex flex-col gap-6 items-center lg:items-start w-full">
        <Link to="/">
          <img
            src="/footerimage.png"
            alt="Tango Club Helsinki"
            className="w-60 h-auto"
          />
        </Link>

        <p className="text-[1.4rem] leading-[1.8] text-muted-foreground text-center lg:text-left max-w-[28rem]">
          Argentine tango, milongas and special events in Helsinki, Finland.
        </p>

        {/* SOCIAL ICONS */}
        <div className="flex justify-center lg:justify-start items-center gap-6 mt-1">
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
            aria-label="Youtube"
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
    </footer>
  );
};

export default Footer;
