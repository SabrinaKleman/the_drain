"use client";
import { useState, useEffect} from "react";
import Image from "next/image";
import Link from "next/link";

type Painting = {
  id: number;
  title: string;
  year: string;
  medium: string;
  dimensions: string;
  image: string;
  type: "page" | "lightbox";
  slug?: string;
  width: number;
  height: number;
  sold?: boolean;
};

const paintings: Painting[] = [
  // — Full pages —
  { id: 1,  title: "Lascaux IV",        year: "2026", medium: "Oil on canvas", dimensions: '60" x 30"', image: "/images/lascaux.jpg",        type: "page",     slug: "lascaux",         width: 1000, height: 800  },
  { id: 2,  title: "Subject; Predicate.",               year: "2026", medium: "Oil on canvas", dimensions: '24" × 30"', image: "/images/subject.jpg",           type: "page",     slug: "subject",           width: 800, height: 1000 },
  { id: 3,  title: "Church Goer",        year: "2026", medium: "Oil on canvas", dimensions: '36" × 30"', image: "/images/churchgoer.jpg",        type: "page",     slug: "church",         width: 960, height: 800  },
  { id: 4,  title: "Television Landscape",        year: "2025", medium: "Oil on canvas", dimensions: '30" × 40"', image: "/images/tvinland.jpeg",        type: "page",     slug: "tvinland",         width: 800, height: 960  },
  { id: 5,  title: "Running out of Time into First",               year: "2026", medium: "Oil on canvas", dimensions: '30" × 40"', image: "/images/celltv.jpg",           type: "page",     slug: "celltv",           width: 800, height: 1000 },
  { id: 6,  title: "Cube Squared",      year: "2026", medium: "Oil on canvas",     dimensions: '38" × 60"', image: "/images/planesandtrees.jpeg",   type: "page",     slug: "planesandtrees",   width: 1000, height: 800, sold: true },
  { id: 7, title: "Blue Forest",                 year: "2025", medium: "Oil on canvas",       dimensions: '18" × 24"', image: "/images/scene.jpeg",           type: "lightbox",                           width: 800, height: 800  },
  { id: 8,  title: "Command",              year: "2025", medium: "Oil on canvas",  dimensions: '11" × 14"', image: "/images/computer.jpeg",        type: "page",     slug: "computer",         width: 800, height: 800  },
  { id: 9,  title: "Breakfast in Miami",    year: "2026", medium: "Oil on canvas",     dimensions: '24" × 30"', image: "/images/breakfastinmiami.jpeg", type: "page",     slug: "breakfastinmiami", width: 800, height: 1000 },
  { id: 10,  title: "Still Life with Lemon", year: "2026", medium: "Oil on canvas",      dimensions: '11" × 14"', image: "/images/lemon.jpg",            type: "page",     slug: "lemon",            width: 800, height: 800  },
  { id: 11, title: "The Landscape's Television",            year: "2026", medium: "Oil on canvas",     dimensions: '8" × 10"', image: "/images/landscapestv.jpeg",       type: "lightbox",                           width: 800, height: 1000 },
  { id: 12,  title: "Boy Leads Tapir",        year: "2026", medium: "Oil on canvas", dimensions: '18" × 24"', image: "/images/boyleadstapir.jpg",            type: "lightbox",                           width: 800, height: 1000  },
  { id: 13,  title: "The Lamentation of St. Gabriel’s Crucifixion’s Annunciation - High Def",              year: "2026", medium: "Oil on canvas",     dimensions: '18" × 24"', image: "/images/airplane.jpg",         type: "page",     slug: "airplane",         width: 800, height: 1067 },
  { id: 14,  title: "Bathsheba",               year: "2026", medium: "Oil on canvas",     dimensions: '8" × 10"', image: "/images/bathsheba.jpg",            type: "lightbox",                           width: 800, height: 1000 },
  { id: 15, title: "Pink Roses",              year: "2025", medium: "Oil on canvas",     dimensions: '8" × 10"', image: "/images/roses2.jpeg",          type: "lightbox",                           width: 800, height: 1000 },
  { id: 16,  title: "Roses With Vase",               year: "2026", medium: "Oil on canvas",     dimensions: '10" × 10"', image: "/images/roses.png",            type: "lightbox",                           width: 800, height: 1000 },
  { id: 17, title: "Landscape I",              year: "2025", medium: "Oil on canvas",  dimensions: '8" × 8"', image: "/images/square.jpeg",          type: "lightbox",                           width: 800, height: 800  },
  { id: 18, title: "The Mountain",              year: "2026", medium: "Oil on canvas",  dimensions: '8" × 8"', image: "/images/square5.jpeg",         type: "lightbox",                           width: 800, height: 800  },
  { id: 19, title: "Ghost in the Woods",    year: "2025", medium: "Oil on canvas",     dimensions: '18" × 24"', image: "/images/ghostinwoods.jpeg",     type: "lightbox",                           width: 800, height: 1067 },
  { id: 20, title: "Universal Vista",            year: "2026", medium: "Oil on canvas",     dimensions: '8" × 10"', image: "/images/darktrees.jpeg",       type: "lightbox",                           width: 800, height: 1000 },
  { id: 21, title: "Coral Way",            year: "2026", medium: "Oil on canvas",     dimensions: '8" × 10"', image: "/images/coralway.jpg",       type: "lightbox",                           width: 800, height: 1000 },
  { id: 22, title: "Square VI",            year: "2026", medium: "Oil on canvas",     dimensions: '8" × 8"', image: "/images/square6.jpeg",       type: "lightbox",                           width: 800, height: 1000 },
];

export default function Paintings() {
  const [lightbox, setLightbox] = useState<Painting | null>(null);

useEffect(() => {
  const handleScroll = () => {
    document.body.classList.toggle("light-mode", window.scrollY > 200);
  };
  window.addEventListener("scroll", handleScroll);
  return () => {
    window.removeEventListener("scroll", handleScroll);
    document.body.classList.remove("light-mode");
  };
}, []);
  return (
    <>
      <style>{`
        .page-hero {
          padding: 9rem 3rem 4rem;
          border-bottom: 1px solid var(--mid);
          margin-bottom: 5rem;
          display: flex;
          align-items: baseline;
          justify-content: space-between;
        }

        .page-title {
          font-family: var(--font-display);
          font-size: clamp(3rem, 8vw, 7rem);
          letter-spacing: 0.04em;
          color: var(--off-white);
          line-height: 1;
        }

        .page-count {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          letter-spacing: 0.2em;
          color: var(--mid);
        }

        /* One-column editorial grid */
       .works-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 6rem;
  padding: 0 3rem;
  max-width: 80%;
  margin: 0 auto;
  position: relative; /* add this */
}

        .work-item {
          cursor: crosshair;
          display: block;
          color: inherit;
          text-decoration: none;
        }

        /* Image — no cropping, full natural height */
        .work-img {
          width: 100%;
          background: var(--dark-surface);
          overflow: hidden;
          margin-bottom: 1.25rem;
        }

        .work-img img {
          width: 100%;
          height: auto;
          display: block;
          transition: opacity 0.4s ease;
        }

        .work-item:hover .work-img img {
          opacity: 0.75;
        }
/* Light mode transition */
body {
  transition: background-color 0.6s ease, color 0.6s ease;
}

body.light-mode {
  background-color: #ffffff;
  color: #1a1a18;
}

body.light-mode .page-title,
body.light-mode .work-caption-title {
  color: #1a1a18;
}

body.light-mode .work-caption-meta,
body.light-mode .page-count {
  color: #6b6b67;
}

body.light-mode .page-hero {
  border-bottom-color: #d4cfc7;
}

body.light-mode .work-img {
  background: #e8e0d4;
}

body.light-mode .nav {
  background: rgba(255, 255, 255, 1);
  border-bottom-color: #d4cfc7;
}

body.light-mode .hamburger span {
  background: #1a1a18;
}

/* And the mobile close button */
body.light-mode .mobile-close {
  color: #1a1a18;
}

body.light-mode .nav-logo,
body.light-mode .nav-links a.active,
body.light-mode .nav-links a:hover {
  color: #1a1a18;
}
        /* Caption below — quiet and small */
        .work-caption {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          padding-left: 0.1rem;
        }

        .work-caption-title {
          font-family: var(--font-serif);
          font-size: 0.7rem;
        font-weight: 400;
          font-style: italic;
          color: var(--off-white);
          line-height: 1.3;
        }

        .work-caption-meta {
          font-family: var(--font-mono);
          font-size: 0.7rem;
        font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--mid);
          line-height: 1.8;
        }
         /* Sold */
.sold-badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 60px;
  height: 60px;
  background: var(--red);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 300;
  letter-spacing: 0.1em;
  color: white;
  z-index: 10;
  pointer-events: none;
}
        /* Lightbox */
        .lightbox-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.97);
          z-index: 500;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          cursor: zoom-out;
          animation: lbFadeIn 0.2s ease;
        }

        @keyframes lbFadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        .lightbox-inner {
          max-width: min(85vw, 900px);
          max-height: 80vh;
          width: 100%;
          cursor: default;
        }

        .lightbox-inner img {
          width: 100% !important;
          height: auto !important;
          position: relative !important;
          max-height: 80vh;
          object-fit: contain;
          display: block;
        }

        .lightbox-info {
          margin-top: 1.75rem;
          text-align: center;
        }

        .lightbox-title {
          font-family: var(--font-display);
          font-size: 1.1rem;
          font-style: normal;
          color: var(--off-white);
          margin-bottom: 0.3rem;
        }

        .lightbox-meta {
          font-family: var(--font-mono);
          font-size: 0.55rem;
        font-weight: 400;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--off-white);
        }

        .lightbox-close {
          position: fixed;
          top: 1.5rem;
          right: 2rem;
          background: none;
          border: none;
          color: var(--muted);
          font-size: 0.7rem;
          cursor: pointer;
          font-family: var(--font-mono);
          letter-spacing: 0.15em;
          text-transform: uppercase;
          transition: color 0.2s;
        }

        .lightbox-close:hover { color: var(--off-white); }

        @media (max-width: 900px) {
          .page-hero { padding: 8rem 1.5rem 3rem; }
          .works-grid { padding: 0 1.5rem; gap: 4rem 2rem; }
          .works-grid .work-item:nth-child(5n + 3) { max-width: 80%; }
        }

        @media (max-width: 600px) {
          .works-grid { grid-template-columns: 1fr; gap: 3.5rem; }
          .works-grid .work-item:nth-child(5n + 3) { grid-column: 1; max-width: 100%; }
        }
      `}</style>

      <div className="page-hero">
        <h1 className="page-title fade-up fade-up-delay-1">WORKS</h1>
        <span className="page-count fade-up fade-up-delay-2">{paintings.length} pieces</span>
      </div>
      <div className="works-grid">
  {paintings.map((p, i) => {
    const inner = (
            <>
              <div className="work-img" style={{ position: 'relative' }}>
              {p.sold && <div className="sold-badge">SOLD</div>}
                <Image
                  src={p.image}
                  alt={p.title}
                  width={p.width}
                  height={p.height}
                  style={{ width: '100%', height: 'auto' }}
                />
              </div>
              <div className="work-caption">
                <p className="work-caption-title">{p.title}</p>
                <p className="work-caption-meta">
                  {p.medium}<br />
                  {p.dimensions} &nbsp;·&nbsp; {p.year}
                </p>
              </div>
            </>
          );

          return p.type === "page" ? (
            <Link
              key={p.id}
              href={`/paintings/${p.slug}`}
              className="work-item fade-up"
              style={{ animationDelay: `${0.04 * i}s`, animationFillMode: 'both', opacity: 0 }}
            >
              {inner}
            </Link>
          ) : (
            <div
              key={p.id}
              className="work-item fade-up"
              style={{ animationDelay: `${0.04 * i}s`, animationFillMode: 'both', opacity: 0 }}
              onClick={() => setLightbox(p)}
            >
              {inner}
            </div>
          );
        })}
      </div>

      {lightbox && (
        <div className="lightbox-overlay" onClick={() => setLightbox(null)}>
          <button className="lightbox-close" onClick={() => setLightbox(null)}>✕ close</button>
          <div className="lightbox-inner" onClick={e => e.stopPropagation()}>
            <Image
              src={lightbox.image}
              alt={lightbox.title}
              width={lightbox.width}
              height={lightbox.height}
              style={{ width: '100%', height: 'auto', maxHeight: '80vh', objectFit: 'contain' }}
            />
          </div>
          <div className="lightbox-info">
            <p className="lightbox-title">{lightbox.title}</p>
            <p className="lightbox-meta">{lightbox.medium} &nbsp;·&nbsp; {lightbox.dimensions} &nbsp;·&nbsp; {lightbox.year}</p>
          </div>
        </div>
      )}
    </>
  );
}
