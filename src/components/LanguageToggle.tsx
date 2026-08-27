import { Link, useLocation } from "react-router-dom";
import { alternatePath, localeOf } from "@/config/i18nRoutes";

/**
 * EN / FI switch.
 *
 * If the current page has a translated twin registered in ROUTE_PAIRS it links
 * straight to it; otherwise it falls back to the other language's homepage.
 */
const LanguageToggle = () => {
  const { pathname } = useLocation();
  const current = localeOf(pathname);
  const target = alternatePath(pathname) ?? (current === "fi" ? "/" : "/fi");
  const targetLabel = current === "fi" ? "EN" : "FI";

  return (
    <Link
      to={target}
      hrefLang={current === "fi" ? "en" : "fi"}
      aria-label={current === "fi" ? "Switch to English" : "Vaihda suomeksi"}
      className="inline-flex items-center justify-center h-[40px] px-4 rounded-full border border-border text-[1.4rem] md:text-[1.5rem] font-medium text-foreground hover:bg-foreground hover:text-background transition-colors"
    >
      {targetLabel}
    </Link>
  );
};

export default LanguageToggle;
