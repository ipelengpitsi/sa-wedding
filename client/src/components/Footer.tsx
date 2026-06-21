/*
 * Footer — Rainbow Nation Elegance
 * Dark background, protea logo, SA flag stripe at bottom
 */

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663781232811/3sgLuKsRdMzFe8tcjsvoUd/protea-logo-G8AyUK7tAaWpTMLPjesGsk.png";

export default function Footer() {
  return (
    <footer style={{ background: "#0a1208" }}>
      {/* Ndebele stripe at top */}
      <div
        className="w-full h-2"
        style={{
          background: "linear-gradient(90deg, #007A4D 0%, #007A4D 20%, #FFB612 20%, #FFB612 40%, #1A1A1A 40%, #1A1A1A 60%, #DE3831 60%, #DE3831 80%, #007A4D 80%, #007A4D 100%)",
        }}
      />

      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <img src={LOGO_URL} alt="Protea Logo" className="w-16 h-16 rounded-full" />
            <div>
              <h3 className="font-display text-2xl" style={{ color: "#FFB612" }}>
                Thabo &amp; Naledi
              </h3>
              <p className="font-body text-sm mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>
                14 February 2026
              </p>
            </div>
            <p className="font-body text-sm italic" style={{ color: "rgba(255,255,255,0.5)" }}>
              "Together, under the African sky, we become one."
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h4 className="font-body text-xs tracking-[0.2em] uppercase mb-4" style={{ color: "#FFB612" }}>
              Quick Links
            </h4>
            <div className="space-y-2">
              {[
                { label: "Our Story", href: "#story" },
                { label: "The Wedding Day", href: "#schedule" },
                { label: "Venue & Map", href: "#venue" },
                { label: "RSVP", href: "#rsvp" },
                { label: "Guest Chat", href: "#chat" },
              ].map((link) => (
                <button
                  key={link.href}
                  onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" })}
                  className="block font-body text-sm transition-colors duration-200 hover:text-[#FFB612]"
                  style={{ color: "rgba(255,255,255,0.5)" }}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Wedding Details */}
          <div className="text-center md:text-left">
            <h4 className="font-body text-xs tracking-[0.2em] uppercase mb-4" style={{ color: "#FFB612" }}>
              Wedding Details
            </h4>
            <div className="space-y-3">
              {[
                { icon: "📅", text: "Saturday, 14 February 2026" },
                { icon: "⏰", text: "Ceremony at 10:00 AM" },
                { icon: "📍", text: "Boschendal Wine Estate" },
                { icon: "🌍", text: "Franschhoek, Western Cape, SA" },
                { icon: "📧", text: "wedding@thabo-naledi.co.za" },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-2">
                  <span className="text-base flex-shrink-0">{item.icon}</span>
                  <span className="font-body text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          <p className="font-body text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>
            Made with ❤️ for Thabo &amp; Naledi's special day
          </p>
          <div className="flex items-center gap-3">
            <span className="font-body text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>
              🇿🇦 South Africa
            </span>
            <div className="ndebele-stripe w-20 h-1 rounded-full" />
          </div>
        </div>
      </div>
    </footer>
  );
}
