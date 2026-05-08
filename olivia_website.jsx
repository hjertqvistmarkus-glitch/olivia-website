import { useState, useEffect, useRef } from "react";

const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, inView];
};

const FadeIn = ({ children, delay = 0, className = "" }) => {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.9s ease ${delay}s, transform 0.9s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    { label: "Om Olivia", href: "#om" },
    { label: "Metoden", href: "#metod" },
    { label: "Schema", href: "#schema" },
    { label: "Teamet", href: "#team" },
    { label: "Kontakt", href: "#kontakt" },
  ];
  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: scrolled ? "14px 40px" : "22px 40px",
        background: scrolled ? "rgba(252,249,244,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(180,160,130,0.12)" : "none",
        transition: "all 0.5s ease",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}
    >
      <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.25rem", letterSpacing: "0.04em", color: "#3d3530", fontStyle: "italic" }}>
        Olivia
      </div>
      <div style={{ display: "flex", gap: "36px", alignItems: "center" }}>
        {links.map(l => (
          <a key={l.href} href={l.href} style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", letterSpacing: "0.06em",
            color: "#5c5048", textDecoration: "none", textTransform: "uppercase",
            transition: "color 0.3s", opacity: 0.85,
          }}
            onMouseEnter={e => e.target.style.color = "#a07855"}
            onMouseLeave={e => e.target.style.color = "#5c5048"}
          >{l.label}</a>
        ))}
        <a href="#kontakt" style={{
          background: "#3d3530", color: "#f5ede2", fontFamily: "'DM Sans', sans-serif",
          fontSize: "0.8rem", letterSpacing: "0.1em", textTransform: "uppercase",
          padding: "10px 22px", textDecoration: "none", borderRadius: "2px",
          transition: "background 0.3s",
        }}
          onMouseEnter={e => e.target.style.background = "#a07855"}
          onMouseLeave={e => e.target.style.background = "#3d3530"}
        >Kontakta oss</a>
      </div>
    </nav>
  );
};

const Hero = () => {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);
  return (
    <section style={{
      minHeight: "100vh", position: "relative", overflow: "hidden",
      display: "flex", alignItems: "center",
      background: "linear-gradient(135deg, #f5ede2 0%, #ede3d4 40%, #e2d5c3 70%, #d6c9b4 100%)",
    }}>
      {/* Atmospheric circles */}
      <div style={{
        position: "absolute", top: "-10%", right: "-5%",
        width: "600px", height: "600px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(196,168,130,0.18) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "5%", left: "-8%",
        width: "500px", height: "500px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(167,186,163,0.15) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Right image panel */}
      <div style={{
        position: "absolute", right: 0, top: 0, bottom: 0, width: "45%",
        opacity: loaded ? 1 : 0, transition: "opacity 1.4s ease 0.3s",
        overflow: "hidden",
      }}>
        <div style={{
          width: "100%", height: "100%",
          background: "linear-gradient(160deg, #c8b99a 0%, #a89880 30%, #8d7a65 60%, #756455 100%)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {/* Stylized nature scene using SVG */}
          <svg viewBox="0 0 500 700" style={{ width: "100%", height: "100%", objectFit: "cover" }} preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d4c5a9" />
                <stop offset="60%" stopColor="#b8a88a" />
                <stop offset="100%" stopColor="#9a8870" />
              </linearGradient>
              <linearGradient id="groundGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7a8f6e" />
                <stop offset="100%" stopColor="#5c6e52" />
              </linearGradient>
              <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8aa4b8" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#6b8a9e" stopOpacity="0.4" />
              </linearGradient>
              <filter id="blur1">
                <feGaussianBlur stdDeviation="3" />
              </filter>
            </defs>
            {/* Sky */}
            <rect width="500" height="700" fill="url(#skyGrad)" />
            {/* Distant hills */}
            <ellipse cx="250" cy="420" rx="400" ry="120" fill="#8a9e82" opacity="0.5" filter="url(#blur1)" />
            <ellipse cx="100" cy="450" rx="200" ry="90" fill="#7a906e" opacity="0.6" filter="url(#blur1)" />
            <ellipse cx="420" cy="440" rx="180" ry="80" fill="#7a906e" opacity="0.5" filter="url(#blur1)" />
            {/* Ground */}
            <ellipse cx="250" cy="620" rx="350" ry="150" fill="url(#groundGrad)" />
            {/* Water reflection */}
            <ellipse cx="250" cy="540" rx="280" ry="40" fill="url(#waterGrad)" />
            {/* Trees */}
            <rect x="60" y="320" width="8" height="120" fill="#4a5e42" />
            <ellipse cx="64" cy="300" rx="35" ry="55" fill="#5a7250" />
            <ellipse cx="64" cy="280" rx="22" ry="35" fill="#6a8460" />
            <rect x="380" y="340" width="7" height="100" fill="#4a5e42" />
            <ellipse cx="384" cy="320" rx="28" ry="45" fill="#5a7250" />
            <rect x="120" y="360" width="5" height="80" fill="#4a5e42" />
            <ellipse cx="123" cy="345" rx="20" ry="30" fill="#4e6846" />
            {/* Horse silhouette */}
            <g transform="translate(200, 450)" fill="#3d3530" opacity="0.85">
              <ellipse cx="60" cy="40" rx="55" ry="28" /> {/* body */}
              <ellipse cx="100" cy="25" rx="20" ry="14" /> {/* neck area */}
              <ellipse cx="115" cy="12" rx="14" ry="10" /> {/* head */}
              <rect x="30" y="60" width="8" height="40" rx="4" /> {/* leg 1 */}
              <rect x="50" y="60" width="8" height="38" rx="4" /> {/* leg 2 */}
              <rect x="75" y="60" width="8" height="40" rx="4" /> {/* leg 3 */}
              <rect x="90" y="58" width="8" height="38" rx="4" /> {/* leg 4 */}
              <path d="M 10 40 Q 0 30 5 20 Q 8 28 15 38" fill="#3d3530" /> {/* tail */}
              <line x1="118" y1="5" x2="125" y2="-5" stroke="#3d3530" strokeWidth="3" strokeLinecap="round" /> {/* ear */}
            </g>
            {/* Soft light overlay */}
            <rect width="500" height="700" fill="rgba(255,240,210,0.08)" />
          </svg>
        </div>
        {/* Gradient fade into left */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to right, #f5ede2 0%, transparent 30%)",
        }} />
      </div>

      {/* Left content */}
      <div style={{
        position: "relative", zIndex: 2,
        padding: "0 0 0 10%",
        maxWidth: "58%",
      }}>
        <div style={{
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 1s ease 0.2s, transform 1s ease 0.2s",
        }}>
          <p style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem",
            letterSpacing: "0.14em", textTransform: "uppercase",
            color: "#a07855", marginBottom: "28px", display: "flex", alignItems: "center", gap: "10px",
          }}>
            <span style={{ display: "inline-block", width: "32px", height: "1px", background: "#a07855" }} />
            Strukturerad öppenvård sedan 1996
          </p>
        </div>
        <div style={{
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 1s ease 0.4s, transform 1s ease 0.4s",
        }}>
          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(3.2rem, 5.5vw, 5.5rem)",
            lineHeight: 1.08, color: "#2e2820", fontWeight: 400,
            letterSpacing: "-0.01em", marginBottom: "30px",
          }}>
            En plats att<br />
            <em style={{ fontStyle: "italic", color: "#6b5a46" }}>hitta sig</em><br />
            själv igen
          </h1>
        </div>
        <div style={{
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 1s ease 0.6s, transform 1s ease 0.6s",
        }}>
          <p style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: "1.1rem",
            lineHeight: 1.75, color: "#5c5048", maxWidth: "460px",
            marginBottom: "48px", fontWeight: 300,
          }}>
            Strukturerad öppenvård i Västerås för kvinnor som är redo att ta steget mot ett bättre liv – på sina egna villkor.
          </p>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <a href="#metod" style={{
              background: "#3d3530", color: "#f5ede2",
              fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem",
              letterSpacing: "0.1em", textTransform: "uppercase",
              padding: "16px 34px", textDecoration: "none", borderRadius: "2px",
              transition: "background 0.4s, transform 0.2s",
              display: "inline-block",
            }}
              onMouseEnter={e => { e.target.style.background = "#a07855"; e.target.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.target.style.background = "#3d3530"; e.target.style.transform = "translateY(0)"; }}
            >Läs om behandlingen</a>
            <a href="#kontakt" style={{
              border: "1px solid rgba(61,53,48,0.35)", color: "#3d3530",
              fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem",
              letterSpacing: "0.1em", textTransform: "uppercase",
              padding: "16px 34px", textDecoration: "none", borderRadius: "2px",
              transition: "border-color 0.4s, color 0.4s",
              display: "inline-block",
            }}
              onMouseEnter={e => { e.target.style.borderColor = "#a07855"; e.target.style.color = "#a07855"; }}
              onMouseLeave={e => { e.target.style.borderColor = "rgba(61,53,48,0.35)"; e.target.style.color = "#3d3530"; }}
            >Kontakta oss</a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: "36px", left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: "8px",
        opacity: loaded ? 0.5 : 0, transition: "opacity 1s ease 1.2s",
      }}>
        <div style={{
          width: "1px", height: "50px",
          background: "linear-gradient(to bottom, transparent, #3d3530)",
          animation: "scrollPulse 2s ease-in-out infinite",
        }} />
      </div>
      <style>{`
        @keyframes scrollPulse { 0%,100%{opacity:0.3;transform:scaleY(0.7)} 50%{opacity:1;transform:scaleY(1)} }
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400;1,500&family=DM+Sans:wght@300;400;500&display=swap');
      `}</style>
    </section>
  );
};

const StatCard = ({ number, label, delay }) => {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(24px)",
      transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
      padding: "36px 32px",
      background: "rgba(255,255,255,0.55)",
      border: "1px solid rgba(180,155,120,0.2)",
      borderRadius: "4px",
      backdropFilter: "blur(8px)",
      flex: 1, minWidth: "180px",
    }}>
      <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "2.8rem", color: "#3d3530", fontWeight: 400, marginBottom: "6px" }}>
        {number}
      </div>
      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "#7a6a5a", letterSpacing: "0.06em", textTransform: "uppercase" }}>
        {label}
      </div>
    </div>
  );
};

const AboutSection = () => (
  <section id="om" style={{ background: "#f8f3ec", padding: "130px 0" }}>
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 60px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "start" }}>
        <div>
          <FadeIn>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a07855", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ display: "inline-block", width: "28px", height: "1px", background: "#a07855" }} />
              Om oss
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(2.4rem, 3.5vw, 3.6rem)", lineHeight: 1.12, color: "#2e2820", fontWeight: 400, marginBottom: "32px" }}>
              Vi har funnits<br /><em>här sedan 1996</em>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.05rem", lineHeight: 1.85, color: "#5c5048", marginBottom: "24px", fontWeight: 300 }}>
              Olivia är ett behandlingshem i öppenvårdsform för kvinnor från 18 år. Vi tar emot kvinnor som behöver stöd att hitta balans i livet – ofta i samband med överkonsumtion av alkohol, mediciner eller droger, och de utmaningar som finns bakom.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.05rem", lineHeight: 1.85, color: "#5c5048", marginBottom: "24px", fontWeight: 300 }}>
              Hos oss kombineras struktur med frihet. Behandlingen pågår vardagar 8:30–15:00 och liknar en heldygnsbehandling – men du sover hemma.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.05rem", lineHeight: 1.85, color: "#5c5048", fontWeight: 300 }}>
              Vår metod är eklektisk och grundar sig i kognitiva och psykodynamiska perspektiv, alltid med traumamedveten omsorg i centrum. Vi är belägna vid Östermälarstrand i Västerås, med tillstånd från IVO och 16 vårdplatser.
            </p>
          </FadeIn>
        </div>
        <div>
          <FadeIn delay={0.15}>
            <div style={{
              width: "100%", height: "420px", borderRadius: "4px", overflow: "hidden",
              background: "linear-gradient(160deg, #b8a88a 0%, #9a8870 40%, #7a8f6e 100%)",
              position: "relative", marginBottom: "32px",
            }}>
              <svg viewBox="0 0 400 420" style={{ width: "100%", height: "100%" }} preserveAspectRatio="xMidYMid slice">
                <defs>
                  <linearGradient id="roomGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#e8ddd0" />
                    <stop offset="100%" stopColor="#c4b49a" />
                  </linearGradient>
                </defs>
                <rect width="400" height="420" fill="url(#roomGrad)" />
                {/* Window light */}
                <rect x="280" y="40" width="100" height="160" fill="rgba(255,240,200,0.5)" />
                <rect x="285" y="45" width="90" height="150" fill="rgba(255,245,210,0.6)" />
                {/* Floor */}
                <rect x="0" y="320" width="400" height="100" fill="#b09a82" />
                {/* Simple chair */}
                <rect x="60" y="240" width="100" height="80" rx="2" fill="#8a7060" />
                <rect x="60" y="200" width="100" height="50" rx="2" fill="#9a8070" />
                <rect x="60" y="315" width="15" height="30" fill="#7a6050" />
                <rect x="145" y="315" width="15" height="30" fill="#7a6050" />
                {/* Plant */}
                <rect x="310" y="280" width="20" height="40" fill="#8a7060" />
                <ellipse cx="320" cy="250" rx="35" ry="45" fill="#6a8060" />
                <ellipse cx="305" cy="260" rx="20" ry="30" fill="#7a9070" />
                <ellipse cx="338" cy="255" rx="18" ry="28" fill="#5a7050" />
                {/* Light rays */}
                <rect x="280" y="40" width="3" height="300" fill="rgba(255,240,180,0.08)" transform="rotate(15 280 40)" />
                <rect x="300" y="40" width="2" height="300" fill="rgba(255,240,180,0.06)" transform="rotate(15 300 40)" />
                <rect width="400" height="420" fill="rgba(200,175,145,0.12)" />
              </svg>
            </div>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              {[
                { n: "Sedan 1996", l: "Beprövad erfarenhet" },
                { n: "16 platser", l: "Litet & personligt" },
                { n: "~1 år", l: "Genomsnittlig behandling" },
              ].map((s, i) => (
                <StatCard key={i} number={s.n} label={s.l} delay={0.1 * i} />
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  </section>
);

const MetodSection = () => {
  const treatments = [
    { title: "Individuella samtal", desc: "Personlig terapi anpassad till din historia och dina mål." },
    { title: "Gruppterapi", desc: "Gemensam bearbetning i ett tryggt och stöttande sammanhang." },
    { title: "Massage & rörelse", desc: "Kroppen som en del av läkningsprocessen – yoga och massage." },
    { title: "NADA-akupunktur", desc: "Avslappning och stressreglering genom beprövad akupunkturmetod." },
    { title: "Temagrupper", desc: "Strukturerade samtal kring relationer, känslor och återhämtning." },
    { title: "Hästunderstödd terapi", desc: "Unik behandling med Gledi, vår islandshäst, som terapipartner." },
  ];
  return (
    <section id="metod" style={{ background: "#2e2820", padding: "130px 0", position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute", top: "20%", right: "-5%",
        width: "500px", height: "500px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(160,120,85,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 60px" }}>
        <FadeIn>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "80px", flexWrap: "wrap", gap: "32px" }}>
            <div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a07855", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ display: "inline-block", width: "28px", height: "1px", background: "#a07855" }} />
                Oliviametoden
              </p>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(2.4rem, 3.5vw, 3.6rem)", lineHeight: 1.12, color: "#f0e8dc", fontWeight: 400 }}>
                Behandling som<br /><em>utgår från hela dig</em>
              </h2>
            </div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", lineHeight: 1.8, color: "#b0a090", maxWidth: "360px", fontWeight: 300 }}>
              Vi arbetar eklektiskt – med kognitiva och psykodynamiska verktyg, traumabehandling, och kroppen som en del av läkningsprocessen.
            </p>
          </div>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "2px" }}>
          {treatments.map((t, i) => (
            <FadeIn key={i} delay={0.08 * i}>
              <div
                style={{
                  padding: "44px 36px", background: "rgba(255,255,255,0.04)",
                  borderTop: "1px solid rgba(255,255,255,0.08)",
                  transition: "background 0.4s",
                  cursor: "default",
                }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(160,120,85,0.12)"}
                onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.04)"}
              >
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#a07855", marginBottom: "16px" }}>
                  0{i + 1}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.4rem", color: "#f0e8dc", fontWeight: 400, marginBottom: "14px" }}>
                  {t.title}
                </h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.92rem", lineHeight: 1.75, color: "#887870", fontWeight: 300 }}>
                  {t.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const HorseSection = () => (
  <section style={{
    background: "linear-gradient(135deg, #e8ddd0 0%, #d4c8b5 50%, #c2b5a0 100%)",
    padding: "130px 0", position: "relative", overflow: "hidden",
  }}>
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 60px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
        <FadeIn>
          <div style={{
            width: "100%", height: "560px", borderRadius: "4px", overflow: "hidden",
            background: "linear-gradient(180deg, #a09080 0%, #7a8a70 50%, #6a7a60 100%)",
            position: "relative",
          }}>
            <svg viewBox="0 0 500 560" style={{ width: "100%", height: "100%" }} preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="fieldGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#9ab0d0" />
                  <stop offset="35%" stopColor="#b8c8a8" />
                  <stop offset="100%" stopColor="#7a9065" />
                </linearGradient>
                <linearGradient id="horseGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#5a4535" />
                  <stop offset="100%" stopColor="#3d2f22" />
                </linearGradient>
                <filter id="softBlur">
                  <feGaussianBlur stdDeviation="2" />
                </filter>
              </defs>
              <rect width="500" height="560" fill="url(#fieldGrad)" />
              {/* Sky clouds */}
              <ellipse cx="150" cy="80" rx="90" ry="30" fill="rgba(255,255,255,0.25)" filter="url(#softBlur)" />
              <ellipse cx="380" cy="60" rx="70" ry="22" fill="rgba(255,255,255,0.2)" filter="url(#softBlur)" />
              {/* Rolling meadow */}
              <ellipse cx="250" cy="520" rx="350" ry="120" fill="#6a8a55" />
              <ellipse cx="50" cy="480" rx="200" ry="80" fill="#5a7a45" />
              {/* Distant trees */}
              {[50, 120, 350, 420, 460].map((x, i) => (
                <g key={i}>
                  <rect x={x} y={300 + i * 5} width={5 + i} height={80 - i * 5} fill="#3a5530" opacity="0.7" />
                  <ellipse cx={x + 3 + i / 2} cy={295 + i * 5} rx={18 + i * 2} ry={28 + i * 2} fill="#4a6840" opacity="0.75" />
                </g>
              ))}
              {/* Fence */}
              {[80, 130, 180, 230, 280].map((x, i) => (
                <rect key={i} x={x} y={380} width={4} height={50} fill="#8a7060" />
              ))}
              <rect x="80" y="395" width="204" height="6" rx="2" fill="#8a7060" />
              <rect x="80" y="418" width="204" height="5" rx="2" fill="#7a6050" />
              {/* Horse – large, centered */}
              <g transform="translate(180, 310)">
                {/* Body */}
                <ellipse cx="85" cy="80" rx="80" ry="42" fill="url(#horseGrad)" />
                {/* Neck */}
                <ellipse cx="145" cy="52" rx="28" ry="38" fill="#4a3828" transform="rotate(-15 145 52)" />
                {/* Head */}
                <ellipse cx="168" cy="28" rx="22" ry="16" fill="#3d2f22" transform="rotate(-10 168 28)" />
                {/* Eye */}
                <circle cx="176" cy="24" r="3" fill="#1a1210" />
                <circle cx="177" cy="23" r="1" fill="rgba(255,255,255,0.3)" />
                {/* Nostril */}
                <ellipse cx="182" cy="30" rx="3" ry="2" fill="#2a1f18" />
                {/* Mane */}
                <path d="M 140 20 Q 130 10 120 18 Q 130 25 128 35 Q 118 30 116 40 Q 130 42 132 52" fill="#2a1f18" />
                {/* Legs */}
                <rect x="42" y="116" width="14" height="70" rx="6" fill="#3a2a1e" />
                <rect x="65" y="118" width="13" height="68" rx="6" fill="#3a2a1e" />
                <rect x="100" y="116" width="14" height="70" rx="6" fill="#3a2a1e" />
                <rect x="122" y="114" width="13" height="68" rx="6" fill="#3a2a1e" />
                {/* Hooves */}
                <ellipse cx="49" cy="188" rx="8" ry="4" fill="#1a1210" />
                <ellipse cx="72" cy="186" rx="7" ry="4" fill="#1a1210" />
                <ellipse cx="107" cy="188" rx="8" ry="4" fill="#1a1210" />
                <ellipse cx="128" cy="186" rx="7" ry="4" fill="#1a1210" />
                {/* Tail */}
                <path d="M 10 80 Q -15 70 -10 50 Q -5 65 5 75 Q -8 60 2 45" stroke="#2a1f18" strokeWidth="4" fill="none" strokeLinecap="round" />
                <path d="M 8 85 Q -18 85 -15 100 Q -5 88 5 90" stroke="#2a1f18" strokeWidth="3" fill="none" strokeLinecap="round" />
              </g>
              {/* Grass texture */}
              <rect width="500" height="560" fill="rgba(180,160,130,0.06)" />
              {/* Warm light overlay */}
              <radialGradient id="sunGlow" cx="80%" cy="20%" r="50%">
                <stop offset="0%" stopColor="rgba(255,230,160,0.18)" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
              <rect width="500" height="560" fill="url(#sunGlow)" />
            </svg>
          </div>
        </FadeIn>
        <div>
          <FadeIn delay={0.1}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a07855", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ display: "inline-block", width: "28px", height: "1px", background: "#a07855" }} />
              Hästunderstödd terapi
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(2.2rem, 3vw, 3.2rem)", lineHeight: 1.15, color: "#2e2820", fontWeight: 400, marginBottom: "30px" }}>
              Gledi –<br /><em>vår islandshäst</em><br />och terapipartner
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.05rem", lineHeight: 1.85, color: "#5c5048", marginBottom: "24px", fontWeight: 300 }}>
              I mötet med hästen uppstår något unikt. Hästunderstödd terapi (HUT) är ett komplement till övrig behandling och riktar sig till dig som kan ha nytta av arbete med gränssättning, stressreglering, anknytning och traumabearbetning.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.05rem", lineHeight: 1.85, color: "#5c5048", fontWeight: 300 }}>
              Gledi, vår islandshäst född 2007, är en central del av denna del av behandlingen. Hästar kommunicerar ärligt och direkt – och ger oss möjligheten att möta oss själva på ett nytt sätt.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div style={{
              marginTop: "44px", padding: "30px 36px",
              borderLeft: "2px solid #a07855",
              background: "rgba(160,120,85,0.07)",
            }}>
              <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.2rem", lineHeight: 1.6, color: "#3d3530", fontStyle: "italic", margin: 0 }}>
                "Hästar kommunicerar utan att döma. Det skapar en trygghet som är svår att hitta någon annanstans."
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  </section>
);

const ScheduleSection = () => {
  const [activeDay, setActiveDay] = useState(0);
  const days = [
    {
      day: "Måndag", short: "Mån",
      items: ["Frukost", "Morgonmöte", "Massage", "Samtalstider", "Lunch", "Promenad 2,5 km", "Avslutning"],
      color: "#7a9065",
    },
    {
      day: "Tisdag", short: "Tis",
      items: ["Frukost", "Morgonmöte", "Temagrupp", "Samtalstider", "Lunch", "Avslappning / NADA", "Terapigrupp", "Avslutning"],
      color: "#8a7a9a",
    },
    {
      day: "Onsdag", short: "Ons",
      items: ["Frukost", "Morgonmöte", "Temagrupp", "Samtalstider", "Lunch", "Yoga", "Avslutning"],
      color: "#a07855",
    },
    {
      day: "Torsdag", short: "Tor",
      items: ["Frukost", "Morgonmöte", "Samtalstider", "Rörelse", "Lunch", "NADA", "Avslutning"],
      color: "#7a8f8a",
    },
    {
      day: "Fredag", short: "Fre",
      items: ["Frukost", "Morgonmöte", "Samtalstider", "Städ / Massage / Kallbad", "Lunch", "Massage", "Fredagsaktivitet", "Avslutning"],
      color: "#9a7065",
    },
  ];
  return (
    <section id="schema" style={{ background: "#f0ebe3", padding: "130px 0" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 60px" }}>
        <FadeIn>
          <div style={{ marginBottom: "64px" }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a07855", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ display: "inline-block", width: "28px", height: "1px", background: "#a07855" }} />
              Veckans struktur
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(2.4rem, 3.5vw, 3.6rem)", lineHeight: 1.12, color: "#2e2820", fontWeight: 400 }}>
              En dag med <em>mening och riktning</em>
            </h2>
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div style={{ display: "flex", gap: "0", marginBottom: "48px", borderBottom: "1px solid rgba(61,53,48,0.12)" }}>
            {days.map((d, i) => (
              <button key={i} onClick={() => setActiveDay(i)} style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem",
                letterSpacing: "0.08em", textTransform: "uppercase",
                padding: "14px 28px", background: "none", border: "none",
                borderBottom: activeDay === i ? `2px solid ${d.color}` : "2px solid transparent",
                color: activeDay === i ? d.color : "#8a7a6a",
                cursor: "pointer", transition: "all 0.3s",
                marginBottom: "-1px",
              }}>
                {d.short}
              </button>
            ))}
          </div>
          <div>
            <div style={{ marginBottom: "20px" }}>
              <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "2rem", color: "#2e2820", fontWeight: 400, marginBottom: "32px" }}>
                {days[activeDay].day}
              </h3>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {days[activeDay].items.map((item, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: "24px",
                  padding: "18px 0",
                  borderBottom: i < days[activeDay].items.length - 1 ? "1px solid rgba(61,53,48,0.08)" : "none",
                }}>
                  <div style={{
                    width: "28px", height: "28px", borderRadius: "50%",
                    background: days[activeDay].color, display: "flex",
                    alignItems: "center", justifyContent: "center", flexShrink: 0,
                    opacity: 0.8,
                  }}>
                    <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "white" }} />
                  </div>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: "#4a3d33", fontWeight: 300, letterSpacing: "0.02em" }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const CostSection = () => (
  <section style={{ background: "#3d3530", padding: "100px 0" }}>
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 60px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
        <FadeIn>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a07855", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ display: "inline-block", width: "28px", height: "1px", background: "#a07855" }} />
            Kostnader
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(2.2rem, 3vw, 3rem)", lineHeight: 1.15, color: "#f0e8dc", fontWeight: 400 }}>
            Finansiering<br /><em>via kommunen</em>
          </h2>
        </FadeIn>
        <FadeIn delay={0.15}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.05rem", lineHeight: 1.85, color: "#b0a090", marginBottom: "28px", fontWeight: 300 }}>
            Placering hos Olivia finansieras i de flesta fall via socialtjänstens försorg (SoL).
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {[
              "Behandlingsprogram ingår i priset",
              "Mat och drogtestning ingår",
              "Gymkort och aktiviteter ingår",
              "Alla placeringar inleds med 14 dagars prövotid",
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#a07855", flexShrink: 0 }} />
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.95rem", color: "#c0b0a0", fontWeight: 300 }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  </section>
);

const TeamSection = () => {
  const team = [
    { name: "Annika Allared", title: "Verksamhetschef", bio: "Socionom och missbruksspecialist, certifierad i hästunderstödd terapi och EMDR. Har arbetat med klienter sedan 1996 och varit en del av Olivia sedan 2001.", initials: "AA", color: "#8a7a6a" },
    { name: "Agneta Semb", title: "Biträdande verksamhetschef", bio: "Socionom och legitimerad psykoterapeut, utbildad i EMDR och affektiv terapi. På Olivia sedan 2004.", initials: "AS", color: "#7a8f8a" },
    { name: "Marita Jansson", title: "Behandlingssamordnare", bio: "Fritidspedagog, steg-1-terapeut och miljöterapeut, utbildad i akupunktur och exponeringsterapi. På Olivia sedan 2006.", initials: "MJ", color: "#9a8070" },
    { name: "Malin Kättström", title: "Behandlare", bio: "Legitimerad sjuksköterska, specialistutbildad, steg-1-terapeut och certifierad i HUT. På Olivia sedan 2017.", initials: "MK", color: "#7a9065" },
    { name: "Sofia Jynnesjö", title: "Behandlare", bio: "Beteendevetare med utbildning i existentiell och kognitiv beteendeterapi. På Olivia sedan 2023.", initials: "SJ", color: "#a07855" },
  ];
  return (
    <section id="team" style={{ background: "#f8f3ec", padding: "130px 0" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 60px" }}>
        <FadeIn>
          <div style={{ marginBottom: "70px" }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a07855", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ display: "inline-block", width: "28px", height: "1px", background: "#a07855" }} />
              Teamet
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(2.4rem, 3.5vw, 3.6rem)", lineHeight: 1.12, color: "#2e2820", fontWeight: 400 }}>
              Erfarna människor –<br /><em>med hjärtat på rätt ställe</em>
            </h2>
          </div>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
          {team.map((member, i) => (
            <FadeIn key={i} delay={0.08 * i}>
              <div
                style={{
                  background: "white", padding: "40px 32px",
                  borderRadius: "4px", border: "1px solid rgba(180,155,120,0.15)",
                  transition: "transform 0.4s ease, box-shadow 0.4s ease",
                  cursor: "default",
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 20px 60px rgba(61,53,48,0.08)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{
                  width: "60px", height: "60px", borderRadius: "50%",
                  background: member.color, display: "flex",
                  alignItems: "center", justifyContent: "center",
                  marginBottom: "22px",
                }}>
                  <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.1rem", color: "rgba(255,255,255,0.9)", fontStyle: "italic" }}>
                    {member.initials}
                  </span>
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.2rem", color: "#2e2820", fontWeight: 500, marginBottom: "4px" }}>
                  {member.name}
                </h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "#a07855", marginBottom: "16px" }}>
                  {member.title}
                </p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", lineHeight: 1.75, color: "#7a6a5a", fontWeight: 300 }}>
                  {member.bio}
                </p>
              </div>
            </FadeIn>
          ))}
          <FadeIn delay={0.4}>
            <div style={{
              background: "linear-gradient(135deg, #e8ddd0, #d4c8b5)",
              padding: "40px 32px", borderRadius: "4px",
              display: "flex", flexDirection: "column", justifyContent: "center",
            }}>
              <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "2.5rem", marginBottom: "16px" }}>🐕</div>
              <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.2rem", color: "#2e2820", fontWeight: 500, marginBottom: "8px" }}>
                Ylva & Polly
              </h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "#a07855", marginBottom: "16px" }}>
                Terapihundar
              </p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", lineHeight: 1.75, color: "#5c5048", fontWeight: 300 }}>
                Terapihundarna Ylva och Polly är också en del av teamet – och bidrar med värme, närvaro och lugn till varje dag.
              </p>
            </div>
          </FadeIn>
        </div>
        <FadeIn delay={0.2}>
          <div style={{
            marginTop: "56px", padding: "36px 44px",
            background: "rgba(160,120,85,0.07)",
            borderRadius: "4px", border: "1px solid rgba(160,120,85,0.15)",
          }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#a07855", marginBottom: "12px" }}>
              Handledning & kompetensutveckling
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.95rem", lineHeight: 1.8, color: "#5c5048", margin: 0, fontWeight: 300 }}>
              Personalen handleds regelbundet av legitimerad psykoterapeut Ann-Sofie Andersson, varannan vecka. För hästunderstödd terapi sker handledning med Christine Wadefjord.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const ContactSection = () => (
  <section id="kontakt" style={{ background: "linear-gradient(135deg, #2e2820 0%, #3d3530 60%, #4a403a 100%)", padding: "130px 0" }}>
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 60px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "start" }}>
        <div>
          <FadeIn>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a07855", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ display: "inline-block", width: "28px", height: "1px", background: "#a07855" }} />
              Kontakt
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(2.4rem, 3.5vw, 3.6rem)", lineHeight: 1.12, color: "#f0e8dc", fontWeight: 400, marginBottom: "28px" }}>
              Välkommen att<br /><em>höra av dig</em>
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.05rem", lineHeight: 1.85, color: "#b0a090", fontWeight: 300, marginBottom: "48px" }}>
              Har du frågor om behandlingen eller vill göra en placeringsförfrågan? Kontakta oss gärna – vi svarar på vardagar 8:30–15:00.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {[
                { label: "Adress", value: "Regattagatan 35, 723 48 Västerås" },
                { label: "Telefon", value: "021-80 44 36" },
                { label: "E-post", value: "oliviaab@telia.com" },
                { label: "Öppettider", value: "Måndag–Fredag, 8:30–15:00" },
              ].map((item, i) => (
                <div key={i}>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#a07855", marginBottom: "4px" }}>
                    {item.label}
                  </div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: "#c8b8a8", fontWeight: 300 }}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
        <FadeIn delay={0.15}>
          <div style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "4px", padding: "52px 44px",
          }}>
            <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.6rem", color: "#f0e8dc", fontWeight: 400, marginBottom: "32px" }}>
              Skicka en förfrågan
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {[
                { label: "Namn", placeholder: "Ditt namn", type: "text" },
                { label: "E-post", placeholder: "din@epost.se", type: "email" },
                { label: "Telefon", placeholder: "070-000 00 00", type: "tel" },
              ].map((field, i) => (
                <div key={i}>
                  <label style={{ display: "block", fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#a07855", marginBottom: "8px" }}>
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    style={{
                      width: "100%", padding: "14px 16px",
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: "2px", color: "#d0c0b0",
                      fontFamily: "'DM Sans', sans-serif", fontSize: "0.95rem",
                      outline: "none", boxSizing: "border-box",
                      transition: "border-color 0.3s",
                    }}
                    onFocus={e => e.target.style.borderColor = "rgba(160,120,85,0.6)"}
                    onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.12)"}
                  />
                </div>
              ))}
              <div>
                <label style={{ display: "block", fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#a07855", marginBottom: "8px" }}>
                  Meddelande
                </label>
                <textarea
                  placeholder="Berätta gärna kort om er förfrågan..."
                  rows={4}
                  style={{
                    width: "100%", padding: "14px 16px",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: "2px", color: "#d0c0b0",
                    fontFamily: "'DM Sans', sans-serif", fontSize: "0.95rem",
                    outline: "none", resize: "vertical", boxSizing: "border-box",
                    transition: "border-color 0.3s",
                  }}
                  onFocus={e => e.target.style.borderColor = "rgba(160,120,85,0.6)"}
                  onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.12)"}
                />
              </div>
              <button style={{
                background: "#a07855", color: "#f5ede2",
                fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem",
                letterSpacing: "0.1em", textTransform: "uppercase",
                padding: "16px 34px", border: "none", borderRadius: "2px",
                cursor: "pointer", transition: "background 0.3s, transform 0.2s",
                marginTop: "8px",
              }}
                onMouseEnter={e => { e.target.style.background = "#8a6845"; e.target.style.transform = "translateY(-1px)"; }}
                onMouseLeave={e => { e.target.style.background = "#a07855"; e.target.style.transform = "translateY(0)"; }}
              >
                Skicka förfrågan
              </button>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer style={{ background: "#211d19", padding: "60px 0 40px" }}>
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 60px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "48px", flexWrap: "wrap", gap: "32px" }}>
        <div>
          <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.6rem", color: "#f0e8dc", fontStyle: "italic", marginBottom: "12px" }}>
            Olivia
          </div>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#7a6a5a", lineHeight: 1.7, maxWidth: "280px", fontWeight: 300 }}>
            Strukturerad Öppenvård för Kvinnor AB<br />
            Regattagatan 35, 723 48 Västerås
          </p>
        </div>
        <div>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#a07855", marginBottom: "16px" }}>
            Kontakt
          </p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.88rem", color: "#7a6a5a", lineHeight: 2, fontWeight: 300 }}>
            021-80 44 36<br />
            oliviaab@telia.com<br />
            Mån–Fre 8:30–15:00
          </p>
        </div>
        <div>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#a07855", marginBottom: "16px" }}>
            Kvalitet & tillstånd
          </p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.88rem", color: "#7a6a5a", lineHeight: 2, fontWeight: 300 }}>
            Tillstånd från IVO<br />
            16 godkända vårdplatser<br />
            Medlem i Svenska Vård och Företagarförbundet
          </p>
        </div>
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "28px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "#4a3d33", fontWeight: 300 }}>
          © 2025 Olivia – Strukturerad Öppenvård för Kvinnor AB
        </p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "#4a3d33", fontStyle: "italic" }}>
          Med omsorg designad för trygghet och värdighet
        </p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#f5ede2" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400;1,500&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { background: #f5ede2; }
        ::placeholder { color: rgba(200,180,160,0.5) !important; }
        @media (max-width: 768px) {
          nav { padding: 16px 24px !important; }
          nav > div:last-child { display: none; }
        }
      `}</style>
      <Nav />
      <Hero />
      <AboutSection />
      <MetodSection />
      <HorseSection />
      <ScheduleSection />
      <CostSection />
      <TeamSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
