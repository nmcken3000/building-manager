import type { Person } from "../types/person";
import http from "./axiosInstance";

export async function getPeople(): Promise<Person[]> {
  // <Person[]> is the type parameter passed to axios.get.
  // It tells TypeScript what shape to assign to response.data.
  // Person[] means "array of Person" — same as writing Array<Person>.
  const response = await http.get<Person[]>("/api/people");
  return response.data;
}

export async function getPersonById(id: number): Promise<Person> {
  // <Person> (no brackets) — response.data is a single Person, not an array.
  const response = await http.get<Person>(`/api/people/${id}`);
  return response.data;
}
