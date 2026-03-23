// Company types — shaped from residents.json (discriminator: "company")
// Each record in residents.json is a company tenant within a building complex.

export interface BuildingComplexRef {
  id: number;
  name: string;
  address: string;
}

export interface Company {
  id: number;
  name: string;
  description: string | null;
  discriminator: 'company';
  phone: string | null;
  country: string;
  currency: string;
  connected: number;           // number of connected users
  available: number | null;
  provider: boolean;           // whether this company is a service provider
  logo_full_url: string | null;
  cover_full_url: string | null;
  image_full_url: string | null;
  building_complex: BuildingComplexRef[];
}

export type CompanySummary = Pick<
  Company,
  'id' | 'name' | 'country' | 'connected' | 'provider' | 'logo_full_url'
>;
