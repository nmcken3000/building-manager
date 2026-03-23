// Event types — stub shape for events hosted at a building complex.

export type EventStatus = 'upcoming' | 'live' | 'past' | 'cancelled';

export interface Event {
  id: number;
  title: string;
  description: string;
  startDate: string;    // ISO 8601 string
  endDate: string;      // ISO 8601 string
  location: string;
  capacity: number;
  attendees: number;
  status: EventStatus;
  isFree: boolean;
  price: number;
  imageUrl: string | null;
  buildingComplexId: number;
  buildingComplexName: string;
  organiserId: number;
  organiserName: string;
}

export type EventSummary = Pick<
  Event,
  'id' | 'title' | 'startDate' | 'location' | 'status' | 'attendees' | 'capacity' | 'isFree'
>;
