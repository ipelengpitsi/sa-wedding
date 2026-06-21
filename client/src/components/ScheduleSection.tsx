/*
 * ScheduleSection — Rainbow Nation Elegance (Revised)
 * Deep forest green background, editorial timeline
 * Stronger SA voice: "A Day Written in the Stars"
 * Red accent used deliberately on ceremony items
 */
import { useEffect, useRef } from "react";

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
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);
  return ref;
}

const schedule = [
  { time: "09:00", title: "Guests Arrive", description: "Welcome drinks and canapés in the garden. Traditional Zulu welcome ceremony with drumming and song.", icon: "🌿", accent: false },
  { time: "10:00", title: "Traditional Ceremony", description: "The Lobola celebration and traditional blessing ceremony, honouring both families' heritage and ancestry.", icon: "🪘", accent: true },
  { time: "11:30", title: "Wedding Ceremony", description: "The official ceremony under the oak trees at Boschendal. Exchange of vows, rings, and a lifetime of promises.", icon: "💍", accent: true },
  { time: "13:00", title: "Wedding Feast", description: "A lavish South African feast — braai, bobotie, malva pudding, and more. Live music by local artists.", icon: "🍽️", accent: false },
  { time: "15:30", title: "Speeches & Toasts", description: "Heartfelt words from family and friends. Raise a glass to the happy couple.", icon: "🥂", accent: false },
  { time: "17:00", title: "Golden Hour", description: "Sundowners under the African sky. Photography session in the vineyard as the sun paints everything gold.", icon: "🌅", accent: false },
  { time: "19:00", title: "Evening Reception", description: "First dance, cake cutting, and an unforgettable evening of dancing, music, and celebration.", icon: "💃", accent: true },
  { time: "23:00", title: "Sparkler Send-Off", description: "A magical sparkler farewell as Thabo & Naledi begin their journey as one.", icon: "✨", accent: false },
];

function ScheduleItem({ item, index }: { item: typeof schedule[0]; index: number }) {
  const ref = useReveal(index * 70);
  return (
    <div ref={ref} className="reveal flex gap-5 items-start">
      {/* Timeline */}
      <div className="flex flex-col items-center flex-shrink-0 w-14">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-xl z-10 relative"
          style={{
            background: item.accent ? "#DE3831" : "#FFB612",
            boxShadow: `0 0 0 4px ${item.accent ? "rgba(222,56,49,0.2)" : "rgba(255,182,18,0.2)"}`,
          }}
        >
          {item.icon}
        </div>
        {index < schedule.length - 1 && (
          <div
            className="w-px flex-1 mt-2"
            style={{ background: "rgba(255,182,18,0.25)", minHeight: "36px" }}
          />
        )}
      </div>

      {/* Card */}
      <div
        className="flex-1 pb-7 p-5 rounded-xl transition-all duration-200 hover:translate-x-1"
        style={{
          background: item.accent
            ? "rgba(222,56,49,0.08)"
            : "rgba(255,255,255,0.04)",
          borderLeft: `3px solid ${item.accent ? "#DE3831" : "rgba(255,182,18,0.2)"}`,
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
          <span
            className="font-body text-xs font-bold tracking-widest px-3 py-1 rounded-full w-fit"
            style={{
              background: item.accent ? "rgba(222,56,49,0.2)" : "rgba(0,122,77,0.3)",
              color: item.accent ? "#ff8a85" : "#4ade80",
            }}
          >
            {item.time}
          </span>
          <h3 className="font-display text-lg md:text-xl text-white">{item.title}</h3>
        </div>
        <p className="font-body text-sm leading-relaxed" style={{ color: "rgba(253,246,227,0.65)" }}>
          {item.description}
        </p>
      </div>
    </div>
  );
}

export default function ScheduleSection() {
  const headerRef = useReveal(0);

  return (
    <section id="schedule" className="relative py-24 overflow-hidden" style={{ background: "#0d2e1e" }}>
      {/* Diagonal gold accent — top right */}
      <div
        className="absolute top-0 right-0 w-64 h-64 opacity-5"
        style={{
          background: "#FFB612",
          clipPath: "polygon(100% 0, 0 0, 100% 100%)",
        }}
      />
      {/* Red vertical accent — left */}
      <div className="absolute top-0 left-0 w-1.5 h-full" style={{ background: "#DE3831", opacity: 0.6 }} />

      <div className="container max-w-3xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="reveal mb-16">
          <div className="flex items-center gap-4 mb-3">
            <div className="flex gap-1 flex-shrink-0">
              {["#DE3831","#FFB612","#007A4D","#1A1A1A"].map((c) => (
                <div key={c} className="w-3 h-8" style={{ background: c }} />
              ))}
            </div>
            <p className="font-body text-xs tracking-[0.35em] uppercase" style={{ color: "#FFB612" }}>
              14 February 2026
            </p>
          </div>
          <h2 className="font-display text-5xl md:text-6xl text-white" style={{ lineHeight: 1.05 }}>
            A Day Written<br />
            <em className="italic" style={{ color: "#FFB612" }}>in the Stars</em>
          </h2>
          <div className="w-20 h-1 mt-5" style={{ background: "#DE3831" }} />
          <p className="font-body mt-5 text-base" style={{ color: "rgba(253,246,227,0.55)" }}>
            From sunrise to sparklers — a full day of love, tradition, and celebration under the African sky
          </p>
        </div>

        {/* Timeline */}
        <div>
          {schedule.map((item, i) => (
            <ScheduleItem key={item.time} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
