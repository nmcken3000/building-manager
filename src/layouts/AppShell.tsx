// AppShell — the persistent authenticated layout.
// Wraps every protected page with the sidebar, top nav, and a scrollable
// content area. The active child route is rendered via React Router's <Outlet />.

import type { ReactElement } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import TopNav from "./TopNav";
import "./AppShell.scss";

export default function AppShell(): ReactElement {
  return (
    <div className="app-shell">
      {/* Fixed left column */}
      <Sidebar />

      {/* Right column: top bar + scrollable content */}
      <div className="main-area">
        <TopNav />
        <main className="content-area">
          {/*
            <Outlet /> is where React Router renders the matched child route.
            When the URL is /buildings, the <BuildingList /> component renders here.
            When the URL is /buildings/7, <BuildingDetail /> renders here instead.
          */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
