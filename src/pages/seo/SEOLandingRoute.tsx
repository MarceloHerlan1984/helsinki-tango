import { useLocation, useParams } from "react-router-dom";
import SEOLandingPage from "@/components/seo/SEOLandingPage";
import { getSEOLandingConfig } from "./config";
import NotFound from "@/pages/NotFound";

export default function SEOLandingRoute() {
  const { slug: paramSlug } = useParams();
  const { pathname } = useLocation();
  const slug = paramSlug ?? pathname.replace(/^\/+/, "").split("/")[0];
  const cfg = getSEOLandingConfig(slug);
  if (!cfg) return <NotFound />;
  return <SEOLandingPage {...cfg} />;
}
