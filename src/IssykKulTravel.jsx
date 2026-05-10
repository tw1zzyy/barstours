import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Mountain,
  Waves,
  Sun,
  Star,
  MapPin,
  Users,
  Leaf,
  BadgeDollarSign,
  Mail,
  Phone,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Clock,
  Compass,
  Send
} from "lucide-react";

import {
  FaInstagram,
  FaTwitter,
  FaFacebook
} from "react-icons/fa";

/* ─── Design Tokens ─────────────────────────────────────────────────── */
const palette = {
  navy:    "#0B2545",
  lake:    "#1E6091",
  aqua:    "#2A9D8F",
  sand:    "#E9C46A",
  beige:   "#F4E9D8",
  stone:   "#C4B49A",
  white:   "#FAFAF8",
  mist:    "#EFF6FF",
  dark:    "#0D1B2A",
};

/* ─── Data ───────────────────────────────────────────────────────────── */
const tours = [
  {
    id: 1,
    title: "Karakol Adventure",
    tag: "Hiking & History",
    duration: "5 Days",
    price: "$480",
    icon: Mountain,
    color: palette.lake,
    accent: "#134E74",
    desc: "Trek through the Terskey Alatoo range, visit the striking Dungan Mosque, and bathe in natural hot springs beneath glacier-carved peaks.",
    rating: 4.9,
    reviews: 214,
    gradient: "linear-gradient(135deg, #0B2545 0%, #1E6091 100%)",
  },
  {
    id: 2,
    title: "Cholpon-Ata Beach",
    tag: "Resorts & Petroglyphs",
    duration: "4 Days",
    price: "$360",
    icon: Waves,
    color: palette.aqua,
    accent: "#1D7A70",
    desc: "Unwind on the northern Riviera shore, explore 3,000-year-old rock art at the open-air petroglyph museum, and sail the world's second-largest alpine lake.",
    rating: 4.8,
    reviews: 187,
    gradient: "linear-gradient(135deg, #164B4A 0%, #2A9D8F 100%)",
  },
  {
    id: 3,
    title: "Skazka Canyon",
    tag: "Unique Geology",
    duration: "3 Days",
    price: "$290",
    icon: Compass,
    color: "#C0663A",
    accent: "#9A4E2A",
    desc: "Wander through flame-red badlands sculpted by millennia of wind—known as the Fairy-Tale Canyon. A photographer's paradise unlike anywhere else on Earth.",
    rating: 4.9,
    reviews: 163,
    gradient: "linear-gradient(135deg, #5C2A12 0%, #C0663A 100%)",
  },
  {
    id: 4,
    title: "South Shore Yurt Stay",
    tag: "Authentic Culture",
    duration: "6 Days",
    price: "$520",
    icon: Sun,
    color: "#B07D2C",
    accent: "#8A5E1A",
    desc: "Sleep under the Milky Way in a hand-stitched yurt, ride Kyrgyz horses through high pastures, share kumiss with nomadic families, and taste beshbarmak by a dung fire.",
    rating: 5.0,
    reviews: 98,
    gradient: "linear-gradient(135deg, #3D2A08 0%, #B07D2C 100%)",
  },
];

const features = [
  { icon: Users, title: "Local Expert Guides", desc: "Born-and-raised Kyrgyz guides with deep knowledge of every trail, tradition, and hidden waterfall." },
  { icon: Leaf, title: "Low-Impact Eco Travel", desc: "We partner with communities to ensure tourism strengthens, not strains, the region's fragile ecosystem." },
  { icon: BadgeDollarSign, title: "Best Price Guarantee", desc: "Found a lower price for the same itinerary? We'll match it and add a free night's accommodation." },
  { icon: Star, title: "4.9★ Rated Experiences", desc: "Over 600 travellers have called their trip to Issyk-Kul a once-in-a-lifetime journey. You're next." },
];

/* ─── Helpers ────────────────────────────────────────────────────────── */
const FadeUp = ({ children, delay = 0, className = "", style = {} }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
};

/* ─── Navbar ─────────────────────────────────────────────────────────── */
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Destinations", "Tour Packages", "Contact"];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  const navMap = { Destinations: "destinations", "Tour Packages": "packages", Contact: "contact" };

  return (
    <header
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(11,37,69,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "none",
        transition: "all 0.4s ease",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem", display: "flex", alignItems: "center", height: 72, justifyContent: "space-between" }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg, ${palette.aqua}, ${palette.sand})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Waves size={18} color={palette.white} strokeWidth={2.2} />
          </div>
          <span style={{ color: palette.white, fontFamily: "'Playfair Display', Georgia, serif", fontSize: 20, fontWeight: 700, letterSpacing: "-0.02em" }}>
            Issyk<span style={{ color: palette.sand }}>Kul</span>
          </span>
        </div>

        {/* Desktop nav */}
        <nav style={{ display: "flex", gap: "2.5rem", alignItems: "center" }} className="desktop-nav">
          {links.map((l) => (
            <button
              key={l}
              onClick={() => scrollTo(navMap[l])}
              style={{ background: "none", border: "none", color: "rgba(255,255,255,0.85)", fontSize: 14, fontWeight: 500, letterSpacing: "0.04em", cursor: "pointer", textTransform: "uppercase", padding: 0, transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = palette.sand}
              onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.85)"}
            >
              {l}
            </button>
          ))}
          <button
            onClick={() => scrollTo("contact")}
            style={{ background: palette.sand, border: "none", color: palette.navy, padding: "10px 24px", borderRadius: 100, fontSize: 13, fontWeight: 700, cursor: "pointer", letterSpacing: "0.03em", transition: "opacity 0.2s" }}
            onMouseEnter={e => e.target.style.opacity = 0.88}
            onMouseLeave={e => e.target.style.opacity = 1}
          >
            Book Now
          </button>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          style={{ display: "none", background: "none", border: "none", color: palette.white, cursor: "pointer" }}
          className="mobile-menu-btn"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{ background: "rgba(11,37,69,0.97)", borderTop: "1px solid rgba(255,255,255,0.1)" }}
          >
            <div style={{ padding: "1.5rem 2rem", display: "flex", flexDirection: "column", gap: "1.2rem" }}>
              {links.map((l) => (
                <button key={l} onClick={() => scrollTo(navMap[l])} style={{ background: "none", border: "none", color: palette.white, fontSize: 18, textAlign: "left", cursor: "pointer", padding: "0.25rem 0" }}>
                  {l}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;1,700&family=DM+Sans:wght@300;400;500;600&display=swap');
        @media(max-width:768px){
          .desktop-nav{display:none!important;}
          .mobile-menu-btn{display:flex!important;}
        }
      `}</style>
    </header>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        position: "relative",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background: palette.dark,
      }}
    >
      {/* Animated gradient orbs */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <div style={{
          position: "absolute", width: 800, height: 800, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(30,96,145,0.55) 0%, transparent 70%)",
          top: "-20%", left: "-10%",
          animation: "floatOrb 12s ease-in-out infinite alternate",
        }} />
        <div style={{
          position: "absolute", width: 600, height: 600, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(42,157,143,0.4) 0%, transparent 70%)",
          bottom: "-10%", right: "5%",
          animation: "floatOrb 9s ease-in-out infinite alternate-reverse",
        }} />
        <div style={{
          position: "absolute", width: 300, height: 300, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(233,196,106,0.25) 0%, transparent 70%)",
          top: "20%", right: "25%",
          animation: "floatOrb 15s ease-in-out infinite alternate",
        }} />
      </div>

      {/* Mountain silhouette */}
      <svg viewBox="0 0 1440 320" style={{ position: "absolute", bottom: 0, left: 0, right: 0, width: "100%", opacity: 0.15 }} preserveAspectRatio="none">
        <path d="M0,320 L0,180 L120,100 L240,160 L360,60 L480,140 L600,40 L720,120 L840,20 L960,100 L1080,50 L1200,130 L1320,80 L1440,140 L1440,320 Z" fill={palette.lake} />
        <path d="M0,320 L0,240 L180,160 L360,200 L540,120 L720,200 L900,140 L1080,200 L1260,150 L1440,190 L1440,320 Z" fill={palette.aqua} opacity="0.5" />
      </svg>

      {/* Wave water line */}
      <svg viewBox="0 0 1440 120" style={{ position: "absolute", bottom: -2, left: 0, width: "100%", opacity: 0.3 }} preserveAspectRatio="none">
        <path d="M0,60 C240,20 480,100 720,60 C960,20 1200,100 1440,60 L1440,120 L0,120 Z" fill={palette.aqua} />
      </svg>

      {/* Content */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem", position: "relative", zIndex: 2, paddingTop: "5rem" }}>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1.5rem" }}
          >
            <MapPin size={16} color={palette.sand} />
            <span style={{ color: palette.sand, fontSize: 13, letterSpacing: "0.18em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }}>
              Kyrgyzstan • Central Asia
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
              lineHeight: 1.06,
              fontWeight: 800,
              color: palette.white,
              maxWidth: 720,
              marginBottom: "1.75rem",
              letterSpacing: "-0.03em",
            }}
          >
            Experience the{" "}
            <em style={{ color: palette.sand, fontStyle: "italic" }}>Pearl</em>
            {" "}of Central Asia
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.7 }}
            style={{
              color: "rgba(255,255,255,0.72)",
              fontSize: "clamp(1rem, 2vw, 1.2rem)",
              maxWidth: 540,
              lineHeight: 1.7,
              marginBottom: "2.5rem",
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 300,
            }}
          >
            Turquoise waters 1,600 m above sea level. Ancient nomadic culture. Peaks that pierce the sky. Issyk-Kul is Central Asia's greatest secret — and we'll take you there.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.6 }}
            style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}
          >
            <button
              onClick={() => document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" })}
              style={{
                background: palette.sand,
                border: "none",
                color: palette.navy,
                padding: "16px 36px",
                borderRadius: 100,
                fontSize: 15,
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontFamily: "'DM Sans', sans-serif",
                letterSpacing: "0.02em",
                transition: "transform 0.2s, box-shadow 0.2s",
                boxShadow: `0 0 0 0 ${palette.sand}`,
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 32px rgba(233,196,106,0.45)`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
            >
              Book Now <ArrowRight size={17} />
            </button>
            <button
              onClick={() => document.getElementById("destinations")?.scrollIntoView({ behavior: "smooth" })}
              style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.25)", color: palette.white, padding: "16px 36px", borderRadius: 100, fontSize: 15, fontWeight: 500, cursor: "pointer", fontFamily: "'DM Sans', sans-serif", transition: "background 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.18)"}
              onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
            >
              Explore Tours
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            style={{ display: "flex", gap: "2.5rem", marginTop: "4rem", marginBottom: "4rem",  flexWrap: "wrap" }}
          >
            {[["600+", "Happy Travellers"], ["4.9★", "Average Rating"], ["12+", "Unique Tours"], ["10yr", "Experience"]].map(([val, label]) => (
              <div key={label}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: palette.sand }}>{val}</div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "'DM Sans', sans-serif" }}>{label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 2, duration: 2, repeat: Infinity }}
        style={{ position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)", color: "rgba(255,255,255,0.4)", zIndex: 2 }}
      >
        <ChevronDown size={24} />
      </motion.div>

      <style>{`
        @keyframes floatOrb {
          0%   { transform: translate(0,0) scale(1); }
          100% { transform: translate(40px,30px) scale(1.12); }
        }
      `}</style>
    </section>
  );
}

/* ─── Destinations Strip ─────────────────────────────────────────────── */
function Destinations() {
  const spots = [
    { name: "Karakol", desc: "Eastern gateway, hiking hub"},
    { name: "Cholpon-Ata", desc: "Northern Riviera resort town" },
    { name: "Bokonbayevo", desc: "Traditional eagle-hunting village"},
    { name: "Kochkor", desc: "High-altitude pasture gateway"},
    { name: "Barskoon", desc: "Waterfalls & Yuri Gagarin peak"},
  ];

  return (
    <section id="destinations" style={{ background: palette.navy, padding: "5rem 0 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
        <FadeUp>
          <p style={{ color: palette.sand, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif", marginBottom: "0.75rem" }}>Where We Go</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: palette.white, fontWeight: 800, marginBottom: "3rem", maxWidth: 500, lineHeight: 1.15, letterSpacing: "-0.02em" }}>
            The Shores & Summits of Issyk-Kul
          </h2>
        </FadeUp>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", paddingBottom: "4rem", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          {spots.map((s, i) => (
            <FadeUp key={s.name} delay={i * 0.1}>
              <div
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 16,
                  padding: "1.25rem 1.5rem",
                  cursor: "pointer",
                  transition: "background 0.25s, transform 0.25s",
                  minWidth: 160,
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(42,157,143,0.2)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.transform = ""; }}
              >
                <div style={{ fontSize: 28, marginBottom: 8 }}>{s.emoji}</div>
                <div style={{ color: palette.white, fontWeight: 600, fontSize: 15, fontFamily: "'DM Sans', sans-serif", marginBottom: 4 }}>{s.name}</div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>{s.desc}</div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Tour Cards ─────────────────────────────────────────────────────── */
function TourPackages() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="packages" style={{ background: palette.navy, padding: "5rem 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
        <FadeUp>
          <p style={{ color: palette.sand, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif", marginBottom: "0.75rem" }}>Our Experiences</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: palette.white, fontWeight: 800, marginBottom: "3.5rem", letterSpacing: "-0.02em" }}>
            Curated Tour Packages
          </h2>
        </FadeUp>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
          {tours.map((tour, i) => {
            const Icon = tour.icon;
            return (
              <FadeUp key={tour.id} delay={i * 0.1} style={{ height: "100%" }}>
                <motion.div
                  onHoverStart={() => setHovered(tour.id)}
                  onHoverEnd={() => setHovered(null)}
                  style={{
                    background: hovered === tour.id ? tour.gradient : "rgba(255,255,255,0.05)",
                    border: `1px solid ${hovered === tour.id ? "transparent" : "rgba(255,255,255,0.1)"}`,
                    borderRadius: 24,
                    padding: "2rem",
                    cursor: "pointer",
                    transition: "all 0.4s cubic-bezier(0.22,1,0.36,1)",
                    height: "100%",
                    display: "flex",  
                    flexDirection: "column",
                    position: "relative",
                    overflow: "hidden",
                    boxSizing: "border-box",
                  }}
                >
                  {/* Icon badge */}
                  <div style={{
                    width: 52,
                    height: 52,
                    borderRadius: 16,
                    background: hovered === tour.id ? "rgba(255,255,255,0.2)" : `${tour.color}33`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "background 0.3s",
                    marginBottom: "1rem",
                  }}>
                    <Icon size={26} color={hovered === tour.id ? palette.white : tour.color} strokeWidth={1.8} />
                  </div>

                  {/* Tag pill */}
                  <div>
                    <span style={{
                      background: hovered === tour.id ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.08)",
                      color: hovered === tour.id ? palette.white : palette.stone,
                      fontSize: 11,
                      fontFamily: "'DM Sans', sans-serif",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      padding: "5px 12px",
                      borderRadius: 100,
                      transition: "all 0.3s",
                      marginBottom: "1.5rem",
                    }}>{tour.tag}</span>
                  </div>

                  <div>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: palette.white, marginBottom: "0.6rem", lineHeight: 1.2 }}>{tour.title}</h3>
                    <p style={{ color: hovered === tour.id ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.5)", fontSize: 14, lineHeight: 1.65, fontFamily: "'DM Sans', sans-serif" }}>{tour.desc}</p>
                  </div>

                  {/* Meta row */}
                  <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginTop: "auto" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <Clock size={13} color={hovered === tour.id ? "rgba(255,255,255,0.7)" : palette.stone} />
                      <span style={{ color: hovered === tour.id ? "rgba(255,255,255,0.7)" : palette.stone, fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>{tour.duration}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <Star size={13} color={palette.sand} fill={palette.sand} />
                      <span style={{ color: palette.sand, fontSize: 12, fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>{tour.rating} <span style={{ opacity: 0.6 }}>({tour.reviews})</span></span>
                    </div>
                  </div>

                  {/* Price & CTA */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: "1rem" }}>
                    <div>
                      <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, fontFamily: "'DM Sans', sans-serif", textTransform: "uppercase", letterSpacing: "0.08em" }}>From</div>
                      <div style={{ color: palette.sand, fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700 }}>{tour.price}</div>
                    </div>
                    <button
                      onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                      style={{
                        background: hovered === tour.id ? "rgba(255,255,255,0.25)" : tour.color,
                        border: "none",
                        color: palette.white,
                        padding: "10px 20px",
                        borderRadius: 100,
                        fontSize: 13,
                        fontWeight: 600,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        fontFamily: "'DM Sans', sans-serif",
                        transition: "all 0.3s",
                      }}
                    >
                      Book <ArrowRight size={14} />
                    </button>
                  </div>
                </motion.div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Features ───────────────────────────────────────────────────────── */
function Features() {
  return (
    <section style={{ background: palette.beige, padding: "6rem 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
        <FadeUp style={{ textAlign: "center", marginBottom: "4rem" }}>
          <p style={{ color: palette.lake, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif", marginBottom: "0.75rem" }}>Why Travel With Us</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: palette.navy, fontWeight: 800, letterSpacing: "-0.02em", maxWidth: 500, margin: "0 auto 1rem" }}>
            Guided by Passion, Rooted in Place
          </h2>
          <p style={{ color: "#5A6470", fontSize: 16, fontFamily: "'DM Sans', sans-serif", maxWidth: 480, marginBottom: "1rem" , margin: "0 auto", lineHeight: 1.65 }}>
            We've spent a decade crafting experiences that go beyond the postcard—into the real Kyrgyzstan.
          </p>
        </FadeUp>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <FadeUp key={f.title} delay={i * 0.12}>
                <div style={{ background: palette.white, borderRadius: 20, padding: "2rem", border: "1px solid rgba(0,0,0,0.06)", transition: "transform 0.3s, box-shadow 0.3s" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 16px 48px rgba(11,37,69,0.12)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
                >
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: `${palette.lake}15`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.25rem" }}>
                    <Icon size={24} color={palette.lake} strokeWidth={1.8} />
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, color: palette.navy, marginBottom: "0.6rem" }}>{f.title}</h3>
                  <p style={{ color: "#5A6470", fontSize: 14, lineHeight: 1.65, fontFamily: "'DM Sans', sans-serif" }}>{f.desc}</p>
                </div>
              </FadeUp>
            );
          })}
        </div>

        {/* Divider quote */}
        <FadeUp>
          <div style={{ textAlign: "center", marginTop: "5rem", padding: "3rem 2rem", borderTop: "1px solid rgba(0,0,0,0.08)" }}>
            <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: "clamp(1.3rem, 3vw, 2rem)", color: palette.navy, opacity: 0.75, maxWidth: 680, margin: "0 auto", lineHeight: 1.5 }}>
              "The lake doesn't ask where you've been. It only shows you where you are."
            </p>
            <p style={{ color: palette.stone, fontSize: 13, fontFamily: "'DM Sans', sans-serif", marginTop: "1rem" }}>— Askar Toktomushev, Senior Guide</p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* ─── Contact ────────────────────────────────────────────────────────── */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  const inputStyle = {
    width: "100%",
    padding: "14px 18px",
    borderRadius: 12,
    border: "1.5px solid rgba(255,255,255,0.15)",
    background: "rgba(255,255,255,0.07)",
    color: palette.white,
    fontSize: 15,
    fontFamily: "'DM Sans', sans-serif",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s, background 0.2s",
  };

  return (
    <section id="contact" style={{ background: palette.dark, padding: "6rem 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }} className="contact-grid">
        {/* Left */}
        <FadeUp>
          <p style={{ color: palette.sand, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif", marginBottom: "0.75rem" }}>Get In Touch</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: palette.white, fontWeight: 800, marginBottom: "1.25rem", letterSpacing: "-0.02em", lineHeight: 1.15 }}>
            Ready for Your<br /><em style={{ color: palette.sand }}>Issyk-Kul</em> Journey?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 15, lineHeight: 1.7, fontFamily: "'DM Sans', sans-serif", marginBottom: "2.5rem" }}>
            Our team of local experts will craft a personalised itinerary that fits your pace, interests, and budget. No two trips are ever the same.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {[
              { icon: Mail, text: "hello@issykkultours.kg" },
              { icon: Phone, text: "+996 700 123 456" },
              { icon: MapPin, text: "Bishkek & Karakol, Kyrgyzstan" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: "rgba(42,157,143,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon size={18} color={palette.aqua} />
                </div>
                <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>{text}</span>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* Form */}
        <FadeUp delay={0.2}>
          <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 24, padding: "2.5rem" }}>
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{ textAlign: "center", padding: "2rem 0" }}
                >
                  <div style={{ width: 64, height: 64, borderRadius: "50%", background: `${palette.aqua}33`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}>
                    <Star size={28} color={palette.aqua} />
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", color: palette.white, fontSize: 22, marginBottom: "0.75rem" }}>Message Received!</h3>
                  <p style={{ color: "rgba(255,255,255,0.6)", fontFamily: "'DM Sans', sans-serif", fontSize: 14, marginBottom: "1.5rem" }}>We'll be in touch within 24 hours to start planning your adventure.</p>
                  <button onClick={() => setSent(false)} style={{ background: "none", border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.7)", padding: "10px 24px", borderRadius: 100, cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontSize: 13 }}>
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  <div>
                    <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "'DM Sans', sans-serif", display: "block", marginBottom: 8 }}>Name</label>
                    <input
                      required
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = palette.aqua}
                      onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.15)"}
                    />
                  </div>
                  <div>
                    <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "'DM Sans', sans-serif", display: "block", marginBottom: 8 }}>Email</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = palette.aqua}
                      onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.15)"}
                    />
                  </div>
                  <div>
                    <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "'DM Sans', sans-serif", display: "block", marginBottom: 8 }}>Message</label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your dream trip — dates, group size, interests..."
                      style={{ ...inputStyle, resize: "vertical", minHeight: 110 }}
                      onFocus={e => e.target.style.borderColor = palette.aqua}
                      onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.15)"}
                    />
                  </div>
                  <button
                    type="submit"
                    style={{
                      background: `linear-gradient(135deg, ${palette.lake}, ${palette.aqua})`,
                      border: "none",
                      color: palette.white,
                      padding: "16px",
                      borderRadius: 14,
                      fontSize: 15,
                      fontWeight: 600,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      fontFamily: "'DM Sans', sans-serif",
                      transition: "opacity 0.2s",
                    }}
                    onMouseEnter={e => e.currentTarget.style.opacity = 0.88}
                    onMouseLeave={e => e.currentTarget.style.opacity = 1}
                  >
                    <Send size={16} /> Send Message
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </FadeUp>
      </div>

      <style>{`
        @media(max-width:768px){
          .contact-grid{grid-template-columns:1fr!important;gap:3rem!important;}
        }
      `}</style>
    </section>
  );
}

/* ─── Footer ─────────────────────────────────────────────────────────── */
function Footer() {
  const socials = [
    { icon: FaInstagram, label: "Instagram" },
    { icon: FaFacebook, label: "Facebook" },
    { icon: FaTwitter, label: "Twitter / X" },
  ];

  return (
    <footer style={{ background: "#060E18", padding: "3rem 0 2rem", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1.5rem", marginBottom: "2.5rem" }}>
          {/* Brand */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: `linear-gradient(135deg, ${palette.aqua}, ${palette.sand})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Waves size={16} color={palette.white} />
            </div>
            <span style={{ color: palette.white, fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700 }}>
              Issyk<span style={{ color: palette.sand }}>Kul</span> <span style={{ fontWeight: 300, opacity: 0.5, fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>Tours</span>
            </span>
          </div>

          {/* Social links */}
          <div style={{ display: "flex", gap: "1rem" }}>
            {socials.map(({ icon: Icon, label }) => (
              <button
                key={label}
                aria-label={label}
                style={{ width: 40, height: 40, borderRadius: 12, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "background 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.background = `${palette.aqua}44`}
                onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.07)"}
              >
                <Icon size={16} color="rgba(255,255,255,0.7)" />
              </button>
            ))}
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>
            © {new Date().getFullYear()} IssykKul Tours. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ─── App ────────────────────────────────────────────────────────────── */
export default function App() {
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: palette.dark }}>
      <Navbar />
      <Hero />
      <Destinations />
      <TourPackages />
      <Features />
      <Contact />
      <Footer />
    </div>
  );
}
