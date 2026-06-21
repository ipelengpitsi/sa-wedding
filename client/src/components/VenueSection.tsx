/*
 * VenueSection — Rainbow Nation Elegance (Revised)
 * Editorial asymmetric: full-bleed venue image with diagonal overlay, details + map side by side
 * Stronger SA voice: "Where the Veld Meets Forever"
 */
import { useEffect, useRef } from "react";
import { MapView } from "@/components/Map";

const VENUE_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663781232811/3sgLuKsRdMzFe8tcjsvoUd/venue-bg-Ztfnmyiutaz7iEjR2gcdak.webp";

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

const venueDetails = [
  { icon: "🏡", label: "Venue", value: "Boschendal Wine Estate" },
  { icon: "📍", label: "Address", value: "Pniel Road, Groot Drakenstein, Franschhoek, 7690" },
  { icon: "📅", label: "Date", value: "Saturday, 14 February 2026" },
  { icon: "⏰", label: "Ceremony Starts", value: "10:00 AM" },
  { icon: "🚗", label: "Parking", value: "Free on-site parking available" },
  { icon: "🌐", label: "GPS Coordinates", value: "-33.8765° S, 18.9654° E" },
];

export default function VenueSection() {
  const bannerRef = useReveal(0);
  const leftRef = useReveal(100);
  const rightRef = useReveal(200);

  const handleMapReady = (map: google.maps.Map) => {
    const venueLocation = { lat: -33.8765, lng: 18.9654 };
    map.setCenter(venueLocation);
    map.setZoom(14);

    const marker = new google.maps.Marker({
      position: venueLocation,
      map,
      title: "Boschendal Wine Estate",
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 14,
        fillColor: "#007A4D",
        fillOpacity: 1,
        strokeColor: "#FFB612",
        strokeWeight: 3,
      },
    });

    const infoWindow = new google.maps.InfoWindow({
      content: `
        <div style="font-family: 'DM Sans', sans-serif; padding: 8px; max-width: 200px;">
          <h3 style="font-family: 'Playfair Display', serif; color: #007A4D; margin: 0 0 4px; font-size: 15px;">Boschendal Wine Estate</h3>
          <p style="margin: 0; color: #555; font-size: 12px;">Pniel Road, Groot Drakenstein<br/>Franschhoek, 7690</p>
          <p style="margin: 8px 0 0; color: #FFB612; font-size: 12px; font-weight: 600;">📅 14 February 2026 · 10:00 AM</p>
        </div>
      `,
    });

    marker.addListener("click", () => infoWindow.open(map, marker));
    infoWindow.open(map, marker);
  };

  return (
    <section id="venue" style={{ background: "#FDF6E3" }}>
      {/* Full-bleed venue banner with diagonal overlay */}
      <div ref={bannerRef} className="reveal relative overflow-hidden" style={{ height: "380px" }}>
        <img
          src={VENUE_IMG}
          alt="Boschendal Wine Estate"
          className="w-full h-full object-cover"
        />
        {/* Diagonal green overlay — left side */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(105deg, rgba(0,122,77,0.85) 0%, rgba(0,122,77,0.6) 35%, transparent 60%)",
          }}
        />
        {/* Text overlay */}
        <div className="absolute inset-0 flex flex-col justify-end p-10 lg:p-16">
          <div className="flex items-center gap-4 mb-3">
            <div className="flex gap-1">
              {["#007A4D","#FFB612","#DE3831","#1A1A1A"].map((c) => (
                <div key={c} className="w-3 h-8" style={{ background: c }} />
              ))}
            </div>
            <p className="font-body text-xs tracking-[0.35em] uppercase" style={{ color: "#FFB612" }}>
              Where we celebrate
            </p>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white" style={{ lineHeight: 1.05 }}>
            Where the Veld<br />
            <em className="italic" style={{ color: "#FFB612" }}>Meets Forever</em>
          </h2>
        </div>
      </div>

      {/* Two-column: details + map */}
      <div className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Venue details */}
          <div ref={leftRef} className="reveal">
            <h3 className="font-display text-3xl text-sa-black mb-1">Boschendal Wine Estate</h3>
            <div className="w-12 h-1 mb-5" style={{ background: "#FFB612" }} />
            <p className="font-body text-gray-600 mb-8 leading-relaxed">
              Nestled in the heart of the Cape Winelands, Boschendal is one of South Africa's 
              most iconic and historic wine estates. With its Cape Dutch architecture, lush vineyards, 
              and breathtaking mountain backdrop, it provides the perfect setting for our celebration.
            </p>

            <div className="space-y-3">
              {venueDetails.map((detail) => (
                <div
                  key={detail.label}
                  className="flex items-start gap-4 p-4 rounded-xl"
                  style={{ background: "rgba(0,122,77,0.06)", borderLeft: "3px solid #007A4D" }}
                >
                  <span className="text-xl flex-shrink-0">{detail.icon}</span>
                  <div>
                    <p className="font-body text-xs tracking-wider uppercase font-semibold mb-0.5" style={{ color: "#007A4D" }}>
                      {detail.label}
                    </p>
                    <p className="font-body text-gray-700 text-sm">{detail.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="https://maps.google.com/?q=Boschendal+Wine+Estate+Franschhoek"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 px-7 py-3 rounded-full font-body font-semibold transition-all duration-200 hover:scale-105 active:scale-95"
              style={{ background: "#007A4D", color: "#FDF6E3" }}
            >
              <span>🗺️</span>
              Get Directions
            </a>
          </div>

          {/* Right: Map */}
          <div ref={rightRef} className="reveal">
            <div
              className="rounded-2xl overflow-hidden shadow-2xl"
              style={{ height: "500px", border: "4px solid #FFB612" }}
            >
              <MapView
                onMapReady={handleMapReady}
                className="w-full h-full"
                initialCenter={{ lat: -33.8765, lng: 18.9654 }}
                initialZoom={14}
              />
            </div>
            <div className="flex items-center gap-2 mt-3 justify-center">
              <div className="w-3 h-3 rounded-full" style={{ background: "#007A4D" }} />
              <p className="font-body text-xs text-gray-500">
                Boschendal Wine Estate, Franschhoek, Western Cape
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
