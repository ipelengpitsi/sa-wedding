/*
 * GallerySection — Rainbow Nation Elegance (Revised)
 * Masonry-style photo grid with SA-themed images
 * SA voice: "Moments Under the African Sky"
 * Warm cream background, hover zoom effects, lightbox
 */
import { useState, useEffect, useRef } from "react";

function useReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add("visible"), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);
  return ref;
}

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663781232811/3sgLuKsRdMzFe8tcjsvoUd/wedding-hero-dqhYyVfjPr3ZLp9S2aCiRC.webp";
const COUPLE_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663781232811/3sgLuKsRdMzFe8tcjsvoUd/wedding-couple-SLfe3G7fjYCiBmbiutMjzs.webp";
const VENUE_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663781232811/3sgLuKsRdMzFe8tcjsvoUd/venue-bg-Ztfnmyiutaz7iEjR2gcdak.webp";

const galleryImages = [
  { src: COUPLE_IMG, alt: "Thabo & Naledi", caption: "Our engagement shoot", tall: true },
  { src: HERO_IMG, alt: "Savanna sunset", caption: "Under the African sky", tall: false },
  { src: VENUE_IMG, alt: "Boschendal Estate", caption: "Our venue at dusk", tall: false },
  { src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80", alt: "Wedding rings", caption: "Our rings", tall: false },
  { src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&q=80", alt: "Wedding flowers", caption: "Protea bouquet", tall: true },
  { src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&q=80", alt: "Wedding table", caption: "Reception setup", tall: false },
];

export default function GallerySection() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  const headerRef = useReveal(0);
  const gridRef = useReveal(150);

  return (
    <section id="gallery" className="py-24" style={{ background: "#f5efe0" }}>
      <div className="container">
        {/* Header — left-aligned editorial */}
        <div ref={headerRef} className="reveal mb-16">
          <div className="flex items-center gap-4 mb-3">
            <div className="flex gap-1 flex-shrink-0">
              {["#007A4D","#FFB612","#DE3831","#1A1A1A"].map((c) => (
                <div key={c} className="w-3 h-8" style={{ background: c }} />
              ))}
            </div>
            <p className="font-body text-xs tracking-[0.35em] uppercase" style={{ color: "#007A4D" }}>
              Memories in the making
            </p>
          </div>
          <h2 className="font-display text-5xl md:text-6xl" style={{ color: "#1A1A1A", lineHeight: 1.05 }}>
            Moments Under<br />
            <em className="italic" style={{ color: "#007A4D" }}>the African Sky</em>
          </h2>
          <div className="w-20 h-1 mt-5" style={{ background: "#FFB612" }} />
        </div>

        {/* Grid */}
        <div ref={gridRef} className="reveal grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-xl cursor-pointer group"
              style={{ height: img.tall ? "480px" : "220px" }}
              onClick={() => setLightbox(img.src)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-all duration-300 flex items-end p-4">
                <p className="font-body text-sm text-white opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  {img.caption}
                </p>
              </div>
              {/* Gold corner accent on hover */}
              <div
                className="absolute top-0 right-0 w-0 h-0 group-hover:w-10 group-hover:h-10 transition-all duration-300 overflow-hidden"
                style={{ background: "#FFB612" }}
              />
            </div>
          ))}
        </div>

        <p className="font-body text-sm text-center mt-8" style={{ color: "rgba(26,26,26,0.4)" }}>
          More photos will be added after the wedding 📸
        </p>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.92)" }}
          onClick={() => setLightbox(null)}
        >
          <img
            src={lightbox}
            alt="Gallery"
            className="max-w-full max-h-full rounded-xl shadow-2xl"
            style={{ maxHeight: "90vh" }}
          />
          <button
            className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center text-white text-xl font-bold"
            style={{ background: "rgba(255,182,18,0.3)", border: "2px solid #FFB612" }}
            onClick={() => setLightbox(null)}
          >
            ✕
          </button>
        </div>
      )}
    </section>
  );
}
