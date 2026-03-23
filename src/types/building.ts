// Building types — shaped from the buildingComplex field in building-spaces.json
// A BuildingComplex is the parent entity (e.g. "Republic"); it contains multiple spaces.

export interface Building {
  id: number;
  name: string;
  description: string;
  address: string;
  telephone: string;
  homepage: string;
  // Counts of things associated with this building complex
  buildings: number; // number of physical buildings in the complex
  comps: number; // number of companies (tenants)
  restaurants: number;
  bars: number;
  logo_full_url: string | null;
  cover_full_url: string | null;
}

// Pick<T, Keys> creates a new type from a subset of an existing type's keys.
// Think of it as: "take Building, but only keep these fields".
// The resulting type is entirely derived — if Building changes, BuildingSummary
// updates automatically, so the two can never drift out of sync.
//
// Here we use it to define a lightweight shape for list views. The full Building
// type carries fields like description, homepage, and bars that a table row
// doesn't need. By narrowing to just what's required, any function that accepts
// a BuildingSummary makes its intent explicit: it only needs these six fields,
// not the whole object.
export type BuildingSummary = Pick<
  Building,
  "id" | "name" | "address" | "telephone" | "comps" | "logo_full_url"
>;
