import { http, HttpResponse } from "msw";
import buildingSpacesData from "./building-spaces.json";
import residentsData from "./residents.json";
import peopleData from "./people.json";
import eventsData from "./events.json";
import type { Building } from "../types/building";
import type { Space } from "../types/space";
import type { Company } from "../types/company";
import type { Person } from "../types/person";
import type { Event } from "../types/event";

// MSW intercepts fetch/axios requests in the browser before they hit the network.
// Each handler here replaces what would be a real API endpoint.

const username = import.meta.env.VITE_MOCK_USERNAME as string;
const password = import.meta.env.VITE_MOCK_PASSWORD as string;

/*
 Reference:

  as is about asserting what a value already is
  <T> is about parameterising something so it works with different types

  Rule of thumb: as casts a value. <T> shapes a function or type.

*/

// ---------------------------------------------------------------------------
// Buildings mock data
// The building-spaces.json file contains spaces (meeting rooms) with a nested
// buildingComplex field. We enrich this with additional buildings for the demo.
// ---------------------------------------------------------------------------

const mockBuildings: Building[] = [
  {
    id: 7,
    name: "Republic",
    description:
      "A new innovative workplace focused on making your life easier. At Republic, we've carefully curated an exciting mix of services, events and wellness initiatives.",
    address: "London E14 2BE",
    telephone: "0207 712 0000",
    homepage: "www.republic.london",
    buildings: 4,
    comps: 16,
    restaurants: 6,
    bars: 2,
    logo_full_url: null,
    cover_full_url: null,
  },
  {
    id: 1,
    name: "Chiswick Park",
    description:
      "Be our Guest! Enjoy-Work is the estate management team for Chiswick Park offering a comprehensive quarterly programme of events, sports, learning, clubs and onsite services.",
    address: "Chiswick, London W4 5YA",
    telephone: "0208 636 8080",
    homepage: "https://enjoy-work.com/",
    buildings: 12,
    comps: 65,
    restaurants: 4,
    bars: 1,
    logo_full_url: null,
    cover_full_url: null,
  },
  {
    id: 2,
    name: "Kings Cross Central",
    description:
      "One of London's most ambitious regeneration projects, transforming 67 acres of land north of Kings Cross and St Pancras into a thriving mixed-use neighbourhood.",
    address: "Kings Cross, London N1C 4AG",
    telephone: "0207 014 9200",
    homepage: "https://www.kingscross.co.uk/",
    buildings: 8,
    comps: 42,
    restaurants: 10,
    bars: 4,
    logo_full_url: null,
    cover_full_url: null,
  },
  {
    id: 3,
    name: "London Bridge Quarter",
    description:
      "An award-winning mixed-use development in the heart of London, combining iconic office spaces with retail and public realm.",
    address: "London Bridge, London SE1 2UP",
    telephone: "0207 403 3900",
    homepage: "https://www.londisbridgequarter.com/",
    buildings: 3,
    comps: 28,
    restaurants: 5,
    bars: 2,
    logo_full_url: null,
    cover_full_url: null,
  },
  {
    id: 4,
    name: "Canary Wharf Group",
    description:
      "Europe's premier business district, home to leading financial institutions and innovative companies across 16 million sq ft of office, retail and residential space.",
    address: "Canary Wharf, London E14 5AB",
    telephone: "0207 418 2000",
    homepage: "https://www.canarywharf.com/",
    buildings: 35,
    comps: 120,
    restaurants: 18,
    bars: 6,
    logo_full_url: null,
    cover_full_url: null,
  },
];

// ---------------------------------------------------------------------------
// Spaces: map building-spaces.json entries to the flat Space shape
// ---------------------------------------------------------------------------

// The raw JSON type from the file — only what we actually use
interface RawSpace {
  id: number;
  name: string;
  description: string;
  location: string;
  rate: number;
  cost: number;
  bookingsEnabled: boolean;
  paidMeetingRoom: boolean;
  minTimeOfBooking: number;
  hostEmail: string;
  image_full_url: string | null;
  thumbnail_full_url: string | null;
  buildingComplex: { id: number; name: string } | null;
}

const rawSpaces = buildingSpacesData as unknown as RawSpace[];

const mockSpaces: Space[] = rawSpaces.map((s) => ({
  id: s.id,
  name: s.name,
  description: s.description,
  location: s.location,
  rate: s.rate,
  cost: s.cost,
  bookingsEnabled: s.bookingsEnabled,
  paidMeetingRoom: s.paidMeetingRoom,
  minTimeOfBooking: s.minTimeOfBooking,
  hostEmail: s.hostEmail,
  image_full_url: s.image_full_url,
  thumbnail_full_url: s.thumbnail_full_url,
  // Flatten the nested buildingComplex into two scalar fields
  buildingComplexId: s.buildingComplex?.id ?? 0,
  buildingComplexName: s.buildingComplex?.name ?? "Unknown",
}));

// ---------------------------------------------------------------------------
// Companies: residents.json entries with discriminator "company"
// ---------------------------------------------------------------------------

// The raw JSON type from the file
interface RawCompany {
  id: number;
  name: string;
  description: string | null;
  discriminator: string;
  phone: string | null;
  country: string;
  currency: string;
  connected: number;
  available: number | null;
  provider: boolean;
  image_full_url: string | null;
  thumbnail_full_url: string | null;
  logo_full_url: string | null;
  cover_full_url: string | null;
  building_complex: Array<{ id: number; name: string; address: string }>;
}

const mockCompanies: Company[] = (residentsData as unknown as RawCompany[])
  .filter((r) => r.discriminator === "company")
  .map((r) => ({
    id: r.id,
    name: r.name,
    description: r.description,
    discriminator: "company" as const,
    phone: r.phone,
    country: r.country,
    currency: r.currency,
    connected: r.connected,
    available: r.available,
    provider: r.provider,
    logo_full_url: r.logo_full_url,
    cover_full_url: r.cover_full_url,
    image_full_url: r.image_full_url,
    building_complex: r.building_complex ?? [],
  }));

const mockPeople: Person[] = peopleData as Person[];
const mockEvents: Event[] = eventsData as Event[];

// ---------------------------------------------------------------------------
// Handlers
// ---------------------------------------------------------------------------

export const handlers = [
  // ---- Auth ----------------------------------------------------------------

  // POST /api/auth/login
  http.post("/api/auth/login", async ({ request }) => {
    const body = (await request.json()) as {
      username?: string;
      password?: string;
    };

    if (!body.username || !body.password) {
      return HttpResponse.json(
        { message: "Email and password are required" },
        { status: 400 },
      );
    }

    if (body.username !== username || body.password !== password) {
      return HttpResponse.json(
        { message: "Invalid credentials" },
        { status: 401 },
      );
    }

    return HttpResponse.json({
      access_token: "mock-access-token-building-manager",
      token_type: "bearer",
      expires_in: 3600,
    });
  }),

  // ---- Buildings -----------------------------------------------------------

  // GET /api/buildings
  http.get("/api/buildings", () => {
    return HttpResponse.json(mockBuildings);
  }),

  // GET /api/buildings/:id
  http.get("/api/buildings/:id", ({ params }) => {
    const id = Number(params["id"]);
    const building = mockBuildings.find((b) => b.id === id);
    if (!building) {
      return HttpResponse.json({ message: "Building not found" }, { status: 404 });
    }
    return HttpResponse.json(building);
  }),

  // ---- Spaces --------------------------------------------------------------

  // GET /api/spaces
  http.get("/api/spaces", () => {
    return HttpResponse.json(mockSpaces);
  }),

  // GET /api/spaces/:id
  http.get("/api/spaces/:id", ({ params }) => {
    const id = Number(params["id"]);
    const space = mockSpaces.find((s) => s.id === id);
    if (!space) {
      return HttpResponse.json({ message: "Space not found" }, { status: 404 });
    }
    return HttpResponse.json(space);
  }),

  // ---- Companies -----------------------------------------------------------

  // GET /api/companies
  http.get("/api/companies", () => {
    return HttpResponse.json(mockCompanies);
  }),

  // GET /api/companies/:id
  http.get("/api/companies/:id", ({ params }) => {
    const id = Number(params["id"]);
    const company = mockCompanies.find((c) => c.id === id);
    if (!company) {
      return HttpResponse.json({ message: "Company not found" }, { status: 404 });
    }
    return HttpResponse.json(company);
  }),

  // ---- People --------------------------------------------------------------

  // GET /api/people
  http.get("/api/people", () => {
    return HttpResponse.json(mockPeople);
  }),

  // GET /api/people/:id
  http.get("/api/people/:id", ({ params }) => {
    const id = Number(params["id"]);
    const person = mockPeople.find((p) => p.id === id);
    if (!person) {
      return HttpResponse.json({ message: "Person not found" }, { status: 404 });
    }
    return HttpResponse.json(person);
  }),

  // ---- Events --------------------------------------------------------------

  // GET /api/events
  http.get("/api/events", () => {
    return HttpResponse.json(mockEvents);
  }),

  // GET /api/events/:id
  http.get("/api/events/:id", ({ params }) => {
    const id = Number(params["id"]);
    const event = mockEvents.find((e) => e.id === id);
    if (!event) {
      return HttpResponse.json({ message: "Event not found" }, { status: 404 });
    }
    return HttpResponse.json(event);
  }),
];
