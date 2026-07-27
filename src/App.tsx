import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./components/HomePage";
import LocationPage from "./components/LocationPage";
import MenuPage from "./components/MenuPage";
import EventsPage from "./components/EventsPage";
import GiftCardsPage from "./components/GiftCardsPage";
import AboutPage from "./components/AboutPage";
import BookTablePage from "./components/BookTablePage";
import LocationsPage from "./components/LocationsPage";
import { locations } from "./data";
import { Check, Mail, Phone, MapPin, X, HelpCircle, Briefcase, Users, Heart } from "lucide-react";

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>("home");

  // Overlay Modals
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingModalLoc, setBookingModalLoc] = useState<string>("");
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [orderModalLoc, setOrderModalLoc] = useState<string>("");
  const [newsletterOpen, setNewsletterOpen] = useState(false);

  // Success Feedbacks
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [careerSubmitted, setCareerSubmitted] = useState(false);
  const [groupSubmitted, setGroupSubmitted] = useState(false);

  // Custom Form fields
  const [feedbackMsg, setFeedbackMsg] = useState("");
  const [careerMsg, setCareerMsg] = useState("");

  // Scroll to top and update SEO title/meta description on navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Route-specific SEO details
    let title = "Blowers & Grafton | Halifax Street Food & Bar";
    let description = "Enjoy authentic East Coast dining, fresh seafood, handcrafted burgers, donairs, daily specials, and genuine hospitality at Blowers & Grafton.";

    if (currentRoute === "home" || currentRoute === "") {
      title = "Family Restaurant | Canadian Cuisine | Blowers & Grafton";
      description = "Looking for restaurants near me? Enjoy authentic East Coast-inspired Canadian cuisine, handcrafted burgers, donairs, daily specials, and genuine hospitality at Blowers & Grafton.";
    } else if (currentRoute === "menu") {
      title = "Our Menu | Authentic East Coast Street Food | Blowers & Grafton";
      description = "Explore our menu of legendary Halifax donairs, garlic fingers, fresh lobster rolls, crispy pepperoni chips, and handcrafted beverages.";
    } else if (currentRoute === "locations" || currentRoute.startsWith("location/")) {
      if (currentRoute === "location/mission") {
        title = "Restaurants in Mission Calgary | Blowers & Grafton Mission";
        description = "Looking for restaurants in Mission Calgary? Visit Blowers & Grafton Mission for authentic East Coast comfort food, Fish and Chips, handcrafted burgers, daily Hali Hour, and genuine hospitality.";
      } else if (currentRoute === "location/creekside") {
        title = "Restaurants in Creekside Calgary | Blowers & Grafton Creekside";
        description = "Looking for restaurants in Creekside Calgary? Visit Blowers & Grafton Creekside for authentic East Coast comfort food, Fish and Chips, handcrafted burgers, daily Hali Hour, and live entertainment.";
      } else if (currentRoute === "location/shawnessy") {
        title = "Restaurants in Shawnessy Calgary | Blowers & Grafton Shawnessy";
        description = "Looking for restaurants in Shawnessy Calgary? Visit Blowers & Grafton Shawnessy for authentic East Coast comfort food, Fish & Chips, handcrafted burgers, live music, daily Hali Hour, and genuine hospitality.";
      } else if (currentRoute === "location/whyte-ave") {
        title = "Restaurants in Whyte Ave | Blowers & Grafton Whyte Ave";
        description = "Looking for restaurants in Whyte Ave? Visit Blowers & Grafton Whyte Ave for authentic East Coast comfort food, Fish & Chips, handcrafted burgers, daily Hali Hour, live entertainment, and genuine hospitality.";
      } else if (currentRoute === "location/windermere") {
        title = "Restaurants in Windermere | Blowers & Grafton Windermere";
        description = "Looking for restaurants in Windermere? Visit Blowers & Grafton Windermere for authentic East Coast comfort food, Fish & Chips, handcrafted burgers, daily Hali Hour, live entertainment, and genuine hospitality.";
      } else if (currentRoute === "location/red-deer") {
        title = "Restaurants in Red Deer | Blowers & Grafton Red Deer";
        description = "Looking for restaurants in Red Deer? Visit Blowers & Grafton Red Deer for authentic East Coast comfort food, Fish & Chips, handcrafted burgers, daily Hali Hour, DJ Nights, and genuine hospitality.";
      } else if (currentRoute === "location/sherwood-park") {
        title = "Restaurants in Sherwood Park | Blowers & Grafton Sherwood Park";
        description = "Looking for restaurants in Sherwood Park? Visit Blowers & Grafton Sherwood Park for authentic East Coast comfort food, Fish & Chips, handcrafted burgers, daily Hali Hour, live music, and genuine hospitality.";
      } else if (currentRoute === "location/lethbridge") {
        title = "Restaurants in Lethbridge | Blowers & Grafton Lethbridge";
        description = "Looking for restaurants in Lethbridge? Visit Blowers & Grafton Lethbridge for authentic East Coast comfort food, Fish & Chips, handcrafted burgers, daily Hali Hour, and genuine hospitality.";
      } else if (currentRoute === "location/medicine-hat") {
        title = "Restaurants in Medicine Hat | Blowers & Grafton Medicine Hat";
        description = "Looking for restaurants in Medicine Hat? Visit Blowers & Grafton Medicine Hat for authentic East Coast comfort food, Fish & Chips, handcrafted burgers, daily Hali Hour, live entertainment, and genuine hospitality.";
      } else if (currentRoute === "location/lloydminster") {
        title = "Restaurants in Lloydminster | Blowers & Grafton Lloydminster";
        description = "Looking for restaurants in Lloydminster? Visit Blowers & Grafton Lloydminster for authentic East Coast comfort food, Fish & Chips, handcrafted burgers, daily Hali Hour, Music Bingo, and genuine hospitality.";
      } else {
        title = "Find a Location Near You | Blowers & Grafton";
        description = "Find a Blowers & Grafton restaurant near you in Calgary, Edmonton, Sherwood Park, Lloydminster, Lethbridge, or Medicine Hat.";
      }
    } else if (currentRoute === "about") {
      title = "Our Story & Hospitality | Blowers & Grafton";
      description = "Discover the heart of Blowers & Grafton. Rooted in East Coast hospitality, we bring the vibrant streets of Halifax to Alberta.";
    } else if (currentRoute === "events") {
      title = "Upcoming Events & Specials | Blowers & Grafton";
      description = "Stay updated on upcoming live events, kitchen parties, trivia nights, and special food/drink promos at your nearest Blowers & Grafton.";
    } else if (currentRoute === "gift-cards") {
      title = "Give the Gift of East Coast Hospitality | Blowers & Grafton";
      description = "Purchase physical or digital Blowers & Grafton gift cards—the perfect gift for authentic donairs, seafood, and drinks.";
    }

    document.title = title;

    // Update or create meta description tag
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);
  }, [currentRoute]);

  const handleNavigate = (route: string) => {
    setCurrentRoute(route);
  };

  const openBookingModal = (locationId?: string) => {
    setBookingModalLoc(locationId || locations[0].id);
    setBookingModalOpen(true);
  };

  const openOrderModal = (locationId?: string) => {
    setOrderModalLoc(locationId || locations[0].id);
    setOrderModalOpen(true);
  };

  // Render Page Content based on Route
  const renderContent = () => {
    if (currentRoute === "home") {
      return (
        <HomePage
          navigate={handleNavigate}
          openBookingModal={() => openBookingModal()}
          openOrderModal={() => openOrderModal()}
        />
      );
    }
    if (currentRoute === "menu") {
      return <MenuPage />;
    }
    if (currentRoute === "events") {
      return <EventsPage />;
    }
    if (currentRoute === "gift-cards") {
      return <GiftCardsPage />;
    }
    if (currentRoute === "about") {
      return <AboutPage />;
    }
    if (currentRoute === "book-table") {
      return <BookTablePage />;
    }
    if (currentRoute === "locations") {
      return <LocationsPage navigate={handleNavigate} />;
    }
    if (currentRoute.startsWith("location/")) {
      const locId = currentRoute.split("/")[1];
      return (
        <LocationPage
          locationId={locId}
          navigate={handleNavigate}
          openBookingModal={(id) => openBookingModal(id)}
          openOrderModal={(id) => openOrderModal(id)}
        />
      );
    }

    // Secondary sub-pages requested in lower footer
    if (currentRoute === "careers") {
      return (
        <div className="w-full bg-stone-950 text-stone-100 font-sans py-20 animate-fade-in max-w-4xl mx-auto px-4">
          <div className="bg-stone-900 border border-stone-800 p-8 md:p-12 space-y-8 text-center">
            <div className="space-y-2">
              <Briefcase className="mx-auto text-brand-red" size={32} />
              <h2 className="font-display font-black text-2xl sm:text-3xl text-white uppercase">
                Join the B&G Kitchen Crew!
              </h2>
              <p className="text-xs text-stone-400 font-display">
                Bring your passion for East Coast hospitality and authentic street foods. We're hiring across all locations!
              </p>
            </div>

            {!careerSubmitted ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setCareerSubmitted(true);
                }}
                className="space-y-4 text-left grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <div className="space-y-1.5 col-span-1">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">Full Name</label>
                  <input type="text" className="w-full bg-stone-950 border border-stone-800 px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-gold" required />
                </div>
                <div className="space-y-1.5 col-span-1">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">Email Address</label>
                  <input type="email" className="w-full bg-stone-950 border border-stone-800 px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-gold" required />
                </div>
                <div className="space-y-1.5 col-span-1">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">Desired Location</label>
                  <select className="w-full bg-stone-950 border border-stone-800 px-4 py-3 text-xs text-stone-300 focus:outline-none focus:border-brand-gold" required>
                    {locations.map((loc) => (
                      <option key={loc.id} value={loc.id}>{loc.name} ({loc.city})</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5 col-span-1">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">Role Interested In</label>
                  <select className="w-full bg-stone-950 border border-stone-800 px-4 py-3 text-xs text-stone-300 focus:outline-none focus:border-brand-gold" required>
                    <option>General Manager</option>
                    <option>Line Cook / Kitchen Crew</option>
                    <option>Server / Bartender</option>
                    <option>Host / Hostess</option>
                    <option>Dishwasher / Steward</option>
                  </select>
                </div>
                <div className="space-y-1.5 col-span-2">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">Tell Us About Yourself</label>
                  <textarea rows={4} value={careerMsg} onChange={(e) => setCareerMsg(e.target.value)} className="w-full bg-stone-950 border border-stone-800 px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-gold" placeholder="What makes you the perfect fit?" required></textarea>
                </div>
                <div className="col-span-2 pt-2">
                  <button type="submit" className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-display font-bold text-xs tracking-widest uppercase py-4 transition-colors cursor-pointer">
                    Apply Now
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-6 bg-brand-red/10 border border-brand-red space-y-4 animate-fade-in">
                <Check className="mx-auto text-brand-red" size={32} />
                <h4 className="font-display font-black text-base text-white uppercase">Application Submitted!</h4>
                <p className="text-xs text-stone-300 font-display">
                  We've received your inquiry! Our local hiring manager will review your information and get in touch shortly.
                </p>
                <button onClick={() => setCareerSubmitted(false)} className="text-[10px] text-brand-gold hover:text-white uppercase font-bold tracking-widest font-display transition-colors">
                  Submit Another Inquiry
                </button>
              </div>
            )}
          </div>
        </div>
      );
    }

    if (currentRoute === "feedback") {
      return (
        <div className="w-full bg-stone-950 text-stone-100 font-sans py-20 animate-fade-in max-w-4xl mx-auto px-4">
          <div className="bg-stone-900 border border-stone-800 p-8 md:p-12 space-y-8 text-center">
            <div className="space-y-2">
              <Heart className="mx-auto text-brand-red" size={32} />
              <h2 className="font-display font-black text-2xl sm:text-3xl text-white uppercase">
                We'd Love Your Feedback
              </h2>
              <p className="text-xs text-stone-400 font-display">
                How was your recent kitchen party? Your feedback helps us perfect the B&G experience.
              </p>
            </div>

            {!feedbackSubmitted ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setFeedbackSubmitted(true);
                }}
                className="space-y-4 text-left grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <div className="space-y-1.5 col-span-1">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">Full Name</label>
                  <input type="text" className="w-full bg-stone-950 border border-stone-800 px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-gold" required />
                </div>
                <div className="space-y-1.5 col-span-1">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">Email Address</label>
                  <input type="email" className="w-full bg-stone-950 border border-stone-800 px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-gold" required />
                </div>
                <div className="space-y-1.5 col-span-1">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">Visited Location</label>
                  <select className="w-full bg-stone-950 border border-stone-800 px-4 py-3 text-xs text-stone-300 focus:outline-none focus:border-brand-gold" required>
                    {locations.map((loc) => (
                      <option key={loc.id} value={loc.id}>{loc.name} ({loc.city})</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5 col-span-1">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">Experience Rating</label>
                  <select className="w-full bg-stone-950 border border-stone-800 px-4 py-3 text-xs text-stone-300 focus:outline-none focus:border-brand-gold" required>
                    <option>★★★★★ Excellent (5/5)</option>
                    <option>★★★★☆ Great (4/5)</option>
                    <option>★★★☆☆ Average (3/5)</option>
                    <option>★★☆☆☆ Needs Work (2/5)</option>
                    <option>★☆☆☆☆ Poor (1/5)</option>
                  </select>
                </div>
                <div className="space-y-1.5 col-span-2">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">Your Comments / Suggestions</label>
                  <textarea rows={4} value={feedbackMsg} onChange={(e) => setFeedbackMsg(e.target.value)} className="w-full bg-stone-950 border border-stone-800 px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-gold" placeholder="Tell us about your experience..." required></textarea>
                </div>
                <div className="col-span-2 pt-2">
                  <button type="submit" className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-display font-bold text-xs tracking-widest uppercase py-4 transition-colors cursor-pointer">
                    Submit Feedback
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-6 bg-brand-red/10 border border-brand-red space-y-4 animate-fade-in">
                <Check className="mx-auto text-brand-red" size={32} />
                <h4 className="font-display font-black text-base text-white uppercase">Thank You!</h4>
                <p className="text-xs text-stone-300 font-display">
                  Your feedback has been successfully shared with our management team. We appreciate you taking the time to share your thoughts.
                </p>
                <button onClick={() => setFeedbackSubmitted(false)} className="text-[10px] text-brand-gold hover:text-white uppercase font-bold tracking-widest font-display transition-colors">
                  Submit More Feedback
                </button>
              </div>
            )}
          </div>
        </div>
      );
    }

    if (currentRoute === "group-bookings") {
      return (
        <div className="w-full bg-stone-950 text-stone-100 font-sans py-20 animate-fade-in max-w-4xl mx-auto px-4">
          <div className="bg-stone-900 border border-stone-800 p-8 md:p-12 space-y-8 text-center">
            <div className="space-y-2">
              <Users className="mx-auto text-brand-red" size={32} />
              <h2 className="font-display font-black text-2xl sm:text-3xl text-white uppercase">
                Group Bookings & Parties
              </h2>
              <p className="text-xs text-stone-400 font-display">
                Planning a large gathering, birthday kitchen party, or corporate event? Let us host your group in style!
              </p>
            </div>

            {!groupSubmitted ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setGroupSubmitted(true);
                }}
                className="space-y-4 text-left grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <div className="space-y-1.5 col-span-1">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">Contact Name</label>
                  <input type="text" className="w-full bg-stone-950 border border-stone-800 px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-gold" required />
                </div>
                <div className="space-y-1.5 col-span-1">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">Email Address</label>
                  <input type="email" className="w-full bg-stone-950 border border-stone-800 px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-gold" required />
                </div>
                <div className="space-y-1.5 col-span-1">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">Preferred Venue</label>
                  <select className="w-full bg-stone-950 border border-stone-800 px-4 py-3 text-xs text-stone-300 focus:outline-none focus:border-brand-gold" required>
                    {locations.map((loc) => (
                      <option key={loc.id} value={loc.id}>{loc.name} ({loc.city})</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5 col-span-1">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">Estimated Party Size</label>
                  <select className="w-full bg-stone-950 border border-stone-800 px-4 py-3 text-xs text-stone-300 focus:outline-none focus:border-brand-gold" required>
                    <option>10 - 20 Guests</option>
                    <option>20 - 40 Guests</option>
                    <option>40 - 65 Guests</option>
                    <option>65+ Guests / Full Venue Buyout</option>
                  </select>
                </div>
                <div className="space-y-1.5 col-span-2">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">Tell Us About Your Event</label>
                  <textarea rows={4} className="w-full bg-stone-950 border border-stone-800 px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-gold" placeholder="Date, special requests, menu preference..." required></textarea>
                </div>
                <div className="col-span-2 pt-2">
                  <button type="submit" className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-display font-bold text-xs tracking-widest uppercase py-4 transition-colors cursor-pointer">
                    Submit Request
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-6 bg-brand-red/10 border border-brand-red space-y-4 animate-fade-in">
                <Check className="mx-auto text-brand-red" size={32} />
                <h4 className="font-display font-black text-base text-white uppercase">Inquiry Received!</h4>
                <p className="text-xs text-stone-300 font-display">
                  We're excited to help host your party! Our event coordinator will review your booking details and get in touch within 24 hours.
                </p>
                <button onClick={() => setGroupSubmitted(false)} className="text-[10px] text-brand-gold hover:text-white uppercase font-bold tracking-widest font-display transition-colors">
                  Submit Another Inquiry
                </button>
              </div>
            )}
          </div>
        </div>
      );
    }

    if (currentRoute === "newsletter") {
      return (
        <div className="w-full bg-stone-950 text-stone-100 font-sans py-20 animate-fade-in max-w-4xl mx-auto px-4">
          <div className="bg-stone-900 border border-stone-800 p-8 md:p-12 space-y-8 text-center">
            <div className="space-y-2">
              <Mail className="mx-auto text-brand-gold" size={32} />
              <h2 className="font-display font-black text-2xl sm:text-3xl text-white uppercase">
                Join the B&G Fam!
              </h2>
              <p className="text-xs text-stone-400 font-display">
                Subscribe to stay in the loop on exclusive community announcements, secret recipes, and local specials!
              </p>
            </div>

            {!newsletterSubmitted ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setNewsletterSubmitted(true);
                }}
                className="space-y-4 max-w-md mx-auto text-left"
              >
                <div className="space-y-1.5">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">Your Email Address</label>
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-gold"
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div className="pt-2">
                  <button type="submit" className="w-full bg-brand-gold hover:bg-brand-gold-dark text-stone-950 font-display font-bold text-xs tracking-widest uppercase py-4 transition-colors cursor-pointer">
                    Subscribe
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-6 bg-brand-gold/10 border border-brand-gold space-y-4 animate-fade-in">
                <Check className="mx-auto text-brand-gold" size={32} />
                <h4 className="font-display font-black text-base text-white uppercase">Welcome to the Fam!</h4>
                <p className="text-xs text-stone-300 font-display">
                  You have successfully subscribed to our newsletter list with <strong className="text-white">{newsletterEmail}</strong>. Keep an eye out for our welcome message!
                </p>
                <button
                  onClick={() => {
                    setNewsletterEmail("");
                    setNewsletterSubmitted(false);
                  }}
                  className="text-[10px] text-brand-gold hover:text-white uppercase font-bold tracking-widest font-display transition-colors"
                >
                  Register Another Email
                </button>
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <HomePage
        navigate={handleNavigate}
        openBookingModal={() => openBookingModal()}
        openOrderModal={() => openOrderModal()}
      />
    );
  };

  // Locate the pre-selected reservation modal details
  const bookingLocDetails = locations.find((l) => l.id === bookingModalLoc) || locations[0];
  const orderLocDetails = locations.find((l) => l.id === orderModalLoc) || locations[0];

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col justify-between">
      
      {/* Sticky Main Nav bar */}
      <Navbar
        currentRoute={currentRoute}
        navigate={handleNavigate}
        openBookingModal={(id) => openBookingModal(id)}
        openOrderModal={(id) => openOrderModal(id)}
      />

      {/* Primary Main Content View */}
      <main className="flex-grow">
        {renderContent()}
      </main>

      {/* Shared Footer layout */}
      <Footer
        navigate={handleNavigate}
        openBookingModal={() => openBookingModal()}
      />

      {/* MODAL 1: RESERVATION POPUP OVERLAY */}
      {bookingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md bg-stone-900 border border-stone-800 p-6 space-y-6">
            
            {/* Close Button */}
            <button
              onClick={() => setBookingModalOpen(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-white"
            >
              <X size={18} />
            </button>

            <div className="text-center space-y-1">
              <h3 className="font-display font-black text-lg text-white uppercase tracking-tight">
                Table Reservation
              </h3>
              <p className="text-[11px] text-stone-400 font-display">
                Securing a table at B&G {bookingLocDetails.name} ({bookingLocDetails.city})
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setBookingModalOpen(false);
                alert(`Reservation confirmed successfully for B&G ${bookingLocDetails.name}! We look forward to seeing you.`);
              }}
              className="space-y-4 text-left"
            >
              <div className="space-y-1">
                <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">
                  Select Location
                </label>
                <select
                  value={bookingModalLoc}
                  onChange={(e) => setBookingModalLoc(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 text-stone-200 px-3 py-2 text-xs focus:outline-none focus:border-brand-gold"
                  required
                >
                  {locations.map((l) => (
                    <option key={l.id} value={l.id}>
                      B&G {l.name} ({l.city})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">
                    Date
                  </label>
                  <input
                    type="date"
                    defaultValue="2026-07-08"
                    className="w-full bg-stone-950 border border-stone-800 text-stone-200 px-3 py-2 text-xs font-mono focus:outline-none focus:border-brand-gold"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">
                    Time
                  </label>
                  <select
                    defaultValue="19:00"
                    className="w-full bg-stone-950 border border-stone-800 text-stone-200 px-3 py-2 text-xs font-mono focus:outline-none focus:border-brand-gold"
                    required
                  >
                    <option value="11:30">11:30 AM</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="17:00">5:00 PM</option>
                    <option value="18:00">6:00 PM</option>
                    <option value="19:00">7:00 PM</option>
                    <option value="20:00">8:00 PM</option>
                    <option value="21:00">9:00 PM</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">
                  Party Size
                </label>
                <select
                  defaultValue="2"
                  className="w-full bg-stone-950 border border-stone-800 text-stone-200 px-3 py-2 text-xs focus:outline-none focus:border-brand-gold"
                  required
                >
                  <option value="1">1 Person</option>
                  <option value="2">2 People</option>
                  <option value="3">3 People</option>
                  <option value="4">4 People</option>
                  <option value="6">6 People</option>
                  <option value="8">8+ People</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold">
                  Contact Phone
                </label>
                <input
                  type="tel"
                  placeholder="Your contact number"
                  className="w-full bg-stone-950 border border-stone-800 text-stone-200 px-3 py-2 text-xs focus:outline-none focus:border-brand-gold"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-display font-bold text-xs tracking-widest uppercase py-3.5 transition-colors cursor-pointer"
              >
                Confirm Booking
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: ORDER PORTAL OVERLAY */}
      {orderModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md bg-stone-900 border border-stone-800 p-6 space-y-6">
            
            {/* Close Button */}
            <button
              onClick={() => setOrderModalOpen(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-white"
            >
              <X size={18} />
            </button>

            <div className="text-center space-y-1">
              <h3 className="font-display font-black text-lg text-white uppercase tracking-tight">
                Order Takeout & Delivery
              </h3>
              <p className="text-[11px] text-stone-400 font-display">
                Enjoy Halifax Street Food at B&G {orderLocDetails.name} ({orderLocDetails.city})
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-display font-bold uppercase tracking-widest text-brand-gold block text-left">
                  Confirm Store Location
                </label>
                <select
                  value={orderModalLoc}
                  onChange={(e) => setOrderModalLoc(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 text-stone-200 px-3 py-2.5 text-xs focus:outline-none focus:border-brand-gold"
                  required
                >
                  {locations.map((l) => (
                    <option key={l.id} value={l.id}>
                      B&G {l.name} ({l.city})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <a
                  href="https://skip-the-dishes.co"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#FF5100] text-white hover:opacity-90 font-display font-bold text-[10px] tracking-widest uppercase py-4 text-center block transition-opacity"
                >
                  SkipTheDishes
                </a>
                <a
                  href="https://ubereats.com"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#06C167] text-white hover:opacity-90 font-display font-bold text-[10px] tracking-widest uppercase py-4 text-center block transition-opacity"
                >
                  Uber Eats
                </a>
              </div>

              <div className="border-t border-stone-800 pt-4 text-center">
                <p className="text-[10px] text-stone-500 font-display">
                  Or call directly for personal pick-up: <strong className="text-white font-mono"><a href={`tel:${orderLocDetails.phone}`} className="hover:text-brand-gold transition-colors">{orderLocDetails.phone}</a></strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
