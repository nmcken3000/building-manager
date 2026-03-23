import type { Company } from "../types/company";
import http from "./axiosInstance";

export async function getCompanies(): Promise<Company[]> {
  // <Company[]> is the type parameter passed to axios.get.
  // It tells TypeScript what shape to assign to response.data.
  // Company[] means "array of Company" — same as writing Array<Company>.
  const response = await http.get<Company[]>("/api/companies");
  return response.data;
}

export async function getCompanyById(id: number): Promise<Company> {
  // <Company> (no brackets) — response.data is a single Company, not an array.
  const response = await http.get<Company>(`/api/companies/${id}`);
  return response.data;
}
