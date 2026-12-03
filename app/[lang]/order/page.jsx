import Link from "next/link";
import { langAlternates } from "@/lib/seo";

// 1. UNIQUE METADATA: Fully bilingual with Open Graph
export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang || "ar";
  const isEn = lang === "en";

  const title = isEn ? "Order Broast Sara Online — Delivery in Madinah" : "اطلب بروست سارة أون لاين — توصيل في المدينة المنورة وينبع";
  const description = isEn ? "Order now from Broast Sara via HungerStation. Fast delivery for crispy chicken and shawarma to all Madinah neighborhoods." : "اطلب الآن من بروست سارة عبر هنقرستيشن. نوفر توصيل سريع للدجاج المقرمش والشاورما لجميع أحياء المدينة المنورة. اطلب وجبتك الساخنة الآن!";
  const url = `https://broastsara.com/${lang}/order`;

  return {
    title,
    description,
    alternates: langAlternates(lang, "/order"),
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      images: [{ url: '/broast-sara-logo.webp', width: 1080, height: 1350, alt: isEn ? 'Order Broast Sara' : 'اطلب بروست سارة' }],
    }
  };
}

// 2. BILINGUAL DICTIONARY
const dict = {
  ar: {
    title: "اطلب الآن",
    subtitle: "اختر الفرع الأقرب إليك للطلب والاستلام أو التوصيل",
    menuBtn: "عرض قائمة الطعام",
    hsBtn: "هنقرستيشن",
    waBtn: "طلب واتساب",
    callBtn: "اتصل بالفرع"
  },
  en: {
    title: "Order Now",
    subtitle: "Choose your nearest branch for delivery or pickup",
    menuBtn: "View Menu",
    hsBtn: "HungerStation",
    waBtn: "WhatsApp Order",
    callBtn: "Call Branch"
  }
};

const branchData = [
  { slug: "al-aziziyyah", phone: "0596624929", hsLink: "https://hungerstation.com/sa-en/restaurant/al-madinah-al-munawwarah/al-aziziah/112370", ar: { name: "الدعيثة" }, en: { name: "Al Daheetha" } },
  { slug: "al-hijrah", phone: "0553793829", hsLink: "https://hungerstation.com/sa-en/restaurant/al-madinah-al-munawwarah/al-jabirah/112366", ar: { name: "الهجرة" }, en: { name: "Al Hijrah" } },
  { slug: "imam-bukhari", phone: "0533107787", hsLink: "https://hungerstation.com/sa-en/restaurant/al-madinah-al-munawwarah/al-defaa/112370", ar: { name: "الإمام البخاري" }, en: { name: "Imam Bukhari" } },
  { slug: "hil-bahr", phone: "0533002270", hsLink: null, ar: { name: "حي البحر" }, en: { name: "Hil Bahr" } },
  { slug: "aljwazat", phone: "0540414841", hsLink: "https://hungerstation.com/sa-en/qc/64212/Broast-Sara/branch/al-madinah-al-munawwarah~ar-rawabi~112364", ar: { name: "الجوازات" }, en: { name: "Aljwazat" } },
  { slug: "al-juruf", phone: "0551624234", hsLink: "https://hungerstation.com/sa-en/qc/64212/Broast-Sara/branch/al-madinah-al-munawwarah~al-zahra~112366", ar: { name: "الجرف" }, en: { name: "Al Juruf" } },
  { slug: "yanbu", phone: "0500978585", hsLink: "https://hungerstation.com/sa-en/restaurant/yanbu/al-hawra/112657", ar: { name: "ينبع" }, en: { name: "Yanbu" } },
  { slug: "abiar-al-mashi", phone: "0530957742", hsLink: null, ar: { name: "أبيار الماشي" }, en: { name: "Abiar Al Mashi" } }
];

export default async function OrderPage({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang || "ar";
  const isEn = lang === "en";
  const t = dict[lang];

// 3. STRUCTURED DATA FOR AI SEARCH
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": isEn ? "Order Broast Sara" : "اطلب بروست سارة",
    "description": isEn ? "Ordering and delivery platform for Broast Sara in Madinah." : "منصة الطلب والتوصيل لبروست سارة في المدينة المنورة.",
    "about": { "@id": "https://broastsara.com/#restaurant" }
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "numberOfItems": branchData.length,
    "itemListElement": branchData.map((branch, index) => {
      const b = isEn ? branch.en : branch.ar;
      return {
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "Restaurant",
          "name": isEn ? `Broast Sara ${b.name}` : `بروست سارة ${b.name}`,
          "@id": `https://broastsara.com/${lang}/locations/${branch.slug}`,
          "telephone": `+966${branch.phone.substring(1)}`,
          "url": `https://broastsara.com/${lang}/locations/${branch.slug}`,
          "hasMenu": `https://broastsara.com/${lang}/menu`
        }
      };
    })
  };

  return (
    // 4. LTR/RTL & TYPOGRAPHY STACK
    <main className="min-h-screen pt-40 pb-24 px-6 relative z-10 font-helvetica tracking-body" dir={isEn ? "ltr" : "rtl"}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <header className="text-center mb-16">
          <h1 className="text-5xl md:text-8xl mb-6 font-bold text-white font-instrument">
            {t.title}
          </h1>
          {/* MODIFIED: Removed opacity-80 to make it pure white */}
          <p className="text-xl md:text-2xl text-white font-normal font-helvetica tracking-body">
            {t.subtitle}
          </p>
        </header>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {branchData.map((branch) => {
            const b = isEn ? branch.en : branch.ar;
            return (
              <div key={branch.slug} className="liquid-glass p-8 flex flex-col items-center text-center gap-6">
                <h2 className="text-2xl font-bold text-white font-instrument">
                  {isEn ? `Broast Sara ${b.name}` : `بروست سارة ${b.name}`}
                </h2>

                <div className="flex flex-col w-full gap-3 mt-auto">
                  {/* 1. VIEW MENU */}
                  <Link href={`/${lang}/menu`} className="w-full py-3 rounded-full bg-white/10 text-white font-normal hover:bg-white/20 transition-all border border-white/20 font-helvetica tracking-body no-underline">
                    {t.menuBtn}
                  </Link>

                  {/* 2. HUNGERSTATION (Conditional) */}
                  {/* MODIFIED: Changed font-bold to font-normal */}
                  {branch.hsLink && (
                    <a href={branch.hsLink} target="_blank" rel="noopener noreferrer" className="w-full py-3 rounded-full bg-[#FFD700] text-black font-normal hover:scale-105 transition-all flex items-center justify-center gap-2 font-helvetica tracking-body no-underline">
                      {t.hsBtn}
                    </a>
                  )}

                  {/* 3. WHATSAPP */}
                  <a href={`https://wa.me/966${branch.phone.substring(1)}`} target="_blank" rel="noopener noreferrer" className="w-full py-3 rounded-full bg-[#25D366] text-white font-normal hover:scale-105 transition-all font-helvetica tracking-body no-underline">
                    {t.waBtn}
                  </a>

                  {/* 4. CALL */}
                  <a href={`tel:+966${branch.phone.substring(1)}`} className="w-full py-3 rounded-full bg-white text-black font-normal hover:scale-105 transition-all flex items-center justify-center gap-2 font-helvetica tracking-body no-underline">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 flex-shrink-0 pointer-events-none" aria-hidden="true"><path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" clipRule="evenodd" /></svg>
                    {t.callBtn}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}