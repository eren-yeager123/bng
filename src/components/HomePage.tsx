import { useState, useEffect } from "react";
import { Anchor, ChefHat, Utensils, ArrowRight, ChevronLeft, ChevronRight, Star, Heart, Compass, Sparkles, Fish, Calendar } from "lucide-react";
import { dailySpecials, guestReviews, locations } from "../data";
import FaqAccordion, { FaqItemData } from "./FaqAccordion";

interface HomePageProps {
  navigate: (route: string) => void;
  openBookingModal: () => void;
  openOrderModal: () => void;
}

export default function HomePage({ navigate, openBookingModal, openOrderModal }: HomePageProps) {
  const [activeDayIdx, setActiveDayIdx] = useState(4); // Default to Friday (index 4) for high-energy initial vibe
  const [currentSlide, setCurrentSlide] = useState(0);

  const carouselSlides = [
    {
      title: "SHUCKIN' THURSDAYS",
      subtitle: "NOW AVAILABLE!",
      buttonText: "BOOK YOUR TABLE!",
      action: openBookingModal,
      bgImage: "https://images.unsplash.com/photo-1553618551-fba689030290?auto=format&fit=crop&w=1600&q=80"
    },
    {
      title: "HALIFAX STREET FOOD",
      subtitle: "FOR PICKUP OR DELIVERY",
      buttonText: "ORDER NOW!",
      action: openOrderModal,
      bgImage: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=1600&q=80"
    },
    {
      title: "HALI HOUR",
      subtitle: "FOOD & DRINK SPECIALS",
      subtitle2: "2 PM - 5 PM & 9 PM - CLOSE EVERYDAY!",
      buttonText: "HALI HOUR MENU",
      action: () => navigate("menu"),
      bgImage: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1600&q=80"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 5000); // Auto-scroll every 5 seconds
    return () => clearInterval(interval);
  }, [carouselSlides.length]);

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
      <section className="w-full bg-black border-y border-stone-900 py-8 md:py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-8">
          
          {/* Left Side: Brand Statement and Locations */}
          <div className="text-center lg:text-left space-y-1.5">
            <h3 className="text-white font-display font-black text-sm sm:text-base md:text-lg uppercase tracking-widest leading-snug">
              A Journey Rooted in East Coast Hospitality.
            </h3>
            <h2 className="text-white font-display font-black text-sm sm:text-base md:text-lg uppercase tracking-widest leading-snug flex flex-wrap items-center justify-center lg:justify-start gap-x-2.5 gap-y-1">
              <span className="relative group py-0.5 cursor-pointer">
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
              <span className="text-stone-600 font-normal select-none">|</span>
              <span className="relative group py-0.5 cursor-pointer">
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
              <span className="text-stone-600 font-normal select-none">|</span>
              <span className="relative group py-0.5 cursor-pointer">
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
              <span className="text-stone-600 font-normal select-none">|</span>
              <span className="relative group py-0.5 cursor-pointer">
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
            </h2>
          </div>

          {/* Right Side: Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
            <button
              onClick={openBookingModal}
              className="w-full sm:w-48 bg-brand-red hover:bg-[#8d1d1a] text-white font-display font-black text-xs md:text-sm tracking-widest uppercase py-4 transition-all duration-300 rounded-none shadow-md cursor-pointer text-center"
            >
              Book A Table
            </button>
            <button
              onClick={() => navigate("menu")}
              className="w-full sm:w-48 bg-brand-red hover:bg-[#8d1d1a] text-white font-display font-black text-xs md:text-sm tracking-widest uppercase py-4 transition-all duration-300 rounded-none shadow-md cursor-pointer text-center"
            >
              See Our Menu
            </button>
          </div>

        </div>
      </section>

      {/* SECTION 3: AUTOMATED CAROUSEL */}
      <section className="relative w-full overflow-hidden bg-black select-none">
        {/* Slides Wrapper */}
        <div className="relative w-full h-[400px] sm:h-[450px] md:h-[550px]">
          <div 
            className="flex h-full w-full transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {carouselSlides.map((slide, idx) => (
              <div key={idx} className="w-full h-full shrink-0 relative flex items-center justify-center">
                {/* Background Image with Overlay */}
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${slide.bgImage}')` }}
                >
                  <div className="absolute inset-0 bg-stone-950/75"></div>
                </div>

                {/* Slide content overlay */}
                <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-4 md:space-y-6">
                  <h2 className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-wider text-white uppercase leading-none">
                    {slide.title}
                  </h2>
                  <p className="font-display font-black text-xs sm:text-sm md:text-base tracking-[0.2em] text-stone-200 uppercase">
                    {slide.subtitle}
                  </p>
                  {slide.subtitle2 && (
                    <p className="font-display font-black text-xs sm:text-sm md:text-base tracking-[0.1em] text-brand-gold uppercase">
                      {slide.subtitle2}
                    </p>
                  )}
                  <div className="pt-4">
                    <button
                      onClick={slide.action}
                      className="bg-[#c5a880] hover:bg-[#ab8b5e] text-white font-display font-black text-xs md:text-sm tracking-widest uppercase px-8 py-3.5 sm:px-10 sm:py-4 transition-all duration-200 cursor-pointer shadow-xl border border-[#c5a880]/10 hover:border-transparent rounded-none"
                    >
                      {slide.buttonText}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Left Navigation Arrow */}
          <button 
            onClick={() => setCurrentSlide((prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length)}
            aria-label="Previous Slide"
            className="absolute left-3 md:left-6 lg:left-8 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 text-white/50 hover:text-white hover:border-white hover:bg-white/5 transition-all cursor-pointer z-20"
          >
            <ChevronLeft size={24} className="md:w-7 md:h-7" />
          </button>

          {/* Right Navigation Arrow */}
          <button 
            onClick={() => setCurrentSlide((prev) => (prev + 1) % carouselSlides.length)}
            aria-label="Next Slide"
            className="absolute right-3 md:right-6 lg:right-8 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 text-white/50 hover:text-white hover:border-white hover:bg-white/5 transition-all cursor-pointer z-20"
          >
            <ChevronRight size={24} className="md:w-7 md:h-7" />
          </button>

          {/* Dot Indicators */}
          <div className="absolute bottom-5 left-0 right-0 flex justify-center gap-2.5 z-20">
            {carouselSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300 ${
                  idx === currentSlide ? "bg-[#c5a880] scale-125" : "bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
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
                At Blowers & Grafton, East Coast Hospitality is more than just a phrase - it's our foundation. We create a laid-back, welcoming environment where laughter and good times flourish. With genuine connections, exceptional food, and authentic <strong className="text-stone-950 font-semibold">Canadian cuisine</strong>, we've become a favourite <button onClick={() => navigate("locations")} className="text-brand-red font-semibold hover:underline cursor-pointer">family restaurant</button> for memorable dining experiences.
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
            <h2 className="font-display font-black text-3xl sm:text-5xl text-stone-950 tracking-wide">
              Daily Specials to "Fill Yer Boots"
            </h2>
            <p className="text-xs text-stone-600 max-w-3xl mx-auto leading-relaxed">
              Looking for casual dining near me? Our daily food and drink specials make every visit worth coming back for, whether you're catching up with friends or enjoying a relaxed meal.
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
            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-stone-950 uppercase tracking-widest leading-tight">
              Light, Mysterious & Delicious – Crafted on the East Coast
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
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Styled YouTube Video Embed */}
          <div className="lg:col-span-7">
            <div className="relative aspect-video w-full bg-black shadow-2xl overflow-hidden border-4 border-brand-gold">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/WmsQFq2OqWY?autoplay=0&mute=1"
                title="Blowers & Grafton - About Us"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                style={{ border: 0 }}
              ></iframe>
            </div>
          </div>

          {/* Right Column: Text & Stacked Red Buttons */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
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
                className="w-full bg-brand-red hover:bg-[#8d1d1a] text-white font-display font-black text-xs tracking-widest uppercase py-4 transition-all duration-300 rounded-md shadow-md cursor-pointer text-center"
              >
                Learn More
              </button>
              <button
                onClick={openBookingModal}
                className="w-full bg-brand-red hover:bg-[#8d1d1a] text-white font-display font-black text-xs tracking-widest uppercase py-4 transition-all duration-300 rounded-md shadow-md cursor-pointer text-center"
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
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          
          {/* High Fidelity Banner */}
          <div className="text-center space-y-2 max-w-5xl mx-auto">
            <h2 className="font-display font-black text-2xl sm:text-4xl text-black tracking-wider">
              Discover Blowers & Grafton's East Coast Dishes Across Alberta
            </h2>
            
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

        </div>
      </section>

      {/* SECTION 10: WHAT OUR GUESTS SAY (GOOGLE REVIEWS SLIDER STYLING) */}
      <section className="w-full bg-[#f8f9fa] py-16 md:py-24 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 space-y-12">
          
          <div className="text-center space-y-2">
            <h2 className="font-display font-black text-2xl sm:text-4xl text-black uppercase tracking-wider">
              WHAT OUR GUESTS SAY
            </h2>
            <p className="text-xs text-stone-600 max-w-3xl mx-auto leading-relaxed font-sans">
              See why guests searching for restaurants near me continue to choose Blowers & Grafton for authentic East Coast hospitality.
            </p>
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

      {/* SECTION 10.5: FAQ SECTION */}
      <section className="w-full bg-white py-20 md:py-24 border-b border-stone-200">
        <FaqAccordion
          title="Frequently Asked Questions"
          subtitle="Have questions about Blowers & Grafton? Find answers to our most commonly asked questions below."
          items={[
            {
              question: "1. Why choose Blowers & Grafton?",
              answer: (
                <p>
                  Blowers & Grafton combines authentic East Coast hospitality with signature donairs, handcrafted burgers, and authentic <strong className="font-semibold text-stone-900">Canadian cuisine</strong> in a welcoming atmosphere. Kids are always welcome, making it a great choice for family meals, celebrations, and casual get-togethers.
                </p>
              )
            },
            {
              question: "2. Is Blowers & Grafton a good family restaurant?",
              answer: (
                <p>
                  Yes. Our relaxed atmosphere, diverse menu, and daily specials make Blowers & Grafton a great <strong className="font-semibold text-stone-900">family restaurant</strong> for family meals, celebrations, and casual get-togethers.
                </p>
              )
            },
            {
              question: "3. Is Blowers & Grafton a good restaurant for lunch?",
              answer: (
                <p>
                  Absolutely. Whether you're taking a lunch break, meeting friends, or enjoying a casual meal with family, Blowers & Grafton offers handcrafted comfort food, daily specials, and East Coast favourites, making it a great <strong className="font-semibold text-stone-900">restaurant for lunch</strong>.
                </p>
              )
            },
            {
              question: "4. Where can I find Blowers & Grafton?",
              answer: (
                <p>
                  With locations across Alberta, it's easy to enjoy authentic East Coast comfort food wherever you are. Visit our{" "}
                  <button onClick={() => navigate("locations")} className="text-brand-red font-semibold hover:underline cursor-pointer">
                    Locations page
                  </button>{" "}
                  to find the restaurant nearest you.
                </p>
              )
            },
            {
              question: "5. Can I make a reservation online?",
              answer: (
                <p>
                  Yes. You can reserve a table online at any Blowers & Grafton location using our online booking system. Simply choose your preferred location, date, and time to secure your table.
                </p>
              )
            },
            {
              question: "6. Is parking available?",
              answer: (
                <p>
                  Yes. Most Blowers & Grafton locations offer convenient parking. Some locations provide dedicated parking lots, while Mission and Whyte Ave offer nearby street parking and convenient public transit access. Visit your preferred location page for parking details.
                </p>
              )
            },
            {
              question: "7. Are kids welcome at Blowers & Grafton?",
              answer: (
                <p>
                  Absolutely. Kids are always welcome at Blowers & Grafton. Our welcoming East Coast hospitality, relaxed atmosphere, and diverse menu make us a great place for family meals, celebrations, and casual get-togethers.
                </p>
              )
            },
            {
              question: "8. Does Blowers & Grafton have patio seating?",
              answer: (
                <p>
                  Yes. Select Blowers & Grafton locations offer outdoor patio seating during the warmer months. Visit your preferred location page to see the amenities available at that restaurant.
                </p>
              )
            },
            {
              question: "9. Do you offer gluten-friendly options?",
              answer: (
                <p>
                  Yes. We offer a variety of gluten-friendly options for guests with dietary preferences. Visit our{" "}
                  <button onClick={() => navigate("menu")} className="text-brand-red font-semibold hover:underline cursor-pointer">
                    Gluten-Friendly Menu
                  </button>{" "}
                  to explore available choices, or speak with your server for more information.
                </p>
              )
            },
            {
              question: "10. Do you offer takeout or delivery?",
              answer: (
                <p>
                  Yes. Blowers & Grafton offers both takeout and delivery. You can place an order through our{" "}
                  <button onClick={openOrderModal} className="text-brand-red font-semibold hover:underline cursor-pointer">
                    Order Now page
                  </button>{" "}
                  or enjoy delivery through SkipTheDishes at participating locations.
                </p>
              )
            },
            {
              question: "11. Can I book large groups or private events?",
              answer: (
                <p>
                  Absolutely. Whether you're planning a birthday celebration, corporate gathering, or special event, Blowers & Grafton offers group booking options at participating locations. Visit our{" "}
                  <button onClick={openBookingModal} className="text-brand-red font-semibold hover:underline cursor-pointer">
                    Group Bookings page
                  </button>{" "}
                  to learn more and submit an inquiry.
                </p>
              )
            },
            {
              question: "12. What is Hali Hour?",
              answer: (
                <p>
                  Hali Hour is Blowers & Grafton's signature food and drink special available for dine-in guests. Visit our{" "}
                  <button onClick={() => navigate("menu")} className="text-brand-red font-semibold hover:underline cursor-pointer">
                    Hali Hour page
                  </button>{" "}
                  to view the latest menu, participating items, and current serving times.
                </p>
              )
            },
            {
              question: "13. Where can I find my nearest Blowers & Grafton location?",
              answer: (
                <p>
                  Blowers & Grafton has locations across Alberta. Visit our{" "}
                  <button onClick={() => navigate("locations")} className="text-brand-red font-semibold hover:underline cursor-pointer">
                    Locations page
                  </button>{" "}
                  to find the restaurant nearest you, along with hours, directions, menus, and contact information.
                </p>
              )
            }
          ]}
        />
      </section>

      {/* SECTION 11: INSTAGRAM/FOOD FLUSH GRID (2x5 SEAMLESS) */}
      <section className="w-full bg-white border-t border-stone-200">
        <div className="w-full grid grid-cols-2 md:grid-cols-5 gap-0">
          
          {/* Row 1 - Item 1: Lobster Roll */}
          <div className="aspect-square overflow-hidden group relative cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1559742811-82410b51c4c4?auto=format&fit=crop&w=600&q=80" 
              alt="Lobster Roll" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-xs uppercase font-display font-black tracking-widest text-white border-b-2 border-brand-red pb-1">
                Lobster Roll
              </span>
            </div>
          </div>

          {/* Row 1 - Item 2: Donair Spring Rolls */}
          <div className="aspect-square overflow-hidden group relative cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80" 
              alt="Donair Spring Rolls" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-xs uppercase font-display font-black tracking-widest text-white border-b-2 border-brand-red pb-1">
                Donair Spring Rolls
              </span>
            </div>
          </div>

          {/* Row 1 - Item 3: Donair Quesadilla */}
          <div className="aspect-square overflow-hidden group relative cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=600&q=80" 
              alt="Donair Quesadilla" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-xs uppercase font-display font-black tracking-widest text-white border-b-2 border-brand-red pb-1">
                Donair Quesadilla
              </span>
            </div>
          </div>

          {/* Row 1 - Item 4: Pepperoni Chips */}
          <div className="aspect-square overflow-hidden group relative cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1561651823-34fed022540e?auto=format&fit=crop&w=600&q=80" 
              alt="Crispy Pepperoni Chips" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-xs uppercase font-display font-black tracking-widest text-white border-b-2 border-brand-red pb-1">
                Pepperoni Chips
              </span>
            </div>
          </div>

          {/* Row 1 - Item 5: Fish & Chips */}
          <div className="aspect-square overflow-hidden group relative cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=600&q=80" 
              alt="Traditional Fish & Chips" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-xs uppercase font-display font-black tracking-widest text-white border-b-2 border-brand-red pb-1">
                Fish & Chips
              </span>
            </div>
          </div>

          {/* Row 2 - Item 6: Beast Ale & Wrap */}
          <div className="aspect-square overflow-hidden group relative cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=600&q=80" 
              alt="Beast Ale & Wrap" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-xs uppercase font-display font-black tracking-widest text-white border-b-2 border-brand-red pb-1">
                Beast Ale & Wrap
              </span>
            </div>
          </div>

          {/* Row 2 - Item 7: Loaded Nachos */}
          <div className="aspect-square overflow-hidden group relative cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=600&q=80" 
              alt="Loaded Nachos" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-xs uppercase font-display font-black tracking-widest text-white border-b-2 border-brand-red pb-1">
                Loaded Nachos
              </span>
            </div>
          </div>

          {/* Row 2 - Item 8: Garlic Fingers */}
          <div className="aspect-square overflow-hidden group relative cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80" 
              alt="Garlic Fingers" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-xs uppercase font-display font-black tracking-widest text-white border-b-2 border-brand-red pb-1">
                Garlic Fingers
              </span>
            </div>
          </div>

          {/* Row 2 - Item 9: Eggs Benedict Skillet */}
          <div className="aspect-square overflow-hidden group relative cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80" 
              alt="East Coast Brunch" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-xs uppercase font-display font-black tracking-widest text-white border-b-2 border-brand-red pb-1">
                East Coast Brunch
              </span>
            </div>
          </div>

          {/* Row 2 - Item 10: Mediterranean Bowl */}
          <div className="aspect-square overflow-hidden group relative cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80" 
              alt="Donair Bowl" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-xs uppercase font-display font-black tracking-widest text-white border-b-2 border-brand-red pb-1">
                Donair Bowl
              </span>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
