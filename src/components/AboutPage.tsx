import React from "react";
import { Anchor, ChefHat, Sparkles, Utensils } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="w-full bg-stone-950 text-stone-100 font-sans animate-fade-in">
      
      {/* HEADER BANNER */}
      <section className="relative h-[30vh] min-h-[250px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center">
          <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-[1px]"></div>
          <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-stone-950 to-transparent"></div>
        </div>

        <div className="relative z-10 text-center space-y-3 px-4">
          <span className="text-xs font-display tracking-widest text-brand-gold font-bold uppercase block">
            Our Story & Sourcing
          </span>
          <h1 className="font-display font-black text-4xl sm:text-6xl tracking-tighter text-white uppercase">
            About B&G
          </h1>
          <p className="font-serif-ital text-stone-300 text-sm sm:text-base">
            Where Halifax Street Food Meets East Coast Hospitality.
          </p>
        </div>
      </section>

      {/* STORY DETAILS SECTION */}
      <section className="max-w-4xl mx-auto px-4 py-20 space-y-12 text-center">
        <div className="space-y-4">
          <Sparkles className="mx-auto text-brand-red" size={28} />
          <h2 className="font-display font-black text-2xl sm:text-3xl text-white uppercase">
            Our Humble Beginnings
          </h2>
        </div>

        <div className="text-xs text-stone-400 font-display space-y-6 leading-relaxed text-left max-w-3xl mx-auto">
          <p>
            The story of <strong className="text-white">Blowers & Grafton</strong> is a narrative of community, passion, and the pursuit of honest, comforting flavors. It began on the waterfront streets of Halifax, Nova Scotia, where co-founder Josh Robinson owned a simple street donair cart and pizza shop. This small but vibrant venue served the iconic late-night street food that the Maritimes are famous for.
          </p>
          <p>
            In 2013, Josh transitioned to Alberta, seeking new career paths in the oil and gas sector. There, he met co-founder and CEO Samim Aminzadah. Together, they realized they shared a common devotion to remarkable culinary experiences and sincere guest care. Josh spent years describing the rich culture of the East Coast, the beautiful coastline, and the beloved, distinct foods he missed daily.
          </p>
          <p>
            With Samim's deep background in running restaurants and Josh's authentic Maritime recipes, they embarked on a journey to bring those missing flavors and that legendary "kitchen party" hospitality to Western Canada.
          </p>
          <p>
            Today, Blowers & Grafton has grown into a cherished Alberta institution, with 10 locations spanning Calgary, Edmonton, Sherwood Park, Lethbridge, Red Deer, Medicine Hat, and Lloydminster. Yet, we still source our secret donair spices, Chris Brothers pepperoni, and pristine seafood directly from Atlantic shores to ensure every plate is a true taste of home.
          </p>
        </div>
      </section>

    </div>
  );
}
