import React from "react";
import { Calendar, Clock, MapPin, Music, Award, Trophy } from "lucide-react";
import { locations } from "../data";

export default function EventsPage() {
  return (
    <div className="w-full bg-stone-950 text-stone-100 font-sans animate-fade-in">
      
      {/* HEADER BANNER */}
      <section className="relative h-[30vh] min-h-[250px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center">
          <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-[1px]"></div>
          <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-stone-950 to-transparent"></div>
        </div>

        <div className="relative z-10 text-center space-y-3 px-4">
          <span className="text-xs font-display tracking-widest text-brand-gold font-bold uppercase block">
            The Kitchen Party Atmosphere
          </span>
          <h1 className="font-display font-black text-4xl sm:text-6xl tracking-tighter text-white uppercase">
            Entertainment & Events
          </h1>
          <p className="font-serif-ital text-stone-300 text-sm sm:text-base">
            Live music, trivia battles, and Sunday sports. We save you a seat.
          </p>
        </div>
      </section>

      {/* THREE MAIN EVENT CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 lg:px-6 py-20 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Category 1: Live Music */}
        <div className="bg-stone-900/40 border border-stone-900 p-8 space-y-6 text-center hover:border-brand-gold/20 transition-all duration-300">
          <div className="w-14 h-14 bg-brand-red/10 border border-brand-red flex items-center justify-center text-brand-red mx-auto rounded-full">
            <Music size={24} />
          </div>
          <div className="space-y-2">
            <h2 className="font-display font-black text-lg text-white uppercase">
              Live Local Music
            </h2>
            <p className="text-xs text-brand-gold font-display uppercase tracking-wider font-bold">
              Every Weekend
            </p>
          </div>
          <p className="text-xs text-stone-400 font-display leading-relaxed">
            Unwind with high-energy acoustic acts, classic Maritimes folk, and outstanding local singers. We provide the perfect musical backdrop for your pints and street food.
          </p>
        </div>

        {/* Category 2: Trivia Nights */}
        <div className="bg-stone-900/40 border border-stone-900 p-8 space-y-6 text-center hover:border-brand-gold/20 transition-all duration-300">
          <div className="w-14 h-14 bg-brand-red/10 border border-brand-red flex items-center justify-center text-brand-red mx-auto rounded-full">
            <Award size={24} />
          </div>
          <div className="space-y-2">
            <h2 className="font-display font-black text-lg text-white uppercase">
              Pub Trivia Battles
            </h2>
            <p className="text-xs text-brand-gold font-display uppercase tracking-wider font-bold">
              Every Wednesday & Thursday
            </p>
          </div>
          <p className="text-xs text-stone-400 font-display leading-relaxed">
            Test your wits, gather your cleverest friends, and fight for local bragging rights and epic restaurant gift card prizes. Complete with custom drink jug discounts.
          </p>
        </div>

        {/* Category 3: Gridiron Sundays */}
        <div className="bg-stone-900/40 border border-stone-900 p-8 space-y-6 text-center hover:border-brand-gold/20 transition-all duration-300">
          <div className="w-14 h-14 bg-brand-red/10 border border-brand-red flex items-center justify-center text-brand-red mx-auto rounded-full">
            <Trophy size={24} />
          </div>
          <div className="space-y-2">
            <h2 className="font-display font-black text-lg text-white uppercase">
              Gridiron Sundays
            </h2>
            <p className="text-xs text-brand-gold font-display uppercase tracking-wider font-bold">
              All Day Sunday
            </p>
          </div>
          <p className="text-xs text-stone-400 font-display leading-relaxed">
            Every game, all day. Enjoy cheap Caesars, domestic bottles, and our legendary Football Feast Platters built to keep your hunger locked down.
          </p>
        </div>

      </section>

      {/* EVENT LOCATIONS SELECTOR INFO */}
      <section className="w-full bg-stone-900 py-16 border-t border-stone-800">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <Calendar className="mx-auto text-brand-red" size={28} />
          <h2 className="font-display font-black text-2xl text-white uppercase">
            Check Your Local B&G Calendars
          </h2>
          <p className="text-xs text-stone-400 font-display leading-relaxed max-w-2xl mx-auto">
            Each B&G community features customized event lineups, game night triggers, and local music appearances. Select your nearest neighborhood location from the list above to view exact schedules, hours, and booking details.
          </p>
        </div>
      </section>

    </div>
  );
}
