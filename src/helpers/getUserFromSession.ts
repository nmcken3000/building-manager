import type { AuthUser } from "../types/auth";

// Read any existing session on first load so the store reflects reality
export function getUserFromSession(): AuthUser | null {
  try {
    const stored = sessionStorage.getItem("user");
    return stored ? (JSON.parse(stored) as AuthUser) : null;
  } catch {
    return null;
  }
}
