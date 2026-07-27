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
    description: "Blowers & Grafton Mission, located at 2120 4 St SW in Calgary's vibrant Mission district, brings authentic Halifax street food and East Coast hospitality to the heart of the city, making it one of the favourite restaurants in Mission Calgary. Our cozy and lively space is perfect for enjoying East Coast eats, live music, and a welcoming atmosphere. Easily accessible via 4 Street SW, the restaurant offers convenient street and public parking options, as well as nearby Calgary Transit stops for those traveling by bus. Nestled in a bustling area, Blowers & Grafton Mission is close to popular landmarks like Fourth Street's diverse dining and shopping scene, the scenic Elbow River, and the Repsol Sport Centre. Whether you're a local or visiting Calgary, Blowers & Grafton Mission offers a one-of-a-kind dining experience that captures the true spirit of the East Coast.",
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
    description: "Blowers & Grafton Creekside, located at 12650 Symons Valley Rd NW in Calgary, is your go-to destination for authentic Halifax street food and East Coast hospitality, making us one of the favourite restaurants in Creekside Calgary. Nestled in the vibrant Creekside community, our restaurant features a spacious patio perfect for al fresco dining and a lively atmosphere enhanced by live music on select evenings. Enjoy iconic Maritime favorites like the OG Halifax Donair, Garlic Fingers, Mini Lobster Rolls, and fresh seafood favourites, all served with our signature warm and welcoming service. Conveniently located near Creekside Shopping Centre, with free parking available in a large, accessible parkade, Blowers & Grafton Creekside is easily reachable via major routes and public transit. Whether you’re a local or just visiting, we’re here to bring the taste and spirit of the East Coast to Calgary, making us one of the popular restaurants in Creekside Calgary. ",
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
      },
      {
        author: "Ryan McDonald",
        rating: 5,
        timeAgo: "4 months ago",
        text: "Finally a place in North Calgary with real garlic fingers! Absolutely delicious, and the donair sauce is perfect. Our server was incredibly friendly and helpful."
      },
      {
        author: "Amanda Pierce",
        rating: 5,
        timeAgo: "2 months ago",
        text: "Absolutely loved the patio at the Creekside location. The mini lobster rolls were extremely fresh, and the craft beer selection is top notch. Def our new go-to!"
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
    description: "Blowers & Grafton Shawnessy is located at #500, 70 Shawville Blvd SE, Calgary, in the heart of the bustling Shawnessy neighbourhood, making us one of the favourite restaurants in Shawnessy Calgary. Easily accessible via Macleod Trail, our Shawnessy location offers plenty of free parking in a spacious parkade. Enjoy the best Halifax Street Food in Calgary on our massive patio, often accompanied by live music for an unforgettable experience. Located near Landmark Cinemas Shawnessy and just steps from Shawnessy LRT Station, we're surrounded by attractions like Spruce Meadows and the Shawnessy YMCA. Whether you're stopping by for a bite after shopping or looking to unwind with great food and drinks, we're here to deliver East Coast hospitality for families, friends, and anyone looking for restaurants near Shawnessy Calgary.",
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
      },
      {
        author: "Kevin Patel",
        rating: 5,
        timeAgo: "5 months ago",
        text: "The garlic fingers here are incredible! Super hot and cheesy. Shawnessy is easily one of my favorite spots in South Calgary."
      },
      {
        author: "Lauren Smith",
        rating: 5,
        timeAgo: "1 month ago",
        text: "Great atmosphere, delicious food, and friendly service. The mini lobster rolls are a must-try. We'll definitely be back!"
      },
      {
        author: "David G.",
        rating: 5,
        timeAgo: "6 months ago",
        text: "Authentic Halifax street food at its finest. Friendly staff, huge portions, and the sweet donair sauce is absolutely perfect!"
      }
    ],
    events: [
      { title: "KITCHEN PARTY FRIDAYS", time: "Every Friday at 8:00 PM", description: "Bring the East Coast tradition home. Enjoy live Celtic & Maritime folk music every Friday night with great pint and plate specials!" },
      { title: "FAMILY DINING!", time: "Daily", description: "Gather the whole crew for a relaxed meal at Blowers & Grafton Shawnessy. With East Coast favourites, handcrafted comfort food, and a welcoming atmosphere, we're one of the favourite family restaurants in Shawnessy for weeknight dinners and weekend get-togethers." },
      { title: "FISH & CHIPS FAVOURITES!", time: "Daily", description: "Craving authentic East Coast flavours? Enjoy our signature Fish & Chips, Halifax favourites, and handcrafted comfort food that make Blowers & Grafton a go-to destination for Fish and Chips in Shawnessy Calgary." }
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
    description: "Blowers & Grafton Whyte Ave, located at 10550 Whyte Ave NW in Edmonton's historic Old Strathcona district, brings authentic Halifax street food and East Coast hospitality to one of the city's most vibrant areas, making us one of the favourite restaurants in Whyte Ave. Surrounded by unique shops, theatres, and cultural landmarks, our Whyte Ave location is the perfect stop for a memorable meal, whether you're exploring the neighbourhood or out for a night on the town. With easy access via public transit and plenty of nearby atmosphere, Blowers & Grafton Whyte Ave offers a taste of the East Coast right in the heart of Edmonton, making us a great choice for anyone looking for restaurants near Whyte Ave Edmonton.",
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
      },
      {
        author: "Sarah Jenkins",
        rating: 5,
        timeAgo: "8 months ago",
        text: "Excellent food and service on a busy night. The fish and chips were crispy and fresh. Highly recommend the Whyte Ave location!"
      },
      {
        author: "Travis McLeod",
        rating: 5,
        timeAgo: "3 months ago",
        text: "Super fun atmosphere! The staff is incredibly friendly, and the food came out super fast. Best donairs in Edmonton hands down."
      },
      {
        author: "Emily Taylor",
        rating: 5,
        timeAgo: "2 months ago",
        text: "Fabulous late night spot on Whyte. The sweet donair sauce is amazing and the pepperoni chips are perfect with cold pints."
      }
    ],
    events: [
      { title: "LIVE MUSIC!", time: "Every Friday at 8:00 PM", description: "Friday nights are for live music at Blowers & Grafton Whyte Ave. Kick back with a pint, dive into East Coast eats, and let local artists set the tone for your weekend. The music starts at 8 PM – we’ll save you a seat." },
      { title: "TRIVIA NIGHTS!", time: "Every Tuesday at 8:00 PM", description: "Join us every Tuesday at 8 PM for trivia night at Blowers & Grafton Whyte Ave! Bring your friends, test your knowledge, and compete for bragging rights and fun prizes. Gather your crew and experience the best trivia night on Whyte – see you on Tuesday!" }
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
    description: "Located at 6255 Currents Dr NW in Edmonton's Currents of Windermere shopping centre, Blowers & Grafton brings authentic Halifax street food and warm East Coast hospitality, making us one of the favourite restaurants in Windermere. Easily accessible via Anthony Henday Drive and Terwillegar Drive, our restaurant is surrounded by popular retailers and entertainment options, making it a convenient and enjoyable dining destination for both locals and visitors looking for great places to eat in Windermere Edmonton.",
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
      },
      {
        author: "Ryan McDonald",
        rating: 5,
        timeAgo: "5 months ago",
        text: "Beautiful layout, great patio, and delicious eats. The garlic fingers and fish & chips are consistent, fresh, and tasty."
      },
      {
        author: "Jessica H.",
        rating: 5,
        timeAgo: "3 months ago",
        text: "Incredible East Coast hospitality! Super friendly service, great daily specials, and a very clean, beautiful family restaurant."
      },
      {
        author: "Nathan Ross",
        rating: 5,
        timeAgo: "1 month ago",
        text: "Loved the food! The lobster rolls are packed with fresh meat. Perfect spot in SW Edmonton to chill with friends over cold IPAs."
      }
    ],
    events: [
      { title: "LIVE MUSIC!", time: "Every Friday at 8:00 PM", description: "Friday nights are for live music at Blowers & Grafton Windermere. Kick back with a pint, dive into East Coast eats, and let local artists set the tone for your weekend. The music starts at 8 PM – we’ll save you a seat." },
      { title: "TRIVIA NIGHTS!", time: "Every Tuesday at 7:00 PM", description: "Join us every Tuesday at 7 PM for trivia night at Blowers & Grafton Windermere! Bring your friends, test your knowledge, and compete for bragging rights and fun prizes. Gather your crew and experience the best trivia night in Windermere – see you on Tuesday!" },
      { title: "GRIDIRON SUNDAYS!", time: "Every Sunday", description: "Touch down every Sunday at Blowers & Grafton Windermere for Gridiron Sundays – all the games, all day! Start with the morning buzz (10AM—12PM) featuring $4 hi-balls and house beers, then stick around for $5 lager, $5 Jameson, and our $37 football platter. The ultimate game day lives here!" }
    ]
  },
  {
    id: "red-deer",
    name: "Red Deer",
    city: "Red Deer",
    address: "2079 50 Ave, Red Deer, AB T4R 1Z4",
    phone: "1-403-987-2010",
    hours: [
      { days: "Sunday - Thursday", time: "11:00 AM - 12:00 AM" },
      { days: "Friday - Saturday", time: "11:00 AM - 2:00 AM" }
    ],
    description: "Blowers & Grafton Red Deer, located at 2079 50 Ave, brings the bold flavours of authentic Halifax street food and East Coast hospitality to the vibrant city, making us one of the favourite restaurants in Red Deer. Conveniently located with ample parking, our Red Deer spot is close to major shopping, dining, and entertainment destinations—making it an easy stop whether you're out running errands or meeting friends. Whether you're sitting down for a relaxed meal, catching a game, or grabbing a bite on the go, Blowers & Grafton Red Deer delivers a lively, welcoming atmosphere that captures the true spirit of the East Coast. Whether you're making it your first stop during a shopping trip, planning a family outing, or looking for great places to eat in Red Deer, we're here to deliver a memorable East Coast dining experience.",
    mapUrl: "https://maps.google.com/?q=2079+50+Ave,+Red+Deer",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2448.2359050967073!2d-113.80874442348505!3d52.23212874503795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x537306068ccb2cf3%3A0x6a2c262f30b912f2!2s2079%2050%20Ave%2C%20Red%20Deer%2C%20AB!5e0!3m2!1sen!2sca!4v1700000000005!5m2!1sen!2sca",
    images: {
      hero: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
      dining: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=800&q=80"
    },
    reviews: [
      {
        author: "Geoffrey Makowichuk",
        rating: 5,
        timeAgo: "2 years ago",
        text: "Came in for a beer, Chloe was so welcoming from the jump, very professional and personable! Will definitely be back again and will tell"
      },
      {
        author: "Cheryl Traxler",
        rating: 4,
        timeAgo: "2 years ago",
        text: "Chloe was very delightful. She's engaging, fun and attentive. We will come back and request her service !!!!"
      },
      {
        author: "Angelina charpentier",
        rating: 5,
        timeAgo: "2 years ago",
        text: "Jessie made our experience very enjoyable, we will be coming back."
      },
      {
        author: "Soul Investments",
        rating: 5,
        timeAgo: "2 years ago",
        text: "Can't wait to go again. Donairs were amazing"
      }
    ],
    events: [
      { title: "DJ NIGHTS!", time: "Every Friday & Saturday at 9:00 PM", description: "JOIN US EVERY FRIDAY AND SATURDAY NIGHT AT BLOWERS & GRAFTON RED DEER FOR DJ NIGHTS! ORDER A FANCY COCKTAILS, TAKE ADVANTAGE OF SPECIAL HALI HOUR PRICING ON FOOD AND HIT THE DANCE FLOOR! DJ STARTS SPINNING AT 9 PM. TIME TO GET YOUR BOOGIE ON." },
      { title: "MUSIC BINGO!", time: "Every Monday at 9:00 PM", description: "GRAB YOUR MUSIC FANS AND SETTLE IN FOR AN EXCITING ROUND OF MUSIC BINGO! TEST YOUR MUSICAL KNOWLEDGE, GRAB YOUR BINGO DAUBER AND GET READY TO SHOUT OUT YOUR LETTER AND NUMBER! WIN PRIZES AND ENJOY $4 HI-BALLS AND BEER! EVERY MONDAY NIGHT AT BLOWERS & GRAFTON, RED DEER. KICK THE WEEK OFF RIGHT WITH A ROUSING MUSIC BINGO NIGHT! 9 PM TIL LATE." }
    ]
  },
  {
    id: "sherwood-park",
    name: "Sherwood Park",
    city: "Sherwood Park",
    address: "7000 Emerald Dr #500, Sherwood Park, AB T8H 2A2",
    phone: "1-587-200-3492",
    hours: [
      { days: "Sunday", time: "10:00 AM - 12:00 AM" },
      { days: "Monday", time: "11:00 AM - 1:00 AM" },
      { days: "Tuesday", time: "11:00 AM - 12:00 AM" },
      { days: "Wednesday", time: "11:00 AM - 12:00 AM" },
      { days: "Thursday", time: "11:00 AM - 12:00 AM" },
      { days: "Friday", time: "11:00 AM - 2:00 AM" },
      { days: "Saturday", time: "10:00 AM - 2:00 AM" }
    ],
    description: "Blowers & Grafton Sherwood Park, located at 7000 Emerald Dr #500, brings the bold flavours of authentic Halifax street food and East Coast hospitality, making us one of the favourite restaurants in Sherwood Park. Conveniently located within Emerald Hills Centre, our restaurant offers ample parking and easy access for locals and visitors alike. Surrounded by popular retailers like Sephora, Sport Chek, and Atmosphere, it's the perfect stop during a shopping trip or day out. Whether you're meeting friends, enjoying a family outing, or grabbing a quick bite after running errands, Blowers & Grafton Sherwood Park delivers a warm and lively dining experience that captures the true spirit of the East Coast.",
    mapUrl: "https://maps.google.com/?q=7000+Emerald+Dr,+Sherwood+Park",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2370.2359050967073!2d-113.26874442348505!3d53.55212874503795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x53a01a068ccb2cf3%3A0x6a2c262f30b912f2!2s7000%20Emerald%20Dr%2C%20Sherwood%20Park%2C%20AB!5e0!3m2!1sen!2sca!4v1700000000006!5m2!1sen!2sca",
    images: {
      hero: "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&w=1200&q=80",
      dining: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=800&q=80"
    },
    reviews: [
      {
        author: "Angelina charpentier",
        rating: 5,
        timeAgo: "2 years ago",
        text: "Jessie made our experience very enjoyable, we will be coming back."
      },
      {
        author: "Cal \"Cam\" H",
        rating: 5,
        timeAgo: "2 years ago",
        text: "Jessie was out server she was awesome food was great will be back!"
      },
      {
        author: "Jess Mader",
        rating: 5,
        timeAgo: "2 years ago",
        text: "It is a loud place"
      },
      {
        author: "Josh Richard",
        rating: 4,
        timeAgo: "2 years ago",
        text: "Had a few days in Edmonton for work and being from Halifax I had to try B&G. Food was great and very authentic to classic Halifax cuisine."
      }
    ],
    events: [
      {
        title: "LIVE MUSIC!",
        time: "Fridays at 8:00 PM",
        description: "FRIDAY NIGHTS ARE FOR LIVE MUSIC AT BLOWERS & GRAFTON SHERWOOD PARK. KICK BACK WITH A PINT, DIVE INTO EAST COAST EATS, AND LET LOCAL ARTISTS SET THE TONE FOR YOUR WEEKEND. THE MUSIC STARTS AT 8 PM — WE'LL SAVE YOU A SEAT."
      },
      {
        title: "GRIDIRON SUNDAYS!",
        time: "Sundays",
        description: "SUNDAYS ARE GAME DAY AT BLOWERS & GRAFTON SHERWOOD PARK! CATCH ALL THE GAMES, ALL DAY WITH THE MORNING BUZZ (10AM—12PM) FEATURING $4 HI-BALLS AND HOUSE BEERS, PLUS $5 LAGER, $5 JAMESON, AND OUR $37 FOOTBALL PLATTER. AND EVERY SUNDAY, REP YOUR TEAM WITH OUR JERSEY GIVEAWAY — DON'T MISS IT!"
      }
    ]
  },
  {
    id: "lethbridge",
    name: "Lethbridge",
    city: "Lethbridge",
    address: "3720 Mayor Magrath Dr. S, Lethbridge, AB T1K 7A1",
    phone: "1-587-425-6901",
    hours: [
      { days: "Sunday", time: "10:00 AM - 10:00 PM" },
      { days: "Monday", time: "11:00 AM - 10:00 PM" },
      { days: "Tuesday", time: "11:00 AM - 10:00 PM" },
      { days: "Wednesday", time: "11:00 AM - 10:00 PM" },
      { days: "Thursday", time: "11:00 AM - 10:00 PM" },
      { days: "Friday", time: "11:00 AM - 12:00 AM" },
      { days: "Saturday", time: "10:00 AM - 12:00 AM" }
    ],
    description: "Conveniently situated on Mayor Magrath Drive South, Blowers & Grafton Lethbridge brings authentic East Coast hospitality to the city, making us one of the favourite restaurants in Lethbridge. Surrounded by notable landmarks, we're close to Coulee Creek Common, offering a variety of shopping options, and just a short drive from Lethbridge College. For outdoor enthusiasts, Henderson Lake Park, with its scenic walking trails and golf course, is nearby, providing a perfect spot to unwind before or after your meal. Whether you're a local or visiting, we invite you to enjoy our welcoming atmosphere, signature East Coast flavours, and a dining experience that feels like home.",
    mapUrl: "https://maps.google.com/?q=3720+Mayor+Magrath+Dr.+S,+Lethbridge",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2572.2359050967073!2d-112.78874442348505!3d49.66212874503795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x536e62068ccb2cf3%3A0x6a2c262f30b912f2!2s3720%20Mayor%20Magrath%20Dr%20S%2C%20Lethbridge%2C%20AB!5e0!3m2!1sen!2sca!4v1700000000007!5m2!1sen!2sca",
    images: {
      hero: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=80",
      dining: "https://images.unsplash.com/photo-1512485600740-4744a4b19ac6?auto=format&fit=crop&w=800&q=80"
    },
    reviews: [
      {
        author: "Tammy D (Tammerz)",
        rating: 5,
        timeAgo: "2 years ago",
        text: "Great time, great food and friendly staff"
      },
      {
        author: "Dale Lockyer",
        rating: 5,
        timeAgo: "2 years ago",
        text: "The patio is nice and big. People say that McDonald's fries are the best, no. This place makes better fries the same amount of salt, but thicker fries. Take"
      },
      {
        author: "Aaron W",
        rating: 5,
        timeAgo: "2 years ago",
        text: "First time here. Ordered the 2 piece haddock and chips. With extra piece. We shared the plate. Very tasty. The batter was just right. Everything came"
      },
      {
        author: "Shawney McGinnis",
        rating: 5,
        timeAgo: "2 years ago",
        text: "The atmosphere was very laid back and inviting. The staff were very friendly and helpful! Great beer selection. I ordered the Smash burger"
      }
    ],
    events: []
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
    description: "Blowers & Grafton Medicine Hat, located at 105 Carry Dr SE Unit 93, brings authentic Halifax street food and East Coast hospitality to the heart of Medicine Hat, making us one of the favourite restaurants in Medicine Hat. Conveniently located near major shopping, entertainment, and local attractions, our restaurant is the perfect place to enjoy handcrafted comfort food, signature Halifax favourites, and a welcoming atmosphere. Whether you're stopping by for lunch, dinner, or a night out with friends and family, we're here to deliver an authentic East Coast dining experience you'll want to come back for.",
    mapUrl: "https://maps.google.com/?q=105+Carry+Dr+SE,+Medicine+Hat",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2568.2359050967073!2d-110.66874442348505!3d50.03212874503795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x531406068ccb2cf3%3A0x6a2c262f30b912f2!2s105%20Carry%20Dr%20SE%2C%20Medicine%20Hat%2C%20AB!5e0!3m2!1sen!2sca!4v1700000000008!5m2!1sen!2sca",
    images: {
      hero: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1200&q=80",
      dining: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&w=800&q=80"
    },
    reviews: [
      {
        author: "Kent Fruson",
        rating: 5,
        timeAgo: "2 years ago",
        text: "Above and beyond service, attention to customer service and food quality."
      },
      {
        author: "Toni Lamb",
        rating: 5,
        timeAgo: "2 years ago",
        text: "we had garlic bacon fingers, scallops with poutine and chicken tenders with Lethbridge but first time here. We tried the lobster roll, seafood chowder and poutine.service excellent, booth comfortable, food hot & tasty. special"
      },
      {
        author: "Tanner Leavitt",
        rating: 5,
        timeAgo: "2 years ago",
        text: "Stopped in for a late dinner with my wife. We have been to the location in place out. In for lunch last week ordered a poutine and Donair spring"
      },
      {
        author: "Kyle Ruttan",
        rating: 5,
        timeAgo: "2 years ago",
        text: "Moving away from Medicine Hatt next week so I thought I better check this sail. Halifax came to Medicine Hat.Allow some time-traveling"
      }
    ],
    events: [
      {
        title: "LIVE MUSIC!",
        time: "Saturdays at 8:00 PM",
        description: "SATURDAY NIGHTS ARE FOR LIVE MUSIC AT BLOWERS & GRAFTON MEDICINE HAT. KICK BACK WITH A PINT, DIVE INTO EAST COAST EATS, AND LET LOCAL ARTISTS SET THE TONE FOR YOUR WEEKEND. THE MUSIC STARTS AT 8 PM — WE'LL SAVE YOU A SEAT."
      },
      {
        title: "KARAOKE + FAMILY MUSIC",
        time: "Fridays from 2:30 PM",
        description: "FRIDAYS AT BLOWERS & GRAFTON MEDICINE HAT ARE ALL ABOUT MUSIC, FAMILY, AND FUN. START THE AFTERNOON WITH FAMILY MUSIC FROM 2:30—4:30 PM, WHERE LOCAL PERFORMERS SET THE VIBE FOR ALL AGES WHILE YOU DIG INTO EAST COAST FAVOURITES. THEN WHEN THE NIGHT ROLLS IN, THE STAGE IS YOURS — KARAOKE KICKS OFF AT 9 PM AND GOES LATE, WITH PINTS, GOOD FRIENDS, AND PLENTY OF SING-ALONG MOMENTS. FRIDAYS NEVER SOUNDED SO GOOD."
      }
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
    description: "Blowers & Grafton is dropping anchor at Unit #111, 7803 44 St, bringing the bold flavours and warm vibes of Halifax street food right to your neighbourhood and becoming one of the favourite restaurants in Lloydminster. Nestled in the bustling Cornerstone Lloydminster Shopping Centre, our newest spot is surrounded by popular retailers like Walmart, Sobeys, and Canadian Tire, making it the perfect pit stop during your shopping adventures. We're also always on the lookout for passionate individuals to join our crew — check out our Careers page to apply. And don't forget to sign up for our mailing list to stay in the loop and get exclusive offers. We can't wait to welcome you!",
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
      },
      {
        author: "Rachel Higgins",
        rating: 5,
        timeAgo: "4 months ago",
        text: "Absolutely delicious! The garlic fingers were hot and cheesy, and the donair sauce was perfect. Friendly and attentive staff."
      },
      {
        author: "Dillon Vance",
        rating: 5,
        timeAgo: "3 months ago",
        text: "The border city finally has East Coast comfort food! Portions are large, prices are fair, and the vibe is always great."
      },
      {
        author: "Ashley MacDonald",
        rating: 5,
        timeAgo: "1 month ago",
        text: "Loved the acoustic music! The seafood poutine and mini lobster rolls were extremely fresh and tasty. We will definitely be back!"
      }
    ],
    events: [
      {
        title: "MUSIC BINGO!",
        time: "Mondays at 9:00 PM",
        description: "GRAB YOUR MUSIC FANS AND SETTLE IN FOR AN EXCITING ROUND OF MUSIC BINGO! TEST YOUR MUSICAL KNOWLEDGE, GRAB YOUR BINGO DAUBER AND READY TO SHOUT OUT YOUR LETTER AND NUMBER! WIN PRIZES AND ENJOY $4 HI-BALLS, SHOTS, AND BEER! EVERY MONDAY NIGHT AT BLOWERS & GRAFTON LLOYDMINSTER. KICK THE WEEK OFF RIGHT WITH A ROUSING MUSIC BINGO NIGHT! 9 PM TIL LATE."
      },
      {
        title: "GAME DAY GATHERINGS!",
        time: "Game Days",
        description: "CATCH EVERY BIG GAME WITH GREAT FOOD, COLD DRINKS, AND EAST COAST HOSPITALITY AT BLOWERS & GRAFTON LLOYDMINSTER. BRING YOUR CREW, GRAB YOUR FAVOURITE TABLE, AND ENJOY GAME-DAY SPECIALS IN A LIVELY ATMOSPHERE."
      },
      {
        title: "FAMILY DINING!",
        time: "Every Day",
        description: "FROM WEEKNIGHT DINNERS TO WEEKEND GET-TOGETHERS, BLOWERS & GRAFTON OFFERS A WELCOMING ATMOSPHERE, HANDCRAFTED COMFORT FOOD, AND EAST COAST FAVOURITES THAT MAKE US ONE OF THE PREFERRED FAMILY RESTAURANTS IN LLOYDMINSTER."
      }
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
