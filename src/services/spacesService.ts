import type { Space } from "../types/space";
import http from "./axiosInstance";

export async function getSpaces(): Promise<Space[]> {
  // <Space[]> is the type parameter passed to axios.get.
  // It tells TypeScript what shape to assign to response.data.
  // Space[] means "array of Space" — same as writing Array<Space>.
  const response = await http.get<Space[]>("/api/spaces");
  return response.data;
}

export async function getSpaceById(id: number): Promise<Space> {
  // <Space> (no brackets) — response.data is a single Space, not an array.
  const response = await http.get<Space>(`/api/spaces/${id}`);
  return response.data;
}
