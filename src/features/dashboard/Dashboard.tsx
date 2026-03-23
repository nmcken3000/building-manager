// Dashboard — summary view pulling stats from multiple Redux slices.
// Fetches all feature data on mount and displays headline figures.

import type { ReactElement } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store";
import { fetchBuildings } from "../../store/buildingsSlice";
import { fetchCompanies } from "../../store/companiesSlice";
import { fetchPeople } from "../../store/peopleSlice";
import { fetchSpaces } from "../../store/spacesSlice";
import { fetchEvents } from "../../store/eventsSlice";
import PageHeader from "../../components/PageHeader";
import "./Dashboard.scss";

interface StatCardProps {
  label: string;
  value: number | string;
  linkTo: string;
  loading: boolean;
}

// StatCard is a local sub-component — only used here, so no separate file needed.
function StatCard({ label, value, linkTo, loading }: StatCardProps): ReactElement {
  return (
    <Link to={linkTo} className="dashboard__stat-card">
      <span className="dashboard__stat-value">
        {loading ? "…" : value}
      </span>
      <span className="dashboard__stat-label">{label}</span>
    </Link>
  );
}

export default function Dashboard(): ReactElement {
  const dispatch = useAppDispatch();

  const buildings = useAppSelector((state) => state.buildings);
  const companies = useAppSelector((state) => state.companies);
  const people    = useAppSelector((state) => state.people);
  const spaces    = useAppSelector((state) => state.spaces);
  const events    = useAppSelector((state) => state.events);

  // Fetch all features on mount. The individual list pages will skip the
  // fetch if data is already cached (items.length > 0), so this is safe.
  useEffect(() => {
    void dispatch(fetchBuildings());
    void dispatch(fetchCompanies());
    void dispatch(fetchPeople());
    void dispatch(fetchSpaces());
    void dispatch(fetchEvents());
  }, [dispatch]);

  // Derived stats from event data
  const upcomingEvents = events.items.filter((e) => e.status === "upcoming").length;

  return (
    <div className="dashboard">
      <PageHeader
        title="Dashboard"
        subtitle="Overview of the Building Manager platform"
      />

      <div className="dashboard__stats">
        <StatCard
          label="Building complexes"
          value={buildings.items.length}
          linkTo="/buildings"
          loading={buildings.loading}
        />
        <StatCard
          label="Companies"
          value={companies.items.length}
          linkTo="/companies"
          loading={companies.loading}
        />
        <StatCard
          label="People"
          value={people.items.length}
          linkTo="/people"
          loading={people.loading}
        />
        <StatCard
          label="Spaces"
          value={spaces.items.length}
          linkTo="/spaces"
          loading={spaces.loading}
        />
        <StatCard
          label="Upcoming events"
          value={upcomingEvents}
          linkTo="/events"
          loading={events.loadingList}
        />
      </div>

      {/* Upcoming events preview */}
      {events.items.length > 0 && (
        <section className="dashboard__section">
          <h2 className="dashboard__section-title">Upcoming events</h2>
          <div className="dashboard__event-list">
            {events.items
              .filter((e) => e.status === "upcoming")
              .slice(0, 3)
              .map((event) => (
                <Link
                  key={event.id}
                  to={`/events/${event.id}`}
                  className="dashboard__event-card"
                >
                  <div className="dashboard__event-meta">
                    <span className="dashboard__event-building">
                      {event.buildingComplexName}
                    </span>
                    <span className="dashboard__event-price">
                      {event.isFree ? "Free" : `£${event.price}`}
                    </span>
                  </div>
                  <h3 className="dashboard__event-title">{event.title}</h3>
                  <p className="dashboard__event-location">{event.location}</p>
                </Link>
              ))}
          </div>
        </section>
      )}
    </div>
  );
}
