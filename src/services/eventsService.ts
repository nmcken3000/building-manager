import type { Event } from "../types/event";
import http from "./axiosInstance";

export async function getEvents(): Promise<Event[]> {
  // <Event[]> is the type parameter passed to axios.get.
  // It tells TypeScript what shape to assign to response.data.
  // Event[] means "array of Event" — same as writing Array<Event>.
  const response = await http.get<Event[]>("/api/events");
  return response.data;
}

export async function getEventById(id: number): Promise<Event> {
  // <Event> (no brackets) — response.data is a single Event, not an array.
  const response = await http.get<Event>(`/api/events/${id}`);
  return response.data;
}
