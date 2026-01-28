import React from 'react';
import { Plane, Hotel, TreePalm, Factory, PartyPopper, Calendar, MapPin, Info } from 'lucide-react';
import { DayPlan, TripStats } from './types';

export const REGISTRATION_URL = "https://docs.google.com/forms/d/e/1FAIpQLSefAEu-S1G-aTGtEf-e8AVGtrj6x0t-Ir4ZApdqCjv9LziLyg/viewform?usp=publish-editor";

export const TRIP_STATS: TripStats[] = [
  { label: 'Route', value: 'Munnar – Kochi – Wonderla', icon: 'MapPin' },
  { label: 'Dates', value: '3rd – 7th Feb 2026', icon: 'Calendar' },
  { label: 'Purpose', value: 'Industrial Visit & Tour', icon: 'Info' },
];

export const ITINERARY: DayPlan[] = [
  {
    day: 1,
    date: '3rd Feb 2026',
    location: 'Departure',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1200&auto=format&fit=crop',
    events: [
      { id: 'd1-1', time: '07:30 PM', title: 'Grand Departure', description: 'Begin our journey from Arasu Engineering College via luxury AC sleeper coach.', type: 'travel' },
    ]
  },
  {
    day: 2,
    date: '4th Feb 2026',
    location: 'Munnar',
    image: 'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?q=80&w=1200&auto=format&fit=crop',
    events: [
      { id: 'd2-1', time: '', title: 'Arrival & Hotel Check-in', description: 'Morning arrival at the misty tea gardens of Munnar.', type: 'hotel' },
      { id: 'd2-2', time: '', title: 'Tea Museum Visit', description: 'Explore the history and processing of tea in the high ranges.', type: 'sightseeing' },
      { id: 'd2-3', time: '', title: 'Mattupetty Dam', description: 'Boat ride and scenic views of the dam and surrounding meadows.', type: 'sightseeing' },
      { id: 'd2-4', time: '', title: 'Campfire & Dinner', description: 'Unwind with a cozy campfire and music under the stars.', type: 'fun' },
    ]
  },
  {
    day: 3,
    date: '5th Feb 2026',
    location: 'Kochi',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1200&auto=format&fit=crop',
    events: [
      { id: 'd3-1', time: '', title: 'Industrial Visit', description: 'Educational visit to a leading manufacturing plant in Kochi.', type: 'industry' },
      { id: 'd3-2', time: '', title: 'Marine Drive', description: 'Stroll along the iconic Kochi waterfront and enjoy the sea breeze.', type: 'sightseeing' },
      { id: 'd3-3', time: '', title: 'Lulu Mall Expedition', description: 'Free time for shopping and entertainment at Asia’s largest mall.', type: 'fun' },
    ]
  },
  {
    day: 4,
    date: '6th Feb 2026',
    location: 'Wonderla',
    image: 'https://tse3.mm.bing.net/th/id/OIP.ZDw9NpwH0VhWFegyJjP5LAHaEK?pid=Api&P=0&h=180',
    events: [
      { id: 'd4-1', time: '', title: 'Wonderla Adventure', description: 'A full day of thrilling rides and water fun at the amusement park.', type: 'fun' },
      { id: 'd4-2', time: '', title: 'Return Journey', description: 'Boarding buses for the return trip to campus.', type: 'travel' },
    ]
  },
  {
    day: 5,
    date: '7th Feb 2026',
    location: 'Arrival',
    image: 'https://tse4.mm.bing.net/th/id/OIP.2RTVNPWtZ8Bi3qX92alg_AHaE8?pid=Api&P=0&h=180',
    events: [
      { id: 'd5-1', time: '06:00 AM', title: 'Homecoming', description: 'Safe arrival back at campus with lifelong memories.', type: 'travel' },
    ]
  }
];

export const PACKING_LIST = {
  munnar: ["Warm jacket/sweater", "Comfortable walking shoes", "Moisturizer", "Scarf"],
  kochi: ["Breathable cotton clothes", "Sunscreen", "Cap/Sunglasses"],
  wonderla: ["Swimwear (Polyester/Nylon)", "Change of clothes", "Towel"],
  general: ["ID Card (Mandatory)", "Personal medicines", "Power bank", "Reusable water bottle"]
};

export const TRIP_RULES = [
  "Strict adherence to schedule is mandatory.",
  "Alcohol and smoking are strictly prohibited.",
  "Always move in groups; inform coordinators before leaving.",
  "Keep the bus and surroundings clean."
];

export const getIcon = (type: string) => {
  switch (type) {
    case 'travel': return <Plane className="w-5 h-5" />;
    case 'hotel': return <Hotel className="w-5 h-5" />;
    case 'sightseeing': return <TreePalm className="w-5 h-5" />;
    case 'industry': return <Factory className="w-5 h-5" />;
    case 'fun': return <PartyPopper className="w-5 h-5" />;
    case 'MapPin': return <MapPin className="w-5 h-5" />;
    case 'Calendar': return <Calendar className="w-5 h-5" />;
    case 'Info': return <Info className="w-5 h-5" />;
    default: return <Info className="w-5 h-5" />;
  }
};

export const getTypeColor = (type: string) => {
  switch (type) {
    case 'travel': return 'bg-sky-100 text-sky-600 border-sky-200';
    case 'hotel': return 'bg-cyan-100 text-cyan-600 border-cyan-200';
    case 'sightseeing': return 'bg-teal-100 text-teal-600 border-teal-200';
    case 'industry': return 'bg-indigo-100 text-indigo-600 border-indigo-200';
    case 'fun': return 'bg-blue-100 text-blue-600 border-blue-200';
    default: return 'bg-slate-100 text-slate-600 border-slate-200';
  }
};