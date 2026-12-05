const SITE = "https://broastsara.com";

// canonical + hreflang pair for any page. path = "" for home, "/menu", "/blog/slug" etc.
export function langAlternates(lang, path = "") {
  return {
    canonical: `${SITE}/${lang}${path}`,
    languages: {
      "ar": `${SITE}/ar${path}`,
      "en": `${SITE}/en${path}`,
      "x-default": `${SITE}/ar${path}`,
    },
  };
}
