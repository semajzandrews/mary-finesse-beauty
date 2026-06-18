"use client";

import { useState, useCallback } from "react";

/**
 * The signature moment: a wall of real nail-look tiles. Choosing a look
 * paints the whole page's live accent (--accent) that color and prints the
 * look name in Spanish and English. The color IS the product, so the visitor
 * gets to hold it. Degrades to a static gallery with no JS / reduced motion.
 */

type Look = {
  img: string;
  alt: string;
  nm: string; // English look name
  es: string; // Spanish look name
  hex: string; // accent it paints
  soft: string; // hover/secondary tint of that accent
};

const LOOKS: Look[] = [
  {
    img: "/images/swatch-neon.jpg",
    alt: "Neon green and red freehand swirl gel art",
    nm: "Neon Swirl",
    es: "Espiral Neon",
    hex: "#2fa968",
    soft: "#74c79e",
  },
  {
    img: "/images/swatch-gold.jpg",
    alt: "Graphic gold, black, and white swirl nail art",
    nm: "Mod Gold",
    es: "Oro Mod",
    hex: "#c9a23a",
    soft: "#ddc07e",
  },
  {
    img: "/images/studio.jpg",
    alt: "Pink shimmer polish being applied at the table",
    nm: "Pink Shimmer",
    es: "Rosa Brillo",
    hex: "#d8638f",
    soft: "#e8a0bb",
  },
  {
    img: "/images/swatch-floral.jpg",
    alt: "Sculpted 3D floral acrylic nails",
    nm: "3D Floral",
    es: "Flor en 3D",
    hex: "#cf6aa0",
    soft: "#e29fc4",
  },
  {
    img: "/images/swatch-red.jpg",
    alt: "Glossy classic red manicure",
    nm: "Classic Red",
    es: "Rojo Clasico",
    hex: "#c0392b",
    soft: "#d77b70",
  },
  {
    img: "/images/swatch-stiletto.jpg",
    alt: "Long white stiletto set with hand-painted art",
    nm: "Long Stiletto",
    es: "Estilete Largo",
    hex: "#9aa3aa",
    soft: "#c2c8cd",
  },
];

function hexToRgba(hex: string, a: number) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

export default function SwatchWall() {
  const [active, setActive] = useState(0);

  const paint = useCallback((look: Look, i: number) => {
    setActive(i);
    const root = document.documentElement;
    root.style.setProperty("--accent", look.hex);
    root.style.setProperty("--accent-soft", look.soft);
    root.style.setProperty("--accent-dim", hexToRgba(look.hex, 0.12));
    root.style.setProperty("--accent-glow", hexToRgba(look.hex, 0.06));
  }, []);

  return (
    <div className="swatchwall">
      <div className="swatch-rail">
        {LOOKS.map((look, i) => (
          <button
            key={look.nm}
            type="button"
            className="swatch"
            data-active={active === i}
            onMouseEnter={() => paint(look, i)}
            onFocus={() => paint(look, i)}
            onClick={() => paint(look, i)}
            aria-label={`Preview the ${look.nm} look. ${look.alt}.`}
          >
            <span
              className="swatch-chip"
              style={{ background: look.hex }}
              aria-hidden
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={look.img} alt={look.alt} loading="lazy" />
            <span className="swatch-label">
              <span className="nm">{look.nm}</span>
              <span className="es">{look.es}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="swatch-readout" aria-live="polite">
        <span>EN PANTALLA / NOW SHOWING</span>
        <strong>
          {LOOKS[active].es} · {LOOKS[active].nm}
        </strong>
        <span>TOCA UN COLOR / TAP A COLOR TO PAINT THE PAGE</span>
      </div>
    </div>
  );
}
