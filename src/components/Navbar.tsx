import React, { useState } from "react";
import { Menu, X, ChevronDown, Calendar, Utensils, Gift, MapPin, Sparkles } from "lucide-react";
import { locations } from "../data";

interface NavbarProps {
  currentRoute: string;
  navigate: (route: string) => void;
  openBookingModal: (locationId?: string) => void;
  openOrderModal: (locationId?: string) => void;
}

export default function Navbar({ currentRoute, navigate, openBookingModal, openOrderModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locationsDropdownOpen, setLocationsDropdownOpen] = useState(false);

  // Group locations by city for the dropdown
  const cities = Array.from(new Set(locations.map((loc) => loc.city)));

  const handleLocationClick = (locId: string) => {
    navigate(`location/${locId}`);
    setLocationsDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-stone-200 shadow-sm">
      {/* Top Location Bar Ribbon */}
      <div className="w-full bg-stone-950 border-b border-stone-900 text-[10px] tracking-widest font-display text-stone-300 py-2.5 overflow-x-auto whitespace-nowrap scrollbar-none px-4 flex items-center justify-center gap-1.5 sm:gap-2.5">
        {locations.map((loc, idx) => {
          const isActive = currentRoute === `location/${loc.id}`;
          return (
            <React.Fragment key={loc.id}>
              {idx > 0 && <span className="text-stone-700 select-none font-light">|</span>}
              <button
                onClick={() => navigate(`location/${loc.id}`)}
                className={`px-1.5 py-0.5 uppercase transition-all duration-200 hover:text-brand-red ${
                  isActive ? "text-brand-red font-extrabold" : ""
                }`}
              >
                {loc.name}
              </button>
            </React.Fragment>
          );
        })}
      </div>

      {/* Main Header Nav */}
      <div className="max-w-7xl mx-auto px-4 lg:px-6 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => navigate("home")}
          className="flex items-center gap-2 group text-left cursor-pointer"
        >
          <div className="flex flex-col items-start justify-center">
            <span className="font-display font-black text-base sm:text-lg tracking-[0.22em] text-stone-950 uppercase leading-none block group-hover:text-brand-red transition-colors">
              BLOWERS & GRAFTON
            </span>
            <span className="font-display font-extrabold text-[9px] tracking-[0.25em] text-brand-red uppercase mt-1 leading-none block group-hover:text-stone-950 transition-colors">
              Halifax Street Food + Bar
            </span>
          </div>
        </button>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-8 text-[11px] font-display tracking-widest font-bold text-stone-950">
          <button
            onClick={() => navigate("about")}
            className={`hover:text-brand-red transition-colors uppercase ${
              currentRoute === "about" ? "text-brand-red font-extrabold" : ""
            }`}
          >
            About
          </button>
          
          <button
            onClick={() => navigate("menu")}
            className={`hover:text-brand-red transition-colors uppercase ${
              currentRoute === "menu" ? "text-brand-red font-extrabold" : ""
            }`}
          >
            Menu
          </button>

          {/* Locations Dropdown Trigger */}
          <div
            className="relative h-full flex items-center"
            onMouseEnter={() => setLocationsDropdownOpen(true)}
            onMouseLeave={() => setLocationsDropdownOpen(false)}
          >
            <button
              onClick={() => setLocationsDropdownOpen(!locationsDropdownOpen)}
              className="flex items-center gap-1 hover:text-brand-red transition-colors uppercase py-6"
            >
              Locations <ChevronDown size={14} className={`transition-transform duration-200 ${locationsDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Dropdown Menu */}
            {locationsDropdownOpen && (
              <div
                className="absolute top-full left-1/2 -translate-x-1/2 mt-0 w-80 bg-white border border-stone-200 shadow-2xl p-4 animate-fade-in z-50"
              >
                <div className="grid grid-cols-2 gap-4">
                  {cities.map((city) => (
                    <div key={city} className="space-y-2">
                      <span className="text-[10px] text-brand-gold font-black uppercase tracking-widest block border-b border-stone-100 pb-1">
                        {city}
                      </span>
                      <div className="flex flex-col gap-1.5">
                        {locations
                          .filter((loc) => loc.city === city)
                          .map((loc) => (
                            <button
                              key={loc.id}
                              onClick={() => handleLocationClick(loc.id)}
                              className="text-stone-700 hover:text-brand-red text-left text-xs tracking-wider transition-colors font-medium"
                            >
                              {loc.name}
                            </button>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-stone-100 mt-4 pt-3 text-center">
                  <button
                    onClick={() => {
                      navigate("locations");
                      setLocationsDropdownOpen(false);
                    }}
                    className="text-[9px] text-brand-red hover:text-stone-950 uppercase font-black tracking-widest transition-colors flex items-center justify-center gap-1 mx-auto"
                  >
                    View All Locations <MapPin size={10} />
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => navigate("events")}
            className={`hover:text-brand-red transition-colors uppercase ${
              currentRoute === "events" ? "text-brand-red font-extrabold" : ""
            }`}
          >
            Events
          </button>

          <button
            onClick={() => navigate("gift-cards")}
            className={`hover:text-brand-red transition-colors uppercase ${
              currentRoute === "gift-cards" ? "text-brand-red font-extrabold" : ""
            }`}
          >
            Gift Cards
          </button>
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => openOrderModal()}
            className="border border-stone-200 bg-white text-stone-950 hover:bg-stone-50 font-display font-black text-[10px] tracking-widest uppercase px-5 py-2.5 flex items-center gap-2 transition-all duration-200 cursor-pointer"
          >
            <Utensils size={13} className="text-brand-red" />
            Order Now
          </button>
          
          <button
            onClick={() => openBookingModal()}
            className="border border-stone-200 bg-white text-stone-950 hover:bg-stone-50 font-display font-black text-[10px] tracking-widest uppercase px-5 py-2.5 flex items-center gap-2 transition-all duration-200 cursor-pointer"
          >
            <Calendar size={13} className="text-brand-red" />
            Book Table
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-stone-950 hover:text-brand-red p-1"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-stone-950 border-t border-stone-800 px-4 py-6 space-y-6 animate-fade-in absolute top-full left-0 w-full z-40 shadow-2xl">
          <div className="flex flex-col gap-4 font-display text-sm tracking-widest font-semibold text-stone-300">
            <button
              onClick={() => {
                navigate("home");
                setMobileMenuOpen(false);
              }}
              className="text-left py-1 hover:text-white transition-colors uppercase"
            >
              Home
            </button>
            <button
              onClick={() => {
                navigate("about");
                setMobileMenuOpen(false);
              }}
              className="text-left py-1 hover:text-white transition-colors uppercase"
            >
              About
            </button>
            <button
              onClick={() => {
                navigate("menu");
                setMobileMenuOpen(false);
              }}
              className="text-left py-1 hover:text-white transition-colors uppercase"
            >
              Menu
            </button>
            
            {/* Mobile Locations Grouping */}
            <div className="space-y-2 py-1">
              <span className="text-[11px] text-brand-gold uppercase tracking-widest font-bold">
                Locations
              </span>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 pl-2">
                {locations.map((loc) => (
                  <button
                    key={loc.id}
                    onClick={() => handleLocationClick(loc.id)}
                    className="text-left text-xs text-stone-400 hover:text-white transition-colors"
                  >
                    {loc.name}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                navigate("events");
                setMobileMenuOpen(false);
              }}
              className="text-left py-1 hover:text-white transition-colors uppercase"
            >
              Events
            </button>
            <button
              onClick={() => {
                navigate("gift-cards");
                setMobileMenuOpen(false);
              }}
              className="text-left py-1 hover:text-white transition-colors uppercase"
            >
              Gift Cards
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-stone-900">
            <button
              onClick={() => {
                openOrderModal();
                setMobileMenuOpen(false);
              }}
              className="w-full justify-center border border-stone-700 bg-stone-900 text-stone-200 hover:bg-white hover:text-stone-950 font-display font-bold text-[10px] tracking-widest uppercase py-3 flex items-center gap-2 transition-all duration-200"
            >
              <Utensils size={12} />
              Order Online
            </button>
            <button
              onClick={() => {
                openBookingModal();
                setMobileMenuOpen(false);
              }}
              className="w-full justify-center bg-brand-red text-white hover:bg-brand-red-hover font-display font-bold text-[10px] tracking-widest uppercase py-3 flex items-center gap-2 transition-all duration-200"
            >
              <Calendar size={12} />
              Book Table
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
