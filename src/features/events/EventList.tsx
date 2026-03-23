import type { ReactElement } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import { useAppDispatch, useAppSelector } from "../../store";
import { fetchEvents } from "../../store/eventsSlice";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";
import PageHeader from "../../components/PageHeader";
import type { EventStatus } from "../../types/event";
import "./EventList.scss";

// Map status values to display labels — keeps the template clean
const statusLabel: Record<EventStatus, string> = {
  upcoming:  "Upcoming",
  live:      "Live",
  past:      "Past",
  cancelled: "Cancelled",
};

export default function EventList(): ReactElement {
  const dispatch = useAppDispatch();
  const { items, loadingList, error } = useAppSelector((state) => state.events);

  useEffect(() => {
    if (items.length === 0) {
      void dispatch(fetchEvents());
    }
  }, [dispatch, items.length]);

  if (loadingList) return <LoadingSpinner label="Loading events…" />;
  if (error)   return <ErrorMessage message={error} onRetry={() => void dispatch(fetchEvents())} />;

  return (
    <div className="event-list">
      <PageHeader
        title="Events"
        subtitle={`${items.length} event${items.length !== 1 ? "s" : ""}`}
      />

      <div className="event-list__table-wrapper">
        <table className="event-list__table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Date</th>
              <th>Location</th>
              <th>Attendees</th>
              <th>Price</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {items.map((event) => (
              <tr key={event.id}>
                <td>
                  <Link to={`/events/${event.id}`} className="event-list__link">
                    {event.title}
                  </Link>
                </td>
                <td>
                  {/* date-fns format: "10 Apr 2026 at 08:30" */}
                  {format(new Date(event.startDate), "d MMM yyyy 'at' HH:mm")}
                </td>
                <td>{event.location}</td>
                <td>{event.attendees} / {event.capacity}</td>
                <td>{event.isFree ? "Free" : `£${event.price}`}</td>
                <td>
                  <span className={`event-list__badge event-list__badge--${event.status}`}>
                    {statusLabel[event.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
