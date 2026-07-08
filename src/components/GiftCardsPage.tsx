import React, { useState } from "react";
import { Gift, CreditCard, Send, Check, ShieldCheck } from "lucide-react";

export default function GiftCardsPage() {
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);
  const [balanceChecked, setBalanceChecked] = useState(false);
  const [balance, setBalance] = useState<string | null>(null);

  // Form states
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("50");
  const [cardNumber, setCardNumber] = useState("");

  const handlePurchase = (e: React.FormEvent) => {
    e.preventDefault();
    setPurchaseSuccess(true);
  };

  const handleCheckBalance = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate balance lookup
    setBalance((Math.random() * 150 + 5).toFixed(2));
    setBalanceChecked(true);
  };

  return (
    <div className="w-full bg-stone-950 text-stone-100 font-sans animate-fade-in">
      
      {/* HEADER BANNER */}
      <section className="relative h-[30vh] min-h-[250px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center">
          <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-[1px]"></div>
          <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-stone-950 to-transparent"></div>
        </div>

        <div className="relative z-10 text-center space-y-3 px-4">
          <span className="text-xs font-display tracking-widest text-brand-gold font-bold uppercase block">
            Give the Gift of Halifax Flavours
          </span>
          <h1 className="font-display font-black text-4xl sm:text-6xl tracking-tighter text-white uppercase">
            B&G Gift Cards
          </h1>
          <p className="font-serif-ital text-stone-300 text-sm sm:text-base">
            Share the legendary donairs, garlic fingers, and kitchen party vibes.
          </p>
        </div>
      </section>

      {/* SPLIT FORMS GRID */}
      <section className="max-w-7xl mx-auto px-4 lg:px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Purchase Card Form */}
        <div className="bg-stone-900 border border-stone-800 p-8 md:p-10 space-y-6">
          <div className="flex items-center gap-3 border-b border-stone-800 pb-4">
            <Gift className="text-brand-red" size={24} />
            <h2 className="font-display font-black text-xl text-white uppercase tracking-tight">
              Buy an E-Gift Card
            </h2>
          </div>

          {!purchaseSuccess ? (
            <form onSubmit={handlePurchase} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">
                  Recipient Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="recipient@example.com"
                  className="w-full bg-stone-950 border border-stone-800 text-stone-200 px-4 py-3 text-xs focus:outline-none focus:border-brand-gold"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">
                  Gift Amount ($)
                </label>
                <select
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 text-stone-200 px-4 py-3 text-xs font-mono focus:outline-none focus:border-brand-gold"
                  required
                >
                  <option value="25">$25.00</option>
                  <option value="50">$50.00</option>
                  <option value="100">$100.00</option>
                  <option value="150">$150.00</option>
                  <option value="200">$200.00</option>
                </select>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-display font-bold text-xs tracking-widest uppercase py-4 transition-colors cursor-pointer"
                >
                  Send Gift Card
                </button>
              </div>
            </form>
          ) : (
            <div className="p-6 bg-brand-red/10 border border-brand-red text-center space-y-4 animate-fade-in">
              <Check className="mx-auto text-brand-red" size={32} />
              <h4 className="font-display font-black text-base text-white uppercase">
                Gift Card Purchased!
              </h4>
              <p className="text-xs text-stone-300 font-display">
                An E-Gift Card valued at <strong className="text-white">${amount}.00</strong> has been successfully dispatched to <strong className="text-white">{email}</strong>.
              </p>
              <button
                onClick={() => setPurchaseSuccess(false)}
                className="text-[10px] text-brand-gold hover:text-white uppercase font-bold tracking-widest transition-colors font-display"
              >
                Send Another Gift
              </button>
            </div>
          )}
        </div>

        {/* Check Card Balance Form */}
        <div className="bg-stone-900 border border-stone-800 p-8 md:p-10 space-y-6">
          <div className="flex items-center gap-3 border-b border-stone-800 pb-4">
            <CreditCard className="text-brand-gold" size={24} />
            <h2 className="font-display font-black text-xl text-white uppercase tracking-tight">
              Check Card Balance
            </h2>
          </div>

          {!balanceChecked ? (
            <form onSubmit={handleCheckBalance} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">
                  16-Digit Gift Card Number
                </label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="0000 0000 0000 0000"
                  className="w-full bg-stone-950 border border-stone-800 text-stone-200 px-4 py-3 text-xs font-mono focus:outline-none focus:border-brand-gold"
                  required
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full border border-stone-700 bg-stone-950 text-stone-200 hover:bg-white hover:text-stone-950 font-display font-bold text-xs tracking-widest uppercase py-4 transition-all duration-250 cursor-pointer"
                >
                  Verify Balance
                </button>
              </div>
            </form>
          ) : (
            <div className="p-6 bg-stone-950 border border-stone-800 text-center space-y-4 animate-fade-in">
              <ShieldCheck className="mx-auto text-brand-gold" size={32} />
              <h4 className="font-display font-black text-base text-white uppercase">
                Card Status Active
              </h4>
              <p className="text-xs text-stone-400 font-display">
                Your Blowers & Grafton Gift Card has a remaining balance of:
              </p>
              <div className="text-3xl font-mono font-black text-brand-gold">
                ${balance}
              </div>
              <button
                onClick={() => setBalanceChecked(false)}
                className="text-[10px] text-brand-gold hover:text-white uppercase font-bold tracking-widest transition-colors font-display"
              >
                Check Another Card
              </button>
            </div>
          )}
        </div>

      </section>

    </div>
  );
}
