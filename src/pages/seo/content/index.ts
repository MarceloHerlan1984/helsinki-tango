import type { SEOLandingContent } from "./types";
import argentineTangoHelsinki from "./argentine-tango-helsinki";

import alejandro from "./alejandro-herlan.tsx";

export const seoLandingContent: Record<string, SEOLandingContent> = {
  "argentine-tango-helsinki": argentineTangoHelsinki,

  "alejandro-herlan": alejandro,
};

export type { SEOLandingContent };
