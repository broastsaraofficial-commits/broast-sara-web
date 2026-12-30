import Link from "next/link";
import { langAlternates, ogMeta } from "@/lib/seo";

const branches = [
  { slug: "imam-bukhari", en: "Imam Bukhari (main branch)", ar: "الإمام البخاري (الفرع الرئيسي)", areaEn: "Ad Difa, Madinah", areaAr: "الدفاع، المدينة المنورة", phone: "0533107787", hoursEn: "1:00 PM to 3:30 AM", hoursAr: "1:00 ظهراً إلى 3:30 فجراً" },
  { slug: "hil-bahr", en: "Hay Al Bahr", ar: "حي البحر", areaEn: "Al Jumuah, Madinah", areaAr: "الجمعة، المدينة المنورة", phone: "0533002270", hoursEn: "12:30 PM to 3:00 AM", hoursAr: "12:30 ظهراً إلى 3:00 فجراً" },
  { slug: "abiar-al-mashi", en: "Abyar Al Mashi", ar: "أبيار الماشي", areaEn: "Abyar Al Mashi, Madinah", areaAr: "أبيار الماشي، المدينة المنورة", phone: "0530957742", hoursEn: "Open 24 hours", hoursAr: "مفتوح 24 ساعة" },
  { slug: "al-daheetha", en: "Al Daheetha", ar: "الدعيثة", areaEn: "Al Aziziyyah, Madinah", areaAr: "العزيزية، المدينة المنورة", phone: "0596624929", hoursEn: "12:30 to 3:30 PM, 6:30 PM to 3:30 AM", hoursAr: "12:30 إلى 3:30 ظهراً، 6:30 مساءً إلى 3:30 فجراً" },
  { slug: "al-hijrah", en: "Al Hijrah", ar: "الهجرة", areaEn: "Al Hijrah, Madinah", areaAr: "الهجرة، المدينة المنورة", phone: "0553793829", hoursEn: "12:30 PM to 3:00 AM", hoursAr: "12:30 ظهراً إلى 3:00 فجراً" },
  { slug: "shoran", en: "Shoran", ar: "شوران", areaEn: "Ar Rawabi, Madinah", areaAr: "الروابي، المدينة المنورة", phone: "0540414841", hoursEn: "12:30 PM to 4:00 AM", hoursAr: "12:30 ظهراً إلى 4:00 فجراً" },
  { slug: "al-juruf", en: "Al Juruf", ar: "الجرف", areaEn: "Az Zahrah, Madinah", areaAr: "الزهراء، المدينة المنورة", phone: "0551624234", hoursEn: "4:00 PM to 3:00 AM", hoursAr: "4:00 عصراً إلى 3:00 فجراً" },
  { slug: "yanbu", en: "Yanbu", ar: "ينبع", areaEn: "Al Amarah, Yanbu", areaAr: "العمارة، ينبع", phone: "0500978585", hoursEn: "12:30 PM to 4:00 AM", hoursAr: "12:30 ظهراً إلى 4:00 فجراً" },
];

const copy = {
  en: {
    title: "Broast Sara Media Kit: Facts, Logo and Branch List",
    description: "Facts, logo and an up-to-date branch list for journalists, travel guides and partners writing about Broast Sara, the Madinah broast chain with 8 branches.",
    h1: "Broast Sara: Facts for Media and Partners",
    intro: "Writing about where to eat in Madinah or Yanbu? Everything on this page is free to use, with a link back to broastsara.com.",
    aboutH: "About Broast Sara, ready to copy",
    about: "Broast Sara (بروست سارة) is a Saudi broast restaurant chain from Madinah, with 7 branches in Madinah and 1 in Yanbu. It serves pressure-fried broast made with fresh Saudi chicken and its own garlic sauce, alongside burgers, nuggets and shrimp. The Hay Al Bahr branch is about 1.5 km from the Prophet's Mosque, and the Abyar Al Mashi branch is open 24 hours.",
    factsH: "Key facts",
    facts: [
      ["Name", "Broast Sara, in Arabic بروست سارة"],
      ["What it is", "Saudi broast restaurant chain"],
      ["Branches", "8: seven in Madinah, one in Yanbu"],
      ["Closest branch to the Prophet's Mosque", "Hay Al Bahr, about 1.5 km in a straight line"],
      ["Open 24 hours", "Abyar Al Mashi, with breakfast from 4:00 AM to 12:00 PM"],
      ["At the Yanbu branch", "Hamour, alongside broast, shrimp and burgers"],
      ["Serving since", "The Shoran branch has been open since 2009"],
      ["Order", "HungerStation at selected branches, WhatsApp and phone at every branch"],
    ],
    branchH: "Branch list",
    th: ["Branch", "Area", "Phone and WhatsApp", "Hours"],
    logoH: "Logo",
    logoP: "Please keep the logo's colours and proportions as they are.",
    logo1: "Logo (WebP)", logo2: "Icon (PNG, 512 px)",
    contactH: "Media and partnership contact",
    contact: "Need photos, the menu or a visit to a branch? Write to us in Arabic or English:",
    more: "More about Broast Sara",
    moreLinks: [["/about", "Our story"], ["/menu", "Menu and prices"], ["/locations", "All branches"]],
  },
  ar: {
    title: "بروست سارة للإعلام والشركاء: حقائق وشعار وفروع",
    description: "حقائق وشعار وقائمة فروع محدّثة للصحفيين وأدلة السفر والشركاء الذين يكتبون عن بروست سارة، سلسلة البروست المدينية بثمانية فروع.",
    h1: "بروست سارة للإعلام والشركاء",
    intro: "تكتب عن مطاعم المدينة المنورة أو ينبع؟ كل ما في هذه الصفحة متاح لك، ويسعدنا أن تضيف رابط broastsara.com.",
    aboutH: "نبذة جاهزة للنسخ",
    about: "بروست سارة سلسلة مطاعم بروست سعودية من المدينة المنورة، لها 7 فروع في المدينة وفرع في ينبع. تقدّم بروست الدجاج السعودي الطازج المطهو بالضغط مع صلصة الثوم الخاصة بها، إلى جانب البرجر والمسحب والجمبري. يبعد فرع حي البحر نحو 1.5 كم عن المسجد النبوي، ويعمل فرع أبيار الماشي على مدار 24 ساعة.",
    factsH: "أهم الحقائق",
    facts: [
      ["الاسم", "بروست سارة، وبالإنجليزية Broast Sara"],
      ["النشاط", "سلسلة مطاعم بروست سعودية"],
      ["الفروع", "8 فروع: سبعة في المدينة المنورة وفرع في ينبع"],
      ["أقرب فرع للمسجد النبوي", "حي البحر، نحو 1.5 كم في خط مستقيم"],
      ["مفتوح 24 ساعة", "أبيار الماشي، والفطور من 4:00 فجراً إلى 12:00 ظهراً"],
      ["في فرع ينبع", "الهامور، إلى جانب البروست والجمبري والبرجر"],
      ["نخدمكم منذ", "فرع شوران يعمل منذ عام 2009"],
      ["الطلب", "هنقرستيشن في فروع مختارة، والواتساب والهاتف في كل الفروع"],
    ],
    branchH: "قائمة الفروع",
    th: ["الفرع", "الحي", "الهاتف والواتساب", "أوقات العمل"],
    logoH: "الشعار",
    logoP: "نرجو استخدام الشعار بألوانه وأبعاده الأصلية.",
    logo1: "الشعار (WebP)", logo2: "الأيقونة (PNG، 512 بكسل)",
    contactH: "للتواصل الإعلامي والشراكات",
    contact: "تحتاج صوراً أو المنيو أو زيارة لأحد الفروع؟ راسلنا بالعربية أو الإنجليزية:",
    more: "المزيد عن بروست سارة",
    moreLinks: [["/about", "قصتنا"], ["/menu", "المنيو والأسعار"], ["/locations", "جميع الفروع"]],
  },
};

const EMAIL = "broastsaraofficial@gmail.com";

export async function generateMetadata({ params }) {
  const { lang = "ar" } = await params;
  const t = copy[lang] || copy.ar;
  return {
    title: t.title,
    description: t.description,
    alternates: langAlternates(lang, "/media"),
    openGraph: ogMeta(lang, "/media", t.title, t.description),
  };
}

export default async function MediaPage({ params }) {
  const { lang = "ar" } = await params;
  const isEn = lang === "en";
  const t = copy[lang] || copy.ar;
  const h2 = "text-3xl md:text-4xl font-bold text-white font-instrument mt-14 mb-6 text-start";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `https://broastsara.com/${lang}/media`,
    "url": `https://broastsara.com/${lang}/media`,
    "name": t.title,
    "description": t.description,
    "inLanguage": lang,
    "about": { "@type": "Organization", "@id": "https://broastsara.com/#organization", "name": "Broast Sara", "alternateName": "بروست سارة", "url": "https://broastsara.com" },
  };

  return (
    <div className="w-full pt-40 pb-32 px-0 md:px-6 font-helvetica tracking-body" dir={isEn ? "ltr" : "rtl"}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="w-full max-w-4xl mx-auto liquid-glass overflow-hidden flex flex-col rounded-[40px]">
        <div className="flex flex-col w-full text-start p-6 md:p-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white font-instrument mb-6">{t.h1}</h1>
          <p className="text-lg md:text-xl text-white leading-relaxed">{t.intro}</p>

          <h2 className={h2}>{t.aboutH}</h2>
          <blockquote className="p-6 bg-white/5 border border-[#FFD700]/30 rounded-2xl text-white text-lg leading-relaxed select-all">{t.about}</blockquote>

          <h2 className={h2}>{t.factsH}</h2>
          <dl className="flex flex-col">
            {t.facts.map(([k, v]) => (
              <div key={k} className="flex flex-col md:flex-row md:gap-6 py-4 border-b border-white/10">
                <dt className="md:w-1/3 text-[#FFD700] text-lg">{k}</dt>
                <dd className="md:w-2/3 text-white text-lg">{v}</dd>
              </div>
            ))}
          </dl>

          <h2 className={h2}>{t.branchH}</h2>
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={t.branchH}>
            <table className="w-full min-w-[640px] text-start text-white text-base">
              <thead>
                <tr>{t.th.map((h) => <th key={h} scope="col" className="text-start text-[#FFD700] font-normal py-3 pe-4 border-b border-white/20">{h}</th>)}</tr>
              </thead>
              <tbody>
                {branches.map((b) => (
                  <tr key={b.slug} className="border-b border-white/10">
                    <td className="py-3 pe-4"><Link href={`/${lang}/locations/${b.slug}`} className="text-white underline underline-offset-4 hover:text-[#FFD700]">{isEn ? b.en : b.ar}</Link></td>
                    <td className="py-3 pe-4">{isEn ? b.areaEn : b.areaAr}</td>
                    <td className="py-3 pe-4 whitespace-nowrap"><a href={`tel:+966${b.phone.slice(1)}`} dir="ltr" className="text-white no-underline hover:text-[#FFD700]">{b.phone}</a></td>
                    <td className="py-3">{isEn ? b.hoursEn : b.hoursAr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className={h2}>{t.logoH}</h2>
          <p className="text-lg text-white mb-6">{t.logoP}</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="/broast-sara-logo.webp" download className="btn-secondary text-center">{t.logo1}</a>
            <a href="/android-chrome-512x512.png" download="broast-sara-icon.png" className="btn-secondary text-center">{t.logo2}</a>
          </div>

          <h2 className={h2}>{t.contactH}</h2>
          <p className="text-lg text-white leading-relaxed">{t.contact}</p>
          <a href={`mailto:${EMAIL}`} dir="ltr" className="text-[#FFD700] text-xl mt-3 break-all text-start self-start">{EMAIL}</a>

          <h2 className={h2}>{t.more}</h2>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {t.moreLinks.map(([p, label]) => <Link key={p} href={`/${lang}${p}`} className="text-[#FFD700] text-lg">{label}</Link>)}
          </div>
        </div>
      </div>
    </div>
  );
}
