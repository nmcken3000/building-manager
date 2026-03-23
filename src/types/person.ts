// Person types — stub shape for people/residents within a building complex.
// The real API would return user records; here we use generated stub data.

export interface Person {
  id: number;
  name: string;
  job_title: string | null;
  email: string;
  phone_number: string | null;
  bio: string;
  enabled: boolean;
  companyId: number;
  companyName: string;
  buildingComplexId: number;
  buildingComplexName: string;
  photo_full_url: string | null;
  role: string;  // e.g. "ROLE_USER", "ROLE_SIMPLE_ADMIN"
}

export type PersonSummary = Pick<
  Person,
  'id' | 'name' | 'email' | 'job_title' | 'companyName' | 'enabled'
>;
