import { useState, useEffect, useRef } from "react";

/* ─── Fonts ─── */
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap');`;

/* ─── Breakpoint hook ─── */
const useBP = () => {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const h = () => setW(window.innerWidth);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return { mob: w < 640, tab: w >= 640 && w < 1024, desk: w >= 1024, w };
};

/* ─── Scroll fade ─── */
const useInView = (t = 0.1) => {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true); }, { threshold: t });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, v];
};

const Fade = ({ children, d = 0, s = {} }) => {
  const [ref, v] = useInView();
  return (
    <div ref={ref} style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(26px)", transition: `opacity .85s ease ${d}s, transform .85s ease ${d}s`, ...s }}>
      {children}
    </div>
  );
};

/* ─── Shared ─── */
const Eyebrow = ({ t, dark }) => (
  <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".72rem", letterSpacing: ".14em", textTransform: "uppercase", color: dark ? "#c8a070" : "#a07855", marginBottom: "18px", display: "flex", alignItems: "center", gap: "10px" }}>
    <span style={{ width: "26px", height: "1px", background: dark ? "#c8a070" : "#a07855", flexShrink: 0 }} />{t}
  </p>
);

const H2 = ({ children, light, sz }) => (
  <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: sz || "clamp(2rem,3.5vw,3.4rem)", lineHeight: 1.1, color: light ? "#f0e8dc" : "#2e2820", fontWeight: 400, marginBottom: "24px" }}>
    {children}
  </h2>
);

const Body = ({ children, light, s = {} }) => (
  <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "1rem", lineHeight: 1.85, color: light ? "#b0a090" : "#5c5048", fontWeight: 300, ...s }}>
    {children}
  </p>
);

/* ══════════════════════════════════════════
   NAV
══════════════════════════════════════════ */
const Nav = () => {
  const [sc, setSc] = useState(false);
  const [open, setOpen] = useState(false);
  const { mob, tab } = useBP();
  const compact = mob || tab;
  useEffect(() => {
    const h = () => setSc(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const links = [
    ["Om Olivia", "#om"], ["Metoden", "#metod"], ["Behandling", "#behandling"],
    ["HUT", "#hut"], ["Schema", "#schema"], ["Teamet", "#team"], ["Kontakt", "#kontakt"],
  ];
  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        padding: compact ? "13px 20px" : sc ? "13px 48px" : "20px 48px",
        background: sc || open ? "rgba(252,249,244,.97)" : "transparent",
        backdropFilter: sc || open ? "blur(14px)" : "none",
        borderBottom: sc || open ? "1px solid rgba(180,160,130,.14)" : "none",
        transition: "all .45s ease",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <a href="#" style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.3rem", letterSpacing: ".04em", color: "#3d3530", fontStyle: "italic", textDecoration: "none" }}>Olivia</a>
        {!compact && (
          <div style={{ display: "flex", gap: "28px", alignItems: "center" }}>
            {links.map(([l, h]) => (
              <a key={h} href={h} style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".8rem", letterSpacing: ".06em", color: "#5c5048", textDecoration: "none", textTransform: "uppercase", transition: "color .3s" }}
                onMouseEnter={e => e.target.style.color = "#a07855"} onMouseLeave={e => e.target.style.color = "#5c5048"}>{l}</a>
            ))}
            <a href="#kontakt" style={{ background: "#3d3530", color: "#f5ede2", fontFamily: "'DM Sans',sans-serif", fontSize: ".76rem", letterSpacing: ".1em", textTransform: "uppercase", padding: "10px 20px", textDecoration: "none", borderRadius: "2px", transition: "background .3s" }}
              onMouseEnter={e => e.target.style.background = "#a07855"} onMouseLeave={e => e.target.style.background = "#3d3530"}>Kontakta oss</a>
          </div>
        )}
        {compact && (
          <button onClick={() => setOpen(o => !o)} style={{ background: "none", border: "none", cursor: "pointer", padding: "6px", display: "flex", flexDirection: "column", gap: "5px" }}>
            {[0,1,2].map(i => (
              <span key={i} style={{ display: "block", width: "24px", height: "1.5px", background: "#3d3530", transition: "all .3s",
                transform: open ? i===0?"rotate(45deg) translate(4px,4.5px)":i===2?"rotate(-45deg) translate(4px,-4.5px)":"scaleX(0)" : "none" }} />
            ))}
          </button>
        )}
      </nav>
      {compact && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(245,237,226,.99)", zIndex: 150, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "28px", opacity: open?1:0, pointerEvents: open?"all":"none", transition: "opacity .35s ease" }}>
          {links.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.9rem", color: "#3d3530", textDecoration: "none", fontStyle: "italic" }}>{l}</a>
          ))}
          <a href="#kontakt" onClick={() => setOpen(false)} style={{ marginTop: "8px", background: "#3d3530", color: "#f5ede2", fontFamily: "'DM Sans',sans-serif", fontSize: ".78rem", letterSpacing: ".1em", textTransform: "uppercase", padding: "13px 30px", textDecoration: "none", borderRadius: "2px" }}>Kontakta oss</a>
        </div>
      )}
    </>
  );
};

/* ══════════════════════════════════════════
   HERO
══════════════════════════════════════════ */
const Hero = () => {
  const [on, setOn] = useState(false);
  const { mob, tab } = useBP();
  useEffect(() => { setTimeout(() => setOn(true), 80); }, []);
  const compact = mob || tab;
  return (
    <section style={{ minHeight: "100svh", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", background: "linear-gradient(135deg,#f5ede2 0%,#ede3d4 40%,#e2d5c3 70%,#d6c9b4 100%)", paddingTop: compact ? "72px" : 0 }}>
      <div style={{ position: "absolute", top: "-10%", right: "-5%", width: "550px", height: "550px", borderRadius: "50%", background: "radial-gradient(circle,rgba(196,168,130,.18) 0%,transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "5%", left: "-8%", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle,rgba(167,186,163,.14) 0%,transparent 70%)", pointerEvents: "none" }} />

      {!mob && (
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: tab?"42%":"46%", opacity: on?1:0, transition: "opacity 1.4s ease .3s", overflow: "hidden" }}>
          <svg viewBox="0 0 500 700" style={{ width: "100%", height: "100%" }} preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#d4c5a9"/><stop offset="60%" stopColor="#b8a88a"/><stop offset="100%" stopColor="#9a8870"/></linearGradient>
              <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7a8f6e"/><stop offset="100%" stopColor="#5c6e52"/></linearGradient>
              <filter id="bl"><feGaussianBlur stdDeviation="3"/></filter>
            </defs>
            <rect width="500" height="700" fill="url(#sk)"/>
            <ellipse cx="250" cy="420" rx="400" ry="120" fill="#8a9e82" opacity=".5" filter="url(#bl)"/>
            <ellipse cx="100" cy="450" rx="200" ry="90" fill="#7a906e" opacity=".6" filter="url(#bl)"/>
            <ellipse cx="250" cy="620" rx="350" ry="150" fill="url(#gr)"/>
            <ellipse cx="250" cy="540" rx="280" ry="40" fill="#8aa4b8" opacity=".35"/>
            <rect x="55" y="318" width="8" height="122" fill="#4a5e42"/>
            <ellipse cx="59" cy="298" rx="35" ry="55" fill="#5a7250"/>
            <ellipse cx="59" cy="278" rx="22" ry="35" fill="#6a8460"/>
            <rect x="378" y="338" width="7" height="102" fill="#4a5e42"/>
            <ellipse cx="382" cy="318" rx="28" ry="45" fill="#5a7250"/>
            {/* Detailed horse */}
            <g transform="translate(185,445)" fill="#3d3530" opacity=".88">
              <ellipse cx="65" cy="42" rx="60" ry="30"/>
              <ellipse cx="108" cy="26" rx="22" ry="16" transform="rotate(-8 108 26)"/>
              <ellipse cx="125" cy="12" rx="15" ry="11" transform="rotate(-12 125 12)"/>
              <circle cx="132" cy="9" r="3" fill="#1a1210"/>
              <rect x="28" y="64" width="9" height="44" rx="4"/><rect x="50" y="64" width="9" height="42" rx="4"/>
              <rect x="80" y="64" width="9" height="44" rx="4"/><rect x="100" y="62" width="9" height="42" rx="4"/>
              <path d="M8 42 Q-4 30 2 18 Q6 28 14 40" fill="#3d3530"/>
            </g>
            <rect width="500" height="700" fill="rgba(255,240,210,.05)"/>
          </svg>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right,#f0e8dc 0%,transparent 32%)" }}/>
        </div>
      )}

      <div style={{ position: "relative", zIndex: 2, padding: mob?"44px 24px 60px":tab?"60px 40px":"0 0 0 8%", maxWidth: mob?"100%":tab?"62%":"56%", width: "100%" }}>
        <div style={{ opacity: on?1:0, transform: on?"none":"translateY(14px)", transition: "all .9s ease .2s" }}>
          <Eyebrow t="Strukturerad öppenvård sedan 1996"/>
        </div>
        <div style={{ opacity: on?1:0, transform: on?"none":"translateY(20px)", transition: "all .9s ease .4s" }}>
          <h1 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: mob?"3rem":tab?"3.8rem":"clamp(3.4rem,5vw,5.2rem)", lineHeight: 1.07, color: "#2e2820", fontWeight: 400, letterSpacing: "-.01em", marginBottom: "22px" }}>
            En plats att<br/><em style={{ fontStyle: "italic", color: "#6b5a46" }}>hitta sig</em><br/>själv igen
          </h1>
        </div>
        <div style={{ opacity: on?1:0, transform: on?"none":"translateY(14px)", transition: "all .9s ease .6s" }}>
          <Body s={{ maxWidth: "440px", marginBottom: "36px" }}>
            Strukturerad öppenvård i Västerås för kvinnor från 18 år. Behandlingen pågår vardagar 8:30–15:00 — struktur och frihet i ett och samma program.
          </Body>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <a href="#metod" style={{ background: "#3d3530", color: "#f5ede2", fontFamily: "'DM Sans',sans-serif", fontSize: ".78rem", letterSpacing: ".1em", textTransform: "uppercase", padding: mob?"13px 22px":"15px 30px", textDecoration: "none", borderRadius: "2px", transition: "background .35s" }}
              onMouseEnter={e=>e.target.style.background="#a07855"} onMouseLeave={e=>e.target.style.background="#3d3530"}>Läs om behandlingen</a>
            <a href="#kontakt" style={{ border: "1px solid rgba(61,53,48,.35)", color: "#3d3530", fontFamily: "'DM Sans',sans-serif", fontSize: ".78rem", letterSpacing: ".1em", textTransform: "uppercase", padding: mob?"13px 22px":"15px 30px", textDecoration: "none", borderRadius: "2px", transition: "all .35s" }}
              onMouseEnter={e=>{e.target.style.borderColor="#a07855";e.target.style.color="#a07855"}} onMouseLeave={e=>{e.target.style.borderColor="rgba(61,53,48,.35)";e.target.style.color="#3d3530"}}>Kontakta oss</a>
          </div>
        </div>
      </div>

      {/* Scroll line */}
      <div style={{ position: "absolute", bottom: "32px", left: "50%", transform: "translateX(-50%)", opacity: on?.45:0, transition: "opacity 1s ease 1.2s" }}>
        <div style={{ width: "1px", height: "50px", background: "linear-gradient(to bottom,transparent,#3d3530)", animation: "spulse 2s ease-in-out infinite" }}/>
      </div>
      <style>{`@keyframes spulse{0%,100%{opacity:.3;transform:scaleY(.7)}50%{opacity:1;transform:scaleY(1)}}`}</style>
    </section>
  );
};

/* ══════════════════════════════════════════
   OM OLIVIA
══════════════════════════════════════════ */
const OmSection = () => {
  const { mob, tab } = useBP();
  const compact = mob || tab;
  const px = mob?"24px":tab?"40px":"60px";
  const stats = [
    { n: "1996", l: "Grundat" },
    { n: "2004", l: "Som Olivia" },
    { n: "16", l: "Platser" },
    { n: "~1 år", l: "Behandlingstid" },
  ];
  return (
    <section id="om" style={{ background: "#f8f3ec", padding: compact?"80px 0":"130px 0" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: `0 ${px}` }}>
        <div style={{ display: "grid", gridTemplateColumns: compact?"1fr":"1fr 1fr", gap: compact?"44px":"80px", alignItems: "start" }}>
          <div>
            <Fade>
              <Eyebrow t="Om Olivia"/>
              <H2>Vi har funnits<br/><em>här sedan 1996</em></H2>
            </Fade>
            <Fade d={.12}>
              <Body s={{ marginBottom: "18px" }}>
                Olivia är en strukturerad öppenvårdsbehandling för kvinnor. Våra lokaler ligger på Östermälarstrand i Västerås med bra bussförbindelser. Verksamheten bedrivs vardagar 8:30–15:00 med obligatorisk närvaro.
              </Body>
              <Body s={{ marginBottom: "18px" }}>
                Vi har ett HVB-tillstånd från IVO och tar emot upp till 16 kvinnor från 18 år och uppåt. Verksamheten är schemalagd och påminner om ett behandlingshem — med den skillnaden att du sover hemma.
              </Body>
              <Body s={{ marginBottom: "18px" }}>
                Arbetet bedrivs utifrån ett eklektiskt synsätt med grund i kognitiva och psykodynamiska metoder. Behandlingen är traumainformerad och varje del av konceptet bygger på evidensbaserad praktik.
              </Body>
              <Body s={{ marginBottom: "18px" }}>
                Behandlingstiden brukar vara runt ett år. Vistelsen är frivillig och utgår från att du själv vill göra din behandling här.
              </Body>
              <Body>
                Drogfrihet råder på Olivia och vi kontrollerar detta via urin-, utandnings- och salivprover.
              </Body>
            </Fade>
          </div>
          <div>
            <Fade d={.1}>
              <div style={{ width: "100%", height: mob?"240px":"380px", borderRadius: "4px", overflow: "hidden", marginBottom: "24px", background: "linear-gradient(160deg,#b8a88a 0%,#9a8870 40%,#7a8f6e 100%)" }}>
                <svg viewBox="0 0 400 380" style={{ width: "100%", height: "100%" }} preserveAspectRatio="xMidYMid slice">
                  <defs><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#e8ddd0"/><stop offset="100%" stopColor="#c4b49a"/></linearGradient></defs>
                  <rect width="400" height="380" fill="url(#rg)"/>
                  <rect x="270" y="35" width="110" height="145" fill="rgba(255,240,200,.5)"/>
                  <rect x="0" y="285" width="400" height="95" fill="#b09a82"/>
                  <rect x="55" y="200" width="110" height="85" rx="2" fill="#8a7060"/>
                  <rect x="55" y="163" width="110" height="47" rx="2" fill="#9a8070"/>
                  <rect x="55" y="280" width="14" height="28" fill="#7a6050"/>
                  <rect x="150" y="280" width="14" height="28" fill="#7a6050"/>
                  <rect x="305" y="240" width="22" height="45" fill="#8a7060"/>
                  <ellipse cx="316" cy="215" rx="34" ry="44" fill="#6a8060"/>
                  <ellipse cx="300" cy="225" rx="19" ry="30" fill="#7a9070"/>
                  <rect width="400" height="380" fill="rgba(200,175,145,.08)"/>
                  {/* Daylight rays */}
                  <rect x="270" y="35" width="3" height="320" fill="rgba(255,240,180,.07)" transform="rotate(12 270 35)"/>
                </svg>
              </div>
            </Fade>
            <Fade d={.18}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "8px" }}>
                {stats.map((s,i) => (
                  <div key={i} style={{ padding: mob?"14px 10px":"20px 14px", background: "rgba(255,255,255,.65)", border: "1px solid rgba(180,155,120,.2)", borderRadius: "4px", textAlign: "center" }}>
                    <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: mob?"1.3rem":"1.8rem", color: "#3d3530", fontWeight: 400, marginBottom: "3px" }}>{s.n}</div>
                    <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".62rem", color: "#7a6a5a", letterSpacing: ".05em", textTransform: "uppercase" }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </Fade>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════
   OLIVIAMETODEN
══════════════════════════════════════════ */
const MetodSection = () => {
  const { mob, tab } = useBP();
  const compact = mob || tab;
  const px = mob?"24px":tab?"40px":"60px";
  const items = [
    { n:"01", t:"Eklektisk grund", d:"Kognitiva och psykodynamiska metoder kombineras för att möta varje kvinnas unika behov och historia." },
    { n:"02", t:"Traumainformerad", d:"Vi förstår strukturen i samband med trauma och anpassar behandlingen med traumamedveten omsorg i centrum." },
    { n:"03", t:"Evidensbaserad", d:"Varje del i konceptet bygger på evidensbaserad praktik — det sammanlagda innehållet ger resultatet." },
    { n:"04", t:"Helhetsyn", d:"Vi ser hela människan och arbetar på flera plan parallellt: kropp, känsla, relation och vardagsliv." },
    { n:"05", t:"Frivillighet", d:"Vistelsen är frivillig och utgår från din vilja att förändra. Du kan avsluta din plats när du vill." },
    { n:"06", t:"Lång erfarenhet", d:"Vi har arbetat med denna målgrupp sedan 1996 och kontinuerligt utvecklat vår metod utifrån erfarenhet och forskning." },
  ];
  return (
    <section id="metod" style={{ background: "#2e2820", padding: compact?"80px 0":"130px 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "15%", right: "-4%", width: "420px", height: "420px", borderRadius: "50%", background: "radial-gradient(circle,rgba(160,120,85,.1) 0%,transparent 70%)", pointerEvents: "none" }}/>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: `0 ${px}` }}>
        <Fade>
          <Eyebrow t="Oliviametoden" dark/>
          <H2 light>Behandling som<br/><em>utgår från hela dig</em></H2>
          <Body light s={{ maxWidth: "500px", marginBottom: "56px" }}>
            Vår metod möter varje kvinna där hon är. Eklektisk i sin form, traumamedveten i sitt hjärta — alltid med respekt för din historia och dina resurser.
          </Body>
        </Fade>
        <div style={{ display: "grid", gridTemplateColumns: mob?"1fr":tab?"1fr 1fr":"repeat(3,1fr)", gap: "2px" }}>
          {items.map((it,i) => (
            <Fade key={i} d={.06*i}>
              <div style={{ padding: compact?"28px 22px":"40px 32px", background: "rgba(255,255,255,.04)", borderTop: "1px solid rgba(255,255,255,.08)", transition: "background .4s", cursor:"default" }}
                onMouseEnter={e=>e.currentTarget.style.background="rgba(160,120,85,.12)"}
                onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,.04)"}>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".66rem", letterSpacing: ".12em", textTransform: "uppercase", color: "#a07855", marginBottom: "12px" }}>{it.n}</div>
                <h3 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.25rem", color: "#f0e8dc", fontWeight: 400, marginBottom: "10px" }}>{it.t}</h3>
                <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".88rem", lineHeight: 1.75, color: "#887870", fontWeight: 300 }}>{it.d}</p>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════
   BEHANDLINGSINNEHÅLL
══════════════════════════════════════════ */
const BehandlingSection = () => {
  const { mob, tab } = useBP();
  const compact = mob || tab;
  const px = mob?"24px":tab?"40px":"60px";
  const content = [
    { icon: "💆", t: "Massage", d: "Professionell massage som en del av behandlingen — kroppen bär minnen och behöver omsorg." },
    { icon: "🧘", t: "Yoga", d: "Rörelse och andning för att återskapa kontakt med kroppen och stilla nervssystemet." },
    { icon: "🥋", t: "Träning / Rörelse", d: "Fysisk aktivitet på Friskis & Svettis samt stavgång 2,5 km — kroppen stärks parallellt med sinnet." },
    { icon: "🎯", t: "NADA-akupunktur & Su Jok", d: "Öronakupunktur enligt NADA-protokollet och Su Jok som stöd för avslappning, stressreglering och minskat sug." },
    { icon: "🗣", t: "Temagrupper", d: "Strukturerade grupper kring relationer, känslor, gränser, återfall och livet i förändring." },
    { icon: "🛋", t: "Enskilda samtal", d: "Individuella samtal anpassade till din historia, dina behov och dina mål." },
    { icon: "🌿", t: "Terapigrupp", d: "Djupare gruppterapi för bearbetning av underliggande teman med legitimerad psykoterapeut." },
    { icon: "🍽", t: "Matlagning i grupp", d: "Köksgrupper om tre och tre — mat är en del av att må bra och bygga vardag igen." },
    { icon: "🔥", t: "Bastu & kallbad", d: "Bastu och kallbad under vintersäsongen som en del av återhämtning, närvaro och gemenskap." },
    { icon: "👨‍👩‍👧", t: "Föräldragrupper", d: "Föräldragrupper erbjuds vid behov som stöd i relationer, vardag och föräldraskap." },
  ];
  return (
    <section id="behandling" style={{ background: "#f0ebe3", padding: compact?"80px 0":"130px 0" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: `0 ${px}` }}>
        <Fade>
          <Eyebrow t="Behandlingsinnehåll"/>
          <H2>Strukturerat innehåll —<br/><em>med mening i varje moment</em></H2>
          <Body s={{ maxWidth: "560px", marginBottom: "56px" }}>
            Alla är inskrivna på heltid och alla delar i schemat är lika viktiga. Innehållet är noggrant utvalt utifrån beprövad erfarenhet och empirisk grund för att ge goda förutsättningar för ett verkligt förändringsarbete.
          </Body>
        </Fade>
        <div style={{ display: "grid", gridTemplateColumns: mob?"1fr":tab?"1fr 1fr":"repeat(3,1fr)", gap: "16px", marginBottom: "52px" }}>
          {content.map((c,i) => (
            <Fade key={i} d={.06*i}>
              <div style={{ background: "white", padding: compact?"24px 20px":"32px 26px", borderRadius: "4px", border: "1px solid rgba(180,155,120,.15)", transition: "transform .4s,box-shadow .4s" }}
                onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow="0 16px 44px rgba(61,53,48,.07)"}}
                onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="none"}}>
                <div style={{ fontSize: "1.6rem", marginBottom: "14px" }}>{c.icon}</div>
                <h3 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.1rem", color: "#2e2820", fontWeight: 500, marginBottom: "8px" }}>{c.t}</h3>
                <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".86rem", lineHeight: 1.75, color: "#7a6a5a", fontWeight: 300 }}>{c.d}</p>
              </div>
            </Fade>
          ))}
        </div>
        <Fade d={.1}>
          <div style={{ background: "rgba(160,120,85,.08)", border: "1px solid rgba(160,120,85,.18)", borderRadius: "4px", padding: compact?"24px":"36px 44px" }}>
            <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".7rem", letterSpacing: ".12em", textTransform: "uppercase", color: "#a07855", marginBottom: "10px" }}>Utslussning</p>
            <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".95rem", lineHeight: 1.85, color: "#5c5048", fontWeight: 300, margin: 0 }}>
              Utslussningen anpassas efter individen. Vissa återgår till arbetsplatsen, andra börjar studera eller praktisera. Det kan vara bra att en tid växla mellan Olivia och det man går vidare till. Vi ser gärna att alla professionella kring en klient samarbetar — med täta uppföljningsträffar och kontakter med placerande handläggare.
            </p>
          </div>
        </Fade>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════
   HUT — HÄSTUNDERSTÖDD TERAPI
══════════════════════════════════════════ */
const HutSection = () => {
  const { mob, tab } = useBP();
  const compact = mob || tab;
  const px = mob?"24px":tab?"40px":"60px";
  return (
    <section id="hut" style={{ background: "linear-gradient(135deg,#e8ddd0 0%,#d4c8b5 50%,#c2b5a0 100%)", padding: compact?"80px 0":"130px 0" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: `0 ${px}` }}>
        <div style={{ display: "grid", gridTemplateColumns: compact?"1fr":"1fr 1fr", gap: compact?"36px":"80px", alignItems: "center" }}>
          {/* Illustration */}
          <Fade s={{ order: compact?-1:0 }}>
            <div style={{ width: "100%", height: mob?"260px":tab?"340px":"500px", borderRadius: "4px", overflow: "hidden", background: "linear-gradient(180deg,#a09080 0%,#7a8a70 50%,#6a7a60 100%)" }}>
              <svg viewBox="0 0 500 560" style={{ width: "100%", height: "100%" }} preserveAspectRatio="xMidYMid slice">
                <defs>
                  <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#9ab0d0"/><stop offset="35%" stopColor="#b8c8a8"/><stop offset="100%" stopColor="#7a9065"/></linearGradient>
                  <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#5a4535"/><stop offset="100%" stopColor="#3d2f22"/></linearGradient>
                  <filter id="sblu"><feGaussianBlur stdDeviation="2"/></filter>
                </defs>
                <rect width="500" height="560" fill="url(#fg)"/>
                <ellipse cx="150" cy="80" rx="90" ry="30" fill="rgba(255,255,255,.22)" filter="url(#sblu)"/>
                <ellipse cx="380" cy="60" rx="70" ry="22" fill="rgba(255,255,255,.18)" filter="url(#sblu)"/>
                <ellipse cx="250" cy="520" rx="350" ry="120" fill="#6a8a55"/>
                {[50,120,350,420].map((x,i)=>(
                  <g key={i}><rect x={x} y={300+i*4} width={5} height={80} fill="#3a5530" opacity=".7"/><ellipse cx={x+3} cy={295+i*4} rx={18+i*2} ry={28+i*2} fill="#4a6840" opacity=".75"/></g>
                ))}
                {[80,130,180,230].map((x,i)=><rect key={i} x={x} y={375} width={4} height={48} fill="#8a7060"/>)}
                <rect x="80" y="390" width="154" height="5" rx="2" fill="#8a7060"/>
                <rect x="80" y="411" width="154" height="4" rx="2" fill="#7a6050"/>
                {/* Detailed grazing horse */}
                <g transform="translate(175,308)">
                  <ellipse cx="88" cy="82" rx="82" ry="44" fill="url(#hg)"/>
                  <ellipse cx="150" cy="54" rx="30" ry="40" fill="#4a3828" transform="rotate(-18 150 54)"/>
                  <ellipse cx="172" cy="28" rx="23" ry="17" fill="#3d2f22" transform="rotate(-14 172 28)"/>
                  <circle cx="180" cy="24" r="3.5" fill="#1a1210"/>
                  <circle cx="181" cy="23" r="1.2" fill="rgba(255,255,255,.3)"/>
                  <ellipse cx="186" cy="31" rx="3" ry="2" fill="#2a1f18"/>
                  {/* Mane */}
                  <path d="M145 22 Q135 12 122 20 Q134 27 130 37 Q118 32 115 42" fill="#2a1f18"/>
                  <rect x="42" y="118" width="14" height="72" rx="6" fill="#3a2a1e"/>
                  <rect x="66" y="120" width="13" height="70" rx="6" fill="#3a2a1e"/>
                  <rect x="104" y="118" width="14" height="72" rx="6" fill="#3a2a1e"/>
                  <rect x="126" y="116" width="13" height="70" rx="6" fill="#3a2a1e"/>
                  <ellipse cx="49" cy="192" rx="8" ry="4" fill="#1a1210"/>
                  <ellipse cx="73" cy="192" rx="7" ry="4" fill="#1a1210"/>
                  <ellipse cx="111" cy="192" rx="8" ry="4" fill="#1a1210"/>
                  <ellipse cx="132" cy="192" rx="7" ry="4" fill="#1a1210"/>
                  <path d="M8 82 Q-16 72 -12 52 Q-6 66 4 77 Q-10 62 0 46" stroke="#2a1f18" strokeWidth="4" fill="none" strokeLinecap="round"/>
                </g>
                {/* Person silhouette */}
                <g transform="translate(310,360)" fill="#3d3530" opacity=".7">
                  <circle cx="20" cy="0" r="10"/>
                  <rect x="14" y="12" width="12" height="36" rx="3"/>
                  <rect x="8" y="14" width="10" height="28" rx="3" transform="rotate(-10 8 14)"/>
                  <rect x="22" y="14" width="10" height="28" rx="3" transform="rotate(10 32 14)"/>
                  <rect x="14" y="46" width="10" height="34" rx="3" transform="rotate(-5 14 46)"/>
                  <rect x="24" y="46" width="10" height="34" rx="3" transform="rotate(5 24 46)"/>
                </g>
                <rect width="500" height="560" fill="rgba(255,230,180,.05)"/>
              </svg>
            </div>
          </Fade>

          <div>
            <Fade d={.1}>
              <Eyebrow t="Hästunderstödd terapi — HUT"/>
              <H2>Gledi –<br/><em>vår islandshäst</em><br/>och terapipartner</H2>
            </Fade>
            <Fade d={.18}>
              <Body s={{ marginBottom: "16px" }}>
                I mötet med hästen uppstår något unikt. Hästunderstödd terapi (HUT) är inte ridterapi — det är en terapiform där terapeuten använder sin grundprofession med hästen som medarbetare.
              </Body>
              <Body s={{ marginBottom: "16px" }}>
                Terapeuten arbetar inom en tydlig triangel: häst, terapeut och klient. Målen är konceptualiserade av terapeuten och välkända för klienten, utifrån den behandlingsplanering som finns på Olivia.
              </Body>
              <Body s={{ marginBottom: "24px" }}>
                Problemområden kan vara gränser, stressreducering, anknytning, affektreglering, relationer, självkännedom, självkänsla och återfallsprevention.
              </Body>
            </Fade>
            <Fade d={.26}>
              <div style={{ marginBottom: "28px", padding: "22px 26px", borderLeft: "2px solid #a07855", background: "rgba(160,120,85,.07)" }}>
                <p style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.05rem", lineHeight: 1.65, color: "#3d3530", fontStyle: "italic", margin: 0 }}>
                  "En häst dömer aldrig. Den vet inget om din historia — den finns där för dig just då."
                </p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                {[
                  ["8×", "Större sannolikhet att fullfölja behandling med HUT (Kern-Godal, 2016)"],
                  ["6×", "Snabbare relationsskapande mellan behandlare och klient med häst (norsk forskning)"],
                ].map(([n,d],i)=>(
                  <div key={i} style={{ padding: "18px 16px", background: "rgba(160,120,85,.1)", borderRadius: "4px" }}>
                    <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "2rem", color: "#3d3530", fontWeight: 400, marginBottom: "6px" }}>{n}</div>
                    <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".78rem", lineHeight: 1.65, color: "#5c5048", fontWeight: 300, margin: 0 }}>{d}</p>
                  </div>
                ))}
              </div>
            </Fade>
          </div>
        </div>

        {/* Gledi info */}
        <Fade d={.1}>
          <div style={{ marginTop: "64px", display: "grid", gridTemplateColumns: compact?"1fr":"2fr 1fr", gap: "32px", alignItems: "center" }}>
            <div style={{ padding: "32px 36px", background: "rgba(255,255,255,.55)", borderRadius: "4px", border: "1px solid rgba(180,155,120,.2)" }}>
              <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".7rem", letterSpacing: ".12em", textTransform: "uppercase", color: "#a07855", marginBottom: "10px" }}>Om HUT i Sverige & världen</p>
              <Body>
                I USA, Israel, Norge och Finland används hästunderstödd terapi flitigt, bl.a. i behandling av missbrukare och människor med PTSD, trauma, psykiskt illamående, stress och utmattningssyndrom. HUT växer som terapiform även i Sverige. Olivia är aktiva i Organisationen Hästunderstödda Insatser i Sverige (OHI).
              </Body>
            </div>
            <div style={{ padding: "32px 28px", background: "rgba(61,53,48,.08)", borderRadius: "4px", textAlign: compact?"left":"center" }}>
              <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.4rem", color: "#3d3530", fontWeight: 400, marginBottom: "8px", fontStyle: "italic" }}>Gledi fra Minni Völlum</div>
              <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".82rem", lineHeight: 1.7, color: "#5c5048", fontWeight: 300, margin: 0 }}>Islandshäst, född 2007. Vår terapipartner och en älskad del av Olivias vardag.</p>
            </div>
          </div>
        </Fade>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════
   SCHEMA
══════════════════════════════════════════ */
const SchemaSection = () => {
  const [day, setDay] = useState(0);
  const { mob, tab } = useBP();
  const compact = mob || tab;
  const px = mob?"24px":tab?"40px":"60px";
  const days = [
    { d:"Måndag", s:"Mån", c:"#7a9065", items:[
      {t:"08:30",a:"Frukost"},{t:"09:00",a:"Morgonmöte"},{t:"09:30",a:"Massage"},{t:"11:00",a:"Samtalstider"},{t:"12:00",a:"Lunch"},{t:"13:00",a:"Massage"},{t:"13:45",a:"Stavgång 2,5 km"},{t:"14:30",a:"Avslutning"},
    ]},
    { d:"Tisdag", s:"Tis", c:"#8a7a9a", items:[
      {t:"08:30",a:"Frukost"},{t:"09:00",a:"Morgonmöte"},{t:"10:00",a:"Temagrupp"},{t:"11:00",a:"Samtalstider"},{t:"12:00",a:"Lunch"},{t:"13:00",a:"Avslappning / NADA"},{t:"13:45",a:"Terapigrupp"},{t:"14:30",a:"Avslutning"},
    ]},
    { d:"Onsdag", s:"Ons", c:"#a07855", items:[
      {t:"08:30",a:"Frukost"},{t:"09:00",a:"Morgonmöte"},{t:"10:00",a:"Temagrupp"},{t:"11:00",a:"Samtalstider"},{t:"12:00",a:"Lunch"},{t:"13:30",a:"Yoga"},{t:"14:30",a:"Avslutning"},
    ]},
    { d:"Torsdag", s:"Tor", c:"#7a8f8a", items:[
      {t:"08:30",a:"Frukost"},{t:"09:00",a:"Morgonmöte"},{t:"10:00",a:"Samtalstider"},{t:"11:00",a:"Träning / Rörelse"},{t:"13:00",a:"Lunch"},{t:"14:00",a:"NADA-akupunktur"},{t:"15:00",a:"Avslutning"},
    ]},
    { d:"Fredag", s:"Fre", c:"#9a7065", items:[
      {t:"08:30",a:"Frukost"},{t:"09:00",a:"Morgonmöte"},{t:"09:30",a:"Samtalstider"},{t:"10:30",a:"Städning / Massage / Kallbad"},{t:"12:00",a:"Lunch"},{t:"13:00",a:"Massage"},{t:"13:40",a:"Fredagsmys / Avslutning"},{t:"14:30",a:"Slut för dagen"},
    ]},
  ];
  return (
    <section id="schema" style={{ background: "#f8f3ec", padding: compact?"80px 0":"130px 0" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: `0 ${px}` }}>
        <Fade>
          <Eyebrow t="Veckans struktur"/>
          <H2>En dag med <em>mening och riktning</em></H2>
          <Body s={{ maxWidth: "500px", marginBottom: "48px" }}>
            Verksamheten pågår vardagar 8:30–15:00 med obligatorisk närvaro. Strukturen liknar ett behandlingshem — men du sover hemma.
          </Body>
        </Fade>
        <Fade d={.1}>
          <div style={{ display: "flex", borderBottom: "1px solid rgba(61,53,48,.12)", marginBottom: "36px", overflowX: "auto", WebkitOverflowScrolling: "touch", scrollbarWidth: "none" }}>
            {days.map((d,i)=>(
              <button key={i} onClick={()=>setDay(i)} style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".78rem", letterSpacing: ".08em", textTransform: "uppercase", padding: mob?"11px 15px":"13px 26px", background: "none", border: "none", borderBottom: day===i?`2px solid ${d.c}`:"2px solid transparent", color: day===i?d.c:"#8a7a6a", cursor: "pointer", transition: "all .3s", marginBottom: "-1px", whiteSpace: "nowrap", flexShrink: 0 }}>
                {mob?d.s:d.d}
              </button>
            ))}
          </div>
          <h3 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.7rem", color: "#2e2820", fontWeight: 400, marginBottom: "28px" }}>{days[day].d}</h3>
          <div style={{ display: "grid", gridTemplateColumns: compact?"1fr":"1fr 1fr", gap: "0 40px" }}>
            {days[day].items.map((it,i)=>(
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "18px", padding: "14px 0", borderBottom: "1px solid rgba(61,53,48,.07)" }}>
                <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".72rem", color: days[day].c, letterSpacing: ".06em", minWidth: "42px", fontWeight: 400 }}>{it.t}</span>
                <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: days[day].c, flexShrink: 0, opacity: .7 }}/>
                <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".95rem", color: "#4a3d33", fontWeight: 300 }}>{it.a}</span>
              </div>
            ))}
          </div>
        </Fade>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════
   KOSTNADER
══════════════════════════════════════════ */
const KostnaderSection = () => {
  const { mob, tab } = useBP();
  const compact = mob || tab;
  const px = mob?"24px":tab?"40px":"60px";
  return (
    <section id="kostnader" style={{ background: "#3d3530", padding: compact?"72px 0":"100px 0" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: `0 ${px}` }}>
        <div style={{ display: "grid", gridTemplateColumns: compact?"1fr":"1fr 1fr", gap: compact?"40px":"80px", alignItems: "start" }}>
          <div>
            <Fade>
              <Eyebrow t="Kostnader" dark/>
              <H2 light>Finansiering<br/><em>via kommunen</em></H2>
              <Body light s={{ marginBottom: "28px" }}>
                Oftast är placeringen på Olivia ett bistånd från socialtjänsten — en s.k. SoL-placering. Kommunen bekostar då platsen. Arbetsgivare kan också stå för kostnaden för en anställd.
              </Body>
              <Body light s={{ marginBottom: "8px" }}>
                Vi har ibland placeringar utifrån §27 LVM samt kriminalvårdens olika påföljder.
              </Body>
              <Body light>
                Kostnaden för behandlingen faktureras under innestående månad.
              </Body>
            </Fade>
          </div>
          <div>
            <Fade d={.12}>
              <div style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", borderRadius: "4px", padding: compact?"24px 22px":"36px 32px", marginBottom: "20px" }}>
                <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".68rem", letterSpacing: ".12em", textTransform: "uppercase", color: "#a07855", marginBottom: "18px" }}>Ingår i kostnaden</p>
                {["Behandlingsprogrammet i sin helhet","Frukost och lunch varje dag","Urinprover, utandningsprover och salivprover","Träningskort (Friskis & Svettis)","Alla aktiviteter och utflykter"].map((it,i)=>(
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 0", borderBottom: i<4?"1px solid rgba(255,255,255,.06)":"none" }}>
                    <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#a07855", flexShrink: 0 }}/>
                    <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".9rem", color: "#c0b0a0", fontWeight: 300 }}>{it}</span>
                  </div>
                ))}
              </div>
              <div style={{ background: "rgba(160,120,85,.15)", borderRadius: "4px", padding: compact?"18px 22px":"22px 28px" }}>
                <p style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.1rem", color: "#f0e8dc", fontStyle: "italic", margin: 0 }}>
                  Placeringen inleds alltid med en 14 dagars prövotid.
                </p>
              </div>
            </Fade>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════
   TEAMET
══════════════════════════════════════════ */
const TeamSection = () => {
  const { mob, tab } = useBP();
  const compact = mob || tab;
  const px = mob?"24px":tab?"40px":"60px";
  const team = [
    {
      n: "Annika Allared", r: "Föreståndare / Verksamhetschef", c: "#8a7a6a", ini: "AA",
      creds: ["Missbrukarvårdsprogrammet 120p, fil.kand sociologi, Mälardalens Högskola","Steg 1-terapeut med kognitiv och psykodynamisk inriktning","OHI-certifierad inom hästunderstödda terapier","Certifierad inom EMDR (steg 1 klar, steg 2 pågående)","Certifierad inom stress och trauma-modellen","Genomgått HUT-utbildning på Strömsholm","Arbetat med missbrukare sedan 1996, på Olivia sedan 2001"],
    },
    {
      n: "Agneta Semb", r: "Biträdande föreståndare", c: "#7a8f8a", ini: "AS",
      creds: ["Socionom, Umeå Universitet","Legitimerad psykoterapeut","Utbildad inom EMDR och affektfokuserad terapi","Arbetat med missbrukare sedan 1985, på Olivia sedan 2004","Pensionär som deltar i verksamhetsutveckling och leder gruppterapi"],
    },
    {
      n: "Marita Jansson", r: "Behandlare / Köksansvar", c: "#9a8070", ini: "MJ",
      creds: ["Fritidspedagog, Örebro Universitet","Steg 1-terapeut, kognitiv inriktning","Miljöterapeut","Utbildad inom öronakupunktur (NADA) och prolonged exposure","SARA- och Patriarkkompetens","Certifierad inom stress och trauma-modellen","På Olivia sedan 2006"],
    },
    {
      n: "Malin Kättström", r: "Behandlare", c: "#7a9065", ini: "MK",
      creds: ["Leg. sjuksköterska, Röda Korsets högskola","Spec.utb. distriktssköterska","Steg 1-terapeut, affektfokuserad psykodynamisk psykoterapi & KBT (SAPU)","OHI-certifierad inom hästunderstödda terapier","Genomgått HUT-utbildning på Strömsholm","Certifierad inom stress och trauma-modellen","På Olivia sedan 2017 (vikariat från 2006)"],
    },
    {
      n: "Sofia Jynnesjö", r: "Behandlare", c: "#a07855", ini: "SJ",
      creds: ["Beteendevetare, 180 hp","Integrativ psykoterapiutbildning, steg 1","Utbildad inom ART","Utbildad inom MI","Existentiella samtal och vägledning","På Olivia sedan 2023"],
    },
  ];
  const [expanded, setExpanded] = useState(null);
  return (
    <section id="team" style={{ background: "#f8f3ec", padding: compact?"80px 0":"130px 0" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: `0 ${px}` }}>
        <Fade>
          <Eyebrow t="Vi som jobbar på Olivia"/>
          <H2>Erfarna människor –<br/><em>med hjärtat på rätt ställe</em></H2>
          <Body s={{ maxWidth: "520px", marginBottom: "52px" }}>
            Vår personal har lång erfarenhet av arbete med missbruk och psykisk ohälsa. Alla är engagerade i sin kompetensutveckling och handleds regelbundet.
          </Body>
        </Fade>
        <div style={{ display: "grid", gridTemplateColumns: mob?"1fr":tab?"1fr 1fr":"repeat(3,1fr)", gap: "16px", marginBottom: "24px" }}>
          {team.map((m,i)=>(
            <Fade key={i} d={.07*i}>
              <div style={{ background: "white", borderRadius: "4px", border: "1px solid rgba(180,155,120,.15)", overflow: "hidden", transition: "transform .4s,box-shadow .4s" }}
                onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow="0 14px 40px rgba(61,53,48,.08)"}}
                onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="none"}}>
                <div style={{ height: "4px", background: m.c }}/>
                <div style={{ padding: compact?"22px 20px":"30px 26px" }}>
                  <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: m.c, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
                    <span style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: ".95rem", color: "rgba(255,255,255,.92)", fontStyle: "italic" }}>{m.ini}</span>
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.1rem", color: "#2e2820", fontWeight: 500, marginBottom: "4px" }}>{m.n}</h3>
                  <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".68rem", letterSpacing: ".08em", textTransform: "uppercase", color: m.c, marginBottom: "14px" }}>{m.r}</p>
                  <div style={{ overflow: "hidden", maxHeight: expanded===i?"600px":"0px", transition: "max-height .5s ease" }}>
                    {m.creds.map((c,j)=>(
                      <div key={j} style={{ display: "flex", gap: "10px", marginBottom: "8px" }}>
                        <span style={{ color: "#a07855", flexShrink: 0, marginTop: "2px" }}>·</span>
                        <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".82rem", lineHeight: 1.7, color: "#7a6a5a", fontWeight: 300 }}>{c}</span>
                      </div>
                    ))}
                  </div>
                  <button onClick={()=>setExpanded(expanded===i?null:i)} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontSize: ".72rem", letterSpacing: ".08em", textTransform: "uppercase", color: m.c, padding: "8px 0 0", display: "flex", alignItems: "center", gap: "6px" }}>
                    {expanded===i?"Dölj":"Visa utbildningar"}
                    <span style={{ display: "inline-block", transform: expanded===i?"rotate(180deg)":"none", transition: "transform .3s" }}>↓</span>
                  </button>
                </div>
              </div>
            </Fade>
          ))}
          {/* Terapihundar */}
          <Fade d={.35}>
            <div style={{ background: "linear-gradient(135deg,#e8ddd0,#d4c8b5)", borderRadius: "4px", overflow: "hidden" }}>
              <div style={{ height: "4px", background: "#c8a878" }}/>
              <div style={{ padding: compact?"22px 20px":"30px 26px" }}>
                <div style={{ fontSize: "2rem", marginBottom: "12px" }}>🐕🐕</div>
                <h3 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.1rem", color: "#2e2820", fontWeight: 500, marginBottom: "4px" }}>Ylva & Polly</h3>
                <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".68rem", letterSpacing: ".08em", textTransform: "uppercase", color: "#a07855", marginBottom: "12px" }}>Bedlingtonterriers · Terapihundar (2021)</p>
                <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".86rem", lineHeight: 1.75, color: "#5c5048", fontWeight: 300 }}>Ylva och Polly är en älskad del av Olivias vardag och bidrar dagligen med närvaro, värme och lugn.</p>
              </div>
            </div>
          </Fade>
        </div>

        {/* Handledning */}
        <Fade d={.15}>
          <div style={{ display: "grid", gridTemplateColumns: compact?"1fr":"1fr 1fr", gap: "16px", marginTop: "8px" }}>
            {[
              { t: "Handledning — psykoterapi", n: "Ann-Sofie Andersson", q: "Socionom, leg. psykoterapeut med handledarutbildning", d: "Handledning 1½ timme varannan vecka" },
              { t: "Handledning — HUT", n: "Christine Wadefjord", q: "Leg. psykolog, leg. psykoterapeut, certifierad HUT, handledarutbildad", d: "Handledning för hästunderstödda insatser" },
            ].map((h,i)=>(
              <div key={i} style={{ background: "rgba(160,120,85,.07)", border: "1px solid rgba(160,120,85,.15)", borderRadius: "4px", padding: compact?"22px":"28px 32px" }}>
                <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".66rem", letterSpacing: ".12em", textTransform: "uppercase", color: "#a07855", marginBottom: "10px" }}>{h.t}</p>
                <h4 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.1rem", color: "#2e2820", fontWeight: 500, marginBottom: "4px" }}>{h.n}</h4>
                <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".82rem", color: "#7a6a5a", fontWeight: 300, marginBottom: "8px" }}>{h.q}</p>
                <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".82rem", color: "#a07855", fontWeight: 400 }}>{h.d}</p>
              </div>
            ))}
          </div>
        </Fade>

        {/* Revision & förbund */}
        <Fade d={.2}>
          <div style={{ marginTop: "16px", padding: compact?"18px 22px":"22px 32px", background: "rgba(255,255,255,.7)", border: "1px solid rgba(180,155,120,.15)", borderRadius: "4px" }}>
            <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".82rem", lineHeight: 1.8, color: "#7a6a5a", fontWeight: 300, margin: 0 }}>
              Vi har valt att ha en <strong style={{ fontWeight: 400, color: "#5c5048" }}>årlig revision</strong> av bokföringen, skött av auktoriserad revisor Jonas Pettersson, Crowe Howarth. Vi är medlemmar i <strong style={{ fontWeight: 400, color: "#5c5048" }}>Svenska Vård</strong> och <strong style={{ fontWeight: 400, color: "#5c5048" }}>Företagarförbundet</strong>.
            </p>
          </div>
        </Fade>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════
   MÅLGRUPP BANNER
══════════════════════════════════════════ */
const MalgruppSection = () => {
  const { mob, tab } = useBP();
  const compact = mob || tab;
  const px = mob?"24px":tab?"40px":"60px";
  const areas = ["Alkoholöverkonsumtion","Medicin- eller drogberoende","Psykisk ohälsa","Trauma & PTSD","Neuropsykiatriska diagnoser","Kriminalitet","Självskadebeteende","Smärtproblematik","Våld i nära relation","Relationsproblem","Medberoende","Sociala problem"];
  return (
    <section style={{ background: "#2e2820", padding: compact?"72px 0":"100px 0" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: `0 ${px}` }}>
        <Fade>
          <Eyebrow t="Vem vi möter" dark/>
          <H2 light>Bakgrunden är unik<br/><em>för varje kvinna</em></H2>
          <Body light s={{ maxWidth: "580px", marginBottom: "44px" }}>
            Det gemensamma för de kvinnor vi möter är att de har svårt att få livet att fungera. Orsakerna är lika många som det finns kvinnor — men ofta handlar det om överkonsumtion av alkohol, mediciner eller droger, med en historia bakom.
          </Body>
        </Fade>
        <Fade d={.1}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "40px" }}>
            {areas.map((a,i)=>(
              <span key={i} style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".78rem", color: "#c0b0a0", padding: "8px 16px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "2px", letterSpacing: ".04em", fontWeight: 300 }}>{a}</span>
            ))}
          </div>
          <div style={{ padding: "28px 32px", borderLeft: "2px solid #a07855", background: "rgba(160,120,85,.1)" }}>
            <Body light>
              "Alla har hittat sitt sätt att hantera sitt liv — oftast inte så konstruktivt. Här försöker vi se helheten och arbeta på flera plan parallellt."
            </Body>
          </div>
        </Fade>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════
   KONTAKT
══════════════════════════════════════════ */
const KontaktSection = () => {
  const { mob, tab } = useBP();
  const compact = mob || tab;
  const px = mob?"24px":tab?"40px":"60px";
  return (
    <section id="kontakt" style={{ background: "linear-gradient(135deg,#2e2820 0%,#3d3530 60%,#4a403a 100%)", padding: compact?"80px 0":"130px 0" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: `0 ${px}` }}>
        <div style={{ display: "grid", gridTemplateColumns: compact?"1fr":"1fr 1fr", gap: compact?"44px":"80px", alignItems: "start" }}>
          <div>
            <Fade>
              <Eyebrow t="Kontakt" dark/>
              <H2 light>Välkommen att<br/><em>höra av dig</em></H2>
              <Body light s={{ marginBottom: "40px" }}>
                Har du frågor om behandlingen, vill göra en placeringsförfrågan eller är du en kvinna som vill veta mer? Kontakta oss gärna — vi svarar vardagar 8:30–15:00.
              </Body>
              {[
                { l:"Adress", v:"Regattagatan 35, 723 48 Västerås" },
                { l:"Telefon", v:"+46 21 80 44 36" },
                { l:"E-post", v:"oliviaab@telia.com" },
                { l:"Öppettider", v:"Måndag–Fredag, 8:30–15:00" },
              ].map((it,i)=>(
                <div key={i} style={{ marginBottom: "20px" }}>
                  <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".66rem", letterSpacing: ".12em", textTransform: "uppercase", color: "#a07855", marginBottom: "4px" }}>{it.l}</div>
                  <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".95rem", color: "#c8b8a8", fontWeight: 300 }}>{it.v}</div>
                </div>
              ))}
              <div style={{ marginTop: "32px", padding: "20px 24px", background: "rgba(255,255,255,.05)", borderRadius: "4px", border: "1px solid rgba(255,255,255,.08)" }}>
                <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".82rem", lineHeight: 1.75, color: "#b0a090", fontWeight: 300, margin: 0 }}>
                  Är du intresserad av att komma till oss? Ta kontakt med socialtjänsten! Vi tar emot kvinnor från hela landet — det är fullt möjligt att pendla hit från kranskommunerna.
                </p>
              </div>
            </Fade>
          </div>
          <Fade d={.12}>
            <div style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", borderRadius: "4px", padding: compact?"26px 22px":"44px 38px" }}>
              <h3 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.4rem", color: "#f0e8dc", fontWeight: 400, marginBottom: "26px" }}>Skicka en förfrågan</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {[{ l:"Namn", p:"Ditt namn", t:"text" },{ l:"E-post", p:"din@epost.se", t:"email" },{ l:"Telefon", p:"+46 70-000 00 00", t:"tel" },{ l:"Organisation / Kommun", p:"Socialtjänsten, Västerås stad...", t:"text" }].map((f,i)=>(
                  <div key={i}>
                    <label style={{ display: "block", fontFamily: "'DM Sans',sans-serif", fontSize: ".66rem", letterSpacing: ".12em", textTransform: "uppercase", color: "#a07855", marginBottom: "7px" }}>{f.l}</label>
                    <input type={f.t} placeholder={f.p} style={{ width: "100%", padding: "12px 14px", background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)", borderRadius: "2px", color: "#d0c0b0", fontFamily: "'DM Sans',sans-serif", fontSize: ".92rem", outline: "none", boxSizing: "border-box", transition: "border-color .3s" }}
                      onFocus={e=>e.target.style.borderColor="rgba(160,120,85,.6)"}
                      onBlur={e=>e.target.style.borderColor="rgba(255,255,255,.12)"}
                    />
                  </div>
                ))}
                <div>
                  <label style={{ display: "block", fontFamily: "'DM Sans',sans-serif", fontSize: ".66rem", letterSpacing: ".12em", textTransform: "uppercase", color: "#a07855", marginBottom: "7px" }}>Meddelande</label>
                  <textarea placeholder="Berätta kort om er förfrågan eller era frågor..." rows={4} style={{ width: "100%", padding: "12px 14px", background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)", borderRadius: "2px", color: "#d0c0b0", fontFamily: "'DM Sans',sans-serif", fontSize: ".92rem", outline: "none", resize: "vertical", boxSizing: "border-box", transition: "border-color .3s" }}
                    onFocus={e=>e.target.style.borderColor="rgba(160,120,85,.6)"}
                    onBlur={e=>e.target.style.borderColor="rgba(255,255,255,.12)"}
                  />
                </div>
                <button style={{ background: "#a07855", color: "#f5ede2", fontFamily: "'DM Sans',sans-serif", fontSize: ".78rem", letterSpacing: ".1em", textTransform: "uppercase", padding: "14px 28px", border: "none", borderRadius: "2px", cursor: "pointer", transition: "background .3s", marginTop: "4px", width: mob?"100%":"auto" }}
                  onMouseEnter={e=>e.target.style.background="#8a6845"}
                  onMouseLeave={e=>e.target.style.background="#a07855"}>
                  Skicka förfrågan
                </button>
              </div>
            </div>
          </Fade>
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════
   FOOTER
══════════════════════════════════════════ */
const Footer = () => {
  const { mob } = useBP();
  const px = mob?"24px":"48px";
  return (
    <footer style={{ background: "#1a1612", padding: mob?"44px 0 28px":"56px 0 36px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: `0 ${px}` }}>
        <div style={{ display: "grid", gridTemplateColumns: mob?"1fr":"1.5fr 1fr 1fr 1fr", gap: mob?"28px":"40px", marginBottom: "44px" }}>
          <div>
            <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.5rem", color: "#f0e8dc", fontStyle: "italic", marginBottom: "12px" }}>Olivia</div>
            <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".82rem", color: "#6a5a4a", lineHeight: 1.75, fontWeight: 300, marginBottom: "16px" }}>
              Strukturerad Öppenvård för Kvinnor AB<br/>Regattagatan 35, 723 48 Västerås
            </p>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {["IVO-tillstånd","Svenska Vård","Företagarförbundet"].map((b,i)=>(
                <span key={i} style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".62rem", color: "#a07855", padding: "4px 10px", border: "1px solid rgba(160,120,85,.35)", borderRadius: "2px", letterSpacing: ".06em", textTransform: "uppercase" }}>{b}</span>
              ))}
            </div>
          </div>
          <div>
            <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".64rem", letterSpacing: ".1em", textTransform: "uppercase", color: "#a07855", marginBottom: "14px" }}>Kontakt</p>
            <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".82rem", color: "#6a5a4a", lineHeight: 2, fontWeight: 300 }}>021-80 44 36<br/>oliviaab@telia.com<br/>Mån–Fre 8:30–15:00</p>
          </div>
          <div>
            <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".64rem", letterSpacing: ".1em", textTransform: "uppercase", color: "#a07855", marginBottom: "14px" }}>Navigation</p>
            {[["Om Olivia","#om"],["Metoden","#metod"],["Behandling","#behandling"],["HUT","#hut"],["Schema","#schema"]].map(([l,h])=>(
              <a key={h} href={h} style={{ display: "block", fontFamily: "'DM Sans',sans-serif", fontSize: ".82rem", color: "#6a5a4a", textDecoration: "none", lineHeight: 2.1, fontWeight: 300, transition: "color .3s" }}
                onMouseEnter={e=>e.target.style.color="#a07855"} onMouseLeave={e=>e.target.style.color="#6a5a4a"}>{l}</a>
            ))}
          </div>
          <div>
            <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".64rem", letterSpacing: ".1em", textTransform: "uppercase", color: "#a07855", marginBottom: "14px" }}>&nbsp;</p>
            {[["Teamet","#team"],["Kontakt","#kontakt"]].map(([l,h])=>(
              <a key={h} href={h} style={{ display: "block", fontFamily: "'DM Sans',sans-serif", fontSize: ".82rem", color: "#6a5a4a", textDecoration: "none", lineHeight: 2.1, fontWeight: 300, transition: "color .3s" }}
                onMouseEnter={e=>e.target.style.color="#a07855"} onMouseLeave={e=>e.target.style.color="#6a5a4a"}>{l}</a>
            ))}
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,.05)", paddingTop: "22px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".72rem", color: "#3d3028", fontWeight: 300 }}>© 2025 Olivia – Strukturerad Öppenvård för Kvinnor AB</p>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: ".72rem", color: "#3d3028", fontStyle: "italic" }}>Med omsorg designad för trygghet och värdighet</p>
        </div>
      </div>
    </footer>
  );
};

/* ══════════════════════════════════════════
   APP ROOT
══════════════════════════════════════════ */
export default function App() {
  return (
    <div>
      <style>{`
        ${FONTS}
        *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
        html { scroll-behavior:smooth; -webkit-text-size-adjust:100%; }
        body { background:#f5ede2; overflow-x:hidden; }
        ::placeholder { color:rgba(200,180,160,.42)!important; }
        input, textarea, button, select { -webkit-appearance:none; appearance:none; font-family:inherit; }
        ::-webkit-scrollbar { display:none; }
        em { font-style:italic; }
        a { color:inherit; }
      `}</style>
      <Nav />
      <Hero />
      <OmSection />
      <MetodSection />
      <MalgruppSection />
      <BehandlingSection />
      <HutSection />
      <SchemaSection />
      <KostnaderSection />
      <TeamSection />
      <KontaktSection />
      <Footer />
    </div>
  );
}
