// Axios service layer for the Buildings feature.
// These functions are called from async thunks in buildingsSlice.ts.
// MSW intercepts these requests in dev; in production they'd hit the real API.

import type { Building } from "../types/building";
import http from "./axiosInstance";

export async function getBuildings(): Promise<Building[]> {
  // axios.get<T> is a generic function — the <Building[]> in angle brackets is a
  // type parameter, not runtime code. It tells TypeScript: "the response body
  // will be shaped like an array of Building objects". TypeScript then types
  // response.data as Building[] automatically, so no manual casting is needed.
  //
  // Building[] means "array of Building". It's shorthand for Array<Building>.
  //
  // Caveat: this is a type assertion, not validation. Axios trusts you that the
  // server returns what you claim. If the shape is wrong at runtime, TypeScript
  // won't catch it — the data just won't match the type you declared.
  const response = await http.get<Building[]>("/api/buildings");
  return response.data;
}

export async function getBuildingById(id: number): Promise<Building> {
  // Same pattern, but we expect a single Building object, not an array.
  // <Building> (no square brackets) tells TypeScript response.data is one item.
  const response = await http.get<Building>(`/api/buildings/${id}`);
  return response.data;
}
