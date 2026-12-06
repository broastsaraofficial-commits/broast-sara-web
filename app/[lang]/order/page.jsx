import Link from "next/link";
import { langAlternates } from "@/lib/seo";

// 1. UNIQUE METADATA: Fully bilingual with Open Graph
export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang || "ar";
  const isEn = lang === "en";

  const title = isEn ? "Order Broast Sara Online | Delivery in Madinah" : "اطلب بروست سارة أون لاين | توصيل في المدينة المنورة وينبع";
  const description = isEn ? "Order Broast Sara in Madinah and Yanbu on HungerStation, WhatsApp or by phone. Pick your branch for delivery or pickup, including the 24 hour branch." : "اطلب بروست سارة في المدينة المنورة وينبع عبر هنقرستيشن أو الواتساب أو الاتصال. اختر فرعك للتوصيل أو الاستلام، ومنها الفرع المفتوح 24 ساعة.";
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
    callBtn: "اتصل بالفرع",
    guideTitle: "طرق الطلب من بروست سارة",
    guide: [
      { b: "التوصيل المباشر:", text: " كل الفروع الثمانية توصل مباشرة داخل نطاق 10 كم بالطلب عبر الاتصال أو واتساب، ورسوم التوصيل حسب المسافة." },
      { b: "توصيل هنقرستيشن:", text: " فروع الدعيثة والهجرة والإمام البخاري وشوران والجرف وينبع موجودة على هنقرستيشن. اضغط الزر الأصفر في بطاقة الفرع لفتحه في التطبيق." },
      { b: "واتساب واتصال:", text: " كل الفروع تستقبل الطلبات بالواتساب والاتصال للاستلام أو للتوصيل المباشر. فرعا حي البحر وأبيار الماشي غير موجودين على هنقرستيشن، فاطلب منهما بالواتساب أو الاتصال." },
      { b: "في آخر الليل:", text: " فرع أبيار الماشي مفتوح 24 ساعة، وشوران وينبع حتى 4:00 فجراً. مواعيد إغلاق كل الفروع في ", linkText: "دليل المطاعم المفتوحة الآن", href: "/ar/blog/late-night-food-madinah" },
      { b: "الطلبات الكبيرة:", text: " للمناسبات أو الإفطار الجماعي، أرسل الكمية على الواتساب مسبقاً حتى يجهّزها المطبخ في وقتها. الأسعار كاملة في ", linkText: "المنيو", href: "/ar/menu" }
    ]
  },
  en: {
    title: "Order Now",
    subtitle: "Choose your nearest branch for delivery or pickup",
    menuBtn: "View Menu",
    hsBtn: "HungerStation",
    waBtn: "WhatsApp Order",
    callBtn: "Call Branch",
    guideTitle: "How to Order from Broast Sara",
    guide: [
      { b: "Direct delivery:", text: " All 8 branches deliver directly within 10 km when you order by phone or WhatsApp. The delivery fee depends on the distance." },
      { b: "HungerStation delivery:", text: " Al Daheetha, Al Hijrah, Imam Bukhari, Shoran, Al Juruf and Yanbu are on HungerStation. Tap the yellow button on a branch card to open that branch in the app." },
      { b: "WhatsApp and phone:", text: " every branch takes orders on WhatsApp and by phone for pickup or direct delivery. Hay Al Bahr and Abyar Al Mashi are not on HungerStation, so order from them by WhatsApp or phone." },
      { b: "Late at night:", text: " Abyar Al Mashi is open 24 hours, and Shoran and Yanbu stay open until 4:00 AM. Every closing time is in the ", linkText: "late night food guide", href: "/en/blog/late-night-food-madinah" },
      { b: "Large orders:", text: " for gatherings or a group iftar, send the quantity on WhatsApp in advance so the kitchen can have it ready on time. Full prices are on the ", linkText: "menu", href: "/en/menu" }
    ]
  }
};

const branchData = [
  { slug: "al-daheetha", phone: "0596624929", hsLink: "https://hungerstation.com/sa-en/restaurant/al-madinah-al-munawwarah/al-aziziah/112370", ar: { name: "الدعيثة" }, en: { name: "Al Daheetha" } },
  { slug: "al-hijrah", phone: "0553793829", hsLink: "https://hungerstation.com/sa-en/restaurant/al-madinah-al-munawwarah/al-jabirah/112366", ar: { name: "الهجرة" }, en: { name: "Al Hijrah" } },
  { slug: "imam-bukhari", phone: "0533107787", hsLink: "https://hungerstation.com/sa-en/restaurant/al-madinah-al-munawwarah/al-defaa/112370", ar: { name: "الإمام البخاري" }, en: { name: "Imam Bukhari" } },
  { slug: "hil-bahr", phone: "0533002270", hsLink: null, ar: { name: "حي البحر" }, en: { name: "Hay Al Bahr" } },
  { slug: "shoran", phone: "0540414841", hsLink: "https://hungerstation.com/sa-en/qc/64212/Broast-Sara/branch/al-madinah-al-munawwarah~ar-rawabi~112364", ar: { name: "شوران" }, en: { name: "Shoran" } },
  { slug: "al-juruf", phone: "0551624234", hsLink: "https://hungerstation.com/sa-en/qc/64212/Broast-Sara/branch/al-madinah-al-munawwarah~al-zahra~112366", ar: { name: "الجرف" }, en: { name: "Al Juruf" } },
  { slug: "yanbu", phone: "0500978585", hsLink: "https://hungerstation.com/sa-en/restaurant/yanbu/al-hawra/112657", ar: { name: "ينبع" }, en: { name: "Yanbu" } },
  { slug: "abiar-al-mashi", phone: "0530957742", hsLink: null, ar: { name: "أبيار الماشي" }, en: { name: "Abyar Al Mashi" } }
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

        <section className="w-full max-w-4xl mt-20 text-white">
          <h2 className="text-3xl md:text-4xl font-bold font-instrument mb-8 text-center">{t.guideTitle}</h2>
          <ul className="flex flex-col gap-5 text-lg leading-relaxed">
            {t.guide.map((g, i) => (
              <li key={i} className="liquid-glass p-6">
                <strong className="text-[#FFD700]">{g.b}</strong>{g.text}
                {g.href && (<><Link href={g.href} className="text-[#FFD700] underline hover:text-white">{g.linkText}</Link>.</>)}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}