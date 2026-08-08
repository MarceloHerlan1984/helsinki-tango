import { Helmet } from "react-helmet-async";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

type SEOProps = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
  jsonLd?: Record<string, any> | Record<string, any>[];
  noIndex?: boolean;
};

const SITE_URL = "https://www.tangoclubhelsinki.com";
const DEFAULT_OG_IMAGE = `${SITE_URL}/og/default.png`;

export default function SEO({
  title,
  description,
  path = "/",
  image,
  type = "website",
  jsonLd,
  noIndex = false,
}: SEOProps) {
  const url = path.startsWith("http") ? path : `${SITE_URL}${path}`;

  const fullImage = image
    ? image.startsWith("http")
      ? image
      : `${SITE_URL}${image}`
    : DEFAULT_OG_IMAGE;

  const ldArray = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  // Only the English and Finnish homepages have true language equivalents.
  const normalizedPath = path.replace(/\/+$/, "") || "/";
  const hasAlternates = normalizedPath === "/" || normalizedPath === "/fi";

  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.lang = pathname.startsWith("/fi") ? "fi" : "en";
  }, [pathname]);

  return (
    <Helmet>
      {/* Basic SEO */}
      <title>{title}</title>

      <meta name="description" content={description} />

      <link rel="canonical" href={url} />

      {hasAlternates && (
        <link rel="alternate" hrefLang="en" href={`${SITE_URL}/`} />
      )}
      {hasAlternates && (
        <link rel="alternate" hrefLang="fi" href={`${SITE_URL}/fi`} />
      )}
      {hasAlternates && (
        <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}/`} />
      )}


      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content="Tango Club Helsinki" />

      <meta
        property="og:locale"
        content={pathname.startsWith("/fi") ? "fi_FI" : "en_US"}
      />

      <meta property="og:image" content={fullImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:type" content="image/png" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImage} />

      {/* Robots */}
      <meta
        name="robots"
        content={
          noIndex ? "noindex,nofollow" : "index,follow,max-image-preview:large"
        }
      />

      {/* Structured Data */}
      {ldArray.map((ld, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(ld)}
        </script>
      ))}
    </Helmet>
  );
}
