
export type EventType = 'travel' | 'hotel' | 'sightseeing' | 'industry' | 'fun';

export interface ItineraryItem {
  id: string;
  time: string;
  title: string;
  description: string;
  type: EventType;
}

export interface DayPlan {
  day: number;
  date: string;
  location: string;
  image?: string;
  events: ItineraryItem[];
}

export interface TripStats {
  label: string;
  value: string;
  icon: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
