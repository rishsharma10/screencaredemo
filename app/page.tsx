"use client";
import { useEffect, useRef, useState } from "react";

const U = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;
const img = {
  hero: U("photo-1616683693504-3ea7e9ad6fec", 1800),
  chip: U("photo-1596704017254-9b121068fb31", 400),
  p: [
    U("photo-1620916566398-39f1143ab7be", 800),
    U("photo-1608248543803-ba4f8c70ae0b", 800),
    U("photo-1556228720-195a672e8a03", 800),
    U("photo-1598440947619-2c35fc9aa908", 800),
  ],
  ritual: [
    U("photo-1570172619644-dfd03ed5d881", 900),
    U("photo-1616394584738-fc6e612e71b9", 900),
    U("photo-1598440947619-2c35fc9aa908", 900),
  ],
  team: [
    U("photo-1559839734-2b71ea197ec2", 700),
    U("photo-1594824476967-48c8b964273f", 700),
    U("photo-1622253692010-333f2da6031d", 700),
    U("photo-1582750433449-648ed127bb54", 700),
    U("photo-1638202993928-7267aad84c31", 700),
  ],
  rev: [
    U("photo-1494790108377-be9c29b29330", 700),
    U("photo-1507003211169-0a1dd7228f2d", 700),
    U("photo-1438761681033-6461ffad8d80", 700),
    U("photo-1544005313-94ddf0286df2", 700),
  ],
  cta: U("photo-1512290923902-8a9f81dc236c", 1600),
};

const t = {
  en: {
    dir: "ltr", langBtn: "العربية", book: "Contact us",
    nav: ["Features", "Pricing", "How it Works", "Integrations", "FAQs"],
    heroCopy: "Doctor-led care, honest advice and results that look like you, only more rested.",
    explore: "Download Now", signup: "Sign Up Free", heroBadge: "Trusted by 2,400+ UAE customers", heroTitle: "Skin that feels like light", partnersLabel: "PARTNERS SECTION", featuresTitle: "Features Section", whyTitle: "Why Us Section", reviewTitle: "Review Section", faqTitle: "FAQ Section", ctaLabel: "CTA Section",
    chipName: "Glow Serum", chipSub: "Step 2 · Vitamin C",
    heroNote: "Four simple steps, chosen by dermatologists for everyday UAE skin.",
    steps: ["Gentle Cleanser", "Glow Serum", "Barrier Cream", "SPF 50 Invisible"],
    featured: "PARTNERS SECTION",
    partners: ["VOGUE Arabia", "Harper's BAZAAR", "ELLE", "Grazia", "Cosmopolitan ME"],
    featLabel: "Features Section", treatA: "Treatments", treatB: "thoughtfully chosen", whyA: "Why Us Section", whyB: "over everyone else",
    ritual: ["Cleanse gently", "Treat with serum", "Protect every morning"],
    products: [
      ["Glow Serum", "Step 2 · Vitamin C", "AED 189", "Bestseller"],
      ["Barrier Cream", "Step 3 · Ceramide", "AED 165", "Dry & sensitive"],
      ["Gentle Cleanser", "Step 1 · pH 5.5", "AED 95", "Daily cleanse"],
      ["SPF 50 Invisible", "Step 4 · No white cast", "AED 120", "UAE sun ready"],
    ],
    add: "Add to bag", added: "Added ✓",
    handsA: "The hands", handsB: "you are in",
    handsCopy: "Meet the experts behind your glow. Experience, expertise and a personalised approach for healthy, radiant skin.",
    team: [
      ["Dr. Layla Aziz", "Skin Specialist"],
      ["Dr. Sara Nasser", "Aesthetic Physician"],
      ["Dr. Mira Haddad", "Founder & Lead Dermatologist"],
      ["Dr. Omar Farouk", "Dermatologist"],
      ["Dr. Hana Khalil", "Laser Specialist"],
    ],
    why: [
      ["Dermatologist reviewed", "Every formula checked for UAE heat, sun and sensitivity."],
      ["Cash on delivery", "Across Dubai, Abu Dhabi, Sharjah and beyond."],
      ["Arabic + English", "Full RTL store and support in your language."],
      ["30-day glow guarantee", "Love your skin or we make it right."],
    ],
    revA: "Review Section", revB: "real reviews, real glow",
    revCopy: "★★★★★ 4.9 from 2,400+ verified UAE customers.",
    reviews: [
      ["Aisha · Dubai", "My pigmentation faded in four weeks. The serum feels like luxury."],
      ["Omar · Abu Dhabi", "Finally SPF with no white cast. Ordering again for my wife."],
      ["Sara · Sharjah", "Arabic support, fast delivery, and my skin is finally calm."],
      ["Mariam · Dubai", "The ritual is simple. Four steps and my makeup sits better."],
    ],
    verified: "Verified buyer",
    faqA: "FAQ Section", faqB: "questions, answered",
    faqs: [
      ["Is it suitable for sensitive skin?", "Yes. Patch test first; the barrier range is fragrance-free and dermatologist reviewed."],
      ["Do you deliver across the UAE?", "Yes, 1–3 days with cash on delivery and Arabic + English tracking."],
      ["Can I shop in Arabic?", "Yes. Tap العربية above for a full right-to-left store experience."],
      ["What if it does not work for me?", "Every order is covered by our 30-day glow guarantee."],
    ],
    ctaA: "Your glow ritual", ctaB: "starts today", ctaBtn: "Get started",
    footTag: "Premium skincare for UAE skin — heat, sun and city life.",
    footCols: [
      ["Essential Links", ["Features", "Pricing", "How it Works", "Integrations", "FAQs"]],
      ["Social Media", ["Instagram", "TikTok", "YouTube"]],
      ["Legal", ["Privacy Policy", "Terms", "Cookies"]],
      ["Contact", ["Talk to Us", "Delivery", "Returns", "Track order"]],
    ] as [string, string[]][],
    news: "Get 10% off your first ritual", emailPh: "Your email", join: "Talk to Us",
    rights: "© 2026 VELORA. Demo concept · Prices and reviews are placeholders",
    social: ["Instagram", "TikTok", "YouTube"],
  },
  ar: {
    dir: "rtl", langBtn: "English", book: "تواصلي معنا",
    nav: ["المميزات", "الأسعار", "كيف يعمل", "التكاملات", "الأسئلة الشائعة"],
    heroCopy: "رعاية بإشراف طبي ونصائح صادقة ونتائج تبدو طبيعية، وكأنك أكثر راحة وإشراقاً.",
    explore: "حمّلي الآن", signup: "سجّلي مجاناً", heroBadge: "موثوق من أكثر من ٢٤٠٠ عميلة في الإمارات", heroTitle: "بشرة تشعر كالنور", partnersLabel: "قسم الشركاء", featuresTitle: "قسم المميزات", whyTitle: "قسم لماذا نحن", reviewTitle: "قسم الآراء", faqTitle: "قسم الأسئلة الشائعة", ctaLabel: "قسم الدعوة",
    chipName: "سيروم الإشراق", chipSub: "الخطوة ٢ · فيتامين C",
    heroNote: "أربع خطوات بسيطة اختارها أطباء الجلد لبشرة الإمارات كل يوم.",
    steps: ["المنظف اللطيف", "سيروم الإشراق", "كريم الحاجز", "واقي الشمس ٥٠"],
    featured: "قسم الشركاء",
    partners: ["فوغ العربية", "هاربرز بازار", "إيل", "غرازيا", "كوزموبوليتان الشرق الأوسط"],
    featLabel: "قسم المميزات", treatA: "علاجات", treatB: "مختارة بعناية", whyA: "قسم لماذا نحن", whyB: "وليس غيرنا",
    ritual: ["نظّفي بلطف", "عالجي بالسيروم", "احمي بشرتك كل صباح"],
    products: [
      ["سيروم الإشراق", "الخطوة ٢ · فيتامين C", "١٨٩ درهم", "الأكثر مبيعاً"],
      ["كريم الحاجز", "الخطوة ٣ · سيراميد", "١٦٥ درهم", "للبشرة الجافة والحساسة"],
      ["المنظف اللطيف", "الخطوة ١ · pH 5.5", "٩٥ درهم", "تنظيف يومي"],
      ["واقي الشمس ٥٠ الشفاف", "الخطوة ٤ · بدون أثر أبيض", "١٢٠ درهم", "جاهز لشمس الإمارات"],
    ],
    add: "أضيفي إلى الحقيبة", added: "تمت الإضافة ✓",
    handsA: "أيدٍ خبيرة", handsB: "تعتني بك",
    handsCopy: "تعرّفي على الخبراء خلف إشراقتك. خبرة وتخصص ونهج شخصي لبشرة صحية ومشرقة.",
    team: [
      ["د. ليلى عزيز", "أخصائية البشرة"],
      ["د. سارة ناصر", "طبيبة التجميل"],
      ["د. نور حداد", "المؤسِّسة وكبيرة أطباء الجلد"],
      ["د. عمر فاروق", "طبيب الجلد"],
      ["د. هانا خليل", "أخصائية الليزر"],
    ],
    why: [
      ["بمراجعة أطباء الجلد", "كل تركيبة مُختبرة لحرارة وشمس وحساسية بشرة الإمارات."],
      ["الدفع عند الاستلام", "في دبي وأبوظبي والشارقة وجميع الإمارات."],
      ["العربية + الإنجليزية", "متجر كامل من اليمين لليسار ودعم بلغتك."],
      ["ضمان الإشراق ٣٠ يوماً", "أحبّي بشرتك أو نصلح الأمر لك."],
    ],
    revA: "قسم الآراء", revB: "آراء حقيقية من عميلاتنا",
    revCopy: "★★★★★ ٤٫٩ من أكثر من ٢٤٠٠ عميلة موثّقة في الإمارات.",
    reviews: [
      ["عائشة · دبي", "خفّت التصبغات خلال أربعة أسابيع. السيروم يبدو فاخراً."],
      ["عمر · أبوظبي", "أخيراً واقي شمس بدون أثر أبيض. سأطلب مجدداً لزوجتي."],
      ["سارة · الشارقة", "دعم بالعربية وتوصيل سريع، وبشرتي أخيراً هادئة."],
      ["مريم · دبي", "الروتين بسيط. أربع خطوات ومكياجي أصبح أجمل."],
    ],
    verified: "مشترية موثّقة",
    faqA: "قسم الأسئلة الشائعة", faqB: "أسئلتك مجاب عنها",
    faqs: [
      ["هل يناسب البشرة الحساسة؟", "نعم. جرّبي أولاً على منطقة صغيرة؛ مجموعة الحاجز خالية من العطور وبمراجعة أطباء الجلد."],
      ["هل توصلون لجميع الإمارات؟", "نعم، خلال ١–٣ أيام مع الدفع عند الاستلام وتتبع بالعربية والإنجليزية."],
      ["هل يمكنني التسوق بالعربية؟", "نعم. اضغطي «العربية» في الأعلى لتجربة متجر كاملة من اليمين لليسار."],
      ["ماذا لو لم يناسبني المنتج؟", "كل طلب مشمول بضمان الإشراق لمدة ٣٠ يوماً."],
    ],
    ctaA: "روتين إشراقك", ctaB: "يبدأ اليوم", ctaBtn: "ابدئي الآن",
    footTag: "عناية فاخرة ببشرة الإمارات — الحرارة والشمس وحياة المدينة.",
    footCols: [
      ["روابط أساسية", ["المميزات", "الأسعار", "كيف يعمل", "التكاملات", "الأسئلة الشائعة"]],
      ["وسائل التواصل", ["إنستغرام", "تيك توك", "يوتيوب"]],
      ["القانوني", ["سياسة الخصوصية", "الشروط", "ملفات الارتباط"]],
      ["تواصل", ["تحدثي معنا", "التوصيل", "الإرجاع", "تتبع الطلب"]],
    ] as [string, string[]][],
    news: "احصلي على خصم ١٠٪ على أول روتين", emailPh: "بريدك الإلكتروني", join: "تحدثي معنا",
    rights: "© ٢٠٢٦ VELORA. مفهوم تجريبي · الأسعار والآراء توضيحية",
    social: ["إنستغرام", "تيك توك", "يوتيوب"],
  },
};

export default function Page() {
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [cart, setCart] = useState(0);
  const [added, setAdded] = useState(-1);
  const [open, setOpen] = useState(0);
  const revRef = useRef<HTMLDivElement>(null);
  const L = t[lang];
  const ar = lang === "ar";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = L.dir;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".rv,.clip,.imgAnim"));
    const reveal = (el: Element) => { el.classList.remove("pre"); el.classList.add("in"); };
    // Visible by default: only hide elements still below the fold, so a JS/observer
    // failure can never leave sections blank.
    els.forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
        el.classList.remove("in"); el.classList.add("pre");
      } else reveal(el);
    });
    let o: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      o = new IntersectionObserver(
        (e) => e.forEach((x) => x.isIntersecting && reveal(x.target)),
        { threshold: 0, rootMargin: "0px 0px -5% 0px" }
      );
      els.forEach((el) => el.classList.contains("pre") && o!.observe(el));
    } else els.forEach(reveal);
    // Scroll fallback in case observer misses (iOS Safari / fast scroll)
    const check = () => els.forEach((el) => {
      if (el.classList.contains("pre") && el.getBoundingClientRect().top < window.innerHeight * 0.95) reveal(el);
    });
    addEventListener("scroll", check, { passive: true });
    check();
    const on = () =>
      document.documentElement.style.setProperty("--sy", String(window.scrollY));
    addEventListener("scroll", on, { passive: true });
    return () => { o?.disconnect(); removeEventListener("scroll", on); removeEventListener("scroll", check); };
  }, [lang, L.dir]);

  const scrollRev = (d: number) =>
    revRef.current?.scrollBy({ left: d * (ar ? -1 : 1), behavior: "smooth" });

  return (
    <main dir={L.dir} className={ar ? "ar" : ""}>
      <section id="hero" data-section="hero" className="hero">
        <img className="heroImg" src={img.hero} alt="" />
        <nav data-section="nav">
          <span className="burger">☰</span>
          <span className="navLinks">{L.nav.map((n) => <a key={n} href="#shop">{n}</a>)}</span>
          <b className="logo">✦ VELORA</b>
          <span className="navR">
            <button onClick={() => setLang(ar ? "en" : "ar")}>{L.langBtn}</button>
            <a className="pill" href="#shop">{L.book}</a>
          </span>
        </nav>
        <div className="heroCopy rv in">
          <small className="heroBadge">{L.heroBadge}</small>
          <h2 className="heroTitle">{L.heroTitle}</h2>
          <p>{L.heroCopy}</p>
          <span className="heroBtns"><a className="pill" href="#shop">{L.explore}</a><a className="ghost" href="#shop">{L.signup}</a></span>
        </div>
        <div className="chip float">
          <img src={img.chip} alt="" />
          <div><b>{L.chipName}</b><small>{L.chipSub}</small></div>
        </div>
        <h1 className="mega" dir="ltr">
          {"VELORA".split("").map((c, i) => (
            <span key={i} style={{ animationDelay: i * 0.09 + "s" }}>{c}</span>
          ))}
        </h1>
        <div className="heroSteps">{L.steps.map((s) => <span key={s}>{s}</span>)}</div>
        <p className="heroNote">{L.heroNote}</p>
      </section>

      <div className="marquee" aria-hidden><div>{Array(2).fill(L.steps.join(" ✦ ") + " ✦ ").join("")}</div></div>

      <section id="partners" data-section="partners" className="partners rv">
        <small>{L.featured}</small>
        <div>{L.partners.map((x) => <span key={x}>{x}</span>)}</div>
      </section>

      <section id="shop" data-section="features" className="sec cream leafBg">
        <p className="secLabel">{L.featLabel}</p>
        <h2 className="treatTitle">{L.featuresTitle}<br /><em>{L.treatA} {L.treatB}</em></h2>
        <div className="ritual">
          {img.ritual.map((s, i) => (
            <figure className="clip imgAnim" key={i} style={{ transitionDelay: i * 0.15 + "s" }}>
              <img src={s} alt="" /><figcaption>{L.ritual[i]}</figcaption>
            </figure>
          ))}
        </div>
        <div className="grid">
          {L.products.map((p, i) => (
            <article className="card rv imgAnim" key={p[0]} style={{ transitionDelay: i * 0.1 + "s" }}>
              <div className="cardImg">
                <img src={img.p[i]} alt={p[0]} />
                <span className="badge">{p[3]}</span>
                <button
                  className="quickAdd"
                  onClick={() => { setCart(cart + 1); setAdded(i); setTimeout(() => setAdded(-1), 1400); }}
                >{added === i ? L.added : "+ " + L.add}</button>
              </div>
              <div className="cardMeta">
                <div><small className="featTag">{L.featLabel} {i + 1}</small><h3>{p[0]}</h3><p>{p[1]}</p></div>
                <b className="price">{p[2]}</b>
              </div>
            </article>
          ))}
        </div>
        {cart > 0 && <p className="cartNote">🛍 {cart} · {L.add}</p>}
      </section>

      <section id="doctors" data-section="doctors" className="sec cream">
        <div className="headRow rv">
          <h2>{L.handsA}<br /><em>{L.handsB}</em></h2>
          <p>{L.handsCopy}</p>
        </div>
        <div className="team">
          {img.team.map((s, i) => (
            <figure key={i} className={"clip imgAnim "+(i===2?"wide":"")} style={{transitionDelay:i*0.12+"s"}}>
              <img src={s} alt={L.team[i][0]} />
              <figcaption><b>{L.team[i][0]}</b><small>{L.team[i][1]}</small></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="why-us" data-section="why-us" className="sec cream whySec">
        <h2 className="rv">{L.whyA}<br /><em>{L.whyB}</em></h2>
        <div className="why">
          {L.why.map((x, i) => (
            <div className="whyCard rv" key={x[0]} style={{ transitionDelay: i * 0.1 + "s" }}>
              <span>✦</span><h3>{x[0]}</h3><p>{x[1]}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="reviews" data-section="reviews" className="sec dark">
        <div className="headRow rv">
          <h2>{L.revA}<br /><em>{L.revB}</em></h2>
          <p>{L.revCopy}</p>
        </div>
        <div className="revTrack" ref={revRef}>
          {L.reviews.map((r, i) => (
            <article className="revCard rv imgAnim" key={r[0]} style={{transitionDelay:i*0.12+"s"}}>
              <div className="revImg">
                <img src={img.rev[i]} alt={r[0]} />
                <span className="play">▶</span>
                <b>{r[0]}</b>
              </div>
              <div className="revTxt">
                <span className="stars">★★★★★</span>
                <p>“{r[1]}”</p>
                <small>✓ {L.verified}</small>
              </div>
            </article>
          ))}
        </div>
        <div className="arrows">
          <button aria-label="prev" onClick={() => scrollRev(-560)}>{ar ? "→" : "←"}</button>
          <button aria-label="next" onClick={() => scrollRev(560)}>{ar ? "←" : "→"}</button>
        </div>
      </section>

      <section id="faq" data-section="faq" className="sec cream faqSec">
        <h2 className="rv">{L.faqA}<br /><em>{L.faqB}</em></h2>
        <div>
          {L.faqs.map((f, i) => (
            <div className={"faq" + (open === i ? " open" : "")} key={f[0]}>
              <button onClick={() => setOpen(open === i ? -1 : i)}>
                {f[0]}<span>{open === i ? "−" : "+"}</span>
              </button>
              <p>{f[1]}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="cta" data-section="cta" className="cta clip imgAnim">
        <img src={img.cta} alt="" />
        <div className="rv">
          <p className="secLabel ctaLabel">{L.ctaLabel}</p>
          <h2>{L.ctaA}<br /><em>{L.ctaB}</em></h2>
          <a className="pill big" href="#shop">{L.ctaBtn}</a>
        </div>
      </section>

      <footer data-section="footer">
        <div className="footTop">
          <div className="footBrand">
            <b className="footLogo">✦ VELORA</b>
            <p>{L.footTag}</p>
            <p className="news">{L.news}</p>
            <form className="newsForm" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder={L.emailPh} aria-label={L.emailPh} />
              <button type="submit">{L.join}</button>
            </form>
          </div>
          <div className="footCols">
            {L.footCols.map(([h, links]) => (
              <div key={h}><h4>{h}</h4>{links.map((x) => <a key={x} href="#shop">{x}</a>)}</div>
            ))}
          </div>
        </div>
        <b className="megaFoot" dir="ltr">VELORA</b>
        <div className="footBar">
          <small>{L.rights}</small>
          <span>{L.social.map((s) => <a key={s} href="#shop">{s}</a>)}</span>
        </div>
      </footer>
    </main>
  );
}
