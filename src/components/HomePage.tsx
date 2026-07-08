import { useState } from "react";
import { Anchor, ChefHat, Utensils, ArrowRight, ChevronLeft, ChevronRight, Star, Heart, Compass, Sparkles, Fish, Calendar } from "lucide-react";
import { dailySpecials, guestReviews, locations } from "../data";

interface HomePageProps {
  navigate: (route: string) => void;
  openBookingModal: () => void;
  openOrderModal: () => void;
}

export default function HomePage({ navigate, openBookingModal, openOrderModal }: HomePageProps) {
  const [activeDayIdx, setActiveDayIdx] = useState(4); // Default to Friday (index 4) for high-energy initial vibe

  const handleNextDay = () => {
    setActiveDayIdx((prev) => (prev + 1) % dailySpecials.length);
  };

  const handlePrevDay = () => {
    setActiveDayIdx((prev) => (prev - 1 + dailySpecials.length) % dailySpecials.length);
  };

  return (
    <div className="w-full bg-stone-950 text-stone-100 font-sans">
      
      {/* SECTION 1: HERO */}
      <section className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Dark Vignette */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]"></div>
          {/* Bottom vignette */}
          <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-stone-950 to-transparent"></div>
        </div>

        {/* Content Box */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-8 pt-10">
          <h1 className="font-display font-black text-4xl sm:text-5xl md:text-7xl tracking-wide text-white leading-[1.1] uppercase max-w-3xl mx-auto">
            WHERE HALIFAX<br />
            STREET FOOD<br />
            MEETS EAST COAST<br />
            HOSPITALITY
          </h1>
          <div className="pt-4">
            <button
              onClick={openBookingModal}
              className="bg-brand-red hover:bg-brand-red-hover text-white font-display font-black text-xs tracking-widest uppercase px-10 py-4.5 transition-all duration-350 shadow-2xl flex items-center gap-2 mx-auto cursor-pointer"
            >
              <Calendar size={14} />
              Book A Table
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 2: ANNOUNCEMENT RIBBON */}
      <section className="w-full bg-black border-y border-stone-900 py-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1">
            <p className="text-[10px] font-display tracking-widest font-black uppercase text-stone-400">
              A Journey Rooted in East Coast Hospitality
            </p>
            <h2 className="text-sm sm:text-base font-display font-black uppercase tracking-widest text-white flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1">
              <span className="relative group py-1 cursor-pointer">
                <span className="hover:text-brand-red transition-colors text-white">Calgary</span>
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:flex flex-col bg-stone-950 border border-stone-800 text-stone-200 text-[10px] tracking-widest font-bold uppercase p-3 gap-2 shadow-2xl w-44 z-30">
                  {locations.filter(l => l.city === "Calgary").map(loc => (
                    <button 
                      key={loc.id} 
                      onClick={() => navigate(`location/${loc.id}`)}
                      className="hover:text-brand-red transition-colors text-left py-1 border-b border-stone-900 last:border-0"
                    >
                      B&G {loc.name}
                    </button>
                  ))}
                </span>
              </span>
              <span className="text-stone-700 opacity-60">|</span>
              <span className="relative group py-1 cursor-pointer">
                <span className="hover:text-brand-red transition-colors text-white">Edmonton</span>
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:flex flex-col bg-stone-950 border border-stone-800 text-stone-200 text-[10px] tracking-widest font-bold uppercase p-3 gap-2 shadow-2xl w-44 z-30">
                  {locations.filter(l => l.city === "Edmonton" || l.city === "Sherwood Park" || l.city === "Lloydminster").map(loc => (
                    <button 
                      key={loc.id} 
                      onClick={() => navigate(`location/${loc.id}`)}
                      className="hover:text-brand-red transition-colors text-left py-1 border-b border-stone-900 last:border-0"
                    >
                      B&G {loc.name}
                    </button>
                  ))}
                </span>
              </span>
              <span className="text-stone-700 opacity-60">|</span>
              <span className="relative group py-1 cursor-pointer">
                <span className="hover:text-brand-red transition-colors text-white">Lethbridge</span>
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:flex flex-col bg-stone-950 border border-stone-800 text-stone-200 text-[10px] tracking-widest font-bold uppercase p-3 gap-2 shadow-2xl w-44 z-30">
                  {locations.filter(l => l.city === "Lethbridge").map(loc => (
                    <button 
                      key={loc.id} 
                      onClick={() => navigate(`location/${loc.id}`)}
                      className="hover:text-brand-red transition-colors text-left py-1 border-b border-stone-900 last:border-0"
                    >
                      B&G {loc.name}
                    </button>
                  ))}
                </span>
              </span>
              <span className="text-stone-700 opacity-60">|</span>
              <span className="relative group py-1 cursor-pointer">
                <span className="hover:text-brand-red transition-colors text-white">Medicine Hat</span>
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:flex flex-col bg-stone-950 border border-stone-800 text-stone-200 text-[10px] tracking-widest font-bold uppercase p-3 gap-2 shadow-2xl w-44 z-30">
                  {locations.filter(l => l.city === "Medicine Hat").map(loc => (
                    <button 
                      key={loc.id} 
                      onClick={() => navigate(`location/${loc.id}`)}
                      className="hover:text-brand-red transition-colors text-left py-1 border-b border-stone-900 last:border-0"
                    >
                      B&G {loc.name}
                    </button>
                  ))}
                </span>
              </span>
              <span className="text-stone-700 opacity-60">|</span>
              <span className="relative group py-1 cursor-pointer">
                <span className="hover:text-brand-red transition-colors text-white">Red Deer</span>
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:flex flex-col bg-stone-950 border border-stone-800 text-stone-200 text-[10px] tracking-widest font-bold uppercase p-3 gap-2 shadow-2xl w-44 z-30">
                  {locations.filter(l => l.city === "Red Deer").map(loc => (
                    <button 
                      key={loc.id} 
                      onClick={() => navigate(`location/${loc.id}`)}
                      className="hover:text-brand-red transition-colors text-left py-1 border-b border-stone-900 last:border-0"
                    >
                      B&G {loc.name}
                    </button>
                  ))}
                </span>
              </span>
            </h2>
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto">
            <button
              onClick={openBookingModal}
              className="flex-1 md:flex-none bg-brand-red text-white hover:bg-brand-red-hover font-display font-black text-[10px] tracking-widest uppercase px-6 py-3 transition-all duration-200 cursor-pointer"
            >
              Book A Table
            </button>
            <button
              onClick={() => navigate("menu")}
              className="flex-1 md:flex-none bg-brand-red text-white hover:bg-brand-red-hover font-display font-black text-[10px] tracking-widest uppercase px-6 py-3 transition-all duration-200 cursor-pointer"
            >
              See Our Menu
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 3: HALI HOUR */}
      <section className="relative w-full py-28 overflow-hidden flex items-center justify-center">
        {/* Ambient sliding arrows on sides */}
        <div className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 hidden md:flex items-center justify-center w-12 h-12 rounded-full border border-white/20 text-white/50 hover:text-white hover:border-white transition-all cursor-pointer">
          <ChevronLeft size={24} />
        </div>
        <div className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 hidden md:flex items-center justify-center w-12 h-12 rounded-full border border-white/20 text-white/50 hover:text-white hover:border-white transition-all cursor-pointer">
          <ChevronRight size={24} />
        </div>

        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center">
          <div className="absolute inset-0 bg-stone-950/80"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-4">
          <h2 className="font-display font-black text-6xl sm:text-8xl tracking-tight text-white uppercase leading-none">
            Hali Hour
          </h2>
          <p className="font-display font-black text-sm sm:text-base tracking-[0.25em] text-white uppercase">
            Food & Drink Specials
          </p>
          <p className="font-display font-extrabold text-xs sm:text-sm tracking-wider text-white uppercase">
            2 PM - 5 PM & 9 PM - CLOSE
          </p>
          <p className="font-display font-black text-xs sm:text-sm tracking-wider text-brand-gold uppercase">
            EVERYDAY!
          </p>
          <div className="max-w-xl mx-auto text-xs text-stone-300 font-display leading-relaxed pt-2">
            Unwind with our hand-crafted draft cocktails, exclusive local seaport beers, and delicious street snack plates priced to keep your spirits high and wallet happy.
          </div>
          <div className="pt-6">
            <button
              onClick={() => navigate("menu")}
              className="bg-[#c5a880] text-stone-950 hover:bg-[#ab8b5e] font-display font-black text-xs tracking-widest uppercase px-10 py-4 transition-all duration-200 cursor-pointer"
            >
              Hali Hour Menu
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE HEART OF B&G */}
      <section className="w-full bg-white py-24 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 space-y-16">
          <div className="text-center">
            <h2 className="font-display font-black text-3xl sm:text-5xl text-stone-950 uppercase tracking-widest">
              THE HEART OF B&G
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {/* Column 1: East Coast Hospitality */}
            <div className="text-center space-y-5">
              <div className="w-14 h-14 bg-white border border-brand-red flex items-center justify-center text-brand-red mx-auto rounded-none">
                <Anchor size={24} />
              </div>
              <h3 className="font-display font-black text-sm tracking-widest text-stone-950 uppercase">
                EAST COAST HOSPITALITY
              </h3>
              <p className="text-xs text-stone-600 font-sans leading-relaxed">
                At Blowers & Grafton, East Coast Hospitality is more than just a phrase - it’s our foundation. We create a laid-back, welcoming environment where laughter and good times flourish. With genuine connections and exceptional food and drinks, we go the extra mile to ensure every guest has a memorable experience.
              </p>
            </div>

            {/* Column 2: Authentically Sourced */}
            <div className="text-center space-y-5">
              <div className="w-14 h-14 bg-white border border-brand-red flex items-center justify-center text-brand-red mx-auto rounded-none">
                <ChefHat size={24} />
              </div>
              <h3 className="font-display font-black text-sm tracking-widest text-stone-950 uppercase">
                AUTHENTICALLY SOURCED
              </h3>
              <p className="text-xs text-stone-600 font-sans leading-relaxed">
                We bring the heart of the Maritimes to Alberta with specially sourced ingredients, sauces and beverages cherished by East Coasters and visitors alike. From the freshest seafood and authentic Halifax Donair meat to craft brews and other beloved staples of the East Coast, every bite and sip is a true taste of home.
              </p>
            </div>

            {/* Column 3: Halifax Street Food */}
            <div className="text-center space-y-5">
              <div className="w-14 h-14 bg-white border border-brand-red flex items-center justify-center text-brand-red mx-auto rounded-none">
                <Fish size={24} />
              </div>
              <h3 className="font-display font-black text-sm tracking-widest text-stone-950 uppercase">
                HALIFAX STREET FOOD
              </h3>
              <p className="text-xs text-stone-600 font-sans leading-relaxed">
                At Blowers & Grafton, we’re passionate about bringing the rich culinary culture of the East Coast, including Canada's most beloved grab-and-go eats, to the West Coast. Straight from Halifax, we deliver authentic flavours and classic dishes, from The Original Halifax Donair and Garlic Fingers to Mini Lobster Rolls and Fish & Chips, all perfectly paired with craft beer!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: DAILY SPECIALS TO FILL YER BOOTS */}
      <section className="w-full bg-white py-24 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 space-y-16">
          
          <div className="text-center space-y-4">
            <h2 className="font-display font-black text-3xl sm:text-5xl text-stone-950 uppercase tracking-widest">
              DAILY SPECIALS TO "FILL YER BOOTS"
            </h2>
            <p className="text-xs text-stone-600 max-w-3xl mx-auto leading-relaxed">
              We love a good deal as much as you do! That's why we've packed our daily specials with mouthwatering favourites to satisfy your cravings. From pizza to pints, there's something for everyone, throughout the week! Check out our specials below - because eating out with friends should be just as easy on your wallet as it is tasty!
            </p>
          </div>

          {/* Specials 3-Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Card 1: Friday */}
            <div className="bg-black overflow-hidden flex flex-col group shadow-lg">
              <div className="aspect-[4/3] w-full overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=500&q=80"
                  alt="Friday special drinks"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 text-center space-y-2 flex-1 flex flex-col justify-center min-h-[160px]">
                <h3 className="font-display font-black text-lg text-white uppercase tracking-widest">
                  FRIDAY
                </h3>
                <div className="text-xs text-stone-300 font-display tracking-wider uppercase space-y-1">
                  <p>POWER HOUR 8-9PM</p>
                  <p className="text-brand-red font-black">1/2 PRICE DRINKS</p>
                </div>
              </div>
            </div>

            {/* Card 2: Saturday */}
            <div className="bg-black overflow-hidden flex flex-col group shadow-lg">
              <div className="aspect-[4/3] w-full overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=500&q=80"
                  alt="Saturday special beers"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 text-center space-y-2 flex-1 flex flex-col justify-center min-h-[160px]">
                <h3 className="font-display font-black text-lg text-white uppercase tracking-widest">
                  SATURDAY
                </h3>
                <div className="text-xs text-stone-300 font-display tracking-wider uppercase space-y-1">
                  <p>SELFIE GARLIC FINGERS $2 OFF</p>
                  <p>SELFIE NACHOS $3 OFF</p>
                  <p className="text-brand-red font-black">ALL CAESARS (1 oz) $2 OFF</p>
                </div>
              </div>
            </div>

            {/* Card 3: Sunday */}
            <div className="bg-black overflow-hidden flex flex-col group shadow-lg">
              <div className="aspect-[4/3] w-full overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80"
                  alt="Sunday special pizza"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 text-center space-y-2 flex-1 flex flex-col justify-center min-h-[160px]">
                <h3 className="font-display font-black text-lg text-white uppercase tracking-widest">
                  SUNDAY
                </h3>
                <div className="text-xs text-stone-300 font-display tracking-wider uppercase space-y-1">
                  <p>ANY PIZZA $5 OFF</p>
                  <p className="text-brand-red font-black">HOUSE LAGER (20oz) $1 OFF</p>
                </div>
              </div>
            </div>
          </div>

          {/* 7-Dot Slider Indicator */}
          <div className="flex items-center justify-center gap-3 pt-4">
            {[0, 1, 2, 3, 4, 5, 6].map((dotIdx) => (
              <span
                key={dotIdx}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  dotIdx === 4
                    ? "bg-brand-red scale-125"
                    : "bg-stone-300 hover:bg-stone-400 cursor-pointer"
                }`}
              />
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 6: LIGHT, MYSTERIOUS & DELICIOUS */}
      <section className="w-full bg-white py-24 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-6">
            <span className="text-[10px] font-display tracking-widest text-brand-red font-black uppercase block">
              B&G Signature Craft Ale
            </span>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-stone-950 uppercase tracking-widest leading-tight">
              Light, Mysterious <br />& Delicious
            </h2>
            <div className="text-xs text-stone-600 font-sans space-y-4 leading-relaxed">
              <p>
                Introducing The Beast from the East, a clean, crisp, kick 'er back, take'er easy refreshing craft ale brewed in the Halifax Seaport. It's truly East Coast!
              </p>
              <p>
                We put a whole lotta of time & heart into cooking up the big, authentic tastes of the East, bringing those flavours all the way back to our Blowers & Grafton locations in Calgary and Edmonton. We decided we needed something to wash all that good food down, and that something was naturally, beer! Instead of recreating the tastes of home in Alberta, we crafted something right on the Halifax Waterfront.
              </p>
              <p className="font-bold text-brand-red uppercase tracking-wider text-xs border-l-2 border-brand-red pl-3">
                BEAST FROM THE EAST IS EXCLUSIVELY AVAILABLE FOR TAKEOUT & DELIVERY ONLY!
              </p>
            </div>
            <div className="pt-2">
              <button
                onClick={openOrderModal}
                className="bg-brand-red hover:bg-brand-red-hover text-white font-display font-black text-[10px] tracking-widest uppercase px-8 py-3.5 transition-colors cursor-pointer"
              >
                Get Yours!
              </button>
            </div>
          </div>

          {/* Right Collage Box */}
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=500&q=80"
              alt="Beast from the east can"
              className="w-full h-80 object-cover border border-stone-200"
            />
            <img
              src="https://images.unsplash.com/photo-1566633806327-68e152aaf26d?auto=format&fit=crop&w=500&q=80"
              alt="Pouring cold draft beer"
              className="w-full h-80 object-cover border border-stone-200 mt-8"
            />
          </div>

        </div>
      </section>

      {/* SECTION 7: STORY & HISTORY (VIDEO SECTION) */}
      <section className="w-full bg-white py-16 md:py-24 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Styled YouTube Video Embed */}
          <div className="lg:col-span-7">
            <div className="relative aspect-video w-full bg-black shadow-2xl overflow-hidden border border-stone-200">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/SOf-wepE39E?autoplay=0&mute=1"
                title="Blowers & Grafton - About Us"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                style={{ border: 0 }}
              ></iframe>
            </div>
          </div>

          {/* Right Column: Text & Stacked Red Buttons */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            <div className="text-stone-800 font-sans text-sm sm:text-[15px] leading-relaxed space-y-5">
              <p>
                The captivating story of Blowers & Grafton begins with a charming little Donair and Pizza shop nestled within the vibrant hub of the Halifax waterfront. Here, Blowers & Grafton Co-Founder Josh Robinson combined his passion for food and knack for business to sell mouthwatering Halifax street food to locals and tourists alike.
              </p>
              <p>
                In 2013 Josh closed his waterfront shop and like many East Coasters, ventured West. After settling in Calgary, he began working in the oil and gas industry where he met CEO & Co-Founder, Samim Aminzadah. Working alongside each other, Josh and Samim soon discovered a shared passion for great food and hospitality. Josh frequently talked passionately about the East Coast, the unique culture of the Maritimes, and the incredible foods he missed so much.
              </p>
            </div>
            
            {/* Full-width Stacked Brand Red Buttons */}
            <div className="flex flex-col gap-3 pt-2">
              <button
                onClick={() => navigate("about")}
                className="w-full bg-brand-red hover:bg-[#8d1d1a] text-white font-display font-black text-xs tracking-widest uppercase py-4 transition-all duration-300 rounded-none shadow-md cursor-pointer text-center"
              >
                Learn More
              </button>
              <button
                onClick={openBookingModal}
                className="w-full bg-brand-red hover:bg-[#8d1d1a] text-white font-display font-black text-xs tracking-widest uppercase py-4 transition-all duration-300 rounded-none shadow-md cursor-pointer text-center"
              >
                Book A Table
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 8: NEWSLETTER (TASTE THE EXCLUSIVITY) */}
      <section className="w-full bg-black border-b border-stone-900 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
          
          {/* Left Column: Styled Clinking Drinks Image */}
          <div className="relative min-h-[350px] md:min-h-full">
            <img
              src="https://images.unsplash.com/photo-1574096079513-d8259312b785?auto=format&fit=crop&w=1000&q=80"
              alt="People clinking cocktail glasses"
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Right Column: Solid Black Container */}
          <div className="bg-black text-white p-8 md:p-16 lg:p-20 xl:p-24 flex flex-col justify-center space-y-8">
            <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-white uppercase tracking-wider leading-tight">
              TASTE THE EXCLUSIVITY & <br />JOIN THE B&G FAM!
            </h2>
            
            <div className="text-stone-300 font-sans text-xs sm:text-sm leading-relaxed space-y-6">
              <p>
                Become a part of our exclusive online community and enjoy more than just great East Coast eats. As a valued member of the B&G Fam, you'll unlock access to special offers and promotions available only to our members. You'll also be the first to know about our latest news, exciting menu updates, and upcoming events at Blowers & Grafton.
              </p>
              <p className="text-stone-400">
                Don't miss out - sign up now to stay in the loop and enjoy a little extra love from your favourite East Coast hangout!
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={() => navigate("newsletter")}
                className="bg-[#c2a782] hover:bg-[#b0946f] text-white font-display font-black text-xs tracking-widest uppercase px-8 py-3.5 transition-all duration-300 rounded-none cursor-pointer"
              >
                Join Newsletter
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 9: DISCOVER / LOCATIONS HUB */}
      <section className="w-full bg-white py-16 md:py-24 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 space-y-12">
          
          {/* High Fidelity Banner from Screenshot 2 */}
          <div className="text-center space-y-2 pb-6 max-w-5xl mx-auto">
            <h2 className="font-display font-black text-2xl sm:text-4xl text-black uppercase tracking-wider">
              DISCOVER BLOWERS & GRAFTON’S
            </h2>
            <h3 className="font-display font-black text-2xl sm:text-4xl text-brand-red uppercase tracking-wider">
              EAST-COAST DISHES ACROSS ALBERTA!
            </h3>
            
            {/* Large Wide Red Locations Button */}
            <div className="pt-8 max-w-4xl mx-auto">
              <button
                onClick={() => navigate("locations")}
                className="w-full bg-brand-red hover:bg-[#8d1d1a] text-white font-display font-black text-xs sm:text-sm tracking-widest uppercase py-4 transition-all duration-300 shadow-[0_12px_24px_rgba(0,0,0,0.15)] border-none rounded-none cursor-pointer text-center"
              >
                Check Our Locations
              </button>
            </div>
          </div>

          {/* Interactive Hover Grid of Regional Locations */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto pt-6">
            {/* Calgary */}
            <div className="bg-white border border-stone-200 p-6 space-y-4 transition-all duration-300 group relative">
              <div className="space-y-1">
                <span className="text-[10px] text-brand-red font-black uppercase tracking-widest font-display">Region</span>
                <h3 className="font-display font-black text-xl text-stone-950 uppercase">Calgary</h3>
              </div>
              <div className="space-y-2 pt-2">
                {locations.filter(l => l.city === "Calgary").map(loc => (
                  <button
                    key={loc.id}
                    onClick={() => navigate(`location/${loc.id}`)}
                    className="w-full text-left py-2.5 px-3 bg-stone-50 hover:bg-brand-red hover:text-white border border-stone-200 text-stone-800 text-xs font-display font-black uppercase tracking-widest transition-all duration-200 flex items-center justify-between cursor-pointer"
                  >
                    <span>{loc.name}</span>
                    <ArrowRight size={12} />
                  </button>
                ))}
              </div>
            </div>

            {/* Edmonton */}
            <div className="bg-white border border-stone-200 p-6 space-y-4 transition-all duration-300 group relative">
              <div className="space-y-1">
                <span className="text-[10px] text-brand-red font-black uppercase tracking-widest font-display">Region</span>
                <h3 className="font-display font-black text-xl text-stone-950 uppercase">Edmonton</h3>
              </div>
              <div className="space-y-2 pt-2">
                {locations.filter(l => l.city === "Edmonton").map(loc => (
                  <button
                    key={loc.id}
                    onClick={() => navigate(`location/${loc.id}`)}
                    className="w-full text-left py-2.5 px-3 bg-stone-50 hover:bg-brand-red hover:text-white border border-stone-200 text-stone-800 text-xs font-display font-black uppercase tracking-widest transition-all duration-200 flex items-center justify-between cursor-pointer"
                  >
                    <span>{loc.name}</span>
                    <ArrowRight size={12} />
                  </button>
                ))}
              </div>
            </div>

            {/* Central Alberta */}
            <div className="bg-white border border-stone-200 p-6 space-y-4 transition-all duration-300 group relative">
              <div className="space-y-1">
                <span className="text-[10px] text-brand-red font-black uppercase tracking-widest font-display">Region</span>
                <h3 className="font-display font-black text-xl text-stone-950 uppercase">Central</h3>
              </div>
              <div className="space-y-2 pt-2">
                {locations.filter(l => ["Red Deer", "Sherwood Park", "Lloydminster"].includes(l.city)).map(loc => (
                  <button
                    key={loc.id}
                    onClick={() => navigate(`location/${loc.id}`)}
                    className="w-full text-left py-2.5 px-3 bg-stone-50 hover:bg-brand-red hover:text-white border border-stone-200 text-stone-800 text-xs font-display font-black uppercase tracking-widest transition-all duration-200 flex items-center justify-between cursor-pointer"
                  >
                    <span>{loc.name} ({loc.city})</span>
                    <ArrowRight size={12} />
                  </button>
                ))}
              </div>
            </div>

            {/* Southern Alberta */}
            <div className="bg-white border border-stone-200 p-6 space-y-4 transition-all duration-300 group relative">
              <div className="space-y-1">
                <span className="text-[10px] text-brand-red font-black uppercase tracking-widest font-display">Region</span>
                <h3 className="font-display font-black text-xl text-stone-950 uppercase">Southern</h3>
              </div>
              <div className="space-y-2 pt-2">
                {locations.filter(l => ["Lethbridge", "Medicine Hat"].includes(l.city)).map(loc => (
                  <button
                    key={loc.id}
                    onClick={() => navigate(`location/${loc.id}`)}
                    className="w-full text-left py-2.5 px-3 bg-stone-50 hover:bg-brand-red hover:text-white border border-stone-200 text-stone-800 text-xs font-display font-black uppercase tracking-widest transition-all duration-200 flex items-center justify-between cursor-pointer"
                  >
                    <span>{loc.name}</span>
                    <ArrowRight size={12} />
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 10: WHAT OUR GUESTS SAY (GOOGLE REVIEWS SLIDER STYLING) */}
      <section className="w-full bg-[#f8f9fa] py-16 md:py-24 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 space-y-12">
          
          <div className="text-center">
            <h2 className="font-display font-black text-2xl sm:text-4xl text-black uppercase tracking-wider">
              WHAT OUR GUESTS SAY
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Review Card 1: Tess Rose */}
            <div className="bg-white border border-stone-200 rounded-lg p-6 flex flex-col justify-between shadow-[0_2px_8px_rgba(0,0,0,0.06)] relative min-h-[300px]">
              
              {/* Header section */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {/* Circular Avatar */}
                  <div className="w-12 h-12 rounded-full bg-[#C13515] flex items-center justify-center text-white font-sans font-bold text-lg relative flex-shrink-0">
                    T
                    {/* Google Local Guide Badge */}
                    <div className="absolute -bottom-1 -right-1 bg-[#ff6d00] text-white rounded-full p-0.5 border-2 border-white flex items-center justify-center w-5 h-5">
                      <svg viewBox="0 0 24 24" className="w-3 h-3 fill-white stroke-none">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    </div>
                  </div>
                  
                  {/* Name and Date */}
                  <div className="space-y-0.5">
                    <h4 className="text-sm font-sans font-semibold text-[#1967d2] hover:underline cursor-pointer">
                      Tess Rose
                    </h4>
                    <span className="text-[11px] text-stone-500 font-sans block">
                      2 years ago
                    </span>
                  </div>
                </div>

                {/* Google Logo */}
                <div className="flex-shrink-0">
                  <svg viewBox="0 0 24 24" className="w-5 h-5">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                  </svg>
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 text-orange-400 py-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" className="stroke-none text-[#ff6d00]" />
                ))}
              </div>

              {/* Text Container with Right Scrollbar Style Line */}
              <div className="flex-1 border-r-2 border-stone-250 pr-3 h-24 overflow-y-auto mb-2 text-justify">
                <p className="text-xs sm:text-[13px] text-stone-700 font-sans leading-relaxed">
                  Wow! The bartender Aidan gave not only us but everyone else in the building the best service I’ve seen and experienced in my life! Not only was the
                </p>
              </div>

            </div>

            {/* Review Card 2: Kyle Ruttan */}
            <div className="bg-white border border-stone-200 rounded-lg p-6 flex flex-col justify-between shadow-[0_2px_8px_rgba(0,0,0,0.06)] relative min-h-[300px]">
              
              {/* Header section */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {/* Circular Avatar */}
                  <div className="w-12 h-12 rounded-full overflow-hidden relative flex-shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80"
                      alt="Kyle Ruttan"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    {/* Google Local Guide Badge */}
                    <div className="absolute -bottom-1 -right-1 bg-[#ff6d00] text-white rounded-full p-0.5 border-2 border-white flex items-center justify-center w-5 h-5">
                      <svg viewBox="0 0 24 24" className="w-3 h-3 fill-white stroke-none">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    </div>
                  </div>
                  
                  {/* Name and Date */}
                  <div className="space-y-0.5">
                    <h4 className="text-sm font-sans font-semibold text-[#1967d2] hover:underline cursor-pointer">
                      Kyle Ruttan
                    </h4>
                    <span className="text-[11px] text-stone-500 font-sans block">
                      2 years ago
                    </span>
                  </div>
                </div>

                {/* Google Logo */}
                <div className="flex-shrink-0">
                  <svg viewBox="0 0 24 24" className="w-5 h-5">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                  </svg>
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 text-orange-400 py-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" className="stroke-none text-[#ff6d00]" />
                ))}
              </div>

              {/* Text Container with Right Scrollbar Style Line */}
              <div className="flex-1 border-r-2 border-stone-250 pr-3 h-24 overflow-y-auto mb-2 text-justify">
                <p className="text-xs sm:text-[13px] text-stone-700 font-sans leading-relaxed">
                  Moving away from Medicine Hatt next week so I thought I better check this place out. In for lunch last week ordered a poutine and Donair spring rolls.! Food
                </p>
              </div>

            </div>

            {/* Review Card 3: Amir Chehayeb */}
            <div className="bg-white border border-stone-200 rounded-lg p-6 flex flex-col justify-between shadow-[0_2px_8px_rgba(0,0,0,0.06)] relative min-h-[300px]">
              
              {/* Header section */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {/* Circular Avatar */}
                  <div className="w-12 h-12 rounded-full overflow-hidden relative flex-shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
                      alt="Amir Chehayeb"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    {/* Google Local Guide Badge */}
                    <div className="absolute -bottom-1 -right-1 bg-[#ff6d00] text-white rounded-full p-0.5 border-2 border-white flex items-center justify-center w-5 h-5">
                      <svg viewBox="0 0 24 24" className="w-3 h-3 fill-white stroke-none">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    </div>
                  </div>
                  
                  {/* Name and Date */}
                  <div className="space-y-0.5">
                    <h4 className="text-sm font-sans font-semibold text-[#1967d2] hover:underline cursor-pointer">
                      Amir Chehayeb
                    </h4>
                    <span className="text-[11px] text-stone-500 font-sans block">
                      2 years ago
                    </span>
                  </div>
                </div>

                {/* Google Logo */}
                <div className="flex-shrink-0">
                  <svg viewBox="0 0 24 24" className="w-5 h-5">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                  </svg>
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 text-orange-400 py-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" className="stroke-none text-[#ff6d00]" />
                ))}
              </div>

              {/* Text Container with Right Scrollbar Style Line */}
              <div className="flex-1 border-r-2 border-stone-250 pr-3 h-24 overflow-y-auto mb-2 text-justify">
                <p className="text-xs sm:text-[13px] text-stone-700 font-sans leading-relaxed">
                  We sat in the outside dining by the fire place & the atmosphere was perfect for some drinks. Everything we tried on the menu was recommended to us by our
                </p>
              </div>

            </div>

            {/* Review Card 4: Nelly B */}
            <div className="bg-white border border-stone-200 rounded-lg p-6 flex flex-col justify-between shadow-[0_2px_8px_rgba(0,0,0,0.06)] relative min-h-[300px]">
              
              {/* Header section */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {/* Circular Avatar */}
                  <div className="w-12 h-12 rounded-full overflow-hidden relative flex-shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
                      alt="Nelly B"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    {/* Google Local Guide Badge */}
                    <div className="absolute -bottom-1 -right-1 bg-[#ff6d00] text-white rounded-full p-0.5 border-2 border-white flex items-center justify-center w-5 h-5">
                      <svg viewBox="0 0 24 24" className="w-3 h-3 fill-white stroke-none">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    </div>
                  </div>
                  
                  {/* Name and Date */}
                  <div className="space-y-0.5">
                    <h4 className="text-sm font-sans font-semibold text-[#1967d2] hover:underline cursor-pointer">
                      Nelly B
                    </h4>
                    <span className="text-[11px] text-stone-500 font-sans block">
                      2 years ago
                    </span>
                  </div>
                </div>

                {/* Google Logo */}
                <div className="flex-shrink-0">
                  <svg viewBox="0 0 24 24" className="w-5 h-5">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                  </svg>
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 text-orange-400 py-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" className="stroke-none text-[#ff6d00]" />
                ))}
              </div>

              {/* Text Container with Right Scrollbar Style Line */}
              <div className="flex-1 border-r-2 border-stone-250 pr-3 h-24 overflow-y-auto mb-2 text-justify">
                <p className="text-xs sm:text-[13px] text-stone-700 font-sans leading-relaxed">
                  Easy to make a reservation online. There was plenty of seating when we went her for dinner on Sunday night. Service was great, super attentive and friendly.
                </p>
              </div>

            </div>

          </div>

          {/* Dots Indicator from Screenshot 4 (5 dots, 3rd dot is active/orange) */}
          <div className="flex items-center justify-center gap-2.5 pt-4">
            {[1, 2, 3, 4, 5].map((dotVal) => (
              <span
                key={dotVal}
                className={`h-2 w-2 rounded-full transition-all duration-300 ${
                  dotVal === 3
                    ? "bg-[#ff6d00] scale-125"
                    : "bg-stone-300"
                }`}
              />
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 11: INSTAGRAM FOOD GRID */}
      <section className="w-full bg-white py-8 border-b border-stone-200">
        <div className="max-w-full px-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
          <div className="aspect-square overflow-hidden border border-stone-200 group relative">
            <img src="https://images.unsplash.com/photo-1561651823-34fed022540e?auto=format&fit=crop&w=300&q=80" alt="Food 1" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-brand-red/90 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"><span className="text-[10px] uppercase font-display font-black tracking-widest bg-white px-3 py-1.5 text-stone-950">Halifax Donair</span></div>
          </div>
          <div className="aspect-square overflow-hidden border border-stone-200 group relative">
            <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=300&q=80" alt="Food 2" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-brand-red/90 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"><span className="text-[10px] uppercase font-display font-black tracking-widest bg-white px-3 py-1.5 text-stone-950">Garlic Fingers</span></div>
          </div>
          <div className="aspect-square overflow-hidden border border-stone-200 group relative">
            <img src="https://images.unsplash.com/photo-1559742811-82410b51c4c4?auto=format&fit=crop&w=300&q=80" alt="Food 3" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-brand-red/90 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"><span className="text-[10px] uppercase font-display font-black tracking-widest bg-white px-3 py-1.5 text-stone-950">Lobster Roll</span></div>
          </div>
          <div className="aspect-square overflow-hidden border border-stone-200 group relative">
            <img src="https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=300&q=80" alt="Food 4" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-brand-red/90 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"><span className="text-[10px] uppercase font-display font-black tracking-widest bg-white px-3 py-1.5 text-stone-950">Fish & Chips</span></div>
          </div>
          <div className="aspect-square overflow-hidden border border-stone-200 group relative">
            <img src="https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=300&q=80" alt="Food 5" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-brand-red/90 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"><span className="text-[10px] uppercase font-display font-black tracking-widest bg-white px-3 py-1.5 text-stone-950">Chris Pepperoni</span></div>
          </div>
          <div className="aspect-square overflow-hidden border border-stone-200 group relative">
            <img src="https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=300&q=80" alt="Food 6" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-brand-red/90 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"><span className="text-[10px] uppercase font-display font-black tracking-widest bg-white px-3 py-1.5 text-stone-950">Beast Ale</span></div>
          </div>
        </div>
      </section>

    </div>
  );
}
