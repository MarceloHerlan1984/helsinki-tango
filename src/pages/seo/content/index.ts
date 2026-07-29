import type { SEOLandingContent } from "./types";
import argentineTangoHelsinki from "./argentine-tango-helsinki";
import tangoClassesHelsinki from "./tango-classes-helsinki";
import beginnerTangoHelsinki from "./beginner-tango-helsinki";
import privateTangoLessonsHelsinki from "./private-tango-lessons-helsinki";
import neotangoHelsinki from "./neotango-helsinki";
import milongaHelsinki from "./milonga-helsinki";
import tangoBarreHelsinki from "./tango-barre-helsinki";
import weddingDanceHelsinki from "./wedding-dance-helsinki";
import corporateTangoWorkshopsHelsinki from "./corporate-tango-workshops-helsinki";
import tangoFestivalHelsinki from "./tango-festival-helsinki";
import alejandro from "./alejandro-herlan.tsx";

export const seoLandingContent: Record<string, SEOLandingContent> = {
  "argentine-tango-helsinki": argentineTangoHelsinki,
  "tango-classes-helsinki": tangoClassesHelsinki,
  "beginner-tango-helsinki": beginnerTangoHelsinki,
  "private-tango-lessons-helsinki": privateTangoLessonsHelsinki,
  "neotango-helsinki": neotangoHelsinki,
  "milonga-helsinki": milongaHelsinki,
  "tango-barre-helsinki": tangoBarreHelsinki,
  "wedding-dance-helsinki": weddingDanceHelsinki,
  "corporate-tango-workshops-helsinki": corporateTangoWorkshopsHelsinki,
  "tango-festival-helsinki": tangoFestivalHelsinki,
  "alejandro-herlan": alejandro,
};

export type { SEOLandingContent };
