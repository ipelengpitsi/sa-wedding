/*
 * RSVPSection — Rainbow Nation Elegance (Revised)
 * Deep green background, gold accents
 * SA voice: "Join the Celebration" / "Your Seat at Our Table"
 * Stores RSVP in localStorage (GitHub Pages compatible)
 */
import { useState, useRef, useEffect } from "react";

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

interface RSVPForm {
  name: string;
  email: string;
  attending: string;
  guests: string;
  dietary: string;
  message: string;
}

export default function RSVPSection() {
  const [form, setForm] = useState<RSVPForm>({
    name: "",
    email: "",
    attending: "",
    guests: "1",
    dietary: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const revealRef = useReveal(0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const existing = JSON.parse(localStorage.getItem("wedding_rsvps") || "[]");
      existing.push({ ...form, timestamp: new Date().toISOString() });
      localStorage.setItem("wedding_rsvps", JSON.stringify(existing));
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const inputStyle = {
    background: "rgba(255,255,255,0.08)",
    border: "2px solid rgba(255,255,255,0.15)",
    color: "white",
  };

  const inputClass = "w-full font-body px-4 py-3 rounded-xl outline-none transition-all duration-200 focus:border-[#FFB612] placeholder-white/40";
  const labelClass = "font-body text-sm font-medium tracking-wide mb-1.5 block text-white/80";

  return (
    <section id="rsvp" className="relative overflow-hidden py-24" style={{ background: "#007A4D" }}>
      {/* Diagonal black accent — top right */}
      <div
        className="absolute top-0 right-0 w-80 h-80 opacity-10"
        style={{ background: "#1A1A1A", clipPath: "polygon(100% 0, 0 0, 100% 100%)" }}
      />
      {/* Gold left accent */}
      <div className="absolute top-0 left-0 w-2 h-full" style={{ background: "#FFB612" }} />

      <div className="container max-w-2xl mx-auto">
        <div ref={revealRef} className="reveal">
          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-3">
              <div className="flex gap-1 flex-shrink-0">
                {["#FFB612","#DE3831","#1A1A1A","#FFFFFF"].map((c) => (
                  <div key={c} className="w-3 h-8" style={{ background: c }} />
                ))}
              </div>
              <p className="font-body text-xs tracking-[0.35em] uppercase" style={{ color: "#FFB612" }}>
                Will you join us?
              </p>
            </div>
            <h2 className="font-display text-5xl md:text-6xl text-white" style={{ lineHeight: 1.05 }}>
              Your Seat at<br />
              <em className="italic" style={{ color: "#FFB612" }}>Our Table</em>
            </h2>
            <div className="w-20 h-1 mt-5" style={{ background: "#FFB612" }} />
            <p className="font-body mt-4 text-white/70">
              Please respond by <strong className="text-white">31 January 2026</strong>
            </p>
          </div>

          {submitted ? (
            <div
              className="text-center p-12 rounded-2xl"
              style={{ background: "rgba(0,0,0,0.2)", border: "2px solid #FFB612" }}
            >
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="font-display text-3xl text-white mb-3">Siyabonga! Thank You!</h3>
              <p className="font-body text-white/80 text-lg">
                {form.attending === "yes"
                  ? `We're so excited to celebrate with you, ${form.name}! See you on the 14th!`
                  : `Thank you for letting us know, ${form.name}. We'll miss you!`}
              </p>
              <p className="font-body text-white/40 text-sm mt-4">Your RSVP has been recorded.</p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl p-8 space-y-6"
              style={{ background: "rgba(0,0,0,0.2)", border: "1px solid rgba(255,182,18,0.3)" }}
            >
              <div>
                <label className={labelClass}>Full Name *</label>
                <input type="text" name="name" required value={form.name} onChange={handleChange}
                  placeholder="Your full name" className={inputClass} style={inputStyle} />
              </div>

              <div>
                <label className={labelClass}>Email Address *</label>
                <input type="email" name="email" required value={form.email} onChange={handleChange}
                  placeholder="your@email.com" className={inputClass} style={inputStyle} />
              </div>

              <div>
                <label className={labelClass}>Will you be attending? *</label>
                <select name="attending" required value={form.attending} onChange={handleChange}
                  className={inputClass} style={inputStyle}>
                  <option value="" disabled style={{ color: "#1A1A1A" }}>Please select...</option>
                  <option value="yes" style={{ color: "#1A1A1A" }}>🎉 Yes, I'll be there!</option>
                  <option value="no" style={{ color: "#1A1A1A" }}>😢 Unfortunately, I can't make it</option>
                </select>
              </div>

              {form.attending === "yes" && (
                <div>
                  <label className={labelClass}>Number of Guests (including yourself)</label>
                  <select name="guests" value={form.guests} onChange={handleChange}
                    className={inputClass} style={inputStyle}>
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n} style={{ color: "#1A1A1A" }}>{n}</option>
                    ))}
                  </select>
                </div>
              )}

              {form.attending === "yes" && (
                <div>
                  <label className={labelClass}>Dietary Requirements</label>
                  <input type="text" name="dietary" value={form.dietary} onChange={handleChange}
                    placeholder="Vegetarian, Halal, Allergies, etc." className={inputClass} style={inputStyle} />
                </div>
              )}

              <div>
                <label className={labelClass}>Message to the Couple</label>
                <textarea name="message" value={form.message} onChange={handleChange}
                  placeholder="Share your wishes for Thabo & Naledi..." rows={4}
                  className={inputClass} style={{ ...inputStyle, resize: "none" }} />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full font-body font-semibold py-4 rounded-xl text-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70"
                style={{ background: "#FFB612", color: "#1A1A1A" }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Sending...
                  </span>
                ) : "Send RSVP 💌"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
