import React from "react";
import { MapPin, Phone, Clock, ArrowRight } from "lucide-react";
import { locations } from "../data";

interface LocationsPageProps {
  navigate: (route: string) => void;
}

export default function LocationsPage({ navigate }: LocationsPageProps) {
  // Group locations by city/region
  const cities = Array.from(new Set(locations.map((loc) => loc.city)));

  return (
    <div className="w-full bg-stone-950 text-stone-100 font-sans animate-fade-in">
      
      {/* HEADER BANNER */}
      <section className="relative h-[30vh] min-h-[250px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center">
          <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-[1px]"></div>
          <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-stone-950 to-transparent"></div>
        </div>

        <div className="relative z-10 text-center space-y-3 px-4">
          <span className="text-xs font-display tracking-widest text-brand-gold font-bold uppercase block">
            Find Your Nearest Kitchen Party
          </span>
          <h1 className="font-display font-black text-4xl sm:text-6xl tracking-tighter text-white uppercase">
            Our Locations
          </h1>
          <p className="font-serif-ital text-stone-300 text-sm sm:text-base">
            10 beautiful neighborhoods across Alberta. Choose yours below.
          </p>
        </div>
      </section>

      {/* LOCATIONS LIST BY CITY */}
      <section className="max-w-7xl mx-auto px-4 lg:px-6 py-20 space-y-16">
        {cities.map((city) => {
          const cityLocs = locations.filter((loc) => loc.city === city);
          return (
            <div key={city} className="space-y-6">
              <h2 className="font-display font-black text-xl sm:text-2xl text-white uppercase tracking-wider pb-2 border-b border-stone-900 flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-brand-red rounded-none"></span> {city} Locations
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cityLocs.map((loc) => (
                  <div
                    key={loc.id}
                    className="bg-stone-900 border border-stone-850 hover:border-brand-gold/30 p-6 space-y-6 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      {/* Image Thumbnail */}
                      <div className="w-full h-40 overflow-hidden border border-stone-850">
                        <img
                          src={loc.images.hero}
                          alt={loc.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-display font-black text-base text-white uppercase tracking-tight">
                          {loc.name}
                        </h3>
                        <span className="text-[10px] text-brand-gold uppercase tracking-widest font-semibold font-display">
                          {loc.city}, AB
                        </span>
                      </div>

                      <div className="space-y-2 text-xs text-stone-400 font-display">
                        <div className="flex items-start gap-2">
                          <MapPin size={12} className="text-brand-red shrink-0 mt-0.5" />
                          <span>{loc.address}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone size={12} className="text-brand-red shrink-0" />
                          <a href={`tel:${loc.phone}`} className="hover:text-white transition-colors">{loc.phone}</a>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-stone-850">
                      <button
                        onClick={() => navigate(`location/${loc.id}`)}
                        className="w-full justify-center bg-brand-red hover:bg-brand-red-hover text-white font-display font-bold text-[10px] tracking-widest uppercase py-3 flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        Explore Location <ArrowRight size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </section>

    </div>
  );
}
