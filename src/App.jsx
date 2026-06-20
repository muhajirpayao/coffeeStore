import { useState, useEffect, useRef } from "react";

const IMG = {
  heroBg:    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1800&q=85&auto=format&fit=crop",
  coffeePour:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80&auto=format&fit=crop",
  latteCup:  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=700&q=80&auto=format&fit=crop",
  matchaCup: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=700&q=80&auto=format&fit=crop",
  coldBrew:  "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700&q=80&auto=format&fit=crop",
  icedCoffee:"https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=700&q=80&auto=format&fit=crop",
  mocha:     "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=700&q=80&auto=format&fit=crop",
  fries:     "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=700&q=80&auto=format&fit=crop",
  shopAtmos: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&q=80&auto=format&fit=crop",
  beans:     "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=900&q=80&auto=format&fit=crop",
  siomai:    "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=700&q=80&auto=format&fit=crop",
  matcha:    "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=700&q=80&auto=format&fit=crop",
  splashBg:  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1400&q=85&auto=format&fit=crop",
  craft:     "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1000&q=80&auto=format&fit=crop",
};

/* ─── Design tokens ─── */
const T = {
  espresso:  "#0D0A08",
  roast:     "#1C1410",
  bark:      "#2E2018",
  amber:     "#C8972A",
  amberLt:   "#E8BC5A",
  amberDim:  "#9A7220",
  parchment: "#F5EDD6",
  cream:     "#EFE4CB",
  fog:       "#8A8070",
  fogLt:     "#B0A090",
  white:     "#FFFFFF",
  border:    "rgba(200,151,42,0.18)",
  borderHov: "rgba(200,151,42,0.55)",
};

const MENU_SECTIONS = [
  {
    id: "hot", label: "Hot Coffee", icon: "☕", note: null,
    items: [
      { img: IMG.latteCup,   name: "Americano",         price: "₱89",         badge: null },
      { img: IMG.mocha,      name: "Caramel Macchiato", price: "₱89",         badge: null },
      { img: IMG.coffeePour, name: "Cappuccino",        price: "₱89",         badge: null },
      { img: IMG.latteCup,   name: "Spanish Latte",     price: "₱89",         badge: "Bestseller" },
      { img: IMG.mocha,      name: "Mocha",             price: "₱89",         badge: null },
    ],
  },
  {
    id: "iced", label: "Iced Coffee", icon: "🧊", note: "16oz · 22oz",
    items: [
      { img: IMG.icedCoffee, name: "Iced Americano",     price: "₱89 · ₱99", badge: null },
      { img: IMG.coldBrew,   name: "Iced Cappuccino",    price: "₱89 · ₱99", badge: null },
      { img: IMG.icedCoffee, name: "Iced Caramel Mac.",  price: "₱89 · ₱99", badge: null },
      { img: IMG.latteCup,   name: "Iced Spanish Latte", price: "₱89 · ₱99", badge: "Popular" },
      { img: IMG.mocha,      name: "Iced Mocha",         price: "₱89 · ₱99", badge: null },
    ],
  },
  {
    id: "noncoffee", label: "Non-Coffee", icon: "🍵", note: "Iced 16oz · 22oz",
    items: [
      { img: IMG.matchaCup,  name: "Matcha Latte",        price: "₱89 · ₱99", badge: "Popular" },
      { img: IMG.icedCoffee, name: "Icy Choco",           price: "₱89 · ₱99", badge: null },
      { img: IMG.coldBrew,   name: "Blueberry Milk",      price: "₱89 · ₱99", badge: null },
      { img: IMG.latteCup,   name: "Strawberry Milk",     price: "₱89 · ₱99", badge: "Popular" },
      { img: IMG.matchaCup,  name: "Green Apple Milk",    price: "₱89 · ₱99", badge: null },
      { img: IMG.icedCoffee, name: "Blueberry Soda",      price: "₱59 · ₱69", badge: null },
      { img: IMG.coldBrew,   name: "Green Apple Soda",    price: "₱59 · ₱69", badge: null },
      { img: IMG.icedCoffee, name: "Strawberry Soda",     price: "₱59 · ₱69", badge: null },
      { img: IMG.matchaCup,  name: "Chamomile Tea",       price: "₱49",        badge: null },
      { img: IMG.matcha,     name: "Matcha Latte (Hot)",  price: "₱89",        badge: null },
      { img: IMG.mocha,      name: "Choco (Hot)",         price: "₱89",        badge: null },
    ],
  },
  {
    id: "rice", label: "Rice Meals", icon: "🍚", note: null,
    items: [
      { img: IMG.siomai, name: "Hotsilog",            price: "₱89",  badge: null },
      { img: IMG.siomai, name: "Longsilog",           price: "₱89",  badge: null },
      { img: IMG.siomai, name: "Siomaisilog",         price: "₱89",  badge: null },
      { img: IMG.fries,  name: "Hungarian with Rice", price: "₱129", badge: "Premium" },
    ],
  },
  {
    id: "snacks", label: "Snacks", icon: "🍟", note: null,
    items: [
      { img: IMG.fries,     name: "French Fries",        price: "₱49", badge: null, sub: "BBQ · Cheese · Sour Cream" },
      { img: IMG.siomai,    name: "Siomai",              price: "₱49", badge: null },
      { img: IMG.siomai,    name: "Kikiam / Fish Ball",  price: "₱29", badge: null },
      { img: IMG.matchaCup, name: "Mango Graham",        price: "₱89", badge: null },
      { img: IMG.mocha,     name: "Cookies & Cream Graham", price: "₱89", badge: null },
      { img: IMG.matcha,    name: "Matcha Graham",       price: "₱89", badge: null },
    ],
  },
];

const REVIEWS = [
  { name: "Norhibah",      initial: "N", stars: 5, date: "Jun 2026", text: "Sarap ng iced matcha latte! Babalik talaga ako dito." },
  { name: "Khadeem",       initial: "K", stars: 5, date: "May 2026", text: "DILISH. Everything on the menu hits just right." },
  { name: "Shin",          initial: "S", stars: 4, date: "May 2026", text: "Drinks are great for the price — consistently good every visit." },
  { name: "Rhedz Alisane", initial: "R", stars: 5, date: "Apr 2026", text: "Food: 5★ · Service: 5★ — Amazing experience, will come back!" },
];

/* ─── Hooks ─── */
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, vis];
}

function useIsMobile() {
  const [mob, setMob] = useState(window.innerWidth < 768);
  useEffect(() => {
    const h = () => setMob(window.innerWidth < 768);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return mob;
}

function FadeUp({ children, delay = 0, style = {} }) {
  const [ref, vis] = useInView();
  return (
    <div ref={ref} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.75s ${delay}s ease, transform 0.75s ${delay}s ease`,
      ...style,
    }}>
      {children}
    </div>
  );
}

function CountUp({ to, suffix = "" }) {
  const [ref, vis] = useInView();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!vis) return;
    let v = 0;
    const id = setInterval(() => {
      v += Math.ceil(to / 24);
      if (v >= to) { setN(to); clearInterval(id); } else setN(v);
    }, 44);
    return () => clearInterval(id);
  }, [vis, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

/* ─── Splash Screen ─── */
function SplashScreen({ onEnter }) {
  const [leaving, setLeaving] = useState(false);
  const handleEnter = () => {
    setLeaving(true);
    setTimeout(onEnter, 650);
  };
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 999,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      background: T.espresso,
      opacity: leaving ? 0 : 1,
      transform: leaving ? "scale(1.03)" : "scale(1)",
      transition: "opacity 0.65s ease, transform 0.65s ease",
      overflow: "hidden",
    }}>
      <img src={IMG.splashBg} alt="" aria-hidden style={{
        position: "absolute", inset: 0, width: "100%", height: "100%",
        objectFit: "cover", filter: "brightness(0.15) saturate(0.3) sepia(0.4)",
      }} />
      {/* soft vignette overlay */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse at center, transparent 30%, rgba(13,10,8,0.85) 100%)",
        pointerEvents: "none",
      }} />

      {/* concentric rings */}
      {[300, 220, 150].map((s, i) => (
        <div key={i} style={{
          position: "absolute", width: s, height: s, borderRadius: "50%",
          border: `1px solid rgba(200,151,42,${0.06 + i * 0.03})`,
          top: "50%", left: "50%",
          transform: "translate(-50%, -50%) translateY(-18px)",
          pointerEvents: "none",
        }} />
      ))}

      {/* logo */}
      <div style={{
        position: "relative", zIndex: 2,
        display: "flex", flexDirection: "column", alignItems: "center",
        animation: "splashIn 1s 0.15s both",
      }}>
        <div style={{
          width: 86, height: 86, borderRadius: "50%",
          background: T.roast,
          border: `1px solid rgba(200,151,42,0.4)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: 22, position: "relative",
        }}>
          <div style={{
            position: "absolute", inset: -8, borderRadius: "50%",
            border: "1px solid rgba(200,151,42,0.12)",
          }} />
          <img src={IMG.latteCup} alt="" style={{
            width: 56, height: 56, borderRadius: "50%", objectFit: "cover",
            filter: "brightness(0.85) saturate(0.7)",
          }} />
        </div>
        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(1.8rem, 7vw, 2.6rem)",
          fontWeight: 300, color: T.parchment,
          letterSpacing: "0.08em", textAlign: "center",
          lineHeight: 1.12, margin: 0,
        }}>
          30th Street<br />Coffee
        </p>
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 9, letterSpacing: "0.4em",
          color: T.amber, textTransform: "uppercase",
          marginTop: 10, textAlign: "center",
        }}>
          Zamboanga City
        </p>
      </div>

      {/* tagline */}
      <p style={{
        position: "relative", zIndex: 2,
        fontFamily: "'Cormorant Garamond', serif",
        fontStyle: "italic", fontSize: 15,
        color: "rgba(245,237,214,0.4)",
        textAlign: "center", marginTop: 20, marginBottom: 38,
        letterSpacing: "0.03em",
        animation: "splashIn 1s 0.35s both",
      }}>
        "Where every sip tells a story"
      </p>

      {/* CTA */}
      <button onClick={handleEnter} style={{
        position: "relative", zIndex: 2,
        background: T.amber, color: T.espresso,
        border: "none", padding: "15px 48px",
        borderRadius: 2,
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 12, fontWeight: 600,
        letterSpacing: "0.16em", textTransform: "uppercase",
        cursor: "pointer",
        animation: "splashIn 1s 0.55s both",
        transition: "background 0.2s, transform 0.15s",
      }}
        onMouseEnter={e => { e.currentTarget.style.background = T.amberLt; e.currentTarget.style.transform = "translateY(-2px)"; }}
        onMouseLeave={e => { e.currentTarget.style.background = T.amber; e.currentTarget.style.transform = "translateY(0)"; }}
      >
        Get Started
      </button>

      {/* page dots */}
      <div style={{
        position: "relative", zIndex: 2,
        display: "flex", gap: 8, marginTop: 30,
        animation: "splashIn 1s 0.7s both",
      }}>
        <div style={{ width: 20, height: 4, borderRadius: 2, background: T.amber }} />
        <div style={{ width: 4, height: 4, borderRadius: "50%", background: "rgba(200,151,42,0.22)" }} />
        <div style={{ width: 4, height: 4, borderRadius: "50%", background: "rgba(200,151,42,0.22)" }} />
      </div>
    </div>
  );
}

/* ─── Hamburger ─── */
function Burger({ open }) {
  return (
    <div style={{ width: 20, height: 14, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      {[0, 1, 2].map(i => (
        <span key={i} style={{
          display: "block", height: 1.5, borderRadius: 1,
          background: T.parchment, transformOrigin: "center",
          transition: "all 0.28s ease",
          transform: open ? i === 0 ? "translateY(6.25px) rotate(45deg)" : i === 2 ? "translateY(-6.25px) rotate(-45deg)" : "scaleX(0)" : "none",
          opacity: open && i === 1 ? 0 : 1,
        }} />
      ))}
    </div>
  );
}

/* ─── Drawer ─── */
function Drawer({ open, onClose, scrollTo }) {
  const NAV = [
    { label: "Home", id: "hero" }, { label: "Menu", id: "menu" },
    { label: "Reviews", id: "reviews" }, { label: "Visit", id: "visit" },
  ];
  return (
    <>
      <div onClick={onClose} style={{
        position: "fixed", inset: 0, zIndex: 150,
        background: "rgba(13,10,8,0.7)",
        opacity: open ? 1 : 0, pointerEvents: open ? "all" : "none",
        transition: "opacity 0.3s", backdropFilter: open ? "blur(4px)" : "none",
      }} />
      <div style={{
        position: "fixed", top: 0, left: 0, bottom: 0, width: 272, zIndex: 200,
        background: T.roast,
        borderRight: `1px solid ${T.border}`,
        transform: open ? "translateX(0)" : "translateX(-100%)",
        transition: "transform 0.36s cubic-bezier(.4,0,.2,1)",
        display: "flex", flexDirection: "column",
      }}>
        <div style={{ padding: "1.6rem 1.5rem 1rem", borderBottom: `1px solid ${T.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.1rem", color: T.parchment, letterSpacing: "0.05em" }}>30th Street Coffee</p>
          <button onClick={onClose} style={{ background: "none", border: "none", color: T.fog, fontSize: 18, lineHeight: 1, padding: 4, cursor: "pointer" }}>✕</button>
        </div>
        <nav style={{ padding: "1.75rem 1.25rem", flex: 1 }}>
          {NAV.map((item) => (
            <button key={item.id} onClick={() => { scrollTo(item.id); onClose(); }}
              style={{
                display: "block", width: "100%",
                padding: "13px 14px", background: "none", border: "none",
                color: T.fogLt, fontSize: 14,
                fontFamily: "'DM Sans', sans-serif",
                letterSpacing: "0.07em", textTransform: "uppercase",
                textAlign: "left", cursor: "pointer",
                borderBottom: `1px solid rgba(200,151,42,0.07)`,
                transition: "color 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.color = T.parchment}
              onMouseLeave={e => e.currentTarget.style.color = T.fogLt}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div style={{ padding: "1.25rem 1.5rem", borderTop: `1px solid ${T.border}` }}>
          <a href="https://www.foodpanda.ph/restaurant/gce2/30th-street-coffee" target="_blank" rel="noreferrer"
            style={{ display: "block", background: T.amber, color: T.espresso, padding: "13px 0", borderRadius: 2, fontSize: 12, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", textDecoration: "none", textAlign: "center" }}>
            Order Now
          </a>
        </div>
      </div>
    </>
  );
}

/* ─── Menu Card ─── */
function MenuCard({ item, delay, isMobile }) {
  const [hov, setHov] = useState(false);
  return (
    <FadeUp delay={delay}>
      <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
        style={{
          background: T.roast,
          border: `1px solid ${hov ? T.borderHov : T.border}`,
          borderRadius: 4, overflow: "hidden",
          transform: hov && !isMobile ? "translateY(-6px)" : "none",
          transition: "all 0.32s ease",
          boxShadow: hov ? "0 20px 48px rgba(0,0,0,0.45)" : "none",
        }}>
        <div style={{ height: isMobile ? 148 : 168, overflow: "hidden", position: "relative" }}>
          <img src={item.img} alt={item.name} style={{
            width: "100%", height: "100%", objectFit: "cover",
            transform: hov ? "scale(1.08)" : "scale(1)",
            transition: "transform 0.65s ease",
            filter: "brightness(0.72) saturate(0.75)",
          }} />
          {item.badge && (
            <span style={{
              position: "absolute", top: 10, left: 10,
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 8, letterSpacing: "0.18em", textTransform: "uppercase",
              background: T.amber, color: T.espresso,
              padding: "4px 10px", borderRadius: 1, fontWeight: 700,
            }}>{item.badge}</span>
          )}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,10,8,0.7) 0%, transparent 50%)" }} />
        </div>
        <div style={{ padding: "1rem 1.1rem 1.15rem" }}>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: isMobile ? "1rem" : "1.05rem",
            fontWeight: 500, color: T.parchment,
            marginBottom: item.sub ? "0.2rem" : "0.35rem",
            lineHeight: 1.25,
          }}>{item.name}</p>
          {item.sub && <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: T.fog, marginBottom: "0.35rem", letterSpacing: "0.04em" }}>{item.sub}</p>}
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: T.amber, fontWeight: 500, letterSpacing: "0.04em" }}>{item.price}</p>
        </div>
      </div>
    </FadeUp>
  );
}

/* ─── Review Card ─── */
function ReviewCard({ r, delay }) {
  return (
    <FadeUp delay={delay}>
      <div style={{
        background: T.roast, border: `1px solid ${T.border}`,
        borderRadius: 4, padding: "1.5rem 1.4rem",
      }}>
        <div style={{ display: "flex", gap: 2, marginBottom: "0.9rem" }}>
          {[...Array(5)].map((_, i) => (
            <span key={i} style={{ fontSize: 11, color: i < r.stars ? T.amber : "rgba(200,151,42,0.2)" }}>★</span>
          ))}
        </div>
        <p style={{
          fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic",
          fontSize: 15, lineHeight: 1.8,
          color: "rgba(245,237,214,0.68)",
          marginBottom: "1.25rem",
        }}>"{r.text}"</p>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: "50%",
            background: T.bark,
            border: `1px solid ${T.border}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "'DM Sans', sans-serif", fontSize: 12,
            fontWeight: 600, color: T.amber, flexShrink: 0,
          }}>{r.initial}</div>
          <div>
            <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: T.parchment, fontWeight: 500 }}>{r.name}</p>
            <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: T.fog, marginTop: 2, letterSpacing: "0.04em" }}>{r.date}</p>
          </div>
        </div>
      </div>
    </FadeUp>
  );
}

/* ─── Menu Tabs ─── */
function MenuTabs({ sections, active, setActive, isMobile }) {
  return (
    <div style={{
      display: "flex", gap: 0,
      borderBottom: `1px solid ${T.border}`,
      marginBottom: "2.5rem",
      overflowX: "auto",
    }}>
      {sections.map(s => (
        <button key={s.id} onClick={() => setActive(s.id)}
          style={{
            padding: isMobile ? "10px 14px" : "11px 20px",
            background: "none", border: "none",
            borderBottom: `2px solid ${active === s.id ? T.amber : "transparent"}`,
            color: active === s.id ? T.parchment : T.fog,
            fontFamily: "'DM Sans', sans-serif",
            fontSize: isMobile ? 11 : 12,
            fontWeight: active === s.id ? 600 : 400,
            letterSpacing: "0.1em", textTransform: "uppercase",
            cursor: "pointer", transition: "all 0.22s",
            whiteSpace: "nowrap", marginBottom: -1,
          }}
          onMouseEnter={e => { if (active !== s.id) e.currentTarget.style.color = T.fogLt; }}
          onMouseLeave={e => { if (active !== s.id) e.currentTarget.style.color = T.fog; }}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}

/* ─── Eyebrow label ─── */
function Eyebrow({ text }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "0.8rem" }}>
      <div style={{ width: 28, height: 1, background: T.amber }} />
      <p style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 9, letterSpacing: "0.42em",
        color: T.amber, textTransform: "uppercase", fontWeight: 500,
      }}>{text}</p>
    </div>
  );
}

/* ─── MAIN APP ─── */
export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeMenu, setActiveMenu] = useState("hot");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isMobile = useIsMobile();
  const currentSection = MENU_SECTIONS.find(s => s.id === activeMenu);

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  useEffect(() => {
    document.body.style.overflow = drawerOpen || showSplash ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen, showSplash]);

  return (
    <div style={{ background: T.espresso, color: T.parchment, fontFamily: "'DM Sans', sans-serif", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=DM+Sans:wght@300;400;500;600&display=swap');
        *{margin:0;padding:0;box-sizing:border-box}
        html{scroll-behavior:smooth}
        ::-webkit-scrollbar{width:3px}
        ::-webkit-scrollbar-track{background:${T.espresso}}
        ::-webkit-scrollbar-thumb{background:${T.amber};border-radius:99px}
        button{cursor:pointer}
        @keyframes splashIn{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
        @keyframes heroIn{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
        @keyframes slowZoom{from{transform:scale(1)}to{transform:scale(1.06)}}
        @keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(8px)}}
        @keyframes barFill{from{width:0}to{width:var(--w)}}
      `}</style>

      {/* SPLASH */}
      {showSplash && <SplashScreen onEnter={() => setShowSplash(false)} />}

      {/* DRAWER */}
      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} scrollTo={scrollTo} />

      {/* ── NAV ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: isMobile ? "1rem 1.25rem" : "1.1rem 3rem",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        background: "rgba(13,10,8,0.88)",
        backdropFilter: "blur(16px)",
        borderBottom: `1px solid ${T.border}`,
      }}>
        {/* brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 26, height: 26, borderRadius: "50%",
            background: T.bark, border: `1px solid ${T.border}`,
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12,
          }}>☕</div>
          <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: isMobile ? "1rem" : "1.15rem", letterSpacing: "0.06em", color: T.parchment, fontWeight: 400 }}>
            30th Street Coffee
          </span>
        </div>

        {/* desktop links */}
        {!isMobile && (
          <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
            {["menu","reviews","visit"].map(id => (
              <button key={id} onClick={() => scrollTo(id)}
                style={{ background: "none", border: "none", color: T.fog, fontFamily: "'DM Sans',sans-serif", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", transition: "color 0.2s", padding: 0 }}
                onMouseEnter={e => e.currentTarget.style.color = T.parchment}
                onMouseLeave={e => e.currentTarget.style.color = T.fog}>
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            ))}
            <a href="https://www.foodpanda.ph/restaurant/gce2/30th-street-coffee" target="_blank" rel="noreferrer"
              style={{ background: T.amber, color: T.espresso, padding: "9px 22px", borderRadius: 2, fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", textDecoration: "none", transition: "background 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.background = T.amberLt}
              onMouseLeave={e => e.currentTarget.style.background = T.amber}>
              Order now
            </a>
          </div>
        )}

        {/* mobile burger */}
        {isMobile && (
          <button onClick={() => setDrawerOpen(o => !o)}
            style={{ background: "none", border: "none", padding: 6, display: "flex", alignItems: "center" }}>
            <Burger open={drawerOpen} />
          </button>
        )}
      </nav>

      {/* ── HERO ── */}
      <section id="hero" style={{
        minHeight: "100vh", position: "relative",
        display: "flex", alignItems: "flex-end",
        padding: isMobile ? "0 1.25rem 4rem" : "0 4rem 5.5rem",
        overflow: "hidden",
      }}>
        {/* hero bg */}
        <img src={IMG.heroBg} alt="" aria-hidden style={{
          position: "absolute", inset: 0, width: "100%", height: "100%",
          objectFit: "cover",
          animation: "slowZoom 22s ease-in-out infinite alternate",
          filter: "brightness(0.28) saturate(0.5) sepia(0.25)",
        }} />
        {/* layered gradient */}
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, ${T.espresso} 0%, rgba(13,10,8,0.6) 50%, rgba(13,10,8,0.1) 100%)` }} />
        {/* left edge bar */}
        {!isMobile && <div style={{ position: "absolute", left: "2.75rem", top: "30%", bottom: "18%", width: 1, background: `linear-gradient(to bottom, transparent, ${T.border}, transparent)` }} />}

        {/* hero content */}
        <div style={{ position: "relative", zIndex: 2, maxWidth: isMobile ? "100%" : 720 }}>
          <div style={{ animation: "heroIn 0.9s 0.2s both" }}>
            <Eyebrow text={isMobile ? "Zamboanga City · Coffee" : "Est. Zamboanga City · Premium Coffee"} />
          </div>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: isMobile ? "clamp(2.8rem,12vw,4rem)" : "clamp(3.8rem,8vw,7rem)",
            fontWeight: 300, lineHeight: 1.0,
            color: T.parchment,
            letterSpacing: "-0.01em",
            marginBottom: isMobile ? "1.25rem" : "1.5rem",
            animation: "heroIn 1s 0.35s both",
          }}>
            Where every<br />
            sip <em style={{ color: T.amber, fontStyle: "italic" }}>tells</em><br />
            a story.
          </h1>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: isMobile ? 13 : 15, fontWeight: 300,
            color: "rgba(245,237,214,0.55)",
            lineHeight: 1.75, maxWidth: 380,
            marginBottom: isMobile ? "2rem" : "2.5rem",
            animation: "heroIn 1s 0.5s both",
          }}>
            Handcrafted drinks served with warmth.<br />
            Open 24 hours — San Roque Rd, Zamboanga City.
          </p>
          <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", animation: "heroIn 1s 0.65s both" }}>
            <button onClick={() => scrollTo("menu")} style={{
              background: T.amber, color: T.espresso, border: "none",
              padding: isMobile ? "13px 28px" : "14px 34px",
              borderRadius: 2, fontFamily: "'DM Sans',sans-serif",
              fontSize: 12, fontWeight: 700, letterSpacing: "0.14em",
              textTransform: "uppercase", transition: "background 0.2s, transform 0.15s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = T.amberLt; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = T.amber; e.currentTarget.style.transform = "none"; }}>
              View menu
            </button>
            <button onClick={() => scrollTo("reviews")} style={{
              background: "transparent", color: T.parchment,
              border: `1px solid rgba(245,237,214,0.22)`,
              padding: isMobile ? "13px 28px" : "14px 34px",
              borderRadius: 2, fontFamily: "'DM Sans',sans-serif",
              fontSize: 12, fontWeight: 400, letterSpacing: "0.14em",
              textTransform: "uppercase", transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = T.amber; e.currentTarget.style.color = T.amber; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(245,237,214,0.22)"; e.currentTarget.style.color = T.parchment; }}>
              Reviews
            </button>
          </div>
        </div>

        {/* scroll indicator */}
        <div style={{
          position: "absolute", right: isMobile ? "1.25rem" : "2.75rem", bottom: "2.5rem",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8, zIndex: 2,
          animation: "heroIn 1s 1s both",
        }}>
          <span style={{ fontSize: 8, letterSpacing: "0.3em", color: T.fog, textTransform: "uppercase", writingMode: "vertical-rl" }}>Scroll</span>
          <div style={{ width: 1, height: 48, background: `linear-gradient(to bottom, ${T.amber}, transparent)` }} />
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section style={{
        background: T.roast,
        borderTop: `1px solid ${T.border}`, borderBottom: `1px solid ${T.border}`,
        padding: isMobile ? "2rem 1.25rem" : "2.5rem 4rem",
        display: "grid",
        gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
        gap: 0,
      }}>
        {[
          { num: <CountUp to={30} suffix="+" />, label: "Menu Items" },
          { num: "Open 24h", label: "Always Here" },
          { num: "₱29", label: "Starting Price" },
          { num: "4.3★", label: "foodpanda Rating" },
        ].map((s, i) => (
          <FadeUp key={i} delay={i * 0.07}>
            <div style={{
              textAlign: "center", padding: isMobile ? "0.5rem" : "0.25rem 1rem",
              borderRight: !isMobile && i < 3 ? `1px solid ${T.border}` : "none",
              borderBottom: isMobile && i < 2 ? `1px solid ${T.border}` : "none",
            }}>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: isMobile ? "2rem" : "2.5rem", fontWeight: 400, color: T.parchment, lineHeight: 1 }}>{s.num}</div>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 9, letterSpacing: "0.22em", color: T.fog, textTransform: "uppercase", marginTop: 7 }}>{s.label}</div>
            </div>
          </FadeUp>
        ))}
      </section>

      {/* ── ATMOSPHERE BAND ── */}
      <div style={{ height: isMobile ? 240 : 340, position: "relative", overflow: "hidden" }}>
        <img src={IMG.shopAtmos} alt="Coffee shop atmosphere" style={{
          width: "100%", height: "100%", objectFit: "cover",
          filter: "brightness(0.28) saturate(0.45) sepia(0.3)",
        }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, ${T.espresso}, transparent 20%, transparent 80%, ${T.espresso})` }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: "1.5rem" }}>
          <FadeUp>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: isMobile ? "clamp(1.2rem,5vw,1.6rem)" : "clamp(1.5rem,3vw,2.2rem)",
              fontWeight: 300, fontStyle: "italic",
              color: T.parchment, textAlign: "center", lineHeight: 1.7,
            }}>
              "A cup of coffee shared with a friend is<br />
              <span style={{ color: T.amber }}>happiness tasted and time well spent."</span>
            </p>
          </FadeUp>
        </div>
      </div>

      {/* ── MENU ── */}
      <section id="menu" style={{ padding: isMobile ? "3.5rem 1.25rem" : "5.5rem 4rem", maxWidth: 1120, margin: "0 auto" }}>
        <FadeUp>
          <Eyebrow text="The Menu" />
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: isMobile ? "clamp(1.9rem,7vw,2.6rem)" : "clamp(2.2rem,4vw,3.2rem)",
            fontWeight: 300, color: T.parchment, lineHeight: 1.15,
            marginBottom: "0.6rem",
          }}>
            Crafted for <em style={{ color: T.amber }}>every mood</em>
          </h2>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 13, color: T.fog, fontWeight: 300, lineHeight: 1.7,
            marginBottom: "2.5rem", maxWidth: 440,
          }}>
            {isMobile ? "Hot ₱89 · Iced from ₱89 · Snacks from ₱29" : "Hot coffee from ₱89 · Iced drinks 16oz ₱89 / 22oz ₱99 · Snacks from ₱29 · Rice meals from ₱89"}
          </p>
        </FadeUp>

        <FadeUp delay={0.08}>
          <MenuTabs sections={MENU_SECTIONS} active={activeMenu} setActive={setActiveMenu} isMobile={isMobile} />
        </FadeUp>

        {currentSection.note && (
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: T.fog, marginBottom: "1.5rem", letterSpacing: "0.08em" }}>
            Sizes: {currentSection.note}
          </p>
        )}

        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(auto-fill,minmax(210px,1fr))",
          gap: isMobile ? "0.85rem" : "1.25rem",
        }}>
          {currentSection.items.map((item, i) => (
            <MenuCard key={item.name} item={item} delay={i * 0.035} isMobile={isMobile} />
          ))}
        </div>
      </section>

      {/* ── CRAFT SPLIT ── */}
      <section style={{ background: T.roast, borderTop: `1px solid ${T.border}`, borderBottom: `1px solid ${T.border}` }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr" }}>
          <div style={{ position: "relative", height: isMobile ? 230 : "auto", minHeight: isMobile ? 0 : 420, overflow: "hidden" }}>
            <img src={IMG.craft} alt="" style={{
              width: "100%", height: "100%", objectFit: "cover",
              position: "absolute", inset: 0,
              filter: "brightness(0.5) saturate(0.5) sepia(0.2)",
            }} />
            <div style={{ position: "absolute", inset: 0, background: isMobile ? `linear-gradient(to bottom, transparent 55%, ${T.roast})` : `linear-gradient(to right, transparent 50%, ${T.roast})` }} />
          </div>
          <FadeUp style={{ padding: isMobile ? "2.5rem 1.25rem" : "4.5rem 4rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <Eyebrow text="Our Craft" />
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: isMobile ? "clamp(1.5rem,6vw,2rem)" : "clamp(1.6rem,2.5vw,2.4rem)",
              fontWeight: 300, color: T.parchment, lineHeight: 1.3, marginBottom: "1rem",
            }}>
              Every cup brewed<br /><em style={{ color: T.amber }}>with intention</em>
            </h2>
            <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: T.fog, lineHeight: 1.85, fontWeight: 300, marginBottom: "1.5rem" }}>
              From our signature Spanish Latte to creamy Matcha — each drink is prepared fresh, so every sip is exactly what it should be.
            </p>
            <div style={{ height: 1, background: T.border, marginBottom: "1.5rem" }} />
            <div style={{ display: "flex", gap: "2.5rem", flexWrap: "wrap" }}>
              {[{ v: "24h", l: "Open daily" }, { v: "₱29", l: "Starting from" }, { v: "foodpanda", l: "Order via" }].map(x => (
                <div key={x.l}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 17, color: T.amber, fontWeight: 500 }}>{x.v}</div>
                  <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: T.fog, marginTop: 3, letterSpacing: "0.08em" }}>{x.l}</div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section id="reviews" style={{ padding: isMobile ? "3.5rem 1.25rem" : "5.5rem 4rem" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <FadeUp>
            <Eyebrow text="Customer Love" />
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: isMobile ? "clamp(1.9rem,7vw,2.6rem)" : "clamp(2.2rem,4vw,3.2rem)",
              fontWeight: 300, color: T.parchment, lineHeight: 1.15, marginBottom: "1.75rem",
            }}>
              What people <em style={{ color: T.amber }}>are saying</em>
            </h2>
          </FadeUp>

          <FadeUp delay={0.08}>
            <div style={{ display: "flex", alignItems: "center", gap: isMobile ? "1.5rem" : "2.5rem", flexWrap: "wrap", marginBottom: "2.5rem", paddingBottom: "2rem", borderBottom: `1px solid ${T.border}` }}>
              <div>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: isMobile ? "3.8rem" : "5rem", color: T.parchment, lineHeight: 1, fontWeight: 300 }}>4.3</div>
                <div style={{ display: "flex", gap: 3, margin: "6px 0 4px" }}>
                  {[...Array(5)].map((_, i) => <span key={i} style={{ fontSize: 13, color: i < 4 ? T.amber : "rgba(200,151,42,0.25)" }}>★</span>)}
                </div>
                <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: T.fog, letterSpacing: "0.05em" }}>foodpanda · 10 reviews</p>
              </div>
              {/* satisfaction bars */}
              <div style={{ flex: 1, minWidth: 200 }}>
                {[{ l: "Taste", p: 88 }, { l: "Value", p: 92 }, { l: "Service", p: 75 }, { l: "Overall", p: 85 }].map(b => (
                  <BarRow key={b.l} label={b.l} pct={b.p} />
                ))}
              </div>
            </div>
          </FadeUp>

          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit,minmax(240px,1fr))", gap: "1rem" }}>
            {REVIEWS.map((r, i) => <ReviewCard key={i} r={r} delay={i * 0.06} />)}
          </div>
        </div>
      </section>

      {/* ── BEANS DIVIDER ── */}
      <div style={{ height: isMobile ? 130 : 180, position: "relative", overflow: "hidden" }}>
        <img src={IMG.beans} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.18) saturate(0.3) sepia(0.5)" }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, ${T.espresso}, transparent 25%, transparent 75%, ${T.espresso})` }} />
      </div>

      {/* ── VISIT ── */}
      <section id="visit" style={{ background: T.roast, padding: isMobile ? "3.5rem 1.25rem" : "5rem 4rem", textAlign: "center", borderTop: `1px solid ${T.border}` }}>
        <FadeUp>
          <Eyebrow text="Find Us" />
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: isMobile ? "clamp(1.7rem,7vw,2.3rem)" : "clamp(1.9rem,3.5vw,2.8rem)",
            fontWeight: 300, color: T.parchment, marginBottom: "0.5rem",
          }}>Come as you are</h2>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: T.fog, marginBottom: "2.5rem" }}>San Roque Rd, Zamboanga City, 7000 Zamboanga del Sur</p>

          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(4,1fr)", gap: 0, maxWidth: 640, margin: "0 auto 2.5rem" }}>
            {[
              { label: "Hours", val: "Open 24 hours" },
              { label: "Dine-in", val: "Available" },
              { label: "Takeout", val: "Available" },
              { label: "Delivery", val: "09123456789" },
            ].map((x, i) => (
              <div key={i} style={{
                padding: isMobile ? "1rem 0.5rem" : "0 1.25rem",
                borderRight: !isMobile && i < 3 ? `1px solid ${T.border}` : "none",
                borderBottom: isMobile && i < 2 ? `1px solid ${T.border}` : "none",
              }}>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 9, letterSpacing: "0.22em", color: T.fog, textTransform: "uppercase", marginBottom: 6 }}>{x.label}</div>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 16, color: T.amber }}>{x.val}</div>
              </div>
            ))}
          </div>

          <a href="https://www.foodpanda.ph/restaurant/gce2/30th-street-coffee" target="_blank" rel="noreferrer"
            style={{
              display: "inline-block", background: T.amber, color: T.espresso,
              padding: isMobile ? "13px 32px" : "14px 40px",
              borderRadius: 2, fontFamily: "'DM Sans',sans-serif",
              fontSize: 12, fontWeight: 700, letterSpacing: "0.14em",
              textTransform: "uppercase", textDecoration: "none",
              transition: "background 0.2s, transform 0.15s",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = T.amberLt; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = T.amber; e.currentTarget.style.transform = "none"; }}>
            Order Now →
          </a>
        </FadeUp>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: T.espresso, padding: isMobile ? "2rem 1.25rem" : "2.5rem 4rem", borderTop: `1px solid ${T.border}` }}>
        <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", alignItems: isMobile ? "center" : "center", justifyContent: "space-between", gap: "1rem", textAlign: isMobile ? "center" : "left" }}>
          <div>
            <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.05rem", color: T.parchment, letterSpacing: "0.05em", marginBottom: 4 }}>30th Street Coffee</p>
            <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: T.fog }}>San Roque Rd, Zamboanga City · Open 24 hours</p>
          </div>
          <div style={{ width: 1, height: isMobile ? 1 : 28, background: T.border }} />
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: T.fog }}>Order via <span style={{ color: T.amber }}>foodpanda</span></p>
          <div style={{ width: 1, height: isMobile ? 1 : 28, background: T.border }} />
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: T.fog }}>Crafted with ♥ for coffee lovers</p>
        </div>
      </footer>
    </div>
  );
}

/* ─── Bar Row (for reviews) ─── */
function BarRow({ label, pct }) {
  const [ref, vis] = useInView(0.1);
  return (
    <div ref={ref} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
      <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: "rgba(138,128,112,0.7)", width: 52, textAlign: "right", letterSpacing: "0.05em", flexShrink: 0 }}>{label}</span>
      <div style={{ flex: 1, height: 2, background: "rgba(255,255,255,0.05)", borderRadius: 99, overflow: "hidden" }}>
        <div style={{
          height: "100%", borderRadius: 99,
          background: `linear-gradient(90deg, ${T.amberDim}, ${T.amber})`,
          width: vis ? `${pct}%` : "0%",
          transition: "width 1.5s cubic-bezier(.4,0,.2,1)",
        }} />
      </div>
      <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: T.amber, width: 30, flexShrink: 0 }}>{pct}%</span>
    </div>
  );
}