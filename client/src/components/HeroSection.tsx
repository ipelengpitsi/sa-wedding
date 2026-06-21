/*
 * HeroSection — Rainbow Nation Elegance
 * Full-bleed hero with SA savanna sunset background, countdown timer, couple names
 * Dark overlay ensures white text contrast over image
 */
import { useState, useEffect } from "react";

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663781232811/3sgLuKsRdMzFe8tcjsvoUd/wedding-hero-dqhYyVfjPr3ZLp9S2aCiRC.webp";

const WEDDING_DATE = new Date("2026-02-14T10:00:00");

function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calc = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return timeLeft;
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div
        className="font-display text-4xl md:text-5xl font-bold w-20 md:w-24 h-20 md:h-24 flex items-center justify-center rounded-lg"
        style={{
          background: "rgba(255,182,18,0.15)",
          border: "2px solid #FFB612",
          color: "#FFB612",
          textShadow: "0 0 20px rgba(255,182,18,0.5)",
        }}
      >
        {String(value).padStart(2, "0")}
      </div>
      <span
        className="font-body text-xs tracking-widest uppercase mt-2"
        style={{ color: "rgba(253,246,227,0.7)" }}
      >
        {label}
      </span>
    </div>
  );
}

export default function HeroSection() {
  const timeLeft = useCountdown(WEDDING_DATE);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${HERO_IMG})` }}
      />

      {/* Dark gradient overlay — ensures text contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.75) 100%)",
        }}
      />

      {/* Green diagonal accent strip */}
      <div
        className="absolute top-0 left-0 w-2 h-full"
        style={{ background: "#007A4D" }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto" style={{ paddingTop: "80px" }}>
        {/* Pre-heading */}
        <p
          className="font-body text-sm tracking-[0.3em] uppercase mb-4 animate-fade-in-up"
          style={{ color: "#FFB612", animationDelay: "0.1s", opacity: 0, animationFillMode: "forwards" }}
        >
          We are getting married
        </p>

        {/* Main names */}
        <h1
          className="font-display text-6xl md:text-8xl lg:text-9xl font-bold leading-none mb-2 animate-fade-in-up"
          style={{
            color: "#FDF6E3",
            textShadow: "0 4px 30px rgba(0,0,0,0.5)",
            animationDelay: "0.2s",
            opacity: 0,
            animationFillMode: "forwards",
          }}
        >
          Thabo
        </h1>
        <p
          className="font-display text-2xl md:text-3xl italic mb-2 animate-fade-in-up"
          style={{
            color: "#FFB612",
            animationDelay: "0.3s",
            opacity: 0,
            animationFillMode: "forwards",
          }}
        >
          &amp;
        </p>
        <h1
          className="font-display text-6xl md:text-8xl lg:text-9xl font-bold leading-none mb-8 animate-fade-in-up"
          style={{
            color: "#FDF6E3",
            textShadow: "0 4px 30px rgba(0,0,0,0.5)",
            animationDelay: "0.4s",
            opacity: 0,
            animationFillMode: "forwards",
          }}
        >
          Naledi
        </h1>

        {/* Date & Location */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-fade-in-up"
          style={{ animationDelay: "0.5s", opacity: 0, animationFillMode: "forwards" }}
        >
          <div
            className="flex items-center gap-2 px-5 py-2 rounded-full"
            style={{ background: "rgba(0,122,77,0.4)", border: "1px solid rgba(0,122,77,0.6)" }}
          >
            <span className="text-lg">📅</span>
            <span className="font-body text-sm text-white font-medium">14 February 2026</span>
          </div>
          <div
            className="flex items-center gap-2 px-5 py-2 rounded-full"
            style={{ background: "rgba(0,122,77,0.4)", border: "1px solid rgba(0,122,77,0.6)" }}
          >
            <span className="text-lg">📍</span>
            <span className="font-body text-sm text-white font-medium">Stellenbosch, Western Cape</span>
          </div>
        </div>

        {/* Countdown */}
        <div
          className="animate-fade-in-up"
          style={{ animationDelay: "0.6s", opacity: 0, animationFillMode: "forwards" }}
        >
          <p
            className="font-body text-xs tracking-[0.25em] uppercase mb-6"
            style={{ color: "rgba(253,246,227,0.6)" }}
          >
            Counting down to the big day
          </p>
          <div className="flex items-start justify-center gap-4 md:gap-6">
            <CountdownUnit value={timeLeft.days} label="Days" />
            <div className="font-display text-3xl md:text-4xl mt-5 text-[#FFB612]">:</div>
            <CountdownUnit value={timeLeft.hours} label="Hours" />
            <div className="font-display text-3xl md:text-4xl mt-5 text-[#FFB612]">:</div>
            <CountdownUnit value={timeLeft.minutes} label="Minutes" />
            <div className="font-display text-3xl md:text-4xl mt-5 text-[#FFB612]">:</div>
            <CountdownUnit value={timeLeft.seconds} label="Seconds" />
          </div>
        </div>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12 animate-fade-in-up"
          style={{ animationDelay: "0.8s", opacity: 0, animationFillMode: "forwards" }}
        >
          <button
            onClick={() => document.querySelector("#rsvp")?.scrollIntoView({ behavior: "smooth" })}
            className="font-body font-medium px-8 py-3 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 text-[#1A1A1A]"
            style={{ background: "#FFB612" }}
          >
            RSVP Now
          </button>
          <button
            onClick={() => document.querySelector("#story")?.scrollIntoView({ behavior: "smooth" })}
            className="font-body font-medium px-8 py-3 rounded-full border-2 text-white transition-all duration-200 hover:bg-white/10"
            style={{ borderColor: "rgba(253,246,227,0.5)" }}
          >
            Our Story
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce"
        style={{ color: "rgba(253,246,227,0.5)" }}
      >
        <span className="font-body text-xs tracking-widest uppercase">Scroll</span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
          <rect x="1" y="1" width="14" height="22" rx="7" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="8" cy="8" r="2" fill="currentColor">
            <animate attributeName="cy" values="8;14;8" dur="2s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>
    </section>
  );
}
