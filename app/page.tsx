
"use client"; import {useEffect,useState} from "react";
const imgs={
hero:"https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1400&q=80",
p1:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
p2:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
p3:"https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80",
p4:"https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&q=80",
face:"https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=1000&q=80"};
const t={en:{dir:"ltr",nav:["Shop","Concerns","Reviews","FAQ"],hero:"Skin that feels",hero2:"like light.",sub:"Premium skincare for UAE skin — heat, sun and city life. Shop by concern, see real reviews, checkout in minutes.",shop:"Shop bestsellers",quiz:"Take skin quiz",feat:"Thoughtfully chosen",feat2:"for every concern",why:"Why women",why2:"trust us",rev:"Real reviews,",rev2:"real glow",faq:"Questions,",faq2:"answered",cta:"Your glow ritual",cta2:"starts today",add:"Add to bag"},
ar:{dir:"rtl",nav:["تسوقي","الاهتمامات","الآراء","الأسئلة"],hero:"بشرة تشع",hero2:"كالنور.",sub:"عناية فاخرة لبشرة الإمارات — حرارة وشمس وحياة المدينة. تسوقي حسب الاهتمام واطلبي في دقائق.",shop:"تسوقي الأكثر مبيعاً",quiz:"اختبار البشرة",feat:"مختارة بعناية",feat2:"لكل اهتمام",why:"لماذا تثق",why2:"بنا النساء",rev:"آراء حقيقية،",rev2:"إشراق حقيقي",faq:"أسئلة،",faq2:"وإجابات",cta:"طقوس إشراقك",cta2:"تبدأ اليوم",add:"أضيفي للحقيبة"}};
export default function Page(){const[lang,setLang]=useState<"en"|"ar">("en");const[cart,setCart]=useState(0);const[open,setOpen]=useState(0);const c=t[lang];
useEffect(()=>{const o=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add("in")),{threshold:.15});document.querySelectorAll(".rv").forEach(el=>o.observe(el));return()=>o.disconnect()},[lang]);
const products=[["Vitamin C Serum","Brightening • 30ml","AED 189",imgs.p1],["Barrier Repair Cream","Dry & sensitive","AED 165",imgs.p2],["Gentle Gel Cleanser","Daily cleanse","AED 95",imgs.p3],["SPF 50 Invisible","No white cast","AED 120",imgs.p4]];
return <main dir={c.dir} lang={lang}>
<nav><b>NOORÉ</b><div>{c.nav.map(x=><a key={x} href="#">{x}</a>)}</div><span><button onClick={()=>setLang(lang==="en"?"ar":"en")}>{lang==="en"?"العربية":"English"}</button><button className="bag">Bag ({cart})</button></span></nav>
<section className="hero"><img src={imgs.hero}/><div className="heroText"><small>★ 4.9 — 2,400+ UAE reviews</small><h1>{c.hero}<br/><em>{c.hero2}</em></h1><p>{c.sub}</p><div><a className="btn" href="#shop">{c.shop}</a><a className="btn ghost" href="#faq">{c.quiz}</a></div></div><div className="marquee">NOORÉ — GLOW — NOORÉ — GLOW —</div></section>
<section className="partners rv"><p>As featured in</p><div><span>VOGUE Arabia</span><span>Harper’s BAZAAR</span><span>ELLE</span><span>Grazia</span><span>Cosmopolitan ME</span></div></section>
<section id="shop" className="sec"><h2 className="rv">{c.feat}<br/><em>{c.feat2}</em></h2><div className="grid">{products.map((p,i)=><article className="card rv" key={p[0]} style={{transitionDelay:i*0.1+"s"}}><img src={p[3]}/><h3>{p[0]}</h3><p>{p[1]}</p><div><b>{p[2]}</b><button onClick={()=>setCart(cart+1)}>{c.add}</button></div></article>)}</div></section>
<section className="sec why"><div className="rv"><h2>{c.why}<br/><em>{c.why2}</em></h2><ul><li>✓ Dermatologist reviewed formulas</li><li>✓ Cash on delivery across UAE</li><li>✓ Arabic + English support</li><li>✓ 30-day glow guarantee</li></ul></div><img className="rv" src={imgs.face}/></section>
<section className="sec dark"><h2 className="rv">{c.rev}<br/><em>{c.rev2}</em></h2><div className="grid3">{[["Aisha, Dubai","My pigmentation faded in 4 weeks. The serum feels luxury."],["Mariam, Abu Dhabi","Finally SPF with no white cast. Ordering again."],["Sara, Sharjah","Arabic support, fast delivery, skin is calm."]].map(r=><blockquote className="rv" key={r[0]}>★★★★★<p>“{r[1]}”</p><b>{r[0]}</b></blockquote>)}</div></section>
<section id="faq" className="sec"><h2 className="rv">{c.faq} <em>{c.faq2}</em></h2>{[["Is it suitable for sensitive skin?","Yes, patch test first. Barrier range is fragrance-free."],["Delivery in UAE?","1–2 days Dubai, 2–3 days other emirates. COD available."],["Arabic RTL support?","Full English / Arabic toggle — try it in the nav."]].map((f,i)=><div className="faq rv" key={f[0]}><button onClick={()=>setOpen(open===i?-1:i)}>{f[0]}<span>{open===i?"−":"+"}</span></button>{open===i&&<p>{f[1]}</p>}</div>)}</section>
<section className="cta rv"><h2>{c.cta}<br/><em>{c.cta2}</em></h2><a className="btn light" href="#shop">{c.shop}</a></section>
<footer><h2>NOORÉ</h2><div><p>Premium skincare demo concept. Prices/reviews are placeholders.</p><p>Shop • Concerns • Reviews • FAQ</p><p>© 2026 Nooré Demo</p></div></footer>
</main>}
