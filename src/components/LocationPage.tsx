import React, { useState, useEffect } from "react";
import { Clock, Calendar, Star, Check, ChevronLeft, ChevronRight, User } from "lucide-react";
import { locations } from "../data";

interface LocationPageProps {
  locationId: string;
  navigate: (route: string) => void;
  openBookingModal: (locationId?: string) => void;
  openOrderModal: (locationId?: string) => void;
}

export default function LocationPage({ locationId, navigate, openBookingModal, openOrderModal }: LocationPageProps) {
  // Find current location
  const loc = locations.find((l) => l.id === locationId) || locations[0];

  // Reservation Widget State
  const [resDate, setResDate] = useState("2026-07-08");
  const [resTime, setResTime] = useState("19:00");
  const [resGuests, setResGuests] = useState("2");
  const [resSubmitted, setResSubmitted] = useState(false);

  // Reset reservation state on location change
  useEffect(() => {
    setResSubmitted(false);
  }, [locationId]);

  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResSubmitted(true);
  };

  // Helper to expand weekday/weekend hours into daily format matching screenshot
  const getFormattedDays = () => {
    const days = [
      { name: "Sunday", isWeekend: false },
      { name: "Monday", isWeekend: false },
      { name: "Tuesday", isWeekend: false },
      { name: "Wednesday", isWeekend: false },
      { name: "Thursday", isWeekend: false },
      { name: "Friday", isWeekend: true },
      { name: "Saturday", isWeekend: true }
    ];

    return days.map(d => {
      let timeStr = "11:00 AM - 11:00 PM";
      if (d.isWeekend) {
        const found = loc.hours.find(h => h.days.includes("Friday") || h.days.includes("Saturday") || h.days.includes("Weekend"));
        if (found) timeStr = found.time;
      } else {
        const found = loc.hours.find(h => h.days.includes("Sunday") || h.days.includes("Thursday") || h.days.includes("Weekday"));
        if (found) timeStr = found.time;
      }
      // Replace hyphen with standard en-dash for beautiful typography matching screenshot
      const formattedTime = timeStr.replace("-", "–");
      return { day: d.name, time: formattedTime };
    });
  };

  // Static profile picture mappings to make the guest testimonials look incredibly polished
  const reviewerAvatars = [
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
    "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=100&q=80"
  ];

  return (
    <div className="w-full bg-white text-stone-900 font-sans animate-fade-in">
      
      {/* SECTION 1: HERO TITLE BANNER */}
      <section className="relative h-[220px] flex items-center justify-center overflow-hidden">
        {/* Wood/Brick textured dark background */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <h1 className="font-display font-black text-4xl sm:text-6xl tracking-[0.2em] text-white uppercase">
            {loc.name}
          </h1>
        </div>
      </section>

      {/* SECTION 2: DINING IMAGE & HOURS SPLIT */}
      <section className="max-w-7xl mx-auto px-4 lg:px-6 py-20 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left Dining Room Image */}
        <div className="lg:col-span-6 relative">
          <img
            src={loc.images.hero}
            alt={`${loc.name} dining room`}
            className="w-full h-[480px] object-cover border border-stone-200 shadow-lg"
          />
        </div>

        {/* Right Hours & Action Buttons */}
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-4">
            <h2 className="font-display font-black text-xl text-stone-950 uppercase tracking-widest">
              Hours
            </h2>
            <div className="space-y-3 pt-2">
              {getFormattedDays().map((d, i) => (
                <div key={i} className="flex justify-between items-center py-1 font-display">
                  <span className="text-xs font-semibold text-stone-800 uppercase tracking-wider">{d.day}</span>
                  <span className="text-xs font-bold text-stone-900 font-mono">{d.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <button
              onClick={() => openBookingModal(loc.id)}
              className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-display font-black text-xs tracking-widest uppercase py-4 transition-all duration-300 shadow-md cursor-pointer block text-center"
            >
              Book Your Table
            </button>
            <button
              onClick={() => openOrderModal(loc.id)}
              className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-display font-black text-xs tracking-widest uppercase py-4 transition-all duration-300 shadow-md cursor-pointer block text-center"
            >
              Order Takeout
            </button>
            <button
              onClick={() => navigate("menu")}
              className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-display font-black text-xs tracking-widest uppercase py-4 transition-all duration-300 shadow-md cursor-pointer block text-center"
            >
              See Our Menu
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 3: EVENTS AT B&G LOCATION */}
      <section className="w-full bg-white py-20 border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 space-y-16">
          <div className="text-center">
            <h2 className="font-display font-black text-2xl sm:text-4xl text-stone-950 uppercase tracking-widest">
              Events at B&G {loc.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {loc.events.map((evt, idx) => (
              <div key={idx} className="text-center space-y-4">
                <h3 className="font-display font-black text-lg tracking-widest text-stone-950 uppercase">
                  {evt.title}
                </h3>
                <p className="text-xs text-stone-600 font-sans leading-relaxed max-w-sm mx-auto">
                  {evt.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: MAKE A RESERVATION WIDGET */}
      <section className="max-w-5xl mx-auto px-4 py-16 text-center">
        <div className="bg-white border border-stone-200 p-8 md:p-12 space-y-8 shadow-sm">
          <div className="space-y-2">
            <h3 className="font-display font-black text-base tracking-widest text-stone-950 uppercase">
              Make a Reservation
            </h3>
          </div>

          {!resSubmitted ? (
            <form onSubmit={handleReservationSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                
                {/* Date Picker */}
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
                  <input
                    type="date"
                    value={resDate}
                    onChange={(e) => setResDate(e.target.value)}
                    className="w-full bg-white border border-stone-200 text-stone-800 pl-11 pr-4 py-3.5 text-xs font-display font-bold uppercase tracking-wider focus:outline-none focus:border-brand-red rounded-none cursor-pointer"
                    required
                  />
                </div>

                {/* Time Selector */}
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
                  <select
                    value={resTime}
                    onChange={(e) => setResTime(e.target.value)}
                    className="w-full bg-white border border-stone-200 text-stone-800 pl-11 pr-8 py-3.5 text-xs font-display font-bold uppercase tracking-wider focus:outline-none focus:border-brand-red rounded-none cursor-pointer appearance-none"
                    required
                  >
                    <option value="11:30">11:30 a.m.</option>
                    <option value="12:00">12:00 p.m.</option>
                    <option value="13:00">1:00 p.m.</option>
                    <option value="15:00">3:00 p.m.</option>
                    <option value="17:00">5:00 p.m.</option>
                    <option value="18:00">6:00 p.m.</option>
                    <option value="19:00">7:00 p.m.</option>
                    <option value="20:00">8:00 p.m.</option>
                    <option value="21:00">9:00 p.m.</option>
                    <option value="22:00">10:00 p.m.</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-stone-400">
                    <ChevronRight size={14} className="rotate-90" />
                  </div>
                </div>

                {/* Party Size Selector */}
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
                  <select
                    value={resGuests}
                    onChange={(e) => setResGuests(e.target.value)}
                    className="w-full bg-white border border-stone-200 text-stone-800 pl-11 pr-8 py-3.5 text-xs font-display font-bold uppercase tracking-wider focus:outline-none focus:border-brand-red rounded-none cursor-pointer appearance-none"
                    required
                  >
                    <option value="1">1 person</option>
                    <option value="2">2 people</option>
                    <option value="3">3 people</option>
                    <option value="4">4 people</option>
                    <option value="5">5 people</option>
                    <option value="6">6 people</option>
                    <option value="8">8 people</option>
                    <option value="10">10+ people</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-stone-400">
                    <ChevronRight size={14} className="rotate-90" />
                  </div>
                </div>

              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="bg-brand-red hover:bg-brand-red-hover text-white font-display font-black text-xs tracking-widest uppercase px-10 py-4 transition-colors cursor-pointer inline-block"
                >
                  Find a Table
                </button>
              </div>
            </form>
          ) : (
            <div className="p-6 bg-stone-50 border border-stone-200 text-center space-y-4 animate-fade-in max-w-2xl mx-auto">
              <Check className="mx-auto text-brand-red" size={40} />
              <h4 className="font-display font-black text-lg text-stone-950 uppercase">
                Reservation Confirmed!
              </h4>
              <p className="text-xs text-stone-600 font-sans">
                We've reserved a table for <strong className="text-stone-950">{resGuests} people</strong> on <strong className="text-stone-950">{resDate}</strong> at <strong className="text-stone-950">{resTime} PM</strong> at B&G {loc.name}. A confirmation email has been sent. See you there!
              </p>
              <button
                onClick={() => setResSubmitted(false)}
                className="text-[10px] text-brand-red hover:text-stone-950 uppercase font-black tracking-widest transition-colors font-display"
              >
                Book Another Table
              </button>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 5: DAILY HALI HOUR DETAILS */}
      <section className="w-full bg-black py-24 border-y border-stone-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase tracking-widest leading-none">
              Daily Hali Hour
            </h2>
            <div className="text-xs text-stone-300 font-sans space-y-4 leading-relaxed pt-2">
              <p>
                Make the most of your day with our signature <strong className="text-white">Hali Hour</strong>, served twice daily! Available exclusively for dine-in guests, Hali Hour is your chance to enjoy incredible savings on our Hali favourites. Gather your friends, grab a seat, and dive into mouthwatering deals that'll keep you coming back for more.
              </p>
              <p>
                Join us every day from <strong className="text-white">2 PM – 5 PM</strong> and <strong className="text-white">9 PM until close</strong> to indulge in delicious food and drink specials that highlight the best of Blowers & Grafton.
              </p>
              <p>
                Click the button below to check out our full Hali Hour Menu and start planning your next visit!
              </p>
            </div>
            <div className="pt-4">
              <button
                onClick={() => navigate("menu")}
                className="bg-brand-red hover:bg-brand-red-hover text-white font-display font-black text-xs tracking-widest uppercase px-8 py-4 transition-colors cursor-pointer"
              >
                Check Our Menu
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="lg:col-span-5 aspect-[4/3] w-full overflow-hidden border border-stone-900">
            <img
              src="https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=800&q=80"
              alt="Hali Hour delicious food"
              className="w-full h-full object-cover"
            />
          </div>

        </div>
      </section>

      {/* SECTION 6: DISCOVER & MAP INTERACTIVE PLACEHOLDER */}
      <section className="max-w-7xl mx-auto px-4 lg:px-6 py-24 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left Map iframe */}
        <div className="lg:col-span-6 w-full h-[400px] border border-stone-200 shadow-md overflow-hidden relative">
          <iframe
            src={loc.mapEmbed}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer"
            title={`${loc.name} Map`}
            className="opacity-95"
          ></iframe>
        </div>

        {/* Right Description */}
        <div className="lg:col-span-6 space-y-6">
          <h2 className="font-display font-black text-3xl text-stone-950 uppercase tracking-widest">
            Discover B&G {loc.name}
          </h2>
          <p className="text-xs text-stone-600 font-sans leading-relaxed">
            {loc.description}
          </p>
          <div className="pt-4 space-y-4">
            <button
              onClick={() => openOrderModal(loc.id)}
              className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-display font-black text-xs tracking-widest uppercase py-4 transition-colors cursor-pointer text-center block shadow-sm"
            >
              Order Takeout
            </button>
            <a
              href={loc.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-display font-black text-xs tracking-widest uppercase py-4 transition-colors cursor-pointer text-center block shadow-sm"
            >
              Directions
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 7: WHAT OUR GUESTS SAY */}
      <section className="w-full bg-white py-24 border-t border-stone-200 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 space-y-16 relative">
          
          <div className="text-center">
            <h2 className="font-display font-black text-2xl sm:text-4xl text-stone-950 uppercase tracking-widest">
              What Our Guests Say
            </h2>
          </div>

          <div className="relative">
            {/* Ambient Slider arrows */}
            <div className="absolute -left-4 lg:-left-12 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 rounded-full border border-stone-200 text-stone-400 bg-white hover:text-stone-800 transition-all cursor-pointer shadow-xs z-10">
              <ChevronLeft size={20} />
            </div>
            <div className="absolute -right-4 lg:-right-12 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 rounded-full border border-stone-200 text-stone-400 bg-white hover:text-stone-800 transition-all cursor-pointer shadow-xs z-10">
              <ChevronRight size={20} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto px-2">
              {loc.reviews.map((rev, idx) => (
                <div
                  key={idx}
                  className="bg-stone-50 border border-stone-200 p-6 space-y-5 flex flex-col justify-between shadow-xs"
                >
                  <div className="space-y-4">
                    {/* Author Profile circular picture */}
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden border border-stone-200 bg-stone-100">
                        <img
                          src={reviewerAvatars[idx % reviewerAvatars.length]}
                          alt={rev.author}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="text-xs font-display font-bold text-stone-900 uppercase">
                          {rev.author}
                        </h4>
                        <span className="text-[9px] text-stone-400 font-sans">
                          {rev.timeAgo}
                        </span>
                      </div>
                    </div>

                    {/* Stars in brand red */}
                    <div className="flex gap-1 text-brand-red">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" className="stroke-none" />
                      ))}
                      {rev.rating < 5 && <Star size={14} className="text-stone-200" />}
                    </div>

                    <p className="text-xs text-stone-600 font-sans leading-relaxed italic">
                      "{rev.text}"
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Slider dot indicators */}
            <div className="flex items-center justify-center gap-2 pt-10">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-red scale-110 cursor-pointer"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-stone-200 hover:bg-stone-300 cursor-pointer"></span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: INSTAGRAM FOOD GALLERY STRIP */}
      <section className="w-full bg-white py-8 border-t border-stone-200">
        <div className="max-w-full px-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="aspect-square overflow-hidden border border-stone-200 relative group">
            <img src="https://images.unsplash.com/photo-1561651823-34fed022540e?auto=format&fit=crop&w=300&q=80" alt="Halifax Donair" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="aspect-square overflow-hidden border border-stone-200 relative group">
            <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=300&q=80" alt="Garlic Fingers" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="aspect-square overflow-hidden border border-stone-200 relative group">
            <img src="https://images.unsplash.com/photo-1559742811-82410b51c4c4?auto=format&fit=crop&w=300&q=80" alt="Lobster Roll" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="aspect-square overflow-hidden border border-stone-200 relative group">
            <img src="https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=300&q=80" alt="Fish & Chips" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="aspect-square overflow-hidden border border-stone-200 relative group">
            <img src="https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=300&q=80" alt="Chris Pepperoni" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="aspect-square overflow-hidden border border-stone-200 relative group">
            <img src="https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=300&q=80" alt="Beast Ale" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
        </div>
      </section>

    </div>
  );
}
