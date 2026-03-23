import type { ReactElement } from "react";
import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { format } from "date-fns";
import { useAppDispatch, useAppSelector } from "../../store";
import { fetchEventById, clearSelected } from "../../store/eventsSlice";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";
import PageHeader from "../../components/PageHeader";
import "./EventDetail.scss";

export default function EventDetail(): ReactElement {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { selected, loadingDetail, error } = useAppSelector((state) => state.events);

  useEffect(() => {
    if (id) void dispatch(fetchEventById(Number(id)));
    return () => { dispatch(clearSelected()); };
  }, [dispatch, id]);

  if (loadingDetail) return <LoadingSpinner label="Loading event…" />;
  if (error)     return <ErrorMessage message={error} />;
  if (!selected) return <ErrorMessage message="Event not found." />;

  const e = selected;

  // Calculate attendance percentage for the progress bar
  const attendancePct = e.capacity > 0
    ? Math.round((e.attendees / e.capacity) * 100)
    : 0;

  return (
    <div className="event-detail">
      <PageHeader
        title={e.title}
        subtitle={`${e.buildingComplexName} · ${e.isFree ? "Free" : `£${e.price}`}`}
        actions={
          <Link to="/events" className="event-detail__back">
            ← Back to Events
          </Link>
        }
      />

      <div className="event-detail__grid">
        <section className="event-detail__card event-detail__card--full">
          <h2 className="event-detail__card-title">About</h2>
          <p className="event-detail__description">{e.description}</p>
        </section>

        <section className="event-detail__card">
          <h2 className="event-detail__card-title">When & where</h2>
          <dl className="event-detail__dl">
            <dt>Starts</dt>
            <dd>{format(new Date(e.startDate), "d MMMM yyyy 'at' HH:mm")}</dd>
            <dt>Ends</dt>
            <dd>{format(new Date(e.endDate), "d MMMM yyyy 'at' HH:mm")}</dd>
            <dt>Location</dt>
            <dd>{e.location}</dd>
            <dt>Building</dt>
            <dd>{e.buildingComplexName}</dd>
          </dl>
        </section>

        <section className="event-detail__card">
          <h2 className="event-detail__card-title">Attendance</h2>
          <div className="event-detail__attendance">
            <div className="event-detail__attendance-numbers">
              <span className="event-detail__attendance-count">{e.attendees}</span>
              <span className="event-detail__attendance-capacity">/ {e.capacity} places</span>
            </div>
            <div className="event-detail__progress-bar">
              <div
                className="event-detail__progress-fill"
                style={{ width: `${attendancePct}%` }}
                role="progressbar"
                aria-valuenow={attendancePct}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>
            <p className="event-detail__attendance-pct">{attendancePct}% full</p>
          </div>
        </section>
      </div>
    </div>
  );
}
