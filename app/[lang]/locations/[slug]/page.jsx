import Link from "next/link";
import { notFound } from "next/navigation";
import { menuCategories, menuItems } from "@/constants/menuData";
import { Price } from "@/lib/riyal";
import { langAlternates } from "@/lib/seo";

const branches = {
    "al-aziziyyah": { ar: "الدعيثة", en: "Al Daheetha", phone: "0596624929", hours: "12:30 PM - 3:30 PM, 6:30 PM - 3:30 AM", hsLink: "https://hungerstation.com/sa-en/restaurant/al-madinah-al-munawwarah/al-aziziah/112370", addressAr: "ساكمة بن أبي سلمة، العزيزية، المدينة المنورة", addressEn: "Sakmah Ibn Abi Salamah, Al Aziziyyah, Madinah 42376", lat: "24.42011028289997", lng: "39.502316276783745" },
    "al-hijrah": { ar: "الهجرة", en: "Al Hijrah", phone: "0553793829", hours: "12:30 PM - 2:30 AM", hsLink: "https://hungerstation.com/sa-en/restaurant/al-madinah-al-munawwarah/al-jabirah/112366", addressAr: "شارع الأمير سلطان بن عبدالعزيز، الهجرة، حي الشيبية", addressEn: "Prince Sultan Ibn Abd Al Aziz Rd, Al Hijrah, Madinah 42392", lat: "24.40236540446257", lng: "39.59109067431693" },
    "imam-bukhari": { ar: "الإمام البخاري", en: "Imam Bukhari", phone: "0533107787", hours: "6:30 PM - 4:00 AM", hsLink: "https://hungerstation.com/sa-en/restaurant/al-madinah-al-munawwarah/al-defaa/112370", addressAr: "الإمام البخاري، الضيافة، المدينة المنورة", addressEn: "Al Imam Al Boukhari, Ad Difa, Madinah 42374", lat: "24.448418961393067", lng: "39.53077844144521" },
    "hil-bahr": { ar: "حي البحر", en: "Hil Bahr", phone: "0533002270", hours: "12:30 PM - 3:00 AM", hsLink: null, addressAr: "الإمام أحمد بن حنبل، الجمعة، المدينة المنورة", addressEn: "Imam Ahmad ibn Hanbal, Al Jumuah, Madinah 42316", lat: "24.4533818705673", lng: "39.61490750686629" },
    "aljwazat": { ar: "الجوازات", en: "Aljwazat", phone: "0540414841", hours: "12:30 PM - 4:00 AM", hsLink: "https://hungerstation.com/sa-en/qc/64212/Broast-Sara/branch/al-madinah-al-munawwarah~ar-rawabi~112364", addressAr: "7759 محمد بن أحمد بن أبي الصقر، الروابي، المدينة المنورة", addressEn: "7759 Muhammad Bin Ahmad Bin Abi Al Saqr, Ar Rawabi, Madinah 42381", lat: "24.421202825959", lng: "39.65478766474067" },
    "al-juruf": { ar: "الجرف", en: "Al Juruf", phone: "0551624234", hours: "7:30 PM - 3:00 AM", hsLink: "https://hungerstation.com/sa-en/qc/64212/Broast-Sara/branch/al-madinah-al-munawwarah~al-zahra~112366", addressAr: "طريق الأمير نايف بن عبدالعزيز، الزهرة، المدينة المنورة", addressEn: "Prince Naif Ibn Abdulaziz Rd, Az Zahrah, Madinah 42334", lat: "24.516381019290247", lng: "39.56820963472839" },
    "yanbu": { ar: "ينبع", en: "Yanbu", phone: "0500978585", hours: "11:00 AM - 4:00 AM", hsLink: "https://hungerstation.com/sa-en/restaurant/yanbu/al-hawra/112657", addressAr: "عمر بن الخطاب، العمارة، ينبع", addressEn: "Omar Bin Al Khattab, Al Amarah, Yanbu 46421", lat: "24.092858657318793", lng: "38.04050743908256" },
    "abiar-al-mashi": { ar: "أبيار الماشي", en: "Abiar Al Mashi", phone: "0530957742", hours: "24 Hours", hsLink: null, addressAr: "DRJA6418، 5804، حي أبيار الماشي، المدينة المنورة", addressEn: "DRJA6418, 5804, Abiar Al Mashi, Madinah 42542", lat: "24.180065091800337", lng: "39.566052029701865" }
};

export function generateStaticParams() {
    const slugs = Object.keys(branches);
    const params = [];
    slugs.forEach(slug => {
        params.push({ lang: 'ar', slug });
        params.push({ lang: 'en', slug });
    });
    return params;
}

export async function generateMetadata({ params }) {
    const resolvedParams = await params;
    const branch = branches[resolvedParams.slug];
    const lang = resolvedParams.lang || "ar";
    const isEn = lang === "en";

    if (!branch) return { title: 'Branch Not Found' };

    const title = isEn ? `Broast Sara ${branch.en} | Location & Hours` : `بروست سارة فرع ${branch.ar} | العنوان وأوقات العمل`;

    const description = isEn
        ? `Find the phone number, exact address, and opening hours for the Broast Sara ${branch.en} branch. Visit us today to enjoy the best fresh, crispy broast chicken in Madinah. Located at ${branch.addressEn}.`
        : `اكتشف رقم الهاتف، العنوان الدقيق، وأوقات العمل لفرع بروست سارة في ${branch.ar}. تفضل بزيارتنا اليوم لتستمتع بأفضل وجبات دجاج البروست الطازج والمقرمش في المدينة المنورة. يقع فرعنا في ${branch.addressAr}.`;

    const canonicalUrl = `https://broastsara.com/${lang}/locations/${resolvedParams.slug}`;

    return {
        title,
        description,
        alternates: langAlternates(lang, `/locations/${resolvedParams.slug}`),
        openGraph: {
            title,
            description,
            url: canonicalUrl,
            images: ['/broast-sara-logo.webp'],
            type: "website",
        }
    };
}

export default async function BranchPage({ params }) {
    const resolvedParams = await params;
    const slug = resolvedParams.slug;
    const lang = resolvedParams.lang || "ar";
    const isEn = lang === "en";

    const branch = branches[slug];
    if (!branch) notFound();

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Restaurant",
        "name": isEn ? `Broast Sara ${branch.en}` : `بروست سارة ${branch.ar}`,
        "telephone": `+966${branch.phone.substring(1)}`,
        "address": {
            "@type": "PostalAddress",
            "streetAddress": isEn ? branch.addressEn : branch.addressAr,
            "addressLocality": "Madinah",
            "addressCountry": "SA"
        },
        "geo": { "@type": "GeoCoordinates", "latitude": branch.lat, "longitude": branch.lng },
        "url": `https://broastsara.com/${lang}/locations/${slug}`,
        ...(branch.hours === "24 Hours" && { "openingHours": "Mo-Su 00:00-23:59" })
    };

    const exclusiveCat = slug === "abiar-al-mashi" ? menuCategories.find((c) => c.exclusive) : null;

    return (
        <div className="w-full pt-40 pb-32 px-0" dir={isEn ? "ltr" : "rtl"}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="max-w-5xl mx-auto liquid-glass overflow-hidden flex flex-col text-start">

                <div className="p-12 md:p-16 flex flex-col">
                    <h1 className="text-4xl md:text-6xl mb-12 text-[#FFD700] font-instrument font-bold text-start">
                        {isEn ? (
                            <>Broast Sara <br className="md:hidden" /> {branch.en}</>
                        ) : (
                            <>بروست سارة <br className="md:hidden" /> {branch.ar}</>
                        )}
                    </h1>

                    <div className="flex flex-col gap-6 text-xl mb-12 text-white/90">
                        <div className="flex items-center gap-4 justify-start">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-6 h-6 flex-shrink-0">
                                <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                            </svg>
                            <span className="font-helvetica tracking-body leading-relaxed text-left">
                                {isEn ? branch.addressEn : branch.addressAr}
                            </span>
                        </div>

                        <div className="flex items-center gap-4 justify-start">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-6 h-6 flex-shrink-0">
                                <path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" clipRule="evenodd" />
                            </svg>
                            <a href={`tel:+966${branch.phone.substring(1)}`} dir="ltr" className="text-left font-helvetica tracking-body text-white/90 hover:text-[#FFD700] no-underline">+966 {branch.phone.substring(1)}</a>
                        </div>

                        <div className="flex items-center gap-4 justify-start">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-6 h-6 flex-shrink-0">
                                <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z" clipRule="evenodd" />
                            </svg>
                            <span dir="ltr" className="text-left font-helvetica tracking-body">
                                {isEn ? `Daily: ${branch.hours}` : `يومياً: ${branch.hours}`}
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row gap-4 justify-start pb-6">
                        <a href={`https://wa.me/966${branch.phone.substring(1)}`} target="_blank" rel="noopener noreferrer" className="btn-primary !bg-[#25D366] hover:!bg-[#1DA851] shadow-[0_10px_30px_rgba(37,211,102,0.4)] border-none px-8 py-4 font-helvetica tracking-body font-normal text-white no-underline text-lg text-center flex-1">
                            {isEn ? 'Order via WhatsApp' : 'طلب عبر الواتساب'}
                        </a>

                        <a href={`tel:+966${branch.phone.substring(1)}`} className="bg-white hover:bg-white/90 text-black px-8 py-4 rounded-full text-lg font-normal flex items-center justify-center gap-2 no-underline font-helvetica tracking-body transition-all flex-1 text-center">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 flex-shrink-0 pointer-events-none" aria-hidden="true"><path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" clipRule="evenodd" /></svg>
                            {isEn ? 'Call Branch' : 'اتصل بالفرع'}
                        </a>

                        {branch.hsLink && (
                            <a href={branch.hsLink} target="_blank" rel="noopener noreferrer" className="bg-[#FFD700] hover:bg-[#FFC000] text-black px-8 py-4 rounded-full text-lg font-normal flex items-center justify-center no-underline font-helvetica tracking-body transition-all flex-1 text-center">
                                {isEn ? 'HungerStation' : 'هنقرستيشن'}
                            </a>
                        )}

                        <Link href={isEn ? "/en/menu" : "/ar/menu"} className="btn-secondary px-8 py-4 font-helvetica tracking-body font-normal text-white no-underline text-lg text-center flex-1">
                            {isEn ? 'View Menu' : 'قائمة الطعام'}
                        </Link>
                    </div>
                </div>

                <div className="w-full h-80 md:h-[450px] border-t border-white/20 relative">
                    <iframe
                        title={isEn ? `Broast Sara ${branch.en} Map` : `خريطة فرع بروست سارة ${branch.ar}`}
                        width="100%"
                        height="100%"
                        frameBorder="0"
                        style={{ border: 0, display: 'block' }}
                        src={`https://maps.google.com/maps?q=${branch.lat},${branch.lng}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                        allowFullScreen
                        loading="lazy"
                    ></iframe>
                </div>

            </div>

            {exclusiveCat && (
                <section className="max-w-5xl mx-auto liquid-glass mt-12 p-12 md:p-16 flex flex-col text-start">
                    <h2 className="text-3xl md:text-5xl mb-4 text-white font-bold font-instrument text-start">
                        {isEn ? "Only at Abiar Al Mashi: Breakfast and Fresh Juices" : "حصرياً في فرع أبيار الماشي: الفطور والعصائر الطازجة"}
                    </h2>
                    <p className="text-white text-lg leading-relaxed mb-10 text-start">
                        {isEn ? exclusiveCat.enIntro : exclusiveCat.arIntro}
                    </p>
                    {exclusiveCat.sections.map((sec) => (
                        <div key={sec.id} className="mb-10">
                            <h3 className="text-2xl md:text-3xl mb-1 text-white font-bold font-instrument text-start">
                                {isEn ? sec.enTitle : sec.arTitle}
                            </h3>
                            <p className="text-[#FFD700] text-lg mb-4 text-start">{isEn ? sec.enNote : sec.arNote}</p>
                            <ul className="flex flex-col divide-y divide-white/10">
                                {menuItems.filter((item) => item.section === sec.id).map((item) => (
                                    <li key={item.id} className="flex items-center justify-between gap-6 py-3 text-lg text-white">
                                        <span>{isEn ? item.en.title : item.ar.title}</span>
                                        {item.sizes ? (
                                            <span className="flex flex-wrap justify-end gap-x-4 gap-y-1">
                                                {item.sizes.map((s) => (
                                                    <span key={s.en} className="whitespace-nowrap"><span className="text-white/70 text-base">{isEn ? s.en : s.ar}</span> <Price value={s.price} label={isEn ? "SAR" : "ريال"} /></span>
                                                ))}
                                            </span>
                                        ) : (
                                            <Price value={item.price} label={isEn ? "SAR" : "ريال"} />
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                    <Link href={isEn ? "/en/menu#abiar-al-mashi" : "/ar/menu#abiar-al-mashi"} className="btn-primary self-start no-underline text-lg">
                        {isEn ? "See photos and details on the menu" : "شاهد الصور والتفاصيل في قائمة الطعام"}
                    </Link>
                </section>
            )}
        </div>
    );
}