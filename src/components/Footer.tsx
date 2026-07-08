import { MapPin, Phone, Facebook, Instagram, Youtube, Compass } from "lucide-react";
import { locations } from "../data";

interface FooterProps {
  navigate: (route: string) => void;
  openBookingModal: () => void;
}

export default function Footer({ navigate, openBookingModal }: FooterProps) {
  // Group locations by region/city for footer layout
  const calgaryLocs = locations.filter((l) => l.city === "Calgary");
  const edmontonLocs = locations.filter((l) => l.city === "Edmonton");
  const otherLocs = locations.filter((l) => l.city !== "Calgary" && l.city !== "Edmonton");

  return (
    <footer className="w-full bg-stone-950 border-t border-stone-900 pt-16">
      {/* Footer Top Content */}
      <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-stone-900">
        
        {/* Column 1: Brand Info */}
        <div className="lg:col-span-1 space-y-6">
          <div className="border border-brand-gold p-4 bg-stone-900 inline-block">
            <span className="font-display font-black text-xs tracking-[0.25em] text-white uppercase block leading-none">
              BLOWERS & GRAFTON
            </span>
            <span className="font-serif-ital text-[8px] tracking-widest text-brand-gold uppercase mt-1 block leading-none">
              Halifax Street Food + Bar
            </span>
          </div>
          <p className="text-xs text-stone-400 font-display tracking-wide leading-relaxed">
            Where East Coast Flavours Meet Good Times.
          </p>
          {/* Social Icons */}
          <div className="flex items-center gap-4 text-stone-400">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-brand-red transition-colors">
              <Facebook size={18} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-brand-red transition-colors">
              <Instagram size={18} />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-brand-red transition-colors">
              <Youtube size={18} />
            </a>
          </div>
        </div>

        {/* Column 2: Calgary */}
        <div className="space-y-4">
          <h4 className="text-xs font-display tracking-widest font-bold text-white uppercase pb-2 border-b border-stone-900">
            Calgary
          </h4>
          <div className="space-y-4">
            {calgaryLocs.map((loc) => (
              <div key={loc.id} className="group">
                <button
                  onClick={() => navigate(`location/${loc.id}`)}
                  className="text-xs font-display font-semibold tracking-wider text-brand-gold group-hover:text-white transition-colors uppercase text-left block"
                >
                  {loc.name}
                </button>
                <div className="text-[10px] text-stone-400 mt-1 space-y-1 font-display">
                  <div className="flex items-start gap-1">
                    <MapPin size={10} className="mt-0.5 shrink-0 text-stone-600" />
                    <span>{loc.address.split(", AB")[0]}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone size={10} className="shrink-0 text-stone-600" />
                    <a href={`tel:${loc.phone}`} className="hover:text-white transition-colors">{loc.phone}</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Column 3: Edmonton */}
        <div className="space-y-4">
          <h4 className="text-xs font-display tracking-widest font-bold text-white uppercase pb-2 border-b border-stone-900">
            Edmonton
          </h4>
          <div className="space-y-4">
            {edmontonLocs.map((loc) => (
              <div key={loc.id} className="group">
                <button
                  onClick={() => navigate(`location/${loc.id}`)}
                  className="text-xs font-display font-semibold tracking-wider text-brand-gold group-hover:text-white transition-colors uppercase text-left block"
                >
                  {loc.name}
                </button>
                <div className="text-[10px] text-stone-400 mt-1 space-y-1 font-display">
                  <div className="flex items-start gap-1">
                    <MapPin size={10} className="mt-0.5 shrink-0 text-stone-600" />
                    <span>{loc.address.split(", AB")[0]}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone size={10} className="shrink-0 text-stone-600" />
                    <a href={`tel:${loc.phone}`} className="hover:text-white transition-colors">{loc.phone}</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Column 4 & 5: Other Cities (Split into two columns for layout balance) */}
        <div className="space-y-4">
          <h4 className="text-xs font-display tracking-widest font-bold text-white uppercase pb-2 border-b border-stone-900">
            Central & South
          </h4>
          <div className="space-y-4">
            {otherLocs.slice(0, 3).map((loc) => (
              <div key={loc.id} className="group">
                <button
                  onClick={() => navigate(`location/${loc.id}`)}
                  className="text-xs font-display font-semibold tracking-wider text-brand-gold group-hover:text-white transition-colors uppercase text-left block"
                >
                  {loc.name} ({loc.city})
                </button>
                <div className="text-[10px] text-stone-400 mt-1 space-y-1 font-display">
                  <div className="flex items-start gap-1">
                    <MapPin size={10} className="mt-0.5 shrink-0 text-stone-600" />
                    <span>{loc.address.split(", AB")[0]}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone size={10} className="shrink-0 text-stone-600" />
                    <a href={`tel:${loc.phone}`} className="hover:text-white transition-colors">{loc.phone}</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-xs font-display tracking-widest font-bold text-white uppercase pb-2 border-b border-stone-900">
            Border & North
          </h4>
          <div className="space-y-4">
            {otherLocs.slice(3).map((loc) => (
              <div key={loc.id} className="group">
                <button
                  onClick={() => navigate(`location/${loc.id}`)}
                  className="text-xs font-display font-semibold tracking-wider text-brand-gold group-hover:text-white transition-colors uppercase text-left block"
                >
                  {loc.name} ({loc.city})
                </button>
                <div className="text-[10px] text-stone-400 mt-1 space-y-1 font-display">
                  <div className="flex items-start gap-1">
                    <MapPin size={10} className="mt-0.5 shrink-0 text-stone-600" />
                    <span>{loc.address.split(", AB")[0]}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone size={10} className="shrink-0 text-stone-600" />
                    <a href={`tel:${loc.phone}`} className="hover:text-white transition-colors">{loc.phone}</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Footer Bottom Navigation and Copyright */}
      <div className="bg-stone-950 py-8 text-center px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Action Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 text-[10px] font-display font-black tracking-widest">
            <button onClick={() => navigate("book-table")} className="text-brand-red hover:text-white uppercase">Book Table</button>
            <span className="text-stone-800">|</span>
            <button onClick={() => navigate("group-bookings")} className="text-brand-red hover:text-white uppercase">Group Bookings</button>
            <span className="text-stone-800">|</span>
            <button onClick={() => navigate("careers")} className="text-brand-red hover:text-white uppercase">Careers</button>
            <span className="text-stone-800">|</span>
            <button onClick={() => navigate("gift-cards")} className="text-brand-red hover:text-white uppercase">Gift Cards</button>
            <span className="text-stone-800">|</span>
            <button onClick={() => navigate("feedback")} className="text-brand-red hover:text-white uppercase">Feedback</button>
            <span className="text-stone-800">|</span>
            <button onClick={() => navigate("newsletter")} className="text-brand-red hover:text-white uppercase">Newsletter</button>
          </div>

          {/* Copyright */}
          <div className="text-[10px] font-display tracking-widest text-stone-500">
            &copy; 2026 BLOWERS & GRAFTON | ALL RIGHTS RESERVED
          </div>
        </div>
      </div>
    </footer>
  );
}
