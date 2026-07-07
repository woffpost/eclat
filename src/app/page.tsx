"use client";

import { useState } from "react";
import { Menu, X, Star, ArrowRight, Phone, MapPin, Clock } from "lucide-react";

const services = [
  { name: "Damen Schnitt", desc: "Waschen, Schneiden, Föhnen", price: "ab €45" },
  { name: "Herren Schnitt", desc: "Waschen, Schneiden, Stylen", price: "ab €29" },
  { name: "Farbe & Strähnen", desc: "Balayage, Highlights, Tönung", price: "ab €89" },
  { name: "Blondierung", desc: "Inklusive Pflegebehandlung", price: "ab €120" },
  { name: "Keratin Treatment", desc: "Intensivpflege, 90 Minuten", price: "ab €79" },
  { name: "Brautstyling", desc: "Hochsteckfrisur & Make-up", price: "ab €149" },
];

const team = [
  { name: "Sofia Bauer", role: "Salonleiterin · Coloristin", since: "10 Jahre Erfahrung", img: "https://images.unsplash.com/photo-1559599101-f09722fb4948?w=400&q=80" },
  { name: "Lukas Hofer", role: "Stylist · Herrenspezialist", since: "6 Jahre Erfahrung", img: "https://images.unsplash.com/photo-1618077360395-f3068be8e001?w=400&q=80" },
  { name: "Mia Steiner", role: "Coloristin · Balayage", since: "4 Jahre Erfahrung", img: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&q=80" },
  { name: "Jana Reiter", role: "Stylistin · Brautspezialistin", since: "5 Jahre Erfahrung", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80" },
];

const reviews = [
  { name: "Anna M.", stars: 5, text: "Absolut traumhaft! Sofia hat meine Haare komplett transformiert. Das Ergebnis ist besser als ich es mir vorgestellt hatte. Werde definitiv wiederkommen!" },
  { name: "Claudia W.", stars: 5, text: "Der beste Salon in Wien. Mia ist eine Künstlerin — mein Balayage sieht perfekt aus. Das Team ist super freundlich und professionell." },
  { name: "Birgit K.", stars: 5, text: "Mein Brautstyling war ein Traum. Jana hat genau verstanden was ich wollte. Alle Gäste haben mich auf meine Frisur angesprochen!" },
];

const gallery = [
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80",
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80",
  "https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?w=600&q=80",
  "https://images.unsplash.com/photo-1582095133179-bfd08e2533ef?w=600&q=80",
  "https://images.unsplash.com/photo-1500840216050-6ffa99d75160?w=600&q=80",
  "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80",
];

export default function EclatPage() {
  const [nav, setNav] = useState(false);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FAFAF7", fontFamily: "'Georgia', 'Times New Roman', serif", color: "#1A1A18" }}>

      {/* Top bar */}
      <div style={{ backgroundColor: "#C9A68A", color: "#fff" }} className="text-center text-xs py-2 px-4 font-sans tracking-widest">
        JETZT NEU: ONLINE-TERMINBUCHUNG — WÄHLE DEINEN WUNSCHTERMIN
      </div>

      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b" style={{ backgroundColor: "#FAFAF7", borderColor: "#E8DDD5" }}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-2xl tracking-widest" style={{ letterSpacing: "0.25em", color: "#1A1A18" }}>ÉCLAT</span>
          <div className="hidden md:flex items-center gap-8 text-xs font-sans tracking-widest" style={{ color: "#6B5B4E" }}>
            {["LEISTUNGEN", "TEAM", "GALERIE", "KONTAKT"].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="hover:opacity-60 transition-opacity">{l}</a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <a href="#buchen"
              className="hidden md:inline-flex items-center gap-2 text-white text-xs font-sans tracking-widest px-6 py-2.5"
              style={{ backgroundColor: "#C9A68A" }}>
              TERMIN BUCHEN
            </a>
            <button className="md:hidden p-2" onClick={() => setNav(true)}>
              <Menu className="w-5 h-5" style={{ color: "#6B5B4E" }} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile nav */}
      {nav && (
        <div className="fixed inset-0 z-50 flex flex-col" style={{ backgroundColor: "#FAFAF7" }}>
          <div className="flex items-center justify-between px-6 h-16 border-b" style={{ borderColor: "#E8DDD5" }}>
            <span className="text-2xl tracking-widest">ÉCLAT</span>
            <button onClick={() => setNav(false)} className="p-2"><X className="w-5 h-5" /></button>
          </div>
          <div className="flex flex-col px-6 pt-10 gap-6">
            {["LEISTUNGEN", "TEAM", "GALERIE", "KONTAKT"].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setNav(false)}
                className="text-2xl tracking-widest border-b pb-6" style={{ borderColor: "#E8DDD5", color: "#1A1A18" }}>{l}</a>
            ))}
          </div>
          <div className="mt-auto px-6 pb-10">
            <a href="#buchen" onClick={() => setNav(false)}
              className="flex items-center justify-center text-white text-sm font-sans h-12 w-full tracking-widest"
              style={{ backgroundColor: "#C9A68A" }}>
              TERMIN BUCHEN
            </a>
          </div>
        </div>
      )}

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ minHeight: "90vh" }}>
        <img
          src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1400&q=85"
          alt="Salon"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(26,26,24,0.75) 40%, transparent 100%)" }} />
        <div className="relative max-w-6xl mx-auto px-6 flex items-center" style={{ minHeight: "90vh" }}>
          <div className="max-w-lg">
            <p className="text-xs font-sans tracking-widest mb-6" style={{ color: "#C9A68A" }}>FRISEURSALON · WIEN MITTE</p>
            <h1 className="text-5xl md:text-6xl text-white leading-tight mb-6" style={{ fontWeight: 300, letterSpacing: "0.02em" }}>
              Für Haare,<br />die sprechen.
            </h1>
            <p className="text-white/70 text-lg mb-10 font-sans leading-relaxed" style={{ fontFamily: "sans-serif", fontWeight: 300 }}>
              Premium-Haarkunst im Herzen Wiens. Farbe, Schnitt und Pflege — auf höchstem Niveau, abgestimmt auf dich.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#buchen"
                className="inline-flex items-center gap-2 text-white text-sm font-sans tracking-widest px-8 py-4"
                style={{ backgroundColor: "#C9A68A" }}>
                TERMIN BUCHEN <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#leistungen"
                className="inline-flex items-center gap-2 text-sm font-sans tracking-widest px-8 py-4 border"
                style={{ borderColor: "rgba(255,255,255,0.4)", color: "#fff" }}>
                LEISTUNGEN
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Info bar */}
      <div className="border-y" style={{ borderColor: "#E8DDD5", backgroundColor: "#F2EDE8" }}>
        <div className="max-w-6xl mx-auto px-6 py-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Clock, label: "Öffnungszeiten", val: "Mo–Fr 9–19 · Sa 9–17" },
            { icon: MapPin, label: "Adresse", val: "Wollzeile 12, 1010 Wien" },
            { icon: Phone, label: "Telefon", val: "+43 1 234 56 78" },
          ].map(({ icon: Icon, label, val }) => (
            <div key={label} className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "#E8DDD5" }}>
                <Icon className="w-4 h-4" style={{ color: "#C9A68A" }} />
              </div>
              <div>
                <p className="text-xs font-sans tracking-widest mb-0.5" style={{ color: "#9B8070" }}>{label.toUpperCase()}</p>
                <p className="text-sm font-sans" style={{ color: "#1A1A18" }}>{val}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Services */}
      <section id="leistungen" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-sans tracking-widest mb-3" style={{ color: "#C9A68A" }}>PREISLISTE</p>
            <h2 className="text-4xl" style={{ fontWeight: 300 }}>Unsere Leistungen</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-0 border-t border-l" style={{ borderColor: "#E8DDD5" }}>
            {services.map((s) => (
              <div key={s.name} className="flex items-center justify-between p-8 border-b border-r" style={{ borderColor: "#E8DDD5" }}>
                <div>
                  <h3 className="text-lg mb-1" style={{ fontWeight: 400 }}>{s.name}</h3>
                  <p className="text-sm font-sans" style={{ color: "#9B8070" }}>{s.desc}</p>
                </div>
                <span className="text-lg font-sans shrink-0 ml-6" style={{ color: "#C9A68A" }}>{s.price}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-xs font-sans mt-6" style={{ color: "#9B8070" }}>
            Alle Preise inkl. MwSt. · Beratung ist kostenlos
          </p>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-24 px-6" style={{ backgroundColor: "#F2EDE8" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-sans tracking-widest mb-3" style={{ color: "#C9A68A" }}>UNSER TEAM</p>
            <h2 className="text-4xl" style={{ fontWeight: 300 }}>Meisterhafte Hände</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((m) => (
              <div key={m.name} className="text-center">
                <div className="relative mb-4 overflow-hidden" style={{ paddingBottom: "120%", backgroundColor: "#E8DDD5" }}>
                  <img src={m.img} alt={m.name} className="absolute inset-0 w-full h-full object-cover object-top" />
                </div>
                <h3 className="text-lg mb-1" style={{ fontWeight: 400 }}>{m.name}</h3>
                <p className="text-xs font-sans tracking-wide" style={{ color: "#C9A68A" }}>{m.role}</p>
                <p className="text-xs font-sans mt-1" style={{ color: "#9B8070" }}>{m.since}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="galerie" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-sans tracking-widest mb-3" style={{ color: "#C9A68A" }}>GALERIE</p>
            <h2 className="text-4xl" style={{ fontWeight: 300 }}>Unsere Arbeiten</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {gallery.map((src, i) => (
              <div key={i} className="overflow-hidden" style={{ aspectRatio: i % 3 === 0 ? "4/5" : "1/1" }}>
                <img src={src} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 px-6" style={{ backgroundColor: "#1A1A18" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-sans tracking-widest mb-3" style={{ color: "#C9A68A" }}>BEWERTUNGEN</p>
            <h2 className="text-4xl text-white" style={{ fontWeight: 300 }}>Was unsere Kunden sagen</h2>
            <div className="flex items-center justify-center gap-1 mt-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" style={{ color: "#C9A68A" }} />)}
              <span className="text-sm font-sans ml-2" style={{ color: "#9B8070" }}>5.0 · 148 Google-Bewertungen</span>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((r, i) => (
              <div key={i} className="p-8 border" style={{ borderColor: "rgba(255,255,255,0.08)", backgroundColor: "rgba(255,255,255,0.03)" }}>
                <div className="flex gap-0.5 mb-4">
                  {[...Array(r.stars)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" style={{ color: "#C9A68A" }} />)}
                </div>
                <p className="text-white/70 text-sm font-sans leading-relaxed mb-6" style={{ fontFamily: "sans-serif" }}>"{r.text}"</p>
                <p className="text-sm font-sans" style={{ color: "#C9A68A" }}>{r.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section id="buchen" className="py-24 px-6" style={{ backgroundColor: "#F2EDE8" }}>
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-sans tracking-widest mb-4" style={{ color: "#C9A68A" }}>TERMINBUCHUNG</p>
          <h2 className="text-4xl mb-4" style={{ fontWeight: 300 }}>Bereit für deinen neuen Look?</h2>
          <p className="text-sm font-sans mb-10" style={{ color: "#9B8070", fontFamily: "sans-serif" }}>
            Wähle deinen Termin online — kostenlos, ohne Wartezeit. Wir freuen uns auf dich.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="tel:+4312345678"
              className="inline-flex items-center gap-2 text-white text-sm font-sans tracking-widest px-10 py-4"
              style={{ backgroundColor: "#C9A68A" }}>
              <Phone className="w-4 h-4" /> JETZT ANRUFEN
            </a>
            <a href="mailto:hallo@eclat-wien.at"
              className="inline-flex items-center gap-2 text-sm font-sans tracking-widest px-10 py-4 border"
              style={{ borderColor: "#C9A68A", color: "#C9A68A" }}>
              E-MAIL SCHREIBEN
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="kontakt" className="py-12 px-6 border-t" style={{ borderColor: "#E8DDD5", backgroundColor: "#FAFAF7" }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-8">
          <div>
            <p className="text-xl tracking-widest mb-3" style={{ letterSpacing: "0.25em" }}>ÉCLAT</p>
            <p className="text-sm font-sans" style={{ color: "#9B8070", fontFamily: "sans-serif" }}>Wollzeile 12, 1010 Wien</p>
            <p className="text-sm font-sans" style={{ color: "#9B8070", fontFamily: "sans-serif" }}>+43 1 234 56 78</p>
            <p className="text-sm font-sans" style={{ color: "#9B8070", fontFamily: "sans-serif" }}>hallo@eclat-wien.at</p>
          </div>
          <div>
            <p className="text-xs font-sans tracking-widest mb-3" style={{ color: "#C9A68A" }}>ÖFFNUNGSZEITEN</p>
            <p className="text-sm font-sans" style={{ color: "#9B8070", fontFamily: "sans-serif" }}>Mo – Fr: 09:00 – 19:00</p>
            <p className="text-sm font-sans" style={{ color: "#9B8070", fontFamily: "sans-serif" }}>Sa: 09:00 – 17:00</p>
            <p className="text-sm font-sans" style={{ color: "#9B8070", fontFamily: "sans-serif" }}>So: geschlossen</p>
          </div>
          <div>
            <p className="text-xs font-sans tracking-widest mb-3" style={{ color: "#C9A68A" }}>RECHTLICHES</p>
            {["Impressum", "Datenschutz", "Cookie-Einstellungen"].map((l) => (
              <p key={l}><a href="#" className="text-sm font-sans hover:opacity-60 transition-opacity" style={{ color: "#9B8070", fontFamily: "sans-serif" }}>{l}</a></p>
            ))}
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-10 pt-6 border-t" style={{ borderColor: "#E8DDD5" }}>
          <p className="text-xs font-sans text-center" style={{ color: "#C9A68A50" }}>© 2026 Éclat Friseursalon GmbH</p>
        </div>
      </footer>
    </div>
  );
}
