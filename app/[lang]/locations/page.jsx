import Link from "next/link";
import { langAlternates } from "@/lib/seo";
import OpenStatus from "@/components/OpenStatus";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const isEn = resolvedParams.lang === "en";
  return {
    title: isEn ? "Broast Sara Locations | Madinah & Yanbu" : "فروع بروست سارة في المدينة المنورة وينبع",
    description: isEn ? "Find a Broast Sara restaurant near you in Madinah. View driving directions, opening hours, and contact numbers for all 8 fresh local chicken branches." : "ابحث عن أقرب فرع لمطاعم بروست سارة في المدينة المنورة وينبع. تابع أوقات العمل، اتجاهات الخريطة، وأرقام التواصل المباشرة لطلب البروست الطازج والشاورما.",
    alternates: langAlternates(resolvedParams.lang, "/locations"),
           openGraph: {
     title: isEn ? "Broast Sara Locations | Madinah & Yanbu" : "فروع بروست سارة في المدينة المنورة وينبع",
     description: isEn ? "Find a Broast Sara restaurant near you in Madinah. View driving directions, opening hours, and contact numbers for all 8 fresh local chicken branches." : "ابحث عن أقرب فرع لمطاعم بروست سارة في المدينة المنورة وينبع. تابع أوقات العمل، اتجاهات الخريطة، وأرقام التواصل المباشرة لطلب البروست الطازج والشاورما.",
     url: `https://broastsara.com/${resolvedParams.lang}/locations`,
     type: 'website',
     images: [{ url: '/broast-sara-logo.webp', width: 1080, height: 1350, alt: isEn ? 'Broast Sara Locations' : 'فروع بروست سارة' }],
   },
  };
}

const dict = {
  ar: {
    title: "فروعنا في المدينة المنورة",
    intro: "لبروست سارة 8 فروع: 7 في المدينة المنورة وفرع في ينبع. فرع أبيار الماشي مفتوح 24 ساعة، وباقي الفروع تبقى مفتوحة حتى 3:00 أو 4:00 فجراً. الشاورما متوفرة في حي البحر وأبيار الماشي وينبع فقط، وستة فروع موجودة على هنقرستيشن، أما حي البحر وأبيار الماشي فالطلب منهما بالاتصال أو الواتساب.",
    ratingText: "تقييم",
    openNow: "مفتوح الآن",
    closedNow: "مغلق الآن",
    orderBtn: "طلب عبر الواتساب",
    callBtn: "اتصل بالفرع",
    hsBtn: "هنقرستيشن",
    pageBtn: "خريطة الفرع"
  },
  en: {
    title: "Our Locations in Madinah",
    intro: "Broast Sara has 8 branches: 7 in Madinah and 1 in Yanbu. Abyar Al Mashi is open 24 hours, and the other branches stay open until 3:00 or 4:00 AM. Shawarma is served only at Hay Al Bahr, Abyar Al Mashi and Yanbu. Six branches are on HungerStation, and Hay Al Bahr and Abyar Al Mashi take orders by phone or WhatsApp.",
    ratingText: "reviews",
    openNow: "Open Now",
    closedNow: "Closed Now",
    orderBtn: "Order via WhatsApp",
    callBtn: "Call Branch",
    hsBtn: "HungerStation",
    pageBtn: "View Branch Map"
  }
};

const branchData = [
  { slug: "al-daheetha", phone: "0596624929", schedule: { all: ["12:30-15:30", "18:30-03:30"] }, hsLink: "https://hungerstation.com/sa-en/restaurant/al-madinah-al-munawwarah/al-aziziah/112370", ar: { name: "الدعيثة", hours: "12:30 ظهراً – 3:30 عصراً، 6:30 مساءً – 3:30 فجراً", address: "ساكمة بن ابي سلمة، العزيزية، المدينة المنورة 42376" }, en: { name: "Al Daheetha", hours: "12:30 PM – 3:30 PM, 6:30 PM – 3:30 AM", address: "Sakmah Ibn Abi Salamah, Al Aziziyyah, Madinah 42376" } },
  { slug: "al-hijrah", phone: "0553793829", schedule: { all: ["12:30-03:00"] }, hsLink: "https://hungerstation.com/sa-en/restaurant/al-madinah-al-munawwarah/al-jabirah/112366", ar: { name: "الهجرة", hours: "12:30 ظهراً – 3:00 فجراً", address: "شارع الأمير سلطان بن عبدالعزيز، الهجرة، المدينة المنورة 42392" }, en: { name: "Al Hijrah", hours: "12:30 PM – 3:00 AM", address: "Prince Sultan Ibn Abd Al Aziz Rd, Al Hijrah, Madinah 42392" } },
  { slug: "imam-bukhari", phone: "0533107787", schedule: { all: ["13:00-03:30"] }, hsLink: "https://hungerstation.com/sa-en/restaurant/al-madinah-al-munawwarah/al-defaa/112370", ar: { name: "الإمام البخاري", hours: "1:00 ظهراً – 3:30 فجراً", address: "الإمام البخاري، الدفاع، المدينة المنورة 42374" }, en: { name: "Imam Bukhari", hours: "1:00 PM – 3:30 AM", address: "Al Imam Al Boukhari, Ad Difa, Madinah 42374" } },
  { slug: "hil-bahr", phone: "0533002270", schedule: { all: ["12:30-03:00"] }, hsLink: null, ar: { name: "حي البحر", hours: "12:30 ظهراً – 3:00 فجراً", address: "الإمام أحمد بن حنبل، الجمعة، المدينة المنورة 42316" }, en: { name: "Hay Al Bahr", hours: "12:30 PM – 3:00 AM", address: "Imam Ahmad ibn Hanbal, Al Jumuah, Madinah 42316" } },
  { slug: "shoran", phone: "0540414841", schedule: { all: ["12:30-04:00"] }, hsLink: "https://hungerstation.com/sa-en/qc/64212/Broast-Sara/branch/al-madinah-al-munawwarah~ar-rawabi~112364", ar: { name: "شوران", hours: "12:30 ظهراً – 4:00 فجراً", address: "7759 محمد بن أحمد بن أبي الصقر، الروابي، المدينة المنورة 42381" }, en: { name: "Shoran", hours: "12:30 PM – 4:00 AM", address: "7759 Muhammad Bin Ahmad Bin Abi Al Saqr, Ar Rawabi, Madinah 42381" } },
  { slug: "al-juruf", phone: "0551624234", schedule: { all: ["16:00-03:00"] }, hsLink: "https://hungerstation.com/sa-en/qc/64212/Broast-Sara/branch/al-madinah-al-munawwarah~al-zahra~112366", ar: { name: "الجرف", hours: "4:00 عصراً – 3:00 فجراً", address: "طريق الأمير نايف بن عبدالعزيز، الزهرة، المدينة المنورة 42334" }, en: { name: "Al Juruf", hours: "4:00 PM – 3:00 AM", address: "Prince Naif Ibn Abdulaziz Rd, Az Zahrah, Madinah 42334" } },
  { slug: "yanbu", phone: "0500978585", schedule: { all: ["12:30-04:00"] }, hsLink: "https://hungerstation.com/sa-en/restaurant/yanbu/al-hawra/112657", ar: { name: "ينبع", hours: "12:30 ظهراً – 4:00 فجراً", address: "عمر بن الخطاب، العمارة، ينبع 46421" }, en: { name: "Yanbu", hours: "12:30 PM – 4:00 AM", address: "Omar Bin Al Khattab, Al Amarah, Yanbu 46421" } },
  { slug: "abiar-al-mashi", phone: "0530957742", schedule: "24h", hsLink: null, ar: { name: "أبيار الماشي", hours: "مفتوح 24 ساعة", address: "DRJA6418، 5804، حي أبيار الماشي، المدينة المنورة 42542" }, en: { name: "Abyar Al Mashi", hours: "Open 24 hours", address: "DRJA6418, 5804, Abyar Al Mashi, Madinah 42542" } }
];

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// schema.org openingHoursSpecification built from the same schedule.
const hoursSpec = (schedule) => {
  if (schedule === "24h") return [{ "@type": "OpeningHoursSpecification", "dayOfWeek": DAYS, "opens": "00:00", "closes": "23:59" }];
  return schedule.all.map((w) => {
    const [opens, closes] = w.split("-");
    return { "@type": "OpeningHoursSpecification", "dayOfWeek": DAYS, opens, closes };
  });
};

export default async function LocationsIndexPage({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang || "ar";
  const isEn = lang === "en";
  const t = dict[lang];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": branchData.map((branch, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Restaurant",
        "name": isEn ? `Broast Sara ${branch.en.name}` : `بروست سارة ${branch.ar.name}`,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": isEn ? branch.en.address : branch.ar.address,
          "addressLocality": branch.slug === "yanbu" ? "Yanbu" : "Madinah",
          "addressCountry": "SA"
        },
        "telephone": `+966${branch.phone.substring(1)}`,
        "openingHoursSpecification": hoursSpec(branch.schedule),
        "url": `https://broastsara.com/${lang}/locations/${branch.slug}`
      }
    }))
  };

  return (
    <div className="w-full pt-40 pb-32 px-0" dir={isEn ? "ltr" : "rtl"}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-7xl mb-8 text-white font-bold font-instrument px-6 md:px-0">
          {t.title}
        </h1>
        <p className="text-xl text-white leading-relaxed mb-16 max-w-3xl font-helvetica tracking-body px-6 md:px-0 text-start">
          {t.intro}
        </p>

        <div className="flex flex-col gap-10">
          {branchData.map((branch, i) => {
            const b = isEn ? branch.en : branch.ar;

            return (
              <section key={i} className="liquid-glass p-10 flex flex-col justify-between items-start text-left">
                <div className="w-full">

                  <h2 className="text-4xl font-bold mb-4 text-white font-instrument text-start">
                    {isEn ? (
                      <>Broast Sara <br className="md:hidden" /> {b.name}</>
                    ) : (
                      <>بروست سارة <br className="md:hidden" /> {b.name}</>
                    )}
                  </h2>

                  <div className="flex flex-col md:flex-row items-start gap-2 md:gap-6 text-lg text-white mb-8 font-helvetica tracking-body">
                    <OpenStatus schedule={branch.schedule} openLabel={t.openNow} closedLabel={t.closedNow} />
                    <span className="hidden md:inline">•</span>
                    <span>{b.hours}</span>
                  </div>

                  <p className="text-xl text-white leading-relaxed mb-10 max-w-2xl font-helvetica tracking-body text-start">
                    {b.address}
                  </p>
                </div>

                <div className="flex flex-col md:flex-row w-full gap-4 items-center">
                  <Link href={isEn ? `/en/locations/${branch.slug}` : `/ar/locations/${branch.slug}`} className="btn-secondary w-full md:w-auto px-8 py-4 text-lg no-underline text-white font-helvetica tracking-body font-normal flex-1 text-center">
                    {isEn ? `${b.name} branch details` : `تفاصيل فرع ${b.name}`}
                  </Link>

                  {branch.hsLink && (
                    <a href={branch.hsLink} target="_blank" rel="noopener noreferrer" className="bg-[#FFD700] hover:bg-[#FFC000] text-black w-full md:w-auto px-8 py-4 rounded-full text-lg font-normal flex-1 flex items-center justify-center no-underline font-helvetica tracking-body transition-all text-center">
                      {t.hsBtn}
                    </a>
                  )}

                  <a href={`tel:+966${branch.phone.substring(1)}`} className="bg-white hover:bg-white/90 text-black w-full md:w-auto px-8 py-4 rounded-full text-lg font-normal flex-1 flex items-center justify-center gap-2 no-underline font-helvetica tracking-body transition-all text-center">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 flex-shrink-0 pointer-events-none" aria-hidden="true"><path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" clipRule="evenodd" /></svg>
                    {t.callBtn}
                  </a>

                  <a href={`https://wa.me/966${branch.phone.substring(1)}`} target="_blank" rel="noopener noreferrer" className="btn-primary bg-[#25D366] hover:bg-[#1DA851] w-full md:w-auto px-8 py-4 text-lg flex items-center justify-center flex-1 no-underline text-white font-helvetica tracking-body font-normal text-center">
                    {t.orderBtn}
                  </a>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}