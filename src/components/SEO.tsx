import { Helmet } from "react-helmet-async";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import image from "/public/og-image.jpg";

type SEOProps = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
  jsonLd?: Record<string, any> | Record<string, any>[];
};

const SITE_URL = "https://www.tangoclubhelsinki.com";

export default function SEO({
  title,
  description,
  path = "/",
  image,
  type = "website",
  jsonLd,
}: SEOProps) {
  const url = path.startsWith("http") ? path : `${SITE_URL}${path}`;

  const fullImage = image
    ? image.startsWith("http")
      ? image
      : `${SITE_URL}${image}`
    : `${SITE_URL}/og/default.png`;

  const ldArray = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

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
      <link
        rel="alternate"
        hrefLang="en"
        href="https://www.tangoclubhelsinki.com/"
      />

      <link
        rel="alternate"
        hrefLang="fi"
        href="https://www.tangoclubhelsinki.com/fi"
      />

      <link
        rel="alternate"
        hrefLang="x-default"
        href="https://www.tangoclubhelsinki.com/"
      />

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
      {fullImage && (
        <>
          <meta property="og:image" content={fullImage} />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:image:type" content="image/jpeg" />
        </>
      )}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="robots" content="index,follow,max-image-preview:large" />
      {fullImage && <meta name="twitter:image" content={fullImage} />}

      {/* Structured Data */}
      {ldArray.map((ld, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(ld)}
        </script>
      ))}
    </Helmet>
  );
}
