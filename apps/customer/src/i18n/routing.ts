import { defineRouting } from "next-intl/routing";

/**
 * The normal server deployment serves Uzbek without a locale prefix. The
 * static GitHub Pages build prefixes every locale because it has no proxy.
 */
export const routing = defineRouting({
  locales: ["uz", "ru"],
  defaultLocale: "uz",
  localePrefix:
    process.env.NEXT_PUBLIC_GITHUB_PAGES === "true" ? "always" : "as-needed",
});

export type Locale = (typeof routing.locales)[number];
