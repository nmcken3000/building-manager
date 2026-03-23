// TopNav — persistent top bar rendered inside AppShell.
// Displays a page title (derived from the current route) and a logout button.

import type { ReactElement } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAppDispatch } from "../store";
import { logout } from "../store/authSlice";

// Map URL path prefixes to human-readable page titles.
// This is simpler than passing the title down as a prop through every route.
function getTitleFromPath(pathname: string): string {
  if (pathname.startsWith("/dashboard")) return "Dashboard";
  if (pathname.startsWith("/buildings")) return "Buildings";
  if (pathname.startsWith("/companies")) return "Companies";
  if (pathname.startsWith("/people"))    return "People";
  if (pathname.startsWith("/spaces"))    return "Spaces";
  if (pathname.startsWith("/events"))    return "Events";
  return "Building Manager";
}

export default function TopNav(): ReactElement {
  const { pathname } = useLocation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  function handleLogout(): void {
    // Dispatch the logout action (clears auth state + sessionStorage),
    // then redirect to login.
    dispatch(logout());
    navigate("/login", { replace: true });
  }

  return (
    <header className="top-nav">
      <h2 className="top-nav__title">{getTitleFromPath(pathname)}</h2>
      <button
        className="top-nav__logout"
        onClick={handleLogout}
        type="button"
      >
        Log out
      </button>
    </header>
  );
}
