// Space types — shaped from the top-level items in building-spaces.json
// A Space is a bookable room or area within a BuildingComplex (e.g. a meeting room).

export interface Space {
  id: number;
  name: string;
  description: string;
  location: string;              // e.g. "Republic, E14 2BE"
  rate: number;                  // hourly rate
  cost: number;
  bookingsEnabled: boolean;
  paidMeetingRoom: boolean;
  minTimeOfBooking: number;      // minimum booking duration in minutes
  hostEmail: string;
  image_full_url: string | null;
  thumbnail_full_url: string | null;
  // Flattened from the nested buildingComplex object for convenience
  buildingComplexId: number;
  buildingComplexName: string;
}

export type SpaceSummary = Pick<
  Space,
  'id' | 'name' | 'location' | 'rate' | 'bookingsEnabled' | 'buildingComplexName'
>;
