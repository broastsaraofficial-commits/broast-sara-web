const SITE = "https://broastsara.com";

// canonical + hreflang pair for any page. path = "" for home, "/menu", "/blog/slug" etc.
export function langAlternates(lang, path = "") {
  return {
    canonical: `${SITE}/${lang}${path}`,
    languages: {
      "ar-SA": `${SITE}/ar${path}`,
      "en-US": `${SITE}/en${path}`,
      "x-default": `${SITE}/ar${path}`,
    },
  };
}
