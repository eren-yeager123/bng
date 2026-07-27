import React, { useState, useEffect } from "react";
import { Clock, Calendar, Star, Check, ChevronLeft, ChevronRight, User } from "lucide-react";
import { locations } from "../data";
import FaqAccordion, { FaqItemData } from "./FaqAccordion";

interface LocationPageProps {
  locationId: string;
  navigate: (route: string) => void;
  openBookingModal: (locationId?: string) => void;
  openOrderModal: (locationId?: string) => void;
}

const getLocationFaqs = (locId: string): FaqItemData[] => {
  switch (locId) {
    case "mission":
      return [
        {
          question: "1. Why visit Blowers & Grafton Mission?",
          answer: "Blowers & Grafton Mission brings authentic East Coast hospitality, handcrafted comfort food, and iconic East Coast favourites to the heart of Calgary's Mission neighbourhood."
        },
        {
          question: "2. Is Blowers & Grafton one of the best restaurants in Mission Calgary?",
          answer: "Yes. Blowers & Grafton Mission is known for its relaxed atmosphere, East Coast-inspired menu, daily Hali Hour, and welcoming service, making it a favourite dining destination in Mission."
        },
        {
          question: "3. Do you serve Fish & Chips at your Mission location?",
          answer: (
            <span>
              Yes. Our Mission restaurant serves authentic East Coast favourites, including <strong className="text-stone-950 font-semibold">Fish and Chips</strong>, alongside Mini Lobster Rolls, donairs, burgers, wings, and more. It's one of the must-try dishes for guests visiting Blowers & Grafton Mission.
            </span>
          )
        },
        {
          question: "4. Can I book a table online?",
          answer: "Yes. Reserve your table online for the Mission location and enjoy authentic East Coast dining, daily specials, and signature hospitality."
        },
        {
          question: "5. Can I make a reservation online?",
          answer: "Yes. You can book your table online in seconds through our Book Your Table page - reservations for Blowers & Grafton Mission are handled through OpenTable. Walk-ins are always welcome too."
        },
        {
          question: "6. Is parking available?",
          answer: "Yes. Our Mission location is right on 4 Street SW, with convenient street parking and nearby pay lots. Blowers & Grafton Mission is also easily reached by Calgary Transit, with bus stops close by."
        },
        {
          question: "7. Are kids welcome at Blowers & Grafton?",
          answer: "Absolutely! Blowers & Grafton Mission is a family-friendly spot, and little ones are always welcome to join in on the East Coast fun."
        },
        {
          question: "8. Does Blowers & Grafton have patio seating?",
          answer: "Yes. Our Mission location has patio seating so you can enjoy your East Coast favourites outdoors during the warmer months."
        },
        {
          question: "9. Do you offer gluten-friendly options?",
          answer: "Yes. We offer a range of gluten-friendly dishes - check out our Gluten-Friendly Menu page for details. (Please note we are not a dedicated gluten-free kitchen, so let your server know about any allergies.)"
        },
        {
          question: "10. Do you offer takeout or delivery?",
          answer: "Yes. You can order Blowers & Grafton Mission for takeout or delivery any time through our Order Now page, powered by SkipTheDishes."
        },
        {
          question: "11. Can I book large groups or private events?",
          answer: "Absolutely! Whether it's a birthday, a work party, or a big family gathering, we'd love to host you. Just fill out our Group Bookings page and our team will help plan your event at Mission."
        },
        {
          question: "12. What is Hali Hour?",
          answer: "Hali Hour is our signature daily happy hour, served twice a day - 2 PM - 5 PM and 9 PM until close, every day, dine-in only. Check out our Hali Hour page for the full lineup of food and drink specials."
        },
        {
          question: "13. Where can I find other Blowers & Grafton locations?",
          answer: "Visit our Locations page to find all Blowers & Grafton locations across Alberta, including our Calgary spots in Mission, Creekside, and Shawnessy."
        }
      ];
    case "creekside":
      return [
        {
          question: "1. Is Blowers & Grafton one of the best restaurants in Creekside Calgary?",
          answer: "Yes. Blowers & Grafton Creekside is known for authentic East Coast comfort food, welcoming hospitality, live entertainment, and handcrafted favourites that keep guests coming back."
        },
        {
          question: "2. Is Blowers & Grafton a good choice if I'm looking for casual restaurants near me?",
          answer: (
            <span>
              Absolutely. Whether you're meeting friends, enjoying a family meal, or stopping by after work, Blowers & Grafton Creekside offers a relaxed atmosphere, East Coast favourites, and welcoming hospitality, making it a great choice when you're searching for <strong className="text-stone-950 font-semibold">casual restaurants near me</strong>.
            </span>
          )
        },
        {
          question: "3. What makes Blowers & Grafton one of the popular restaurants in Creekside Calgary?",
          answer: "From live music and trivia nights to daily Hali Hour and East Coast-inspired comfort food, Blowers & Grafton offers a unique dining experience for every occasion."
        },
        {
          question: "4. Can I reserve a table online?",
          answer: "Absolutely. Reserve your table online and enjoy authentic East Coast dining at our Creekside location."
        },
        {
          question: "5. Can I make a reservation online?",
          answer: "Yes. You can reserve your table at Blowers & Grafton Creekside anytime through our Book Your Table page - reservations are handled through OpenTable. Walk-ins are always welcome too."
        },
        {
          question: "6. Is parking available?",
          answer: "Yes. Blowers & Grafton Creekside offers plenty of free on-site parking in the Creekside Shopping Centre lot, making every visit quick and convenient - whether you're stopping in for lunch, dinner, or Hali Hour."
        },
        {
          question: "7. Where is Blowers & Grafton Creekside located?",
          answer: "We're at 12650 Symons Valley Road NW in Creekside Shopping Centre, proudly serving northwest Calgary communities including Evanston, Sage Hill, Kincora, Nolan Hill, and Symons Valley."
        },
        {
          question: "8. Does Blowers & Grafton have patio seating?",
          answer: "Yes. Our Creekside location features a spacious outdoor patio - complete with an outdoor firepit - perfect for enjoying East Coast favourites during Calgary's warmer months."
        },
        {
          question: "9. Is Creekside a family-friendly location?",
          answer: "Absolutely. With free parking, a relaxed atmosphere, a dedicated kids' menu, and plenty of space, B&G Creekside is a favourite family restaurant for NW Calgary - great for weeknight dinners, birthdays, and weekend get-togethers."
        },
        {
          question: "10. Do you offer gluten-friendly options?",
          answer: "Yes. We offer a variety of gluten-friendly dishes - visit our Gluten-Friendly Menu page to explore the options, and let your server know about any allergies so our Creekside kitchen can take extra care. (Please note we're not a dedicated gluten-free facility.)"
        },
        {
          question: "11. Do you offer takeout or delivery?",
          answer: "Yes. Blowers & Grafton Creekside offers both takeout and delivery. Place your order through our Order Now page, powered by SkipTheDishes - Halifax street food delivered right to your door in NW Calgary."
        },
        {
          question: "12. Can I book large groups or private events?",
          answer: "Absolutely. From birthday celebrations and holiday parties to corporate events, our Creekside team loves hosting groups. Visit our Group Bookings page to submit an enquiry."
        },
        {
          question: "13. What is Hali Hour?",
          answer: "Hali Hour is our signature daily happy hour at Creekside - served twice a day, 2 PM - 5 PM and 9 PM until close, dine-in only. Visit our Hali Hour page to see the full lineup of food and drink specials."
        }
      ];
    case "shawnessy":
      return [
        {
          question: "1. Why visit Blowers & Grafton Shawnessy?",
          answer: "Blowers & Grafton Shawnessy brings authentic East Coast hospitality, handcrafted comfort food, live music, and signature Halifax favourites to the heart of Calgary's Shawnessy community."
        },
        {
          question: "2. Is Blowers & Grafton one of the best restaurants in Shawnessy Calgary?",
          answer: "Yes. Blowers & Grafton Shawnessy is known for its welcoming atmosphere, East Coast-inspired menu, spacious patio, and exceptional hospitality, making it a favourite dining destination in the area."
        },
        {
          question: "3. Do you offer family-friendly dining?",
          answer: (
            <span>
              Absolutely. Our relaxed atmosphere, diverse menu, and spacious seating make Blowers & Grafton a great choice for <strong className="text-stone-950 font-semibold">family restaurants in Shawnessy</strong>, whether you're dining with kids or gathering with friends.
            </span>
          )
        },
        {
          question: "4. Can I book a table online?",
          answer: "Yes. Reserve your table online and enjoy authentic East Coast dining, daily Hali Hour, and signature hospitality at our Shawnessy location."
        },
        {
          question: "5. Can I make a reservation online?",
          answer: "Yes. You can reserve your table at Blowers & Grafton Shawnessy anytime through our Book Your Table page reservations are handled through OpenTable. Walk-ins are always welcome too."
        },
        {
          question: "6. Is parking available?",
          answer: "Yes. Blowers & Grafton Shawnessy offers plenty of free on-site parking at Shawnessy Towne Centre and if the main lot fills up, there's additional parking available right next door."
        },
        {
          question: "7. Can I get to Blowers & Grafton Shawnessy by C-Train?",
          answer: "Yes. We're just steps from Shawnessy LRT Station on the CTrain Red Line - hop off the train and walk right over. It's one of the easiest B&G locations to reach by Calgary Transit."
        },
        {
          question: "8. Does Blowers & Grafton have patio seating?",
          answer: "Yes. Our Shawnessy location is known for its large outdoor patio - one of the best spots in south Calgary to enjoy East Coast eats and drinks during the warmer months."
        },
        {
          question: "9. Is Shawnessy a family-friendly location?",
          answer: "Absolutely. With a dedicated kids' menu, free parking, and a spacious layout, B&G Shawnessy is a go-to family restaurant for south Calgary communities like Shawnessy, Somerset, Bridlewood, Evergreen, and Millrise."
        },
        {
          question: "10. Do you offer gluten-friendly options?",
          answer: "Yes. We offer a wide range of gluten-friendly dishes - visit our Gluten-Friendly Menu page to explore the options, and let your server know about any allergies so our Shawnessy kitchen can take extra care. (Please note we're not a dedicated gluten-free facility.)"
        },
        {
          question: "11. Do you offer takeout or delivery?",
          answer: "Yes. Blowers & Grafton Shawnessy offers both takeout and delivery. Place your order through our Order Now page, powered by SkipTheDishes - Halifax street food delivered anywhere in south Calgary."
        },
        {
          question: "12. Can I book large groups or private events?",
          answer: "Absolutely. Shawnessy is one of our best-equipped locations for big celebrations - we've comfortably hosted groups of 50+. Visit our Group Bookings page to submit an enquiry for your birthday, corporate event, or special occasion."
        },
        {
          question: "13. What is Hali Hour?",
          answer: "Hali Hour is our signature daily happy hour at Shawnessy - served twice a day, 2 PM - 5 PM and 9 PM until close, dine-in only. Visit our Hali Hour page to see the full lineup of food and drink specials."
        }
      ];
    case "whyte-ave":
      return [
        {
          question: "1. Why visit Blowers & Grafton Whyte Ave?",
          answer: "Blowers & Grafton Whyte Ave brings authentic East Coast hospitality, handcrafted comfort food, and signature Halifax favourites to Edmonton's historic Whyte Avenue district."
        },
        {
          question: "2. Is Blowers & Grafton one of the best restaurants in Whyte Ave?",
          answer: "Yes. Blowers & Grafton Whyte Ave is known for its welcoming atmosphere, East Coast-inspired menu, and lively location, making it a favourite dining destination on Whyte Avenue."
        },
        {
          question: "3. Is Blowers & Grafton a good choice for family dining?",
          answer: (
            <span>
              Absolutely. With a relaxed atmosphere, diverse menu, and welcoming service, we're a great option for <strong className="text-stone-950 font-semibold">family restaurants in Edmonton</strong>, whether you're dining with kids or meeting up with friends.
            </span>
          )
        },
        {
          question: "4. Can I book a table online?",
          answer: "Yes. Reserve your table online and enjoy authentic East Coast dining, daily Hali Hour, and signature hospitality at our Whyte Ave location."
        },
        {
          question: "5. Can I book a table online at Blowers & Grafton on Whyte Ave?",
          answer: "Yes. Reserve your table in seconds through our Book Your Table page, which connects you to our OpenTable booking for the Whyte Ave location. Walk-ins are always welcome, but Old Strathcona gets lively on weekends and live-music nights, so booking ahead is the safest bet."
        },
        {
          question: "6. Is there parking near the Whyte Ave location?",
          answer: "Yes there's metered street parking along Whyte Avenue (82 Ave) and the surrounding side streets, plus several nearby public parking lots in Old Strathcona. The location is also well served by Edmonton Transit (ETS) buses on 82 Avenue, so transit is an easy option on busy district nights."
        },
        {
          question: "7. What makes the Whyte Ave location a great spot for a night out?",
          answer: "Absolutely one of Edmonton's best. We're right in the heart of Old Strathcona, Edmonton's most vibrant nightlife and entertainment district, surrounded by theatres, live-music venues, pubs, and independent shops. Kick off or cap off your night on Whyte with East Coast eats, live music every Friday at 8 PM, and Trivia Night every Tuesday at 8 PM."
        },
        {
          question: "8. Is there a patio at the Whyte Ave location?",
          answer: "Yes! Our street-front patio is a favourite for people-watching along one of Edmonton's most iconic avenues. It's seasonal and weather-dependent, so grab a spot on a sunny day and settle in."
        },
        {
          question: "9. Is the Whyte Ave location family-friendly?",
          answer: "Yes, families are always welcome. We're an easy stop for guests from Old Strathcona, Garneau, Queen Alexandra, Ritchie, and the University of Alberta area, with a relaxed atmosphere and a kids' menu alongside our East Coast favourites."
        },
        {
          question: "10. Do you have gluten-friendly options on Whyte Ave?",
          answer: "Yes, Our Gluten-Friendly Menu is available at the Whyte Ave location just let your server know and we'll help you order with confidence."
        },
        {
          question: "11. Can I get takeout or delivery from the Whyte Ave location?",
          answer: "Yes, Order takeout or delivery any time through our Order Now page, powered by SkipTheDishes, and enjoy Halifax street food wherever you are on the south side."
        },
        {
          question: "12. Can I host a group or private event on Whyte Ave?",
          answer: "Absolutely. Whether it's a birthday, team night, or celebration after a show, our Whyte Ave location handles groups with ease. Submit your details on our Group Bookings page and we'll tailor a menu for your crew."
        },
        {
          question: "13. When is Hali Hour at the Whyte Ave location?",
          answer: "Our signature Hali Hour runs twice daily, every day from 2 PM to 5 PM and again from 9 PM until close. It's dine-in only; check our Hali Hour page for the full lineup of food and drink deals."
        }
      ];
    case "windermere":
      return [
        {
          question: "1. Why visit Blowers & Grafton Windermere?",
          answer: "Blowers & Grafton Windermere brings authentic East Coast hospitality, handcrafted comfort food, and signature Halifax favourites to Edmonton's vibrant Windermere community."
        },
        {
          question: "2. Is Blowers & Grafton one of the best restaurants in Windermere?",
          answer: "Yes. Blowers & Grafton Windermere is known for its welcoming atmosphere, East Coast-inspired menu, and exceptional hospitality, making it a favourite dining destination in the area."
        },
        {
          question: "3. Do you offer family-friendly dining?",
          answer: (
            <span>
              Absolutely. Our relaxed atmosphere, spacious seating, and diverse menu make us one of the preferred <strong className="text-stone-950 font-semibold">family restaurants in Windermere</strong> for casual lunches, dinners, and group gatherings.
            </span>
          )
        },
        {
          question: "4. Are kids welcome at Blowers & Grafton Windermere?",
          answer: (
            <span>
              Absolutely. Kids are always welcome at Blowers & Grafton. Our welcoming atmosphere, family-friendly menu, and East Coast hospitality make us a great choice for anyone searching for <strong className="text-stone-950 font-semibold">family friendly restaurants near me</strong>, whether you're joining us for lunch, dinner, or a family celebration.
            </span>
          )
        },
        {
          question: "5. Do you take online reservations at the Windermere location?",
          answer: "Yes. Head to our Book Your Table page to reserve at Windermere through OpenTable. It's a busy Southwest Edmonton spot, so reserving ahead is smart especially on Friday live-music nights and Sunday game days."
        },
        {
          question: "6. Is parking available at the Windermere location?",
          answer: "Yes, there's plenty of free on-site parking in the Currents of Windermere shopping centre lot right outside our doors, with easy access from Anthony Henday Drive and Terwillegar Drive. Edmonton Transit (ETS) routes 716, 717, and 718 also serve the Windermere area."
        },
        {
          question: "7. Which Southwest Edmonton communities does the Windermere location serve?",
          answer: "Our Windermere location is the go-to East Coast spot for Southwest Edmonton, welcoming guests from Windermere, Ambleside, Keswick, Glenridding Heights, and Hays Ridge, all within the Currents of Windermere shopping and entertainment hub."
        },
        {
          question: "8. Does the Windermere location have a patio?",
          answer: "Yes! Our large side patio features a fire pit and is dog-friendly, making it one of the most relaxing outdoor dining spots in the area during patio season."
        },
        {
          question: "9. Is Blowers & Grafton Windermere good for families?",
          answer: "Absolutely. Families from across Southwest Edmonton Windermere, Ambleside, Keswick, and Glenridding make us a regular stop, with a welcoming atmosphere, weekend brunch, and a kids' menu."
        },
        {
          question: "10. Are there gluten-friendly choices at Windermere?",
          answer: "Yes. Our Gluten-Friendly Menu is available at Windermere; let your server know your needs and we'll guide you through the options."
        },
        {
          question: "11. How do I order takeout or delivery from Windermere?",
          answer: "Easy use our Order Now page, powered by SkipTheDishes, to bring Halifax street food straight to your door anywhere in Southwest Edmonton."
        },
        {
          question: "12. Can I book a group or private event at Windermere?",
          answer: "Yes. From birthday parties to team celebrations, our Windermere location caters to groups. Fill out the form on our Group Bookings page and we'll build a menu to match."
        },
        {
          question: "13. What are the Hali Hour times at Windermere?",
          answer: "Hali Hour is served twice every day 2 PM–5 PM and 9 PM until close, dine-in only. See our Hali Hour page for all the food and drink specials."
        }
      ];
    case "red-deer":
      return [
        {
          question: "1. What makes Blowers & Grafton one of the best restaurants in Red Deer?",
          answer: "Blowers & Grafton Red Deer combines authentic East Coast flavours, handcrafted comfort food, signature Halifax favourites, and a welcoming atmosphere, making it a popular dining destination for locals and visitors alike."
        },
        {
          question: "2. Is Blowers & Grafton a good place for family dining?",
          answer: (
            <span>
              Yes. With a relaxed atmosphere, spacious seating, and a menu that offers something for everyone, we're one of the preferred <strong className="text-stone-950 font-semibold">family restaurants in Red Deer</strong> for casual lunches, dinners, and celebrations.
            </span>
          )
        },
        {
          question: "3. What are some of the must-try dishes at Blowers & Grafton Red Deer?",
          answer: "Guests love our Original Halifax Donair, Garlic Fingers, Mini Lobster Rolls, wings, handcrafted burgers, and East Coast-inspired Fish & Chips."
        },
        {
          question: "4. Can I order takeout or book a table online?",
          answer: "Absolutely. You can order takeout or reserve your table online to enjoy your favourite East Coast dishes whenever it suits you."
        },
        {
          question: "5. Can I reserve a table at the new Red Deer location online?",
          answer: "Yes. Book through our Book Your Table page, which links to OpenTable for Red Deer. As one of our newest locations, we're busy reserving ahead is the best way to lock in your spot."
        },
        {
          question: "6. Is there parking at the Red Deer location?",
          answer: "Yes, there's ample free parking on-site at our 50 Avenue location, so it's an easy stop whether you're running errands or meeting friends for dinner. Red Deer Transit also serves the 50 Avenue corridor nearby."
        },
        {
          question: "7. Is the Red Deer location new?",
          answer: "Yes! Blowers & Grafton Red Deer opened in November 2025 and is one of our newest spots, bringing authentic Halifax street food and East Coast hospitality to central Alberta for the very first time. Come see what all the buzz is about on 50 Avenue."
        },
        {
          question: "8. Does the Red Deer location have a patio?",
          answer: "Yes, our Red Deer location has a patio that's a favourite in the warmer months. It's seasonal, so watch for opening once the weather warms up."
        },
        {
          question: "9. Is Blowers & Grafton Red Deer family-friendly?",
          answer: "Absolutely. We're a welcoming, central stop for families from across Red Deer and central Alberta, including nearby communities like Sylvan Lake, Blackfalds, Lacombe, and Penhold, with a lively atmosphere and a kids' menu."
        },
        {
          question: "10. Do you offer gluten-friendly food in Red Deer?",
          answer: "Yes. Our Gluten-Friendly Menu is available in Red Deer just ask your server and we'll help you order."
        },
        {
          question: "11. Can I get takeout or delivery in Red Deer?",
          answer: "Yes. Order through our Order Now page, powered by SkipTheDishes, for East Coast favourites delivered across Red Deer."
        },
        {
          question: "12. Can I book a group or event at the Red Deer location?",
          answer: "Yes. Our Red Deer location welcomes groups and celebrations submit your details on our Group Bookings page and we'll take care of the rest."
        },
        {
          question: "13. When can I catch Hali Hour in Red Deer?",
          answer: "Every day, twice a day 2 PM - 5 PM and 9 PM until close, dine-in only. Visit our Hali Hour page for the full menu of deals, and join us Mondays at 9 PM for Music Bingo."
        }
      ];
    case "sherwood-park":
      return [
        {
          question: "1. Is Blowers & Grafton a good place for family dining in Sherwood Park?",
          answer: (
            <span>
              Absolutely. With a welcoming atmosphere, spacious seating, and a menu full of East Coast favourites, we're proud to be one of the preferred <strong className="text-stone-950 font-semibold">family restaurants in Sherwood Park</strong> for everyday dining and celebrations.
            </span>
          )
        },
        {
          question: "2. Do you offer lunch at your Sherwood Park location?",
          answer: (
            <span>
              Yes. Whether you're taking a break from work or shopping nearby, Blowers & Grafton is a popular choice for <strong className="text-stone-950 font-semibold">restaurants for lunch in Sherwood Park</strong>, offering handcrafted burgers, donairs, seafood favourites, and daily specials.
            </span>
          )
        },
        {
          question: "3. Are you a good option if I'm searching for family restaurants near me?",
          answer: (
            <span>
              Yes. Guests looking for <strong className="text-stone-950 font-semibold">family restaurants near me</strong> choose Blowers & Grafton Sherwood Park for our relaxed atmosphere, generous portions, and welcoming East Coast hospitality.
            </span>
          )
        },
        {
          question: "4. What are the most popular dishes at Blowers & Grafton Sherwood Park?",
          answer: "Some guest favourites include the Original Halifax Donair, Garlic Fingers, Mini Lobster Rolls, Fish & Chips, handcrafted burgers, wings, and our daily Hali Hour specials."
        },
        {
          question: "5. Is online booking available at the Sherwood Park location?",
          answer: "Yes. Reserve your table through our Book Your Table page via OpenTable. Game nights and weekends fill up fast in Emerald Hills, so booking ahead is recommended."
        },
        {
          question: "6. Where do I park at the Sherwood Park location?",
          answer: "Right out front there's ample free on-site parking in the Emerald Hills Centre lot, and if the main lot is full, there's plenty more parking nearby. Strathcona County Transit also serves the Emerald Hills area."
        },
        {
          question: "7. Does the Sherwood Park location serve Strathcona County?",
          answer: "Yes! We're proud to bring Halifax street food to Strathcona County, located in the bustling Emerald Hills Centre alongside retailers like Sephora, Sport Chek, and Atmosphere the perfect stop during a shopping trip or a night out."
        },
        {
          question: "8. Is there a patio at Sherwood Park?",
          answer: "Yes, our Sherwood Park location has outdoor patio seating that's a great spot to relax when the weather's warm."
        },
        {
          question: "9. Is Blowers & Grafton Sherwood Park family-friendly?",
          answer: "Absolutely. Families across Strathcona County - from Emerald Hills, Summerwood, Aspen Trails, and Clarkdale Meadows - love our bright, spacious room and kids' menu, making us an easy family outing."
        },
        {
          question: "10. Do you have gluten-friendly options in Sherwood Park?",
          answer: "Yes. Ask your server about our Gluten-Friendly Menu, available at the Sherwood Park location."
        },
        {
          question: "11. Can I order takeout or delivery in Sherwood Park?",
          answer: "Yes. Use our Order Now page, powered by SkipTheDishes, to get East Coast comfort food delivered across Strathcona County."
        },
        {
          question: "12. Can I host a group or private event in Sherwood Park?",
          answer: "Yes. Our Sherwood Park location is well suited to groups, from birthdays to team events. Reach out through our Group Bookings page to plan yours."
        },
        {
          question: "13. What time is Hali Hour in Sherwood Park?",
          answer: "Twice daily, every day 2 PM - 5 PM and 9 PM until close, dine-in only. See our Hali Hour page for details."
        }
      ];
    case "lethbridge":
      return [
        {
          question: "1. Why should I visit Blowers & Grafton Lethbridge?",
          answer: (
            <span>
              Blowers & Grafton Lethbridge combines authentic East Coast flavours, handcrafted comfort food, and welcoming hospitality, making us one of the favourite <strong className="text-stone-950 font-semibold">restaurants in Lethbridge</strong> for locals and visitors alike.
            </span>
          )
        },
        {
          question: "2. Is Blowers & Grafton suitable for special occasions?",
          answer: (
            <span>
              Absolutely. Whether you're planning a date night, celebrating with friends, or enjoying an evening out, our inviting atmosphere makes us one of the popular <strong className="text-stone-950 font-semibold">fancy restaurants in Lethbridge</strong> for a relaxed yet memorable dining experience.
            </span>
          )
        },
        {
          question: "3. Is Blowers & Grafton a good choice if I'm searching for family restaurants near me?",
          answer: (
            <span>
              Yes. Guests searching for <strong className="text-stone-950 font-semibold">family restaurants near me</strong> choose Blowers & Grafton Lethbridge for our welcoming atmosphere, generous portions, and menu that offers something for everyone.
            </span>
          )
        },
        {
          question: "4. What are some must-try dishes at Blowers & Grafton Lethbridge?",
          answer: "Our guests love the Original Halifax Donair, Garlic Fingers, Mini Lobster Rolls, Fish & Chips, handcrafted burgers, wings, and our signature Hali Hour specials."
        },
        {
          question: "5. Can I make a reservation online at the Lethbridge location?",
          answer: "Yes. Book your table through our Book Your Table page, powered by OpenTable, for our Mayor Magrath Drive location. Walk-ins are welcome too."
        },
        {
          question: "6. Is there parking at the Lethbridge location?",
          answer: "Yes, there's free on-site parking right at our Mayor Magrath Drive South location, so it's a simple, convenient stop. Lethbridge Transit cityLINK buses also serve the Mayor Magrath corridor nearby."
        },
        {
          question: "7. What's nearby the Lethbridge location on Mayor Magrath Drive?",
          answer: "We're right on the Mayor Magrath Drive South dining and shopping corridor, close to Coulee Creek Common and just a short drive from Lethbridge College. Henderson Lake Park, with its walking trails and golf course, is nearby too perfect for a stroll before or after your meal."
        },
        {
          question: "8. Does the Lethbridge location have a patio?",
          answer: "Yes, our patio is spacious and pet-friendly, a favourite for warm-weather dining on the south side."
        },
        {
          question: "9. Is Blowers & Grafton Lethbridge family-friendly?",
          answer: "Absolutely. Families from across south Lethbridge including Southgate, Tartan, Ridgewood, and Lakeview enjoy our welcoming atmosphere and kids' menu."
        },
        {
          question: "10. Are gluten-friendly options available in Lethbridge?",
          answer: "Yes. Our Gluten-Friendly Menu is available in Lethbridge; let your server know and we'll help you choose."
        },
        {
          question: "11. How do I get takeout or delivery in Lethbridge?",
          answer: "Order through our Order Now page, powered by SkipTheDishes, for Halifax street food delivered across Lethbridge."
        },
        {
          question: "12. Can I book a group or private event in Lethbridge?",
          answer: "Yes. Our Lethbridge location is a great choice for birthdays, holiday parties, and group celebrations. Get started on our Group Bookings page."
        },
        {
          question: "13. When is Hali Hour in Lethbridge?",
          answer: "Every day, twice a day 2 PM - 5 PM and 9 PM until close, dine-in only. Check our Hali Hour page for the full lineup."
        }
      ];
    case "medicine-hat":
      return [
        {
          question: "1. What makes Blowers & Grafton one of the best restaurants in Medicine Hat?",
          answer: (
            <span>
              Blowers & Grafton Medicine Hat combines authentic East Coast flavours, handcrafted comfort food, and genuine hospitality, making it a favourite destination for locals and visitors alike.
            </span>
          )
        },
        {
          question: "2. Is Blowers & Grafton family friendly?",
          answer: (
            <span>
              Absolutely. Our welcoming atmosphere, spacious seating, and diverse menu make us one of the best <strong className="text-stone-950 font-semibold">family restaurants in Medicine Hat</strong> for casual lunches, dinners, celebrations, and gatherings.
            </span>
          )
        },
        {
          question: "3. Do you serve Fish & Chips at your Medicine Hat location?",
          answer: "Yes. Our menu features authentic East Coast favourites, including our signature Fish & Chips, alongside Mini Lobster Rolls, Garlic Fingers, donairs, burgers, wings, and more. It's one of the must-try dishes for guests visiting Blowers & Grafton Medicine Hat."
        },
        {
          question: "4. Can I reserve a table or order takeout?",
          answer: "Yes. Reserve your table online or order takeout to enjoy your favourite East Coast dishes whenever it suits you."
        },
        {
          question: "5. Can I book a table online in Medicine Hat?",
          answer: "Yes. Reserve through our Book Your Table page, which connects to OpenTable for our Medicine Hat location. Booking ahead is a good idea on live-music and karaoke nights."
        },
        {
          question: "6. Is parking available at the Medicine Hat location?",
          answer: "Yes, there's free on-site parking at our Carry Drive SE location, making it an easy stop any day of the week. Medicine Hat Transit also serves the Carry Drive area nearby."
        },
        {
          question: "7. What can I expect at the Medicine Hat location?",
          answer: "A true taste of the East Coast right here in the Hat. We're a lively community gathering place on Carry Drive SE, serving Halifax donairs, garlic fingers, lobster rolls, and fish & chips, with live music on Saturdays at 8 PM, Karaoke on Fridays at 9 PM, and family-friendly Family Music on Fridays from 2:30–4:30 PM."
        },
        {
          question: "8. Does the Medicine Hat location have a patio?",
          answer: "Yes, our patio is a great place to enjoy East Coast eats and drinks outdoors in the warmer months."
        },
        {
          question: "9. Is Blowers & Grafton Medicine Hat family-friendly?",
          answer: "Absolutely. Families from across southeast Medicine Hat including Southridge, Ross Glen, Southlands, and Saamis Heights are always welcome, and our Friday afternoon Family Music sets the vibe for all ages."
        },
        {
          question: "10. Do you offer gluten-friendly options in Medicine Hat?",
          answer: "Yes. Our Gluten-Friendly Menu is available in Medicine Hat; just let your server know."
        },
        {
          question: "11. Can I order takeout or delivery in Medicine Hat?",
          answer: "Yes. Order through our Order Now page, powered by SkipTheDishes, for delivery across Medicine Hat."
        },
        {
          question: "12. Can I host a group or event in Medicine Hat?",
          answer: "Yes. Our Medicine Hat location welcomes groups and celebrations of all kinds. Plan yours on our Group Bookings page."
        },
        {
          question: "13. What are the Hali Hour times in Medicine Hat?",
          answer: "Twice a day, every day 2 PM–5 PM and 9 PM until close, dine-in only. See our Hali Hour page for all the specials."
        }
      ];
    case "lloydminster":
      return [
        {
          question: "1. What makes Blowers & Grafton different from other restaurants in Lloydminster?",
          answer: (
            <span>
              Blowers & Grafton brings authentic East Coast hospitality, handcrafted comfort food, signature Halifax favourites, and a welcoming atmosphere unlike anywhere else in Lloydminster.
            </span>
          )
        },
        {
          question: "2. Do you serve Fish & Chips?",
          answer: (
            <span>
              Yes. Our menu features East Coast-inspired favourites, including <strong className="text-stone-950 font-semibold">Fish and Chips in Lloydminster</strong>, alongside donairs, burgers, wings, Garlic Fingers, and Mini Lobster Rolls.
            </span>
          )
        },
        {
          question: "3. Is Blowers & Grafton family friendly?",
          answer: "Absolutely. Whether you're visiting for lunch, dinner, or a celebration, our welcoming atmosphere and diverse menu make us a great choice for families."
        },
        {
          question: "4. Can I order takeout or reserve a table online?",
          answer: "Yes. You can easily order takeout or reserve your table online to enjoy your favourite East Coast dishes whenever it suits you."
        },
        {
          question: "5. Can I reserve a table online at the new Lloydminster location?",
          answer: "Yes. Book directly through our Book Your Table page, which takes you straight to OpenTable for Lloydminster. As our newest location, we're popular reserving ahead is recommended."
        },
        {
          question: "6. Is there parking at the Lloydminster location?",
          answer: "Yes, there's plenty of free on-site parking in the Cornerstone Lloydminster Shopping Centre lot, right alongside Walmart, Sobeys, and Canadian Tire."
        },
        {
          question: "7. Is the Lloydminster location new?",
          answer: "Yes! Blowers & Grafton Lloydminster opened in October 2025 and is our newest location, dropping anchor in the bustling Cornerstone Lloydminster Shopping Centre. It's the perfect pit stop during a shopping trip in the border city."
        },
        {
          question: "8. Does the Lloydminster location have a patio?",
          answer: "Yes, our Lloydminster location has a patio that guests love in the summer months. It's seasonal, so watch for opening once the weather warms."
        },
        {
          question: "9. Is Blowers & Grafton Lloydminster family-friendly?",
          answer: "Absolutely. We're a welcoming spot for families from right across Lloydminster on both the Alberta and Saskatchewan sides of the border, with a lively atmosphere and a kids' menu."
        },
        {
          question: "10. Are gluten-friendly options available in Lloydminster?",
          answer: "Yes. Our Gluten-Friendly Menu is available in Lloydminster; let your server know your needs and we'll help you order."
        },
        {
          question: "11. Can I get takeout or delivery in Lloydminster?",
          answer: "Yes. Order through our Order Now page, powered by SkipTheDishes, for Halifax street food delivered across Lloydminster."
        },
        {
          question: "12. Can I book a group or event in Lloydminster?",
          answer: "Yes. Our Lloydminster location welcomes group bookings and celebrations including the seasonal events we're becoming known for. Submit your details on our Group Bookings page."
        },
        {
          question: "13. When is Hali Hour in Lloydminster?",
          answer: "Every day, twice a day 2 PM - 5 PM and 9 PM until close, dine-in only. Visit our Hali Hour page for all the deals, and join us Mondays at 9 PM for Music Bingo."
        }
      ];
    default:
      return [];
  }
};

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
    if (loc.id === "sherwood-park") {
      return [
        { day: "Sunday", time: "10:00 AM – 12:00 AM" },
        { day: "Monday", time: "11:00 AM – 1:00 AM" },
        { day: "Tuesday", time: "11:00 AM – 12:00 AM" },
        { day: "Wednesday", time: "11:00 AM – 12:00 AM" },
        { day: "Thursday", time: "11:00 AM – 12:00 AM" },
        { day: "Friday", time: "11:00 AM – 2:00 AM" },
        { day: "Saturday", time: "10:00 AM – 2:00 AM" }
      ];
    }

    if (loc.id === "lethbridge") {
      return [
        { day: "Sunday", time: "10:00 AM – 10:00 PM" },
        { day: "Monday", time: "11:00 AM – 10:00 PM" },
        { day: "Tuesday", time: "11:00 AM – 10:00 PM" },
        { day: "Wednesday", time: "11:00 AM – 10:00 PM" },
        { day: "Thursday", time: "11:00 AM – 10:00 PM" },
        { day: "Friday", time: "11:00 AM – 12:00 AM" },
        { day: "Saturday", time: "10:00 AM – 12:00 AM" }
      ];
    }

    if (loc.id === "medicine-hat") {
      return [
        { day: "Sunday", time: "10:00 AM – 10:00 PM" },
        { day: "Monday", time: "11:00 AM – 10:00 PM" },
        { day: "Tuesday", time: "11:00 AM – 10:00 PM" },
        { day: "Wednesday", time: "11:00 AM – 10:00 PM" },
        { day: "Thursday", time: "11:00 AM – 10:00 PM" },
        { day: "Friday", time: "11:00 AM – 1:00 AM" },
        { day: "Saturday", time: "10:00 AM – 1:00 AM" }
      ];
    }

    if (loc.id === "lloydminster") {
      return [
        { day: "Sunday", time: "10:00 AM – 1:00 AM" },
        { day: "Monday", time: "11:00 AM – 1:00 AM" },
        { day: "Tuesday", time: "11:00 AM – 12:00 AM" },
        { day: "Wednesday", time: "11:00 AM – 12:00 AM" },
        { day: "Thursday", time: "11:00 AM – 12:00 AM" },
        { day: "Friday", time: "11:00 AM – 2:00 AM" },
        { day: "Saturday", time: "10:00 AM – 2:00 AM" }
      ];
    }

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
          <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-wider text-white uppercase">
            {loc.id === "mission" ? (
              "Blowers & Grafton - Mission"
            ) : loc.id === "windermere" ? (
              "Blowers & Grafton - Windermere"
            ) : loc.id === "red-deer" ? (
              "Blowers & Grafton - Red Deer"
            ) : loc.id === "sherwood-park" ? (
              "Blowers & Grafton - Sherwood Park"
            ) : loc.id === "lethbridge" ? (
              "Blowers & Grafton - Lethbridge"
            ) : loc.id === "medicine-hat" ? (
              "Blowers & Grafton - Medicine Hat"
            ) : loc.id === "lloydminster" ? (
              "Blowers & Grafton - Lloydminster"
            ) : (
              `Blowers & Grafton - ${loc.name}`
            )}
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
            {loc.id === "lloydminster" && (
              <h2 className="font-display font-black text-2xl text-stone-950 uppercase tracking-widest border-b border-stone-200 pb-2">
                B&G LLOYDMINSTER NOW OPEN!
              </h2>
            )}
            <h2 className="font-display font-black text-xl text-stone-950 uppercase tracking-widest">
              HOURS OF OPERATION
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
            {loc.id === "lloydminster" ? (
              <button
                onClick={() => navigate("careers")}
                className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-display font-black text-xs tracking-widest uppercase py-4 transition-all duration-300 shadow-md cursor-pointer block text-center"
              >
                Join Our Team
              </button>
            ) : (
              <button
                onClick={() => navigate("menu")}
                className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-display font-black text-xs tracking-widest uppercase py-4 transition-all duration-300 shadow-md cursor-pointer block text-center"
              >
                See Our Menu
              </button>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 3: EVENTS AT B&G LOCATION */}
      {loc.events && loc.events.length > 0 && (
        <section className="w-full bg-white py-20 border-t border-stone-100">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 space-y-16">
            <div className="text-center space-y-3">
              <h2 className="font-display font-black text-2xl sm:text-4xl text-stone-950 uppercase tracking-widest">
                Events at B&G {loc.name}
              </h2>
              {loc.id === "mission" && (
                <p className="text-xs text-stone-600 max-w-3xl mx-auto leading-relaxed font-sans">
                  Looking for one of the <strong className="text-stone-950">best places to eat in Mission Calgary</strong>? Join us throughout the week for live music, trivia nights, great food, and signature East Coast hospitality.
                </p>
              )}
              {loc.id === "creekside" && (
                <p className="text-xs text-stone-600 max-w-3xl mx-auto leading-relaxed font-sans">
                  Looking for one of the <strong className="text-stone-950">best places to eat in Creekside</strong>? Join us throughout the week for live music, trivia nights, and authentic East Coast hospitality.
                </p>
              )}
              {loc.id === "shawnessy" && (
                <p className="text-xs text-stone-600 max-w-3xl mx-auto leading-relaxed font-sans">
                  Looking for one of the <strong className="text-stone-950">best places to eat in Shawnessy Calgary</strong>? Join us throughout the week for live music, great food, and authentic East Coast hospitality in a welcoming atmosphere for family and friends.
                </p>
              )}
              {loc.id === "whyte-ave" && (
                <p className="text-xs text-stone-600 max-w-3xl mx-auto leading-relaxed font-sans">
                  Looking for <strong className="text-stone-950">casual dining in Edmonton</strong>? Join us throughout the week for live music, trivia nights, great food, and authentic East Coast hospitality at Blowers & Grafton Whyte Ave.
                </p>
              )}
              {loc.id === "windermere" && (
                <p className="text-xs text-stone-600 max-w-3xl mx-auto leading-relaxed font-sans">
                  Looking for <strong className="text-stone-950">casual dining in Windermere</strong>? Join us throughout the week for live music, trivia nights, game-day specials, and authentic East Coast hospitality at Blowers & Grafton Windermere.
                </p>
              )}
              {loc.id === "red-deer" && (
                <p className="text-xs text-stone-600 max-w-3xl mx-auto leading-relaxed font-sans">
                  Looking for one of the <strong className="text-stone-950">best restaurants in Red Deer</strong>? Join us throughout the week for DJ Nights, Music Bingo, great food, and authentic East Coast hospitality at Blowers & Grafton Red Deer.
                </p>
              )}
              {loc.id === "sherwood-park" && (
                <p className="text-xs text-stone-600 max-w-3xl mx-auto leading-relaxed font-sans">
                  Looking for <strong className="text-stone-950">restaurants for lunch in Sherwood Park</strong> or a lively evening out? Join us throughout the week for live music, game-day specials, authentic East Coast flavours, and welcoming hospitality at Blowers & Grafton Sherwood Park.
                </p>
              )}
              {loc.id === "medicine-hat" && (
                <p className="text-xs text-stone-600 max-w-3xl mx-auto leading-relaxed font-sans">
                  Looking for some of the <strong className="text-stone-950">best places to eat in Medicine Hat</strong>? Join us throughout the week for live music, karaoke, family-friendly entertainment, and authentic East Coast hospitality at Blowers & Grafton Medicine Hat.
                </p>
              )}
              {loc.id === "lloydminster" && (
                <p className="text-xs text-stone-600 max-w-3xl mx-auto leading-relaxed font-sans">
                  Looking for one of the <strong className="text-stone-950">best places to eat in Lloydminster</strong>? Join us for Music Bingo, East Coast favourites, and a welcoming atmosphere that makes every visit memorable.
                </p>
              )}
            </div>

            <div className="flex flex-wrap justify-center gap-12 lg:gap-16">
              {loc.events.map((evt, idx) => (
                <div key={idx} className="text-center space-y-4 w-full sm:w-[calc(50%-24px)] md:w-[calc(33.333%-32px)] min-w-[280px] max-w-[340px]">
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
      )}

      {/* SECTION 4: MAKE A RESERVATION WIDGET */}
      <section className="max-w-5xl mx-auto px-4 py-16 text-center">
        <div className="bg-white border border-stone-200 p-8 md:p-12 shadow-sm">
          {loc.id === "red-deer" ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center text-left">
              {/* Left Column: Form */}
              <div className="md:col-span-6 space-y-6">
                <div className="space-y-2">
                  <h3 className="font-display font-black text-base tracking-widest text-stone-950 uppercase text-center md:text-left">
                    Make a Reservation
                  </h3>
                </div>

                {!resSubmitted ? (
                  <form onSubmit={handleReservationSubmit} className="space-y-4">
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

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-display font-black text-xs tracking-widest uppercase py-4 transition-colors cursor-pointer text-center block"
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

              {/* Right Column: Message */}
              <div className="md:col-span-6 space-y-4 md:border-l md:border-stone-200 md:pl-12">
                <h4 className="font-display font-black text-sm tracking-wide text-stone-950 uppercase leading-snug">
                  RED DEER, WE CAN'T WAIT TO SERVE YOU!
                </h4>
                <p className="text-xs text-stone-600 font-sans leading-relaxed">
                  During our opening weeks, we'll have a limited number of reservations available, with plenty of room saved for walk-in guests. We appreciate your patience as we get settled. See you soon!
                </p>
              </div>
            </div>
          ) : (
            <>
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
            </>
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
              {loc.id === "mission" ? (
                <>
                  <p>
                    Make the most of your day with our signature <strong className="text-white">Hali Hour</strong>, served twice daily! Available exclusively for dine-in guests, Hali Hour is your chance to enjoy incredible savings on our Hali favourites. Whether you're looking for <strong className="text-white">casual dining in Mission Calgary</strong> or catching up with friends after work, grab a seat and dive into mouthwatering deals that’ll keep you coming back for more.
                  </p>
                  <p>
                    Join us every day from <strong className="text-white">2 PM – 5 PM</strong> and <strong className="text-white">9 PM until close</strong> to indulge in delicious food and drink specials that highlight the best of Blowers & Grafton.
                  </p>
                  <p>
                    Click the button below to check out our full Hali Hour Menu and start planning your next visit!
                  </p>
                </>
              ) : loc.id === "lethbridge" ? (
                <>
                  <p>
                    Make the most of your day with our signature <strong className="text-white">Hali Hour</strong>, served twice daily! Available exclusively for dine-in guests, Hali Hour is your chance to enjoy incredible savings on our Hali favourites. Whether you're planning a relaxed lunch or exploring <strong className="text-white">places to eat in Lethbridge</strong>, gather your friends, grab a seat, and dive into mouthwatering deals that’ll keep you coming back for more.
                  </p>
                  <p>
                    Join us every day from <strong className="text-white">2 PM – 5 PM</strong> and <strong className="text-white">9 PM until close</strong> to indulge in delicious food and drink specials that highlight the best of Blowers & Grafton.
                  </p>
                  <p>
                    Click the button below to check out our full Hali Hour Menu and start planning your next visit!
                  </p>
                </>
              ) : loc.id === "medicine-hat" ? (
                <>
                  <p>
                    Make the most of your day with our signature <strong className="text-white">Hali Hour</strong>, served twice daily! Available exclusively for dine-in guests, Hali Hour is your chance to enjoy incredible savings on our Hali favourites. Whether you're meeting friends after work or searching for the <strong className="text-white">best restaurants near me</strong>, gather your crew, grab a seat, and dive into mouthwatering deals that’ll keep you coming back for more.
                  </p>
                  <p>
                    Join us every day from <strong className="text-white">2 PM – 5 PM</strong> and <strong className="text-white">9 PM until close</strong> to indulge in delicious food and drink specials that highlight the best of Blowers & Grafton.
                  </p>
                  <p>
                    Click the button below to check out our full Hali Hour Menu and start planning your next visit!
                  </p>
                </>
              ) : loc.id === "lloydminster" ? (
                <>
                  <p>
                    Make the most of your day with our signature <strong className="text-white">Hali Hour</strong>, served twice daily! Available exclusively for dine-in guests, Hali Hour is your chance to enjoy incredible savings on our Hali favourites. Whether you're stopping by after work or searching for <strong className="text-white">restaurants near me in Lloydminster</strong>, gather your friends, grab a seat, and dive into mouthwatering deals that’ll keep you coming back for more.
                  </p>
                  <p>
                    Join us every day from <strong className="text-white">2 PM – 5 PM</strong> and <strong className="text-white">9 PM until close</strong> to indulge in delicious food and drink specials that highlight the best of Blowers & Grafton.
                  </p>
                  <p>
                    Click the button below to check out our full Hali Hour Menu and start planning your next visit!
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Make the most of your day with our signature <strong className="text-white">Hali Hour</strong>, served twice daily! Available exclusively for dine-in guests, Hali Hour is your chance to enjoy incredible savings on our Hali favourites. Gather your friends, grab a seat, and dive into mouthwatering deals that'll keep you coming back for more.
                  </p>
                  <p>
                    Join us every day from <strong className="text-white">2 PM – 5 PM</strong> and <strong className="text-white">9 PM until close</strong> to indulge in delicious food and drink specials that highlight the best of Blowers & Grafton.
                  </p>
                  <p>
                    Click the button below to check out our full Hali Hour Menu and start planning your next visit!
                  </p>
                </>
              )}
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
          <h2 className="font-display font-black text-2xl sm:text-3xl text-stone-950 uppercase tracking-widest">
            {loc.id === "shawnessy" ? (
              "NEWEST CALGARY B&G LOCATION!"
            ) : loc.id === "whyte-ave" ? (
              "EXPERIENCE EAST COAST FLAVOURS AT WHYTE AVE"
            ) : loc.id === "windermere" ? (
              "EXPERIENCE EAST COAST FLAVOURS AT WINDERMERE"
            ) : loc.id === "red-deer" ? (
              "WELCOME TO B&G RED DEER"
            ) : loc.id === "sherwood-park" ? (
              "WELCOME TO B&G SHERWOOD PARK"
            ) : loc.id === "lethbridge" ? (
              "DISCOVER B&G LETHBRIDGE"
            ) : loc.id === "medicine-hat" ? (
              "DISCOVER B&G MEDICINE HAT"
            ) : loc.id === "lloydminster" ? (
              "DISCOVER B&G LLOYDMINSTER"
            ) : (
              `Discover B&G ${loc.name}`
            )}
          </h2>
          {loc.id === "mission" ? (
            <p className="text-xs text-stone-600 font-sans leading-relaxed">
              Blowers & Grafton Mission, located at 2120 4 St SW in Calgary's vibrant Mission district, brings authentic Halifax street food and East Coast hospitality to the heart of the city, making it one of the favourite <strong className="text-stone-950 font-semibold">restaurants in Mission Calgary</strong>. Our cozy and lively space is perfect for enjoying East Coast eats, live music, and a welcoming atmosphere. Easily accessible via 4 Street SW, the restaurant offers convenient street and public parking options, as well as nearby Calgary Transit stops for those traveling by bus. Nestled in a bustling area, Blowers & Grafton Mission is close to popular landmarks like Fourth Street's diverse dining and shopping scene, the scenic Elbow River, and the Repsol Sport Centre. Whether you're a local or visiting Calgary, Blowers & Grafton Mission offers a one-of-a-kind dining experience that captures the true spirit of the East Coast.
            </p>
          ) : loc.id === "creekside" ? (
            <p className="text-xs text-stone-600 font-sans leading-relaxed">
              Blowers & Grafton Creekside, located at 12650 Symons Valley Rd NW in Calgary, is your go-to destination for authentic Halifax street food and East Coast hospitality, making us one of the favourite <strong className="text-stone-950 font-semibold">restaurants in Creekside Calgary</strong>. Nestled in the vibrant Creekside community, our restaurant features a spacious patio perfect for al fresco dining and a lively atmosphere enhanced by live music on select evenings. Enjoy iconic Maritime favourites like the OG Halifax Donair, Garlic Fingers, and Mini Lobster Rolls, all served with our signature warm and welcoming service. Conveniently located near Creekside Shopping Centre, with free parking available in a large, accessible parkade, Blowers & Grafton Creekside is easily reachable via major routes and public transit. Whether you’re a local or just visiting, we’re here to bring the taste and spirit of the East Coast to Calgary, making us one of the <strong className="text-stone-950 font-semibold">popular restaurants in Creekside Calgary</strong>.
            </p>
          ) : loc.id === "shawnessy" ? (
            <p className="text-xs text-stone-600 font-sans leading-relaxed">
              Blowers & Grafton Shawnessy is located at #500, 70 Shawville Blvd SE, Calgary, in the heart of the bustling Shawnessy neighbourhood, making us one of the favourite <strong className="text-stone-950 font-semibold">restaurants in Shawnessy Calgary</strong>. Easily accessible via Macleod Trail, our Shawnessy location offers plenty of free parking in a spacious parkade. Enjoy the best Halifax Street Food in Calgary on our massive patio, often accompanied by live music for an unforgettable experience. Located near Landmark Cinemas Shawnessy and just steps from Shawnessy LRT Station, we're surrounded by attractions like Spruce Meadows and the Shawnessy YMCA. Whether you're stopping by for a bite after shopping or looking to unwind with great food and drinks, we're here to deliver East Coast hospitality for families, friends, and anyone looking for <strong className="text-stone-950 font-semibold">restaurants near Shawnessy Calgary</strong>.
            </p>
          ) : loc.id === "whyte-ave" ? (
            <p className="text-xs text-stone-600 font-sans leading-relaxed">
              Blowers & Grafton Whyte Ave, located at 10550 Whyte Ave NW in Edmonton's historic Old Strathcona district, brings authentic Halifax street food and East Coast hospitality to one of the city's most vibrant areas, making us one of the favourite <strong className="text-stone-950 font-semibold">restaurants in Whyte Ave</strong>. Surrounded by unique shops, theatres, and cultural landmarks, our Whyte Ave location is the perfect stop for a memorable meal, whether you're exploring the neighbourhood or out for a night on the town. With easy access via public transit and plenty of nearby atmosphere, Blowers & Grafton Whyte Ave offers a taste of the East Coast right in the heart of Edmonton, making us a great choice for anyone looking for <strong className="text-stone-950 font-semibold">restaurants near Whyte Ave Edmonton</strong>.
            </p>
          ) : loc.id === "windermere" ? (
            <p className="text-xs text-stone-600 font-sans leading-relaxed">
              Located at 6255 Currents Dr NW in Edmonton's Currents of Windermere shopping centre, Blowers & Grafton brings authentic Halifax street food and warm East Coast hospitality, making us one of the favourite <strong className="text-stone-950 font-semibold">restaurants in Windermere</strong>. Easily accessible via Anthony Henday Drive and Terwillegar Drive, our restaurant is surrounded by popular retailers and entertainment options, making it a convenient and enjoyable dining destination for both locals and visitors.
            </p>
          ) : loc.id === "red-deer" ? (
            <p className="text-xs text-stone-600 font-sans leading-relaxed">
              Blowers & Grafton Red Deer, located at 2079 50 Ave, brings the bold flavours of authentic Halifax street food and East Coast hospitality to the vibrant city, making us one of the favourite <strong className="text-stone-950 font-semibold">restaurants in Red Deer</strong>. Conveniently located with ample parking, our Red Deer spot is close to major shopping, dining, and entertainment destinations—making it an easy stop whether you're out running errands or meeting friends. Whether you're sitting down for a relaxed meal, catching a game, or grabbing a bite on the go, Blowers & Grafton Red Deer delivers a lively, welcoming atmosphere that captures the true spirit of the East Coast. Whether you're making it your first stop during a shopping trip, planning a family outing, or looking for <strong className="text-stone-950 font-semibold">great places to eat in Red Deer</strong>, we're here to deliver a memorable East Coast dining experience.
            </p>
          ) : (
            <p className="text-xs text-stone-600 font-sans leading-relaxed">
              {loc.description}
            </p>
          )}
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
          
          <div className="text-center space-y-3">
            <h2 className="font-display font-black text-2xl sm:text-4xl text-stone-950 uppercase tracking-widest">
              {loc.id === "red-deer" ? "What Our Guests Think" : "What Our Guests Say"}
            </h2>
            {loc.id === "mission" && (
              <p className="text-xs text-stone-600 max-w-3xl mx-auto leading-relaxed font-sans">
                See why guests searching for <strong className="text-stone-950">places to eat near me</strong> continue to choose Blowers & Grafton Mission.
              </p>
            )}
            {loc.id === "creekside" && (
              <p className="text-xs text-stone-600 max-w-3xl mx-auto leading-relaxed font-sans">
                See why guests searching for <strong className="text-stone-950">Fish and Chips near me</strong> continue to choose Blowers & Grafton Creekside for authentic East Coast flavours and warm hospitality.
              </p>
            )}
            {loc.id === "shawnessy" && (
              <p className="text-xs text-stone-600 max-w-3xl mx-auto leading-relaxed font-sans">
                See why guests return for our East Coast favourites, including <strong className="text-stone-950">Fish and Chips in Shawnessy Calgary</strong>, and genuine hospitality.
              </p>
            )}
            {loc.id === "whyte-ave" && (
              <p className="text-xs text-stone-600 max-w-3xl mx-auto leading-relaxed font-sans">
                See why guests return for our East Coast favourites, including <strong className="text-stone-950">Fish and Chips in Edmonton</strong>, and genuine East Coast hospitality.
              </p>
            )}
            {loc.id === "windermere" && (
              <p className="text-xs text-stone-600 max-w-3xl mx-auto leading-relaxed font-sans">
                Discover why guests continue to choose Blowers & Grafton Windermere for authentic East Coast favourites, including our <strong className="text-stone-950">Fish and Chips in Windermere</strong>, and exceptional hospitality.
              </p>
            )}
            {loc.id === "red-deer" && (
              <p className="text-xs text-stone-600 max-w-3xl mx-auto leading-relaxed font-sans">
                See why locals return for authentic East Coast favourites, including <strong className="text-stone-950">Fish and Chips in Red Deer</strong>, and the warm hospitality that makes every visit memorable.
              </p>
            )}
            {loc.id === "sherwood-park" && (
              <p className="text-xs text-stone-600 max-w-3xl mx-auto leading-relaxed font-sans">
                See why guests return for authentic East Coast favourites, including <strong className="text-stone-950">Fish and Chips in Sherwood Park</strong>, and the welcoming hospitality that makes every visit memorable.
              </p>
            )}
            {loc.id === "lethbridge" && (
              <p className="text-xs text-stone-600 max-w-3xl mx-auto leading-relaxed font-sans">
                Discover why guests return for authentic East Coast favourites, including <strong className="text-stone-950">Fish and Chips in Lethbridge</strong>, and the warm hospitality that makes every visit memorable.
              </p>
            )}
            {loc.id === "medicine-hat" && (
              <p className="text-xs text-stone-600 max-w-3xl mx-auto leading-relaxed font-sans">
                See why guests return for authentic East Coast favourites, including <strong className="text-stone-950">Fish and Chips in Medicine Hat</strong>, and the welcoming hospitality that makes every visit memorable.
              </p>
            )}
            {loc.id === "lloydminster" && (
              <p className="text-xs text-stone-600 max-w-3xl mx-auto leading-relaxed font-sans">
                See why guests return for authentic East Coast favourites, including <strong className="text-stone-950">Fish and Chips in Lloydminster</strong>, warm hospitality, and a dining experience inspired by the East Coast.
              </p>
            )}
          </div>

          <div className="relative">
            {/* Ambient Slider arrows */}
            {loc.reviews.length > 4 && (
              <>
                <div className="absolute -left-4 lg:-left-12 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 rounded-full border border-stone-200 text-stone-400 bg-white hover:text-stone-800 transition-all cursor-pointer shadow-xs z-10">
                  <ChevronLeft size={20} />
                </div>
                <div className="absolute -right-4 lg:-right-12 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 rounded-full border border-stone-200 text-stone-400 bg-white hover:text-stone-800 transition-all cursor-pointer shadow-xs z-10">
                  <ChevronRight size={20} />
                </div>
              </>
            )}

            <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto px-2">
              {loc.reviews.map((rev, idx) => (
                <div
                  key={idx}
                  className="bg-stone-50 border border-stone-200 p-6 space-y-5 flex flex-col justify-between shadow-xs w-full sm:w-[calc(50%-12px)] md:w-[calc(33.333%-16px)] lg:w-[calc(25%-18px)] min-w-[260px] max-w-[320px]"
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
            {loc.reviews.length > 4 && (
              <div className="flex items-center justify-center gap-2 pt-10">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-red scale-110 cursor-pointer"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-stone-200 hover:bg-stone-300 cursor-pointer"></span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 7.5: FAQ SECTION */}
      {getLocationFaqs(loc.id).length > 0 && (
        <section className="w-full bg-[#f8f9fa] py-20 border-t border-stone-200">
          <FaqAccordion
            title="Frequently Asked Questions"
            subtitle={`Have questions about our ${loc.name} location? Find answers to our most commonly asked questions below.`}
            items={getLocationFaqs(loc.id)}
          />
        </section>
      )}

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
