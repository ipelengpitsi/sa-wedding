/*
 * StorySection — Rainbow Nation Elegance (Revised)
 * Asymmetric editorial: diagonal green color block, large pull quote, photo with Ndebele frame border
 * Stronger ubuntu/African sky voice in headings
 */
import { useEffect, useRef } from "react";

const COUPLE_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663781232811/3sgLuKsRdMzFe8tcjsvoUd/wedding-couple-SLfe3G7fjYCiBmbiutMjzs.webp";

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

export default function StorySection() {
  const photoRef = useReveal(0);
  const textRef = useReveal(150);
  const statsRef = useReveal(300);

  return (
    <section id="story" className="relative overflow-hidden" style={{ background: "#FDF6E3" }}>
      {/* Diagonal green accent block — top left */}
      <div
        className="absolute top-0 left-0 w-1/3 h-48 hidden lg:block"
        style={{
          background: "#007A4D",
          clipPath: "polygon(0 0, 100% 0, 60% 100%, 0 100%)",
          opacity: 0.08,
        }}
      />

      {/* Red accent strip — right edge */}
      <div
        className="absolute top-0 right-0 w-2 h-full"
        style={{ background: "#DE3831" }}
      />

      <div className="container py-24">
        {/* Section label — asymmetric left-aligned */}
        <div className="mb-16 lg:mb-20">
          <div className="flex items-center gap-4 mb-3">
            {/* Ndebele-inspired ornamental fragment */}
            <div className="flex gap-1 flex-shrink-0">
              {["#007A4D","#FFB612","#DE3831","#1A1A1A"].map((c) => (
                <div key={c} className="w-3 h-8" style={{ background: c }} />
              ))}
            </div>
            <p className="font-body text-xs tracking-[0.35em] uppercase" style={{ color: "#007A4D" }}>
              How it all began
            </p>
          </div>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl" style={{ color: "#1A1A1A", lineHeight: 1.05 }}>
            Two Hearts,<br />
            <em className="italic" style={{ color: "#007A4D" }}>One Rainbow Nation</em>
          </h2>
          {/* Gold accent line */}
          <div className="w-20 h-1 mt-5" style={{ background: "#FFB612" }} />
        </div>

        {/* Main asymmetric layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left: Photo — spans 5 cols */}
          <div ref={photoRef} className="reveal lg:col-span-5" style={{ transitionDelay: "0s" }}>
            <div className="relative">
              {/* Ndebele-inspired frame: colored border segments */}
              <div className="absolute -inset-3 rounded-2xl overflow-hidden" style={{ zIndex: 0 }}>
                <div className="absolute top-0 left-0 right-0 h-3" style={{ background: "#007A4D" }} />
                <div className="absolute bottom-0 left-0 right-0 h-3" style={{ background: "#DE3831" }} />
                <div className="absolute top-0 left-0 bottom-0 w-3" style={{ background: "#FFB612" }} />
                <div className="absolute top-0 right-0 bottom-0 w-3" style={{ background: "#1A1A1A" }} />
              </div>
              <img
                src={COUPLE_IMG}
                alt="Thabo and Naledi"
                className="relative z-10 w-full rounded-xl object-cover shadow-2xl"
                style={{ maxHeight: "620px" }}
              />
              {/* Gold badge overlay */}
              <div
                className="absolute -bottom-5 -right-5 z-20 w-28 h-28 rounded-full flex flex-col items-center justify-center text-center shadow-xl"
                style={{ background: "#FFB612", border: "4px solid #FDF6E3" }}
              >
                <span className="font-display text-2xl font-bold text-[#1A1A1A] leading-none">7</span>
                <span className="font-body text-xs text-[#1A1A1A] font-semibold leading-tight mt-0.5">Years<br/>Together</span>
              </div>
            </div>
          </div>

          {/* Right: Story text — spans 7 cols */}
          <div ref={textRef} className="reveal lg:col-span-7 pt-4" style={{ transitionDelay: "0.15s" }}>
            {/* Large pull quote */}
            <blockquote
              className="font-display text-xl md:text-2xl italic leading-relaxed mb-8 pl-6"
              style={{
                color: "#007A4D",
                borderLeft: "5px solid #FFB612",
              }}
            >
              "Umuntu ngumuntu ngabantu —<br />
              <span className="text-base not-italic font-body" style={{ color: "#555" }}>
                A person is a person through other persons.
              </span>
            </blockquote>

            <p className="font-body text-gray-700 leading-relaxed text-lg mb-5">
              Thabo and Naledi first met at the University of Cape Town in 2018, 
              brought together by a shared love of music, rugby, and the beautiful 
              South African landscape. What began as a chance encounter in the library 
              quickly blossomed into a deep and enduring friendship.
            </p>

            <p className="font-body text-gray-600 leading-relaxed mb-5">
              After years of adventures together — from hiking Table Mountain to 
              road trips along the Garden Route — Thabo proposed at sunset on 
              Clifton Beach, with the Atlantic Ocean as their witness and the 
              Cape Town skyline glowing behind them.
            </p>

            <p className="font-body text-gray-600 leading-relaxed mb-8">
              Now, surrounded by family and friends who have walked this journey 
              with them, they are ready to begin the greatest adventure of all — 
              a life together, rooted in love, laughter, and the spirit of Ubuntu.
            </p>

            {/* Stats row */}
            <div ref={statsRef} className="reveal grid grid-cols-3 gap-4" style={{ transitionDelay: "0.3s" }}>
              {[
                { number: "2018", label: "Year We Met" },
                { number: "2025", label: "Year We Got Engaged" },
                { number: "2026", label: "Year We Marry" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-5 rounded-xl"
                  style={{ background: "rgba(0,122,77,0.07)", borderTop: "3px solid #FFB612" }}
                >
                  <p className="font-display text-3xl font-bold" style={{ color: "#007A4D" }}>{stat.number}</p>
                  <p className="font-body text-xs text-gray-500 mt-1 leading-tight">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
