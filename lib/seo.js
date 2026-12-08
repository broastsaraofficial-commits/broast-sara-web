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

// Complete Open Graph block (title, description, url, image, type, site name, locale).
// A page-level openGraph replaces the layout one entirely, so every page that sets its own must include all of these.
export function ogMeta(lang, path, title, description) {
  const isAr = lang === "ar";
  return {
    type: "website",
    siteName: isAr ? "بروست سارة" : "Broast Sara",
    locale: isAr ? "ar_SA" : "en_US",
    url: `${SITE}/${lang}${path}`,
    title,
    description,
    images: [
      {
        url: `${SITE}/broast-sara-logo.webp`,
        width: 1080,
        height: 1350,
        alt: isAr ? "شعار بروست سارة" : "Broast Sara Logo",
      },
    ],
  };
}
