export interface LocationHours {
  days: string;
  time: string;
}

export interface LocationReview {
  author: string;
  rating: number;
  timeAgo: string;
  text: string;
}

export interface LocationEvent {
  title: string;
  time: string;
  description: string;
}

export interface BAndGLocation {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  hours: LocationHours[];
  description: string;
  mapUrl: string;
  mapEmbed: string;
  reviews: LocationReview[];
  events: LocationEvent[];
  images: {
    hero: string;
    dining: string;
  };
}

export interface MenuItem {
  name: string;
  price: string;
  description: string;
  badge?: string;
  category: "mains" | "sides" | "drinks" | "hali-hour";
  image?: string;
}

export interface DailySpecial {
  day: string;
  title: string;
  specials: string[];
  image: string;
}
