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
    intro: "لبروست سارة 8 فروع: 7 في المدينة المنورة وفرع في ينبع. كل الفروع فيها جلسات عائلية للأكل داخل الفرع ومواقف سهلة، وكلها توصل مباشرة داخل نطاق 10 كم بالطلب عبر الاتصال أو واتساب، ورسوم التوصيل حسب المسافة. فرع أبيار الماشي مفتوح 24 ساعة، وباقي الفروع تقفل بين 3:00 و4:00 فجراً. الشاورما متوفرة في حي البحر وأبيار الماشي وينبع فقط، وستة فروع متوفرة أيضاً على هنقرستيشن، كلها ما عدا حي البحر وأبيار الماشي.",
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
    intro: "Broast Sara has 8 branches: 7 in Madinah and 1 in Yanbu. Every branch has dine-in with family seating and easy parking, and every branch delivers directly within 10 km when you order by phone or WhatsApp, with the fee based on distance. Abyar Al Mashi is open 24 hours, and the other branches close between 3:00 and 4:00 AM. Shawarma is served only at Hay Al Bahr, Abyar Al Mashi and Yanbu. Six branches are also on HungerStation: all except Hay Al Bahr and Abyar Al Mashi.",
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

// Comparison table data. Haram distances are straight-line from each branch pin.
const compare = {
  "al-daheetha": { shawarma: false, ar: { area: "الدعيثة، العزيزية", haram: "نحو 12 كم" }, en: { area: "Al Daheetha, Al Aziziyyah", haram: "About 12 km" } },
  "al-hijrah": { shawarma: false, ar: { area: "الهجرة، طريق الأمير سلطان", haram: "نحو 7.5 كم" }, en: { area: "Al Hijrah, Prince Sultan Rd", haram: "About 7.5 km" } },
  "imam-bukhari": { shawarma: false, ar: { area: "الدفاع", haram: "نحو 8.4 كم" }, en: { area: "Ad Difa", haram: "About 8.4 km" } },
  "hil-bahr": { shawarma: true, ar: { area: "الجمعة، جنوب المسجد النبوي", haram: "نحو 1.5 كم" }, en: { area: "Al Jumuah, south of the Haram", haram: "About 1.5 km" } },
  "shoran": { shawarma: false, ar: { area: "الروابي، قرب جوازات شوران", haram: "نحو 6.8 كم" }, en: { area: "Ar Rawabi, near Shoran Passports", haram: "About 6.8 km" } },
  "al-juruf": { shawarma: false, ar: { area: "الجرف (الزهرة)، طريق الأمير نايف", haram: "نحو 7 كم" }, en: { area: "Al Juruf (Az Zahrah), Prince Naif Rd", haram: "About 7 km" } },
  "yanbu": { shawarma: true, ar: { area: "العمارة، ينبع", haram: "خارج المدينة" }, en: { area: "Al Amarah, Yanbu", haram: "Outside Madinah" } },
  "abiar-al-mashi": { shawarma: true, ar: { area: "أبيار الماشي، جنوب المدينة", haram: "نحو 32 كم" }, en: { area: "Abyar Al Mashi, south of Madinah", haram: "About 32 km" } },
};

const tableText = {
  ar: {
    title: "مقارنة فروع بروست سارة",
    cols: ["الفرع", "الموقع", "أوقات العمل", "المسافة عن المسجد النبوي", "شاورما", "هنقرستيشن", "الهاتف وواتساب"],
    yes: "نعم", no: "لا",
    note: "في كل الفروع: أكل داخل الفرع مع جلسات عائلية، ومواقف سهلة، وتوصيل مباشر داخل نطاق 10 كم بالاتصال أو واتساب، والرسوم حسب المسافة. المسافات تقريبية في خط مستقيم.",
  },
  en: {
    title: "Compare Broast Sara branches",
    cols: ["Branch", "Location", "Hours", "Distance to Al-Masjid an-Nabawi", "Shawarma", "HungerStation", "Phone and WhatsApp"],
    yes: "Yes", no: "No",
    note: "At every branch: dine-in with family seating, easy parking, and direct delivery within 10 km by phone or WhatsApp, with the fee based on distance. Distances are approximate and in a straight line.",
  },
};

const hubFaq = {
  ar: {
    title: "أي فرع يناسبك؟ أسئلة شائعة",
    items: [
      { q: "أي فرع لبروست سارة أقرب للمسجد النبوي؟", a: "فرع حي البحر، على بعد نحو 1.5 كم في خط مستقيم جنوب المسجد النبوي، في شارع الإمام أحمد بن حنبل بحي الجمعة. يقدم البروست والشاورما والجمبري، ويفتح يومياً من 12:30 ظهراً حتى 3:00 فجراً." },
      { q: "هل فيه فرع لبروست سارة مفتوح 24 ساعة؟", a: "نعم. فرع أبيار الماشي مفتوح 24 ساعة طوال الأسبوع، على بعد نحو 30 كم جنوب وسط المدينة المنورة. يقدم الفطور من 4:30 فجراً حتى 12:30 ظهراً، والعصيرات الطازجة على مدار الساعة." },
      { q: "أي فروع بروست سارة فيها شاورما؟", a: "ثلاثة فروع فقط: حي البحر وأبيار الماشي وينبع. الفروع الخمسة الأخرى تقدم البروست والمسحب والبرجر والمأكولات البحرية بدون شاورما." },
      { q: "هل بروست سارة يوصل للبيت؟ وكم رسوم التوصيل؟", a: "نعم. كل الفروع الثمانية توصل مباشرة إلى العناوين التي تقع ضمن 10 كم من الفرع، بالطلب عبر الاتصال أو واتساب على رقم الفرع. رسوم التوصيل حسب المسافة، فاسأل الفرع عنها عند الطلب." },
      { q: "كيف أعرف أي فرع يوصل لحيّي؟", a: "اختر أقرب فرع لعنوانك من الجدول أعلاه، ثم اتصل به أو أرسل له واتساب. إذا كان عنوانك ضمن 10 كم من الفرع فهو يوصل لك مباشرة، وإن كنت بين فرعين فاسأل الأقرب أولاً." },
      { q: "أي فروع بروست سارة موجودة على هنقرستيشن؟", a: "ستة فروع: الدعيثة والهجرة والإمام البخاري وشوران والجرف وينبع. فرعا حي البحر وأبيار الماشي غير متوفرين على هنقرستيشن، والطلب منهما بالاتصال أو واتساب مع التوصيل المباشر." },
      { q: "هل يوصل بروست سارة لفنادق المنطقة المركزية حول الحرم؟", a: "نعم، من فرع حي البحر، فالمنطقة المركزية داخل نطاق التوصيل المباشر للفرع. اطلب بالاتصال أو واتساب على 0533002270، واتفق مع الفرع على الرسوم ونقطة الاستلام عند الفندق." },
      { q: "أي فرع أقرب لمسجد قباء؟", a: "فرع حي البحر هو الأقرب، على بعد نحو 1.6 كم في خط مستقيم. يليه فرع شوران بنحو 4.3 كم، ثم فرع الهجرة بنحو 4.9 كم." },
      { q: "أي فرع أقرب لمطار المدينة المنورة؟", a: "فرعا الجرف وحي البحر، وكلاهما على بعد نحو 14 كم في خط مستقيم من مطار الأمير محمد بن عبدالعزيز الدولي. انتبه أن فرع الجرف يفتح الساعة 4:00 عصراً، وفرع حي البحر يفتح الساعة 12:30 ظهراً." },
      { q: "هل فروع بروست سارة فيها جلسات عائلية ومواقف؟", a: "نعم. كل الفروع الثمانية فيها جلسات عائلية للأكل داخل الفرع، والمواقف فيها سهلة." },
      { q: "متى تفتح فروع بروست سارة ومتى تقفل؟", a: "أبيار الماشي مفتوح 24 ساعة. أغلب الفروع تفتح الساعة 12:30 ظهراً، والإمام البخاري الساعة 1:00 ظهراً، والجرف الساعة 4:00 عصراً. شوران وينبع يقفلان الساعة 4:00 فجراً، والدعيثة والإمام البخاري الساعة 3:30 فجراً، والهجرة وحي البحر والجرف الساعة 3:00 فجراً. فرع الدعيثة يغلق يومياً بين 3:30 عصراً و6:30 مساءً." },
      { q: "هل يوجد بروست سارة في ينبع؟", a: "نعم. فرع ينبع في شارع عمر بن الخطاب بحي العمارة، ويفتح يومياً من 12:30 ظهراً حتى 4:00 فجراً. يقدم البروست والشاورما والجمبري، ومتوفر على هنقرستيشن، ويوصل مباشرة داخل نطاق 10 كم." },
    ],
  },
  en: {
    title: "Which branch should you choose? Common questions",
    items: [
      { q: "Which Broast Sara branch is closest to Al-Masjid an-Nabawi?", a: "Hay Al Bahr, about 1.5 km in a straight line south of Al-Masjid an-Nabawi, on Imam Ahmad ibn Hanbal Street in Al Jumuah. It serves broast, shawarma and shrimp, daily from 12:30 PM to 3:00 AM." },
      { q: "Is any Broast Sara branch open 24 hours?", a: "Yes. Abyar Al Mashi is open 24 hours, seven days a week, about 30 km south of central Madinah. It serves breakfast from 4:30 AM to 12:30 PM and fresh juices around the clock." },
      { q: "Which Broast Sara branches serve shawarma?", a: "Only three: Hay Al Bahr, Abyar Al Mashi and Yanbu. The other five branches serve broast, nuggets, burgers and seafood without shawarma." },
      { q: "Does Broast Sara deliver to homes, and what is the delivery fee?", a: "Yes. All eight branches deliver directly to addresses within 10 km of the branch when you order by phone or WhatsApp on the branch number. The fee depends on the distance, so ask the branch when you order." },
      { q: "How do I know which branch delivers to my area?", a: "Pick the branch closest to your address from the table above, then call or WhatsApp it. If your address is within 10 km of that branch, it delivers directly. If you are between two branches, ask the closer one first." },
      { q: "Which Broast Sara branches are on HungerStation?", a: "Six: Al Daheetha, Al Hijrah, Imam Bukhari, Shoran, Al Juruf and Yanbu. Hay Al Bahr and Abyar Al Mashi are not on HungerStation. Order from them by phone or WhatsApp, with direct delivery." },
      { q: "Does Broast Sara deliver to hotels around the Haram?", a: "Yes, from the Hay Al Bahr branch: the central area is within its direct-delivery range. Order by phone or WhatsApp on 0533002270, and agree the fee and the hotel drop-off point with the branch." },
      { q: "Which branch is closest to Quba Mosque?", a: "Hay Al Bahr is the closest, about 1.6 km in a straight line. Next are Shoran at about 4.3 km and Al Hijrah at about 4.9 km." },
      { q: "Which branch is closest to Madinah airport?", a: "Al Juruf and Hay Al Bahr, both about 14 km in a straight line from Prince Mohammad bin Abdulaziz International Airport. Note that Al Juruf opens at 4:00 PM and Hay Al Bahr at 12:30 PM." },
      { q: "Do Broast Sara branches have family seating and parking?", a: "Yes. All eight branches have family seating for dining in, and parking is easy." },
      { q: "When do Broast Sara branches open and close?", a: "Abyar Al Mashi is open 24 hours. Most branches open at 12:30 PM, Imam Bukhari at 1:00 PM and Al Juruf at 4:00 PM. Shoran and Yanbu close at 4:00 AM, Al Daheetha and Imam Bukhari at 3:30 AM, and Al Hijrah, Hay Al Bahr and Al Juruf at 3:00 AM. Al Daheetha also closes daily between 3:30 PM and 6:30 PM." },
      { q: "Is there a Broast Sara in Yanbu?", a: "Yes. The Yanbu branch is on Omar bin Al Khattab Street in Al Amarah, open daily from 12:30 PM to 4:00 AM. It serves broast, shawarma and shrimp, is on HungerStation, and delivers directly within 10 km." },
    ],
  },
};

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

  const tt = tableText[lang];
  const fq = hubFaq[lang];
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `https://broastsara.com/${lang}/locations#faq`,
    "mainEntity": fq.items.map((item) => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": { "@type": "Answer", "text": item.a }
    }))
  };
  const th = "px-4 py-3 font-bold text-white text-start align-bottom whitespace-nowrap";
  const td = "px-4 py-3 text-white/90 text-start align-top";

  return (
    <div className="w-full pt-40 pb-32 px-0" dir={isEn ? "ltr" : "rtl"}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-7xl mb-8 text-white font-bold font-instrument px-6 md:px-0">
          {t.title}
        </h1>
        <p className="text-xl text-white leading-relaxed mb-16 max-w-3xl font-helvetica tracking-body px-6 md:px-0 text-start">
          {t.intro}
        </p>

        <section className="liquid-glass p-6 md:p-10 mb-16">
          <h2 className="text-3xl md:text-5xl mb-6 text-white font-bold font-instrument text-start">{tt.title}</h2>
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-base md:text-lg font-helvetica tracking-body">
              <thead>
                <tr className="border-b border-white/30">
                  {tt.cols.map((c) => <th key={c} scope="col" className={th}>{c}</th>)}
                </tr>
              </thead>
              <tbody>
                {branchData.map((branch) => {
                  const b = isEn ? branch.en : branch.ar;
                  const c = compare[branch.slug];
                  const cl = isEn ? c.en : c.ar;
                  return (
                    <tr key={branch.slug} className="border-b border-white/10">
                      <th scope="row" className={`${th} whitespace-normal`}>
                        <Link href={`/${lang}/locations/${branch.slug}`} className="text-white underline underline-offset-4">{b.name}</Link>
                      </th>
                      <td className={td}>{cl.area}</td>
                      <td className={td}>{b.hours}</td>
                      <td className={td}>{cl.haram}</td>
                      <td className={td}>{c.shawarma ? tt.yes : tt.no}</td>
                      <td className={td}>{branch.hsLink ? tt.yes : tt.no}</td>
                      <td className={td}><a href={`tel:+966${branch.phone.substring(1)}`} className="text-white no-underline" dir="ltr">{branch.phone}</a></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-lg text-white/85 leading-relaxed text-start">{tt.note}</p>
        </section>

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

        <section className="liquid-glass p-6 md:p-10 mt-16">
          <h2 className="text-3xl md:text-5xl mb-4 text-white font-bold font-instrument text-start">{fq.title}</h2>
          <div className="flex flex-col divide-y divide-white/10">
            {fq.items.map((item) => (
              <div key={item.q} className="py-5">
                <h3 className="text-xl md:text-2xl text-white font-bold mb-2 text-start">{item.q}</h3>
                <p className="text-lg text-white/85 leading-relaxed text-start">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}