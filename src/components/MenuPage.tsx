import React, { useState } from "react";
import { menuItems } from "../data";
import { Sparkles, Utensils, Beer, Flame, Clock } from "lucide-react";

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | "mains" | "sides" | "drinks">("all");

  const filteredItems = selectedCategory === "all"
    ? menuItems
    : menuItems.filter((item) => item.category === selectedCategory);

  return (
    <div className="w-full bg-stone-950 text-stone-100 font-sans animate-fade-in">
      
      {/* SECTION 1: HEADER BANNER */}
      <section className="relative h-[30vh] min-h-[250px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center">
          <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-[1px]"></div>
          <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-stone-950 to-transparent"></div>
        </div>

        <div className="relative z-10 text-center space-y-3 px-4">
          <span className="text-xs font-display tracking-widest text-brand-gold font-bold uppercase block">
            Crafted with East Coast Love
          </span>
          <h1 className="font-display font-black text-4xl sm:text-6xl tracking-tighter text-white uppercase">
            Our Menu
          </h1>
          <p className="font-serif-ital text-stone-300 text-sm sm:text-base">
            Honest flavours, authentic recipes, and direct-from-Halifax staples.
          </p>
        </div>
      </section>

      {/* SECTION 2: CATEGORY SELECTORS & FILTER */}
      <section className="max-w-7xl mx-auto px-4 lg:px-6 py-12">
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-stone-900 pb-8">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-5 py-2.5 font-display text-[10px] font-bold tracking-widest uppercase transition-all duration-200 ${
              selectedCategory === "all"
                ? "bg-brand-red text-white"
                : "bg-stone-900 text-stone-400 hover:text-white"
            }`}
          >
            All Items
          </button>
          <button
            onClick={() => setSelectedCategory("mains")}
            className={`px-5 py-2.5 font-display text-[10px] font-bold tracking-widest uppercase transition-all duration-200 ${
              selectedCategory === "mains"
                ? "bg-brand-red text-white"
                : "bg-stone-900 text-stone-400 hover:text-white"
            }`}
          >
            Halifax Street Food
          </button>
          <button
            onClick={() => setSelectedCategory("sides")}
            className={`px-5 py-2.5 font-display text-[10px] font-bold tracking-widest uppercase transition-all duration-200 ${
              selectedCategory === "sides"
                ? "bg-brand-red text-white"
                : "bg-stone-900 text-stone-400 hover:text-white"
            }`}
          >
            Snacks & Appetizers
          </button>
          <button
            onClick={() => setSelectedCategory("drinks")}
            className={`px-5 py-2.5 font-display text-[10px] font-bold tracking-widest uppercase transition-all duration-200 ${
              selectedCategory === "drinks"
                ? "bg-brand-red text-white"
                : "bg-stone-900 text-stone-400 hover:text-white"
            }`}
          >
            Drinks & Pints
          </button>
        </div>

        {/* SECTION 3: THE MENU GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12">
          {filteredItems.map((item, idx) => (
            <div
              key={idx}
              className="bg-stone-900/40 border border-stone-900 hover:border-stone-800 p-6 flex flex-col sm:flex-row gap-6 items-start transition-all duration-300"
            >
              {/* Product Image */}
              {item.image && (
                <div className="w-full sm:w-32 aspect-square shrink-0 overflow-hidden border border-stone-800 bg-stone-950">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}

              {/* Product Details */}
              <div className="space-y-3 flex-1 w-full">
                <div className="flex items-start justify-between gap-4 border-b border-stone-800/60 pb-2">
                  <div className="space-y-1">
                    <h3 className="font-display font-black text-base text-white uppercase tracking-tight">
                      {item.name}
                    </h3>
                    {item.badge && (
                      <span className="inline-block bg-brand-red/10 border border-brand-red text-brand-red text-[8px] font-display font-bold uppercase tracking-widest px-2 py-0.5">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-base font-bold text-brand-gold">
                    ${item.price}
                  </span>
                </div>
                <p className="text-xs text-stone-400 font-display leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: DIETARY & AUTHENTIC STORY ACCENTS */}
      <section className="w-full bg-stone-900 py-16 border-t border-stone-800">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <Utensils className="mx-auto text-brand-red" size={28} />
          <h2 className="font-display font-black text-2xl text-white uppercase">
            Real Ingredients. Honest Cooks.
          </h2>
          <p className="text-xs text-stone-400 font-display leading-relaxed max-w-2xl mx-auto">
            Our legendary sweet donair sauce, classic Halifax-style thin crusts, fresh cold-water seafood, and Chris Brothers smoked pepperoni are sourced with painstaking devotion directly from Atlantic growers and producers. If you suffer from allergies or have specific dietary restrictions, please notify your server on arrival and our kitchen crew will prepare your dish with the utmost security.
          </p>
        </div>
      </section>

    </div>
  );
}
