import type { Company } from "./company";

export function isCompany(value: unknown): value is Company {
  if (typeof value !== "object" || value === null) return false; // Guard against non-objects and null
  const company = value as Company; // I'm telling TypeScript that you are sure that the value is company.
  return company.discriminator === "company"; // Check the discriminator field to confirm it's a Company
}
