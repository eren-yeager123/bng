import { BAndGLocation, MenuItem, DailySpecial } from "./types";

export const locations: BAndGLocation[] = [
  {
    id: "mission",
    name: "Mission",
    city: "Calgary",
    address: "2120 4 St SW, Calgary, AB T2S 1W8",
    phone: "1-587-391-4848",
    hours: [
      { days: "Sunday - Thursday", time: "11:00 AM - 11:00 PM" },
      { days: "Friday - Saturday", time: "11:00 AM - 1:00 AM" }
    ],
    description: "Located in Calgary's vibrant Mission district, B&G Mission brings authentic Halifax street food and East Coast hospitality to the heart of the city. Our cozy and lively space is perfect for enjoying East Coast eats, live music, and a welcoming atmosphere. Easily accessible via 4 Street SW, our restaurant offers convenient street and patio dining.",
    mapUrl: "https://maps.google.com/?q=2120+4+St+SW,+Calgary",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2508.8359050967073!2d-114.07474442348505!3d51.03212874503795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x537170068ccb2cf3%3A0x6a2c262f30b912f2!2s2120%204%20St%20SW%2C%20Calgary%2C%20AB!5e0!3m2!1sen!2sca!4v1700000000000!5m2!1sen!2sca",
    images: {
      hero: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80",
      dining: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
    },
    reviews: [
      {
        author: "Maria Paula Grateron Nova",
        rating: 5,
        timeAgo: "2 years ago",
        text: "Great service from Rhiannon! The food was delicious and authentic. The donair and garlic fingers brought me straight back to Halifax!"
      },
      {
        author: "Dayna McNeil",
        rating: 5,
        timeAgo: "2 years ago",
        text: "This is one of our favourite places to have dinner. Rhiannon took really good care of us. Food was delicious and did not disappoint. A spatial, vibrant patio and friendly staff."
      },
      {
        author: "Nelly B",
        rating: 5,
        timeAgo: "2 years ago",
        text: "Easy to make a reservation online. There was plenty of seating when we went here for dinner on Sunday night. Service was great, super attentive and the fish & chips were golden crisp."
      },
      {
        author: "Vincent Mañara",
        rating: 4,
        timeAgo: "2 years ago",
        text: "The food was delicious, and everything we ordered was very good. The portions were generous, and the prices were reasonable. However, the service was a bit slow on a busy night."
      }
    ],
    events: [
      { title: "LIVE MUSIC!", time: "Weekends 7:00 PM - 10:00 PM", description: "Weekends are for live music at Blowers & Grafton Mission. Kick back with a pint, dive into East Coast eats, and let local artists set the tone for your weekend. The music starts at 8 PM - we'll save you a seat!" },
      { title: "TRIVIA NIGHTS!", time: "Every Wednesday at 7:00 PM", description: "Join us every Wednesday at 7 PM for Trivia Night at B&G Mission! Bring your friends, test your knowledge, and compete for bragging rights and fun prizes. Gather your crew and experience the best trivia night in Calgary!" },
      { title: "GRIDIRON SUNDAYS!", time: "Sundays All Day", description: "Touch down every Sunday at Blowers & Grafton Mission for Gridiron Sundays - all the games, all day! Start with the Morning Buzz featuring $4 hi-balls and house beers, then stick around for $5 lager, $5 Jameson, and our $37 Football Platter. The ultimate game day lives here!" }
    ]
  },
  {
    id: "creekside",
    name: "Creekside",
    city: "Calgary",
    address: "12650 Symons Valley Road NW, Calgary, AB T3P 0A3",
    phone: "1-825-540-7722",
    hours: [
      { days: "Sunday - Thursday", time: "11:00 AM - 11:00 PM" },
      { days: "Friday - Saturday", time: "11:00 AM - 1:00 AM" }
    ],
    description: "Serving NW Calgary at Creekside Shopping Centre, our Creekside location features a beautiful family-friendly dining room, spacious local bar section, and a sun-soaked summer patio. Stop by for the best Halifax-style pizza, fresh clams, and cold IPAs.",
    mapUrl: "https://maps.google.com/?q=12650+Symons+Valley+Road+NW,+Calgary",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2500.589105432906!2d-114.13745222347501!3d51.16212874503795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x537164fca15c5cf3%3A0x6a2c262f30b912f2!2s12650%20Symons%20Valley%20Rd%20NW%2C%20Calgary%2C%20AB!5e0!3m2!1sen!2sca!4v1700000000001!5m2!1sen!2sca",
    images: {
      hero: "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=1200&q=80",
      dining: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=800&q=80"
    },
    reviews: [
      {
        author: "Jason Taylor",
        rating: 5,
        timeAgo: "1 year ago",
        text: "The Creekside location has amazing service. Our server was fast and kept the drinks flowing. The garlic fingers were hot and cheesy, 10/10."
      },
      {
        author: "Sarah Jenkins",
        rating: 5,
        timeAgo: "6 months ago",
        text: "Great atmosphere for families! The children loved the mini lobster rolls and the deep-fried pepperoni is out of this world."
      }
    ],
    events: [
      { title: "LIVE MUSIC!", time: "Fridays 8:00 PM", description: "Unwind on Fridays with live local acoustic acts at our beautiful Creekside patio and bar section. Grab some craft beer and listen to awesome tunes!" },
      { title: "TRIVIA NIGHTS!", time: "Tuesdays at 7:00 PM", description: "Get your thinking caps on every Tuesday! Amazing food specials and cool prizes await you at Creekside B&G." }
    ]
  },
  {
    id: "shawnessy",
    name: "Shawnessy",
    city: "Calgary",
    address: "70 Shawville Blvd SE #500, Calgary, AB T2Y 2Y3",
    phone: "1-587-327-3152",
    hours: [
      { days: "Sunday - Thursday", time: "11:00 AM - 11:00 PM" },
      { days: "Friday - Saturday", time: "11:00 AM - 1:00 AM" }
    ],
    description: "Conveniently located in Calgary's deep south, B&G Shawnessy is the ultimate destination for Southern Calgarians craving honest East Coast comforts. Come down for draft craft beers, golden crispy Fish & Chips, and a hearty side of kitchen party warmth.",
    mapUrl: "https://maps.google.com/?q=70+Shawville+Blvd+SE,+Calgary",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2518.2359050967073!2d-114.06874442348505!3d50.89212874503795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x537174068ccb2cf3%3A0x6a2c262f30b912f2!2s70%20Shawville%20Blvd%20SE%2C%20Calgary%2C%20AB!5e0!3m2!1sen!2sca!4v1700000000002!5m2!1sen!2sca",
    images: {
      hero: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
      dining: "https://images.unsplash.com/photo-1560624052-449f5ddf0c31?auto=format&fit=crop&w=800&q=80"
    },
    reviews: [
      {
        author: "Michelle Vance",
        rating: 5,
        timeAgo: "3 months ago",
        text: "Outstanding donairs! Tastes exactly like the street food back in Halifax. Friendly staff and beautiful, lively decor."
      }
    ],
    events: [
      { title: "KITCHEN PARTY FRIDAYS", time: "Every Friday at 8:00 PM", description: "Bring the East Coast tradition home. Enjoy live Celtic & Maritime folk music every Friday night with great pint and plate specials!" }
    ]
  },
  {
    id: "whyte-ave",
    name: "Whyte Ave",
    city: "Edmonton",
    address: "10550 82 Ave NW, Edmonton, AB T6E 2A4",
    phone: "1-780-250-3663",
    hours: [
      { days: "Sunday - Thursday", time: "11:00 AM - 11:00 PM" },
      { days: "Friday - Saturday", time: "11:00 AM - 1:00 AM" }
    ],
    description: "Located right on Edmonton's iconic Whyte Avenue, B&G Whyte Ave brings the East Coast street food party directly to Old Strathcona. Famous for late-night eats, lively spirits, and the ultimate Halifax Donairs after an evening exploring the avenue.",
    mapUrl: "https://maps.google.com/?q=10550+82+Ave+NW,+Edmonton",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2371.8359050967073!2d-113.49474442348505!3d53.51812874503795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x53a022068ccb2cf3%3A0x6a2c262f30b912f2!2s10550%2082%20Ave%20NW%2C%20Edmonton%2C%20AB!5e0!3m2!1sen!2sca!4v1700000000003!5m2!1sen!2sca",
    images: {
      hero: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&q=80",
      dining: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
    },
    reviews: [
      {
        author: "Markus Brown",
        rating: 5,
        timeAgo: "1 year ago",
        text: "Best spot on Whyte. Great staff, delicious food, and awesome beers. The garlic fingers with sweet sauce are addictive!"
      }
    ],
    events: [
      { title: "SATURDAY HALI DISCO", time: "Saturdays 9:00 PM - Late", description: "Hali Hour food & drink specials match up with local DJs spinning top classic retro remixes. Best late night party on the avenue!" }
    ]
  },
  {
    id: "windermere",
    name: "Windermere",
    city: "Edmonton",
    address: "6255 Currents Dr. NW, Edmonton, AB T6W 0L2",
    phone: "1-780-758-6424",
    hours: [
      { days: "Sunday - Thursday", time: "11:00 AM - 11:00 PM" },
      { days: "Friday - Saturday", time: "11:00 AM - 1:00 AM" }
    ],
    description: "Located in the beautiful Currents of Windermere, our SW Edmonton location features high modern ceilings, an expansive island bar, family-friendly booths, and an outstanding outdoor patio. Stop by for cold pints of craft lager and authentic seafood.",
    mapUrl: "https://maps.google.com/?q=6255+Currents+Dr.+NW,+Edmonton",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2375.2359050967073!2d-113.60874442348505!3d53.43212874503795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x53a016068ccb2cf3%3A0x6a2c262f30b912f2!2s6255%20Currents%20Dr%20NW%2C%20Edmonton%2C%20AB!5e0!3m2!1sen!2sca!4v1700000000004!5m2!1sen!2sca",
    images: {
      hero: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
      dining: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80"
    },
    reviews: [
      {
        author: "Brittany K.",
        rating: 5,
        timeAgo: "8 months ago",
        text: "Fabulous service, the food came out super fast. The Halifax donairs are packed with meat and the sweet sauce is perfection."
      }
    ],
    events: [
      { title: "THURSDAY TRIVIA SHOWDOWN", time: "Thursdays at 7:30 PM", description: "Windermere's ultimate trivia battle! Grab draft jugs of local microbrew and put your brains to the test." }
    ]
  },
  {
    id: "red-deer",
    name: "Red Deer",
    city: "Red Deer",
    address: "2079 50 Ave, Red Deer, AB T4R 1Z4",
    phone: "1-403-987-2010",
    hours: [
      { days: "Sunday - Thursday", time: "11:00 AM - 11:00 PM" },
      { days: "Friday - Saturday", time: "11:00 AM - 1:00 AM" }
    ],
    description: "Bringing authentic East Coast pub warmth to central Alberta, B&G Red Deer is located on 50th Ave. Perfect for hockey game nights, local gatherings, or stopping in for delicious deep-fried pepperoni and ice-cold craft beers.",
    mapUrl: "https://maps.google.com/?q=2079+50+Ave,+Red+Deer",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2448.2359050967073!2d-113.80874442348505!3d52.23212874503795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x537306068ccb2cf3%3A0x6a2c262f30b912f2!2s2079%2050%20Ave%2C%20Red%20Deer%2C%20AB!5e0!3m2!1sen!2sca!4v1700000000005!5m2!1sen!2sca",
    images: {
      hero: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
      dining: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=800&q=80"
    },
    reviews: [
      {
        author: "Dave Lawson",
        rating: 5,
        timeAgo: "11 months ago",
        text: "Best street food in Red Deer by miles. Exceptional staff, extremely friendly, and the Halifax Donairs are huge!"
      }
    ],
    events: [
      { title: "WEDNESDAY MUSIC BINGO", time: "Wednesdays at 7:00 PM", description: "Ditch the numbers, play the tunes! Test your music knowledge in our lively Music Bingo nights." }
    ]
  },
  {
    id: "sherwood-park",
    name: "Sherwood Park",
    city: "Sherwood Park",
    address: "7000 Emerald Dr #500, Sherwood Park, AB T8H 2A2",
    phone: "1-587-200-3492",
    hours: [
      { days: "Sunday - Thursday", time: "11:00 AM - 11:00 PM" },
      { days: "Friday - Saturday", time: "11:00 AM - 1:00 AM" }
    ],
    description: "Located on Emerald Drive in the bustling heart of Sherwood Park, our spacious restaurant is perfect for local families, groups, and pub lovers. Join us for premium local craft beer on tap and delicious East Coast comfort cooking.",
    mapUrl: "https://maps.google.com/?q=7000+Emerald+Dr,+Sherwood+Park",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2370.2359050967073!2d-113.26874442348505!3d53.55212874503795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x53a01a068ccb2cf3%3A0x6a2c262f30b912f2!2s7000%20Emerald%20Dr%2C%20Sherwood%20Park%2C%20AB!5e0!3m2!1sen!2sca!4v1700000000006!5m2!1sen!2sca",
    images: {
      hero: "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&w=1200&q=80",
      dining: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=800&q=80"
    },
    reviews: [
      {
        author: "Samantha G.",
        rating: 5,
        timeAgo: "4 months ago",
        text: "The perfect neighborhood spot. The staff are incredibly welcoming, and the Hali Hour drink specials are the best value in town."
      }
    ],
    events: [
      { title: "LIVE ACOUSTIC NIGHT", time: "Saturdays at 8:00 PM", description: "Unplugged and authentic! Local singer-songwriters perform your favorite East Coast and pop hits live on stage." }
    ]
  },
  {
    id: "lethbridge",
    name: "Lethbridge",
    city: "Lethbridge",
    address: "3720 Mayor Magrath Dr. S, Lethbridge, AB T1K 7A1",
    phone: "1-587-425-6901",
    hours: [
      { days: "Sunday - Thursday", time: "11:00 AM - 11:00 PM" },
      { days: "Friday - Saturday", time: "11:00 AM - 1:00 AM" }
    ],
    description: "Bringing genuine maritime friendliness to Southern Alberta, B&G Lethbridge features a huge local taps bar, cozy lounge booths, and a beautiful seasonal patio. Famous for fresh-caught maritime styles, crisp fries, and epic pints.",
    mapUrl: "https://maps.google.com/?q=3720+Mayor+Magrath+Dr.+S,+Lethbridge",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2572.2359050967073!2d-112.78874442348505!3d49.66212874503795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x536e62068ccb2cf3%3A0x6a2c262f30b912f2!2s3720%20Mayor%20Magrath%20Dr%20S%2C%20Lethbridge%2C%20AB!5e0!3m2!1sen!2sca!4v1700000000007!5m2!1sen!2sca",
    images: {
      hero: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=80",
      dining: "https://images.unsplash.com/photo-1512485600740-4744a4b19ac6?auto=format&fit=crop&w=800&q=80"
    },
    reviews: [
      {
        author: "Aaron Cooper",
        rating: 5,
        timeAgo: "2 years ago",
        text: "Best pub in Lethbridge. The donairs and deep fried pepperoni are incredible, and the service makes you feel right at home."
      }
    ],
    events: [
      { title: "WEDNESDAY TRIVIA", time: "Wednesdays at 7:30 PM", description: "Lethbridge's favorite pub trivia is at B&G! Fun questions, prizes, and amazing deals on Halifax street eats." }
    ]
  },
  {
    id: "medicine-hat",
    name: "Medicine Hat",
    city: "Medicine Hat",
    address: "105 Carry Dr SE Unit 93, Medicine Hat, AB T1B 3M6",
    phone: "1-403-487-8171",
    hours: [
      { days: "Sunday - Thursday", time: "11:00 AM - 11:00 PM" },
      { days: "Friday - Saturday", time: "11:00 AM - 1:00 AM" }
    ],
    description: "Located on Carry Drive, B&G Medicine Hat serves up legendary East Coast comfort to the Sunshine City. Kick back and enjoy fresh pub seafood, garlic fingers, local microbrews, and high-quality pub hospitality.",
    mapUrl: "https://maps.google.com/?q=105+Carry+Dr+SE,+Medicine+Hat",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2568.2359050967073!2d-110.66874442348505!3d50.03212874503795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x531406068ccb2cf3%3A0x6a2c262f30b912f2!2s105%20Carry%20Dr%20SE%2C%20Medicine%20Hat%2C%20AB!5e0!3m2!1sen!2sca!4v1700000000008!5m2!1sen!2sca",
    images: {
      hero: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1200&q=80",
      dining: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&w=800&q=80"
    },
    reviews: [
      {
        author: "Nolan Vance",
        rating: 5,
        timeAgo: "1 year ago",
        text: "The lobster rolls here are packed with fresh meat and styled beautifully. An absolute gem of a restaurant in Medicine Hat!"
      }
    ],
    events: [
      { title: "THURSDAY TRIVIA & PINT NIGHT", time: "Thursdays at 7:00 PM", description: "Trivia fun coupled with cheap local draft pints and donair rolls. The perfect way to start the weekend early!" }
    ]
  },
  {
    id: "lloydminster",
    name: "Lloydminster",
    city: "Lloydminster",
    address: "7803 44 St #111, Lloydminster, AB T9V 0Z1",
    phone: "1-403-972-0617",
    hours: [
      { days: "Sunday - Thursday", time: "11:00 AM - 11:00 PM" },
      { days: "Friday - Saturday", time: "11:00 AM - 1:00 AM" }
    ],
    description: "Connecting the border city to the Atlantic coast, B&G Lloydminster features a massive family dining hall, sports lounge, and the warmest kitchen team in the city. Stop in for real Halifax street classics, cold craft IPAs, and friendly conversations.",
    mapUrl: "https://maps.google.com/?q=7803+44+St,+Lloydminster",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2368.2359050967073!2d-110.00874442348505!3d53.28212874503795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x532506068ccb2cf3%3A0x6a2c262f30b912f2!2s7803%2044%20St%2C%20Lloydminster%2C%20AB!5e0!3m2!1sen!2sca!4v1700000000009!5m2!1sen!2sca",
    images: {
      hero: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80",
      dining: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=800&q=80"
    },
    reviews: [
      {
        author: "Corey S.",
        rating: 5,
        timeAgo: "6 months ago",
        text: "Incredible East Coast hospitality! Super friendly kitchen team, hot donairs, and ice cold beer. Definitely the place to be."
      }
    ],
    events: [
      { title: "FRIDAY ACOUSTIC SESSION", time: "Fridays at 8:00 PM", description: "Lively acoustic music, East Coast sea shanties, and great drinks to kickstart your Lloydminster weekend." }
    ]
  }
];

export const menuItems: MenuItem[] = [
  // Mains (East Coast Street Food)
  {
    name: "The Original Halifax Donair",
    price: "16.95",
    description: "Authentic, spit-roasted spiced beef, shaved directly onto a warm Lebanese pita, loaded with onions, tomatoes, and the original secret sweet Halifax Donair sauce. Wrapped in foil just like the seaport streets.",
    badge: "Legendary",
    category: "mains",
    image: "https://images.unsplash.com/photo-1561651823-34fed022540e?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Halifax Garlic Fingers",
    price: "14.95",
    description: "Our signature fresh pizza dough glazed with custom garlic butter, loaded with creamy mozzarella, baked golden brown, sliced into traditional strips, and served with sweet donair dipping sauce.",
    badge: "Must-Have",
    category: "mains",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Mini Lobster Rolls",
    price: "24.95",
    description: "Two split-top toasted rolls loaded with pure, wild-caught Atlantic lobster meat lightly dressed with rich mayonnaise, fresh lemon zest, and green onions. Simply delicious.",
    badge: "Fresh Catch",
    category: "mains",
    image: "https://images.unsplash.com/photo-1559742811-82410b51c4c4?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Seaport Fish & Chips",
    price: "19.95",
    description: "Crispy, local craft-beer-battered Atlantic haddock filets served over heaps of golden, hand-cut sea salt fries, house creamy tartar sauce, fresh lemon, and a traditional side of sweet coleslaw.",
    category: "mains",
    image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Deep Fried Pepperoni",
    price: "11.95",
    description: "Thick slices of authentic, smoked Chris Brothers pepperoni deep-fried golden brown and served hot with spicy brown honey mustard dipping sauce. An East Coast bar staple.",
    badge: "Bar Favorite",
    category: "sides",
    image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Halifax Donair Eggrolls",
    price: "13.95",
    description: "Two crispy eggrolls stuffed with seasoned donair meat, sweet white onions, and melted mozzarella. Deep fried crisp and served with sweet donair dip.",
    category: "sides",
    image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=400&q=80"
  },

  // Drinks
  {
    name: "Atlantic Shaft (2 oz)",
    price: "9.50",
    description: "The official East Coast wake-up. Premium vodka, rich Kahlúa coffee liqueur, creamy fresh milk, and cold-brew espresso. Quick, smooth, and delicious.",
    badge: "Popular",
    category: "drinks",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Beast from the East Ale",
    price: "7.75",
    description: "Our signature clean, crisp, light craft ale, brewed exclusively for Blowers & Grafton at the Halifax Seaport. Perfect pairing for heavy garlic fingers or spicy donairs.",
    badge: "Exclusive",
    category: "drinks",
    image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Schooner Draft",
    price: "8.25",
    description: "An absolute Maritime institution. Clean, refreshing traditional lager direct from Halifax, Nova Scotia. Perfectly chilled in a cold glass mug.",
    category: "drinks",
    image: "https://images.unsplash.com/photo-1566633806327-68e152aaf26d?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Cape Breton Caesar (1 oz)",
    price: "8.95",
    description: "B&G's custom spicy Caesar mix, premium vodka, rimmed with Montreal steak spice, and garnished with a crispy slice of Chris Brothers pepperoni and a pickled bean.",
    category: "drinks",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&q=80"
  }
];

export const dailySpecials: DailySpecial[] = [
  {
    day: "Monday",
    title: "MESSY MONDAYS",
    specials: [
      "1/2 Price Donairs (Mains / Pitas)",
      "$6 Schooner Draft (20 oz Pints)"
    ],
    image: "https://images.unsplash.com/photo-1561651823-34fed022540e?auto=format&fit=crop&w=400&q=80"
  },
  {
    day: "Tuesday",
    title: "TWO-FOR-TUESDAYS",
    specials: [
      "Buy 1 Get 1 Free Seaport Fish & Chips",
      "$5 Cape Breton Caesars (1 oz)"
    ],
    image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=400&q=80"
  },
  {
    day: "Wednesday",
    title: "WING & TRIVIA WEDNESDAY",
    specials: [
      "$0.69 Donair & Chicken Wings (Min. 10 per order)",
      "$7 B&G Taps Draft Pints (20 oz)"
    ],
    image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=400&q=80"
  },
  {
    day: "Thursday",
    title: "THIRSTY THURSDAY",
    specials: [
      "1/2 Price Bottle of Wines",
      "$15 Halifax Garlic Fingers (Full Size)",
      "$5.50 Domestic Draft Bottles"
    ],
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80"
  },
  {
    day: "Friday",
    title: "FRIDAY VIBES",
    specials: [
      "Atlantic Shaft (2 oz) $2.00 OFF",
      "$8.50 Chris Brothers Pepperoni Platter"
    ],
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&q=80"
  },
  {
    day: "Saturday",
    title: "SATURDAY KITCHEN PARTY",
    specials: [
      "Power Hour 8:00 PM - 9:00 PM: 1/2 Price Drinks",
      "$2.00 OFF Signature Cocktails"
    ],
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=400&q=80"
  },
  {
    day: "Sunday",
    title: "SUNDAY FEASTS",
    specials: [
      "Selfie Garlic Fingers $2.00 OFF",
      "Selfie Nachos $3.00 OFF",
      "All Caesars (1 oz) $2.00 OFF"
    ],
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80"
  }
];

export const guestReviews = [
  {
    author: "Cal \"Cam\" H",
    location: "Mission",
    rating: 5,
    timeAgo: "2 years ago",
    text: "Jessie was our server she was awesome food was great will be back! The donair sauce is the best outside Nova Scotia."
  },
  {
    author: "Jess Mader",
    location: "Whyte Ave",
    rating: 5,
    timeAgo: "2 years ago",
    text: "It is a loud place but absolute gold for late nights! The garlic fingers hit the spot every single time. 10/10 vibes."
  },
  {
    author: "Josh Richard",
    location: "Sherwood Park",
    rating: 4,
    timeAgo: "2 years ago",
    text: "Had a few days in Edmonton for work and being from Halifax I had to try B&G. Food was great and very authentic to classic Halifax cuisine. Only comment is the music was a bit loud, but the hospitality is amazing!"
  },
  {
    author: "Tammy D (Tammerz)",
    location: "Medicine Hat",
    rating: 5,
    timeAgo: "2 years ago",
    text: "We are visiting from out of town and were intrigued by the establishment as we drove by. A quick U-turn at the next light and parked to come in. We loved the authentic styling, the lobster rolls were packed, and the craft beer crisp!"
  }
];
