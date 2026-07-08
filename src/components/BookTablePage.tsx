import React, { useState } from "react";
import { Calendar, Check, Clock, User, Compass } from "lucide-react";
import { locations } from "../data";

export default function BookTablePage() {
  const [selectedLocation, setSelectedLocation] = useState(locations[0].id);
  const [date, setDate] = useState("2026-07-08");
  const [time, setTime] = useState("19:00");
  const [guests, setGuests] = useState("2");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const selectedLocDetails = locations.find((l) => l.id === selectedLocation) || locations[0];

  return (
    <div className="w-full bg-stone-950 text-stone-100 font-sans animate-fade-in">
      
      {/* HEADER BANNER */}
      <section className="relative h-[30vh] min-h-[250px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center">
          <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-[1px]"></div>
          <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-stone-950 to-transparent"></div>
        </div>

        <div className="relative z-10 text-center space-y-3 px-4">
          <span className="text-xs font-display tracking-widest text-brand-gold font-bold uppercase block">
            Make a Reservation
          </span>
          <h1 className="font-display font-black text-4xl sm:text-6xl tracking-tighter text-white uppercase">
            Book A Table
          </h1>
          <p className="font-serif-ital text-stone-300 text-sm sm:text-base">
            Reserve your spot for honest East Coast eats and friendly times.
          </p>
        </div>
      </section>

      {/* RESERVATION FORM */}
      <section className="max-w-3xl mx-auto px-4 py-20">
        <div className="bg-stone-900 border border-stone-800 p-8 md:p-12 space-y-8">
          
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Location Selection */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold block">
                    Choose Location
                  </label>
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 text-stone-200 px-4 py-3 text-xs focus:outline-none focus:border-brand-gold"
                    required
                  >
                    {locations.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        B&G {loc.name} ({loc.city})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Party Size */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold block">
                    Number of Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 text-stone-200 px-4 py-3 text-xs focus:outline-none focus:border-brand-gold"
                    required
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5 Guests</option>
                    <option value="6">6 Guests</option>
                    <option value="8">8 Guests</option>
                    <option value="10">10+ Guests</option>
                  </select>
                </div>

                {/* Date Selection */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold block">
                    Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 text-stone-200 px-4 py-3 text-xs font-mono focus:outline-none focus:border-brand-gold"
                    required
                  />
                </div>

                {/* Time Selection */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold block">
                    Time
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 text-stone-200 px-4 py-3 text-xs font-mono focus:outline-none focus:border-brand-gold"
                    required
                  >
                    <option value="11:30">11:30 AM</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="13:00">1:00 PM</option>
                    <option value="15:00">3:00 PM</option>
                    <option value="17:00">5:00 PM</option>
                    <option value="18:00">6:00 PM</option>
                    <option value="19:00">7:00 PM</option>
                    <option value="20:00">8:00 PM</option>
                    <option value="21:00">9:00 PM</option>
                    <option value="22:00">10:00 PM</option>
                  </select>
                </div>

                {/* Guest Name */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold block">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full bg-stone-950 border border-stone-800 text-stone-200 px-4 py-3 text-xs focus:outline-none focus:border-brand-gold"
                    required
                  />
                </div>

                {/* Contact Phone */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold block">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="1-555-555-5555"
                    className="w-full bg-stone-950 border border-stone-800 text-stone-200 px-4 py-3 text-xs font-mono focus:outline-none focus:border-brand-gold"
                    required
                  />
                </div>

              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-display font-bold text-xs tracking-widest uppercase py-4 transition-colors cursor-pointer"
                >
                  Confirm Table Reservation
                </button>
              </div>

            </form>
          ) : (
            <div className="p-8 bg-brand-red/10 border border-brand-red text-center space-y-6 animate-fade-in">
              <Check className="mx-auto text-brand-red" size={48} />
              <div className="space-y-2">
                <h3 className="font-display font-black text-xl text-white uppercase">
                  Reservation Confirmed!
                </h3>
                <p className="text-xs text-stone-300 font-display max-w-xl mx-auto leading-relaxed">
                  Thank you, <strong className="text-white">{name}</strong>. We have reserved a table for <strong className="text-white">{guests} guests</strong> on <strong className="text-white">{date}</strong> at <strong className="text-white">{time} PM</strong> at B&G {selectedLocDetails.name} ({selectedLocDetails.city}).
                </p>
                <p className="text-[10px] text-stone-500 font-display">
                  A confirmation SMS & email has been dispatched to {phone}.
                </p>
              </div>
              <button
                onClick={() => {
                  setName("");
                  setPhone("");
                  setIsSubmitted(false);
                }}
                className="text-[10px] text-brand-gold hover:text-white uppercase font-bold tracking-widest transition-colors font-display"
              >
                Book Another Table
              </button>
            </div>
          )}

        </div>
      </section>

    </div>
  );
}
