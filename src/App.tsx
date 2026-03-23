import type { ReactElement } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useAppSelector } from "./store";

// Layouts
import AppShell from "./layouts/AppShell";

// Auth
import LoginPage from "./features/auth/LoginPage";

// Features
import Dashboard from "./features/dashboard/Dashboard";
import BuildingList from "./features/buildings/BuildingList";
import BuildingDetail from "./features/buildings/BuildingDetail";
import CompanyList from "./features/companies/CompanyList";
import CompanyDetail from "./features/companies/CompanyDetail";
import PeopleList from "./features/people/PeopleList";
import PersonDetail from "./features/people/PersonDetail";
import SpaceList from "./features/spaces/SpaceList";
import SpaceDetail from "./features/spaces/SpaceDetail";
import EventList from "./features/events/EventList";
import EventDetail from "./features/events/EventDetail";

// ProtectedRoute redirects unauthenticated users to /login.
// Wrap any route that requires a logged-in user with this component.
function ProtectedRoute({ children }: { children: ReactElement }): ReactElement {
  const { loggedIn } = useAppSelector((state) => state.auth);
  return loggedIn ? children : <Navigate to="/login" replace />;
}

export default function App(): ReactElement {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<LoginPage />} />

        {/*
          Layout route — AppShell wraps all authenticated child routes.
          React Router renders AppShell once, then swaps <Outlet /> for
          whichever child route matches the current URL.
          The ProtectedRoute wrapper redirects to /login if not authenticated.
        */}
        <Route
          element={
            <ProtectedRoute>
              <AppShell />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard"         element={<Dashboard />} />
          <Route path="/buildings"         element={<BuildingList />} />
          <Route path="/buildings/:id"     element={<BuildingDetail />} />
          <Route path="/companies"         element={<CompanyList />} />
          <Route path="/companies/:id"     element={<CompanyDetail />} />
          <Route path="/people"            element={<PeopleList />} />
          <Route path="/people/:id"        element={<PersonDetail />} />
          <Route path="/spaces"            element={<SpaceList />} />
          <Route path="/spaces/:id"        element={<SpaceDetail />} />
          <Route path="/events"            element={<EventList />} />
          <Route path="/events/:id"        element={<EventDetail />} />
        </Route>

        {/* Default: redirect root to /dashboard (or /login if not authed) */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
