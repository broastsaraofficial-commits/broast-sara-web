import BlogClient from "./BlogClient";
import { langAlternates } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang || "ar";
  const isEn = lang === "en";

  const title = isEn ? "Broast Sara Blog | Broast Guides for Madinah" : "مدونة بروست سارة | أدلة البروست في المدينة المنورة";
  const description = isEn ? "Broast Sara guides for Madinah: what broast is, menu prices, late night and 24 hour food, Ramadan 2027, delivery and halal standards." : "أدلة بروست سارة في المدينة المنورة: ما هو البروست، وأسعار المنيو، والمطاعم المفتوحة الآن، ورمضان 2027، والتوصيل، ومعايير الحلال.";
  const url = `https://broastsara.com/${lang}/blog`;

  return {
    title,
    description,
    alternates: langAlternates(lang, "/blog"),
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      images: [{ url: '/broast-sara-logo.webp', width: 1080, height: 1350, alt: isEn ? 'Broast Sara Blog' : 'مدونة بروست سارة' }],
    }
  };
}

export default async function BlogPage({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang || "ar";
  const isEn = lang === "en";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": isEn ? "Home" : "الرئيسية", "item": `https://broastsara.com/${lang}` },
      { "@type": "ListItem", "position": 2, "name": isEn ? "Blog" : "المدونة", "item": `https://broastsara.com/${lang}/blog` }
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BlogClient lang={lang} />
    </>
  );
}