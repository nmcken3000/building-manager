import type { ReactElement } from "react";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import ErrorMessage from "../../components/ErrorMessage";
import LoadingSpinner from "../../components/LoadingSpinner";
import PageHeader from "../../components/PageHeader";
import { useAppDispatch, useAppSelector } from "../../store";
import { clearSelected, fetchSpaceById } from "../../store/spacesSlice";
import "./SpaceDetail.scss";

export default function SpaceDetail(): ReactElement {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { selected, loading, error } = useAppSelector((state) => state.spaces);

  useEffect(() => {
    if (id) void dispatch(fetchSpaceById(Number(id)));
    return () => {
      dispatch(clearSelected());
    };
  }, [dispatch, id]);

  if (loading) return <LoadingSpinner label="Loading space…" />;
  if (error) return <ErrorMessage message={error} />;
  if (!selected) return <ErrorMessage message="Space not found." />;

  const s = selected;

  return (
    <div className="space-detail">
      <PageHeader
        title={s.name}
        subtitle={s.buildingComplexName}
        actions={
          <Link to="/spaces" className="space-detail__back">
            ← Back to Spaces
          </Link>
        }
      />

      {s.image_full_url && (
        <img
          className="space-detail__image"
          src={s.image_full_url}
          alt={s.name}
        />
      )}

      <div className="space-detail__grid">
        <section className="space-detail__card space-detail__card--full">
          <h2 className="space-detail__card-title">About</h2>
          <div className="space-detail__description">
            <p>{s.description}</p>
          </div>
        </section>

        <section className="space-detail__card">
          <h2 className="space-detail__card-title">Booking details</h2>
          <dl className="space-detail__dl">
            <dt>Location</dt>
            <dd>{s.location}</dd>
            <dt>Rate</dt>
            <dd>{s.rate === 0 ? "Free" : `£${s.rate}/hr`}</dd>
            <dt>Minimum booking</dt>
            <dd>{s.minTimeOfBooking} minutes</dd>
            <dt>Paid meeting room</dt>
            <dd>{s.paidMeetingRoom ? "Yes" : "No"}</dd>
            <dt>Bookings enabled</dt>
            <dd>{s.bookingsEnabled ? "Yes" : "No"}</dd>
          </dl>
        </section>

        {s.hostEmail && (
          <section className="space-detail__card">
            <h2 className="space-detail__card-title">Contact</h2>
            <dl className="space-detail__dl">
              <dt>Host email</dt>
              <dd>
                <a
                  href={`mailto:${s.hostEmail}`}
                  className="space-detail__email-link"
                >
                  {s.hostEmail}
                </a>
              </dd>
            </dl>
          </section>
        )}
      </div>
    </div>
  );
}
