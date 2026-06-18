"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import SwatchWall from "./components/SwatchWall";

/* ---------- verified facts only ---------- */
const NAME = "Mary Finesse Beauty Studio";
const TEL = "tel:+18622689018";
const PHONE = "(862) 268-9018";
const ADDRESS = "69 Washington St, East Orange, NJ 07017";
const CITY = "East Orange, New Jersey";
/* keyless Google Maps embed (the standard) for the verified address */
const MAP_SRC =
  "https://www.google.com/maps?q=69+Washington+St,+East+Orange,+NJ+07017&output=embed";

const EASE = [0.16, 1, 0.3, 1] as const;

/* ---------- reveal ---------- */
function Reveal({
  children,
  delay = 0,
  y = 22,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- inline icons (no icon library) ---------- */
const ICON = {
  phone: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M3 3h3l1.2 3-1.6 1.2a8 8 0 0 0 3.2 3.2L11 9l3 1.2V13a1 1 0 0 1-1 1A12 12 0 0 1 2 4a1 1 0 0 1 1-1z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  ),
  arrow: (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M3 8h9M8 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

/* ---------- services (real category services, bilingual) ---------- */
const SERVICES: {
  img: string;
  alt: string;
  es: string;
  en: string;
  body: string;
}[] = [
  {
    img: "/images/hands.jpg",
    alt: "A finished multi-finish manicure on a knit sleeve",
    es: "Manicura",
    en: "Manicures",
    body: "Classic, gel, and dip done clean and made to last. Shaped, cared for, and finished the way you asked for it, not the way the clock wanted.",
  },
  {
    img: "/images/art.jpg",
    alt: "Freehand gel nail art being painted at the studio table",
    es: "Arte en Gel",
    en: "Gel & Nail Art",
    body: "Freehand art, chrome, French, ombre, and the set you saved to your phone. Bring the picture. We will get it right or talk you into something better.",
  },
  {
    img: "/images/facial.jpg",
    alt: "An esthetician applying a clay facial mask to a relaxed client",
    es: "Estetica Facial",
    en: "Facials & Skin",
    body: "Cleansing, exfoliation, and a facial that leaves your skin calm and bright. The estetica half of the studio, and the reason people come back tired and leave new.",
  },
  {
    img: "/images/portrait.jpg",
    alt: "Soft glam makeup being applied, warm berry lip",
    es: "Glam y Acabado",
    en: "Glam & Finishing",
    body: "Soft glam, lashes, brows, and the finishing touches for the day that matters. Booked for a date, a shoot, or a Saturday that earned it.",
  },
];

/* ---------- the menu, plainly, no invented prices ---------- */
const MENU: { es: string; en: string; note: string }[] = [
  { es: "Manicura Clasica", en: "Classic Manicure", note: "Shape, cuticle, polish" },
  { es: "Gel y Acrilico", en: "Gel & Acrylic", note: "Full sets and fills" },
  { es: "Arte de Unas", en: "Nail Art", note: "Freehand, chrome, French" },
  { es: "Pedicura", en: "Pedicure", note: "Soak, scrub, finish" },
  { es: "Facial", en: "Facial", note: "Cleanse, exfoliate, glow" },
  { es: "Cejas y Pestanas", en: "Brows & Lashes", note: "Shaped and set" },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`}>
      <a href="#top" className="nav-mark" aria-label={`${NAME} home`}>
        <span className="dot" />
        Mary Finesse
      </a>
      <div className="nav-links">
        <a href="#looks" className="nav-anchor">
          Looks
        </a>
        <a href="#services" className="nav-anchor">
          Services
        </a>
        <a href="#menu" className="nav-anchor">
          Menu
        </a>
        <a href="#visit" className="nav-anchor">
          Visit
        </a>
        <a href={TEL} className="btn btn-line" style={{ padding: "9px 18px" }}>
          {ICON.phone} Call
        </a>
      </div>
    </nav>
  );
}

export default function Page() {
  return (
    <>
      <span id="top" />
      <Nav />

      {/* floating call pill */}
      <a
        href={TEL}
        className="call-pill"
        aria-label={`Call ${NAME} at ${PHONE}`}
      >
        {ICON.phone}
        <span className="pill-label">{PHONE}</span>
      </a>

      {/* ============ HERO ============ */}
      <header className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <Reveal>
                <span className="eyebrow" style={{ marginBottom: 26 }}>
                  <span className="es">Manicura y Estetica</span>
                  <span className="bar" />
                  <span className="en">East Orange, NJ</span>
                </span>
              </Reveal>
              <Reveal delay={0.06}>
                <h1
                  className="display t-hero"
                  style={{ marginBottom: 26, maxWidth: "13ch" }}
                >
                  Done with <em>finesse</em>.
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="lede" style={{ marginBottom: 34 }}>
                  A nail and esthetics studio on Washington Street, where the
                  color is the language and your hands are the canvas. Bilingual,
                  unhurried, and five stars for a reason. Hablamos espanol.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 14,
                    marginBottom: 52,
                  }}
                >
                  <a href={TEL} className="btn btn-accent">
                    Call to book {ICON.arrow}
                  </a>
                  <a href="#looks" className="btn btn-line">
                    Pick a color
                  </a>
                </div>
              </Reveal>
              <Reveal delay={0.24}>
                <div className="hero-stats">
                  <div>
                    <span className="stat-n">
                      5.0<span className="star"> ★</span>
                    </span>
                    <span className="stat-l">Google rating</span>
                  </div>
                  <div>
                    <span className="stat-n">24</span>
                    <span className="stat-l">Reviews</span>
                  </div>
                  <div>
                    <span className="stat-n">ES · EN</span>
                    <span className="stat-l">Bilingual chair</span>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1} y={30}>
              <div className="hero-photo-frame">
                <div className="hero-photo photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/hero.jpg"
                    alt="Close view of a glossy tortoiseshell and black gel manicure"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </header>

      {/* ============ SIGNATURE: THE SWATCH WALL ============ */}
      <section className="section" id="looks">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow" style={{ marginBottom: 22 }}>
              <span className="es">La Pared de Colores</span>
              <span className="bar" />
              <span className="en">The Swatch Wall</span>
            </span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              className="display t-1"
              style={{ maxWidth: "20ch", marginBottom: 18 }}
            >
              Choose the look. <em>Watch it take over.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p
              className="body-tx"
              style={{ maxWidth: "56ch", marginBottom: 44, fontSize: "1.06rem" }}
            >
              At the studio, color is the whole conversation. So pick one here.
              Every shade you hover repaints this entire page in real time, the
              same way the right set changes a whole outfit. Pasa el dedo y mira.
            </p>
          </Reveal>
          <Reveal delay={0.12} y={16}>
            <SwatchWall />
          </Reveal>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="section" id="services">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow" style={{ marginBottom: 22 }}>
              <span className="es">Lo Que Hacemos</span>
              <span className="bar" />
              <span className="en">What We Do</span>
            </span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              className="display t-1"
              style={{ maxWidth: "18ch", marginBottom: 48 }}
            >
              Nails and skin, both <em>finished right</em>.
            </h2>
          </Reveal>
          <div className="svc-grid">
            {SERVICES.map((s, i) => (
              <Reveal key={s.en} delay={0.05 * i} y={18}>
                <article className="svc">
                  <div className="svc-photo photo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.img} alt={s.alt} loading="lazy" />
                  </div>
                  <div className="svc-body">
                    <span className="es">{s.es}</span>
                    <h3>{s.en}</h3>
                    <p>{s.body}</p>
                  </div>
                  <div className="svc-bar" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ MENU LEDGER ============ */}
      <section className="section" id="menu">
        <div className="wrap">
          <div className="split" style={{ alignItems: "start" }}>
            <div>
              <Reveal>
                <span className="eyebrow" style={{ marginBottom: 22 }}>
                  <span className="es">La Carta</span>
                  <span className="bar" />
                  <span className="en">The Menu</span>
                </span>
              </Reveal>
              <Reveal delay={0.06}>
                <h2
                  className="display t-1"
                  style={{ marginBottom: 22, maxWidth: "12ch" }}
                >
                  Plainly said.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="body-tx" style={{ maxWidth: "34ch" }}>
                  Prices depend on length, art, and finish, so they are quoted at
                  the chair, never guessed online. Call and we will tell you
                  straight. Te decimos el precio sin rodeos.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.08}>
              <div className="ledger">
                {MENU.map((m, i) => (
                  <div className="menu-row" key={m.en}>
                    <span className="ix">{String(i + 1).padStart(2, "0")}</span>
                    <span className="nm">
                      {m.en}
                      <span className="es">{m.es}</span>
                    </span>
                    <span className="nt">{m.note}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ STORY ============ */}
      <section className="section">
        <div className="wrap">
          <div className="split">
            <Reveal y={28}>
              <div className="story-photo photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/polish.jpg"
                  alt="A soft, glossy nude manicure resting on cream"
                  loading="lazy"
                />
              </div>
            </Reveal>
            <div>
              <Reveal>
                <span className="eyebrow" style={{ marginBottom: 22 }}>
                  <span className="es">El Estudio</span>
                  <span className="bar" />
                  <span className="en">The Studio</span>
                </span>
              </Reveal>
              <Reveal delay={0.06}>
                <h2
                  className="display t-2"
                  style={{ marginBottom: 22, maxWidth: "20ch" }}
                >
                  A small chair on Washington Street, and the patience to do it
                  properly.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p
                  className="body-tx"
                  style={{ maxWidth: "46ch", marginBottom: 18 }}
                >
                  Mary Finesse Beauty Studio is a manicura y estetica studio in
                  East Orange, the kind of room where you are a name and not a
                  number on a ticket. The work is careful, the chair is bilingual,
                  and nobody is rushed out the door.
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="body-tx" style={{ maxWidth: "46ch" }}>
                  Twenty four people gave it a clean five stars. That is not a
                  campaign. That is just what happens when the set is right and
                  the conversation is easy. Aqui se hace con calma y con finesse.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PROOF ============ */}
      <section className="section panel">
        <div className="wrap">
          <div className="proof-grid">
            <Reveal>
              <div style={{ textAlign: "center" }}>
                <span className="proof-score">5.0</span>
                <div
                  className="mono"
                  style={{
                    color: "var(--almond-3)",
                    letterSpacing: "0.14em",
                    marginTop: 10,
                    fontSize: "0.76rem",
                  }}
                >
                  24 REVIEWS · GOOGLE
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div>
                <h2 className="proof-quote" style={{ marginBottom: 22 }}>
                  Five stars, every single review.
                </h2>
                <p className="body-tx" style={{ maxWidth: "42ch" }}>
                  Twenty four people walked in, sat down, and left wanting to come
                  back. A perfect score is rare, and it is the loudest thing this
                  studio can say. Ven y compruebalo.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ VISIT ============ */}
      <section className="section" id="visit">
        <div className="wrap">
          <div className="split">
            <div>
              <Reveal>
                <span className="eyebrow" style={{ marginBottom: 22 }}>
                  <span className="es">Visitanos</span>
                  <span className="bar" />
                  <span className="en">Come In</span>
                </span>
              </Reveal>
              <Reveal delay={0.06}>
                <h2
                  className="display t-1"
                  style={{ marginBottom: 30, maxWidth: "13ch" }}
                >
                  On Washington Street.
                </h2>
              </Reveal>
              <Reveal delay={0.12}>
                <div style={{ display: "grid", gap: 22 }}>
                  <div>
                    <div
                      className="mono"
                      style={{
                        color: "var(--almond-3)",
                        fontSize: "0.7rem",
                        letterSpacing: "0.14em",
                        marginBottom: 6,
                      }}
                    >
                      DIRECCION · ADDRESS
                    </div>
                    <div style={{ fontSize: "1.08rem" }}>{ADDRESS}</div>
                  </div>
                  <div>
                    <div
                      className="mono"
                      style={{
                        color: "var(--almond-3)",
                        fontSize: "0.7rem",
                        letterSpacing: "0.14em",
                        marginBottom: 6,
                      }}
                    >
                      TELEFONO · PHONE
                    </div>
                    <a
                      href={TEL}
                      style={{
                        fontSize: "1.5rem",
                        color: "var(--accent)",
                        fontFamily: "var(--font-display)",
                      }}
                    >
                      {PHONE}
                    </a>
                  </div>
                  <div>
                    <div
                      className="mono"
                      style={{
                        color: "var(--almond-3)",
                        fontSize: "0.7rem",
                        letterSpacing: "0.14em",
                        marginBottom: 6,
                      }}
                    >
                      CITAS · APPOINTMENTS
                    </div>
                    <div className="body-tx" style={{ maxWidth: "34ch" }}>
                      By appointment. Call or text and we will find you a time.
                      Llama o manda mensaje para tu cita.
                    </div>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.18}>
                <a href={TEL} className="btn btn-accent" style={{ marginTop: 32 }}>
                  Call to book {ICON.arrow}
                </a>
              </Reveal>
            </div>

            <Reveal delay={0.1} y={26}>
              <div className="map-frame">
                <iframe
                  src={MAP_SRC}
                  title={`Map to ${NAME}, ${ADDRESS}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="foot">
        <div className="wrap" style={{ paddingBlock: "clamp(44px, 6vw, 76px)" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: 26,
              alignItems: "baseline",
            }}
          >
            <div>
              <div
                className="display t-2"
                style={{ marginBottom: 10, display: "flex", alignItems: "baseline", gap: 10 }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: "var(--accent)",
                    display: "inline-block",
                  }}
                />
                {NAME}
              </div>
              <div
                className="mono"
                style={{
                  color: "var(--almond-3)",
                  fontSize: "0.82rem",
                  letterSpacing: "0.03em",
                }}
              >
                {ADDRESS}
              </div>
            </div>
            <div style={{ display: "grid", gap: 6, textAlign: "right" }}>
              <a href={TEL} style={{ fontSize: "1.05rem" }}>
                {PHONE}
              </a>
              <span
                className="mono"
                style={{ color: "var(--almond-3)", fontSize: "0.76rem" }}
              >
                CITAS · BY APPOINTMENT · {CITY.toUpperCase()}
              </span>
            </div>
          </div>
          <hr className="rule" style={{ margin: "32px 0 20px" }} />
          <div
            className="mono"
            style={{
              color: "var(--almond-3)",
              fontSize: "0.74rem",
              letterSpacing: "0.04em",
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "0.8rem",
            }}
          >
            <span>© {new Date().getFullYear()} {NAME.toUpperCase()} · MANICURA Y ESTETICA · HABLAMOS ESPANOL</span>
            <a href="https://bysemaj.com" target="_blank" rel="noreferrer" style={{ color: "inherit", textDecoration: "none" }}>BUILT · BYSEMAJ.COM</a>
          </div>
        </div>
      </footer>
    </>
  );
}
