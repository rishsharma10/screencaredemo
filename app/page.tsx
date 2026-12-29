
"use client";import{useEffect,useRef,useState}from"react";
const U=(id:string,w=1200)=>`https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;
const img={hero:U("photo-1616683693504-3ea7e9ad6fec",1800),chip:U("photo-1596704017254-9b121068fb31",400),
p:[U("photo-1620916566398-39f1143ab7be",800),U("photo-1608248543803-ba4f8c70ae0b",800),U("photo-1556228720-195a672e8a03",800),U("photo-1598440947619-2c35fc9aa908",800)],
ritual:[U("photo-1570172619644-dfd03ed5d881",900),U("photo-1616394584738-fc6e612e71b9",900),U("photo-1598440947619-2c35fc9aa908",900)],
team:[U("photo-1559839734-2b71ea197ec2",700),U("photo-1594824476967-48c8b964273f",700),U("photo-1622253692010-333f2da6031d",700),U("photo-1582750433449-648ed127bb54",700),U("photo-1638202993928-7267aad84c31",700)],
rev:[U("photo-1494790108377-be9c29b29330",700),U("photo-1507003211169-0a1dd7228f2d",700),U("photo-1438761681033-6461ffad8d80",700),U("photo-1544005313-94ddf0286df2",700)],
cta:U("photo-1512290923902-8a9f81dc236c",1600)};
const products=[["Glow Serum","Step 2 · Vitamin C","AED 189"],["Barrier Cream","Step 3 · Ceramide","AED 165"],["Gentle Cleanser","Step 1 · pH 5.5","AED 95"],["SPF 50 Invisible","Step 4 · No white cast","AED 120"]];
export default function Page(){const[lang,setLang]=useState("en");const[cart,setCart]=useState(0);const[open,setOpen]=useState(0);const revRef=useRef<HTMLDivElement>(null);
useEffect(()=>{const o=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add("in")),{threshold:.12});document.querySelectorAll(".rv,.clip").forEach(el=>o.observe(el));
const on=()=>{document.documentElement.style.setProperty("--sy",String(window.scrollY))};addEventListener("scroll",on,{passive:true});return()=>{o.disconnect();removeEventListener("scroll",on)}},[lang]);
const ar=lang==="ar";
return <main dir={ar?"rtl":"ltr"}>
<section className="hero"><img className="heroImg" src={img.hero} alt=""/>
<nav><span className="burger">☰</span><b className="logo">✦ NOORÉ</b><span className="navR"><button onClick={()=>setLang(ar?"en":"ar")}>{ar?"English":"العربية"}</button><a className="pill" href="#shop">{ar?"تسوقي الآن":"Book Appointment"}</a></span></nav>
<div className="heroCopy rv in"><p>{ar?"علاجات بإشراف طبي ونتائج تبدو طبيعية ومريحة.":"Doctor-led care, honest advice and results that look like you, only more rested."}</p><a className="ghost" href="#shop">{ar?"اكتشفي العلاجات":"Explore treatments"}</a></div>
<div className="chip float"><img src={img.chip} alt=""/><div><b>Glow Serum</b><small>Step 2 · Vitamin C</small></div></div>
<h1 className="mega">{("NOORE").split("").map((c,i)=><span key={i} style={{animationDelay:i*.09+"s"}}>{c}</span>)}</h1>
<div className="heroSteps">{products.map(p=><span key={p[0]}>{p[0]}</span>)}</div>
<p className="heroNote">Four simple steps, chosen by dermatologists for everyday UAE skin.</p></section>

<section className="partners rv"><small>AS FEATURED IN</small><div>{["VOGUE Arabia","Harper's BAZAAR","ELLE","Grazia","Cosmopolitan ME"].map(x=><span key={x}>{x}</span>)}</div></section>

<section id="shop" className="sec cream leafBg"><h2 className="rv">Treatments<br/><em>thoughtfully chosen</em></h2>
<div className="ritual">{img.ritual.map((s,i)=><figure className="clip" key={i} style={{transitionDelay:i*.15+"s"}}><img src={s} alt=""/><figcaption>{["Cleanse gently","Treat with serum","Protect every morning"][i]}</figcaption></figure>)}</div>
<div className="grid">{products.map((p,i)=><article className="card rv" key={p[0]} style={{transitionDelay:i*.1+"s"}}><div className="cardImg"><img src={img.p[i]} alt=""/><span className="badge">0{i+1}</span></div><h3>{p[0]}</h3><p>{p[1]}</p><div className="row"><b>{p[2]}</b><button onClick={()=>setCart(cart+1)}>Add to bag {cart?`(${cart})`:""}</button></div></article>)}</div></section>

<section className="sec cream"><div className="headRow rv"><h2>The hands<br/><em>you are in</em></h2><p>Meet the experts behind your glow. Experience, expertise and a personalised approach for healthy, radiant skin.</p></div>
<div className="team">{img.team.map((s,i)=><figure key={i} className={i===2?"wide":""}><img src={s} alt=""/>{i===2&&<figcaption><b>Dr. Noor Haddad</b><small>Founder & Lead Dermatologist</small></figcaption>}</figure>)}</div>
<div className="why">{[["Dermatologist reviewed","Every formula checked for UAE heat, sun and sensitivity."],["Cash on delivery","Across Dubai, Abu Dhabi, Sharjah and beyond."],["Arabic + English","Full RTL store and support in your language."],["30-day glow guarantee","Love your skin or we make it right."]].map((x,i)=><div className="whyCard rv" key={x[0]} style={{transitionDelay:i*.1+"s"}}><span>✦</span><h3>{x[0]}</h3><p>{x[1]}</p></div>)}</div></section>

<section className="sec dark"><div className="headRow rv"><h2>Real client<br/><em>reviews, real glow</em></h2><p>★★★★★ 4.9 from 2,400+ verified UAE customers.</p></div>
<div className="revTrack" ref={revRef}>{[["Aisha · Dubai","My pigmentation faded in four weeks. The serum feels like luxury."],["Omar · Abu Dhabi","Finally SPF with no white cast. Ordering again for my wife."],["Sara · Sharjah","Arabic support, fast delivery, and my skin is finally calm."],["Mariam · Dubai","The ritual is simple. Four steps and my makeup sits better."]].map((r,i)=><article className="revCard" key={r[0]}><div className="revImg"><img src={img.rev[i]} alt=""/><span className="play">▶</span><b>{r[0]}</b></div><div className="revTxt"><span className="stars">★★★★★ 4.9</span><p>“{r[1]}”</p></div></article>)}</div>
<div className="arrows"><button onClick={()=>revRef.current?.scrollBy({left:-520,behavior:"smooth"})}>←</button><button onClick={()=>revRef.current?.scrollBy({left:520,behavior:"smooth"})}>→</button></div></section>

<section className="sec cream faqSec"><h2 className="rv">Questions,<br/><em>answered</em></h2><div>{[["Is it suitable for sensitive skin?","Yes. Patch test first; the barrier range is fragrance-free and dermatologist reviewed."],["Do you deliver across the UAE?","Yes, 1–3 days with cash on delivery and Arabic + English tracking."],["Can I shop in Arabic?","Yes. Tap العربية above for a full right-to-left store experience."],["What if it does not work for me?","Every order is covered by our 30-day glow guarantee."]].map((f,i)=><div className={"faq"+(open===i?" open":"")} key={f[0]}><button onClick={()=>setOpen(open===i?-1:i)}>{f[0]}<span>{open===i?"−":"+"}</span></button><p>{f[1]}</p></div>)}</div></section>

<section className="cta"><img src={img.cta} alt=""/><div className="rv"><h2>Your glow ritual<br/><em>starts today</em></h2><a className="pill big" href="#shop">Shop bestsellers</a></div></section>
<footer><b className="megaFoot">NOORÉ</b><div><span>Shop</span><span>Concerns</span><span>Reviews</span><span>FAQ</span><span>Instagram</span><span>TikTok</span></div><small>Demo concept · Prices and reviews are placeholders</small></footer>
</main>}
