// Sidebar — persistent left nav rendered inside AppShell.
// NavLink from React Router adds an "active" class automatically when the
// current URL matches the link's "to" prop. We lean on that for active styles.

import type { ReactElement } from "react";
import { NavLink } from "react-router-dom";

interface NavItem {
  label: string;
  path: string;
  // Unicode emoji used as a lightweight icon — no icon library dependency
  icon: string;
}

// The nav items mirror the feature modules we're building out.
// Add new entries here as new features land.
const navItems: NavItem[] = [
  { label: "Dashboard",  path: "/dashboard",  icon: "◈" },
  { label: "Buildings",  path: "/buildings",  icon: "🏢" },
  { label: "Companies",  path: "/companies",  icon: "🏷️" },
  { label: "People",     path: "/people",     icon: "👤" },
  { label: "Spaces",     path: "/spaces",     icon: "📋" },
  { label: "Events",     path: "/events",     icon: "📅" },
];

export default function Sidebar(): ReactElement {
  return (
    <aside className="sidebar">
      {/* Logo / wordmark */}
      <span className="sidebar__logo">
        <span className="sidebar__logo-mark" aria-hidden="true" />
        <span className="sidebar__logo-text">Building Manager</span>
      </span>

      {/* Navigation links */}
      <nav className="sidebar__nav" aria-label="Main navigation">
        {navItems.map(({ label, path, icon }) => (
          <NavLink
            key={path}
            to={path}
            className="sidebar__link"
            // end prop prevents /buildings matching both /buildings and /buildings/123
            end={path === "/dashboard"}
          >
            <span className="sidebar__link-icon" aria-hidden="true">{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
