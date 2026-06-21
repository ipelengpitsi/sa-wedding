/*
 * Navbar — Rainbow Nation Elegance
 * Sticky nav with SA flag stripe accent, protea logo, transparent→opaque on scroll
 * Colors: bg-sa-black on scroll, transparent over hero
 */
import { useState, useEffect } from "react";

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663781232811/3sgLuKsRdMzFe8tcjsvoUd/protea-logo-G8AyUK7tAaWpTMLPjesGsk.png";

const navLinks = [
  { label: "Our Story", href: "#story" },
  { label: "The Day", href: "#schedule" },
  { label: "Venue", href: "#venue" },
  { label: "Gallery", href: "#gallery" },
  { label: "RSVP", href: "#rsvp" },
  { label: "Chat", href: "#chat" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(26,26,26,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.3)" : "none",
      }}
    >
      {/* Ndebele stripe at very top */}
      <div className="ndebele-stripe" />

      <div className="container flex items-center justify-between py-3">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-3 group"
        >
          <img
            src={LOGO_URL}
            alt="Protea Logo"
            className="w-10 h-10 rounded-full object-cover transition-transform duration-200 group-hover:scale-110"
          />
          <div className="hidden sm:block">
            <p
              className="font-display text-lg leading-tight"
              style={{ color: scrolled ? "#FFB612" : "#FDF6E3" }}
            >
              Thabo &amp; Naledi
            </p>
            <p
              className="font-body text-xs tracking-widest uppercase"
              style={{ color: scrolled ? "#aaa" : "rgba(253,246,227,0.7)" }}
            >
              14 February 2026
            </p>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="font-body text-sm tracking-wide transition-colors duration-200 hover:text-[#FFB612]"
              style={{ color: scrolled ? "#e0e0e0" : "rgba(253,246,227,0.9)" }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick("#rsvp")}
            className="font-body text-sm font-medium px-4 py-2 rounded transition-all duration-200 hover:scale-105 active:scale-95"
            style={{
              background: "#FFB612",
              color: "#1A1A1A",
            }}
          >
            RSVP Now
          </button>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className="block w-6 h-0.5 transition-all duration-200"
            style={{
              background: scrolled ? "#FFB612" : "#FDF6E3",
              transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none",
            }}
          />
          <span
            className="block w-6 h-0.5 transition-all duration-200"
            style={{
              background: scrolled ? "#FFB612" : "#FDF6E3",
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            className="block w-6 h-0.5 transition-all duration-200"
            style={{
              background: scrolled ? "#FFB612" : "#FDF6E3",
              transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none",
            }}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden border-t"
          style={{ background: "rgba(26,26,26,0.98)", borderColor: "#333" }}
        >
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="block w-full text-left px-6 py-3 font-body text-sm text-gray-300 hover:text-[#FFB612] hover:bg-white/5 transition-colors"
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
