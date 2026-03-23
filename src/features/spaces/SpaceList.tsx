import type { ReactElement } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store";
import { fetchSpaces } from "../../store/spacesSlice";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";
import PageHeader from "../../components/PageHeader";
import "./SpaceList.scss";

export default function SpaceList(): ReactElement {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector((state) => state.spaces);

  useEffect(() => {
    if (items.length === 0) {
      void dispatch(fetchSpaces());
    }
  }, [dispatch, items.length]);

  if (loading) return <LoadingSpinner label="Loading spaces…" />;
  if (error)   return <ErrorMessage message={error} onRetry={() => void dispatch(fetchSpaces())} />;

  return (
    <div className="space-list">
      <PageHeader
        title="Spaces"
        subtitle={`${items.length} bookable space${items.length !== 1 ? "s" : ""}`}
      />

      <div className="space-list__table-wrapper">
        <table className="space-list__table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Building</th>
              <th>Location</th>
              <th>Rate (£/hr)</th>
              <th>Min booking</th>
              <th>Bookings</th>
            </tr>
          </thead>
          <tbody>
            {items.map((space) => (
              <tr key={space.id}>
                <td>
                  <Link to={`/spaces/${space.id}`} className="space-list__link">
                    {space.name}
                  </Link>
                </td>
                <td>{space.buildingComplexName}</td>
                <td>{space.location}</td>
                <td>{space.rate === 0 ? "Free" : `£${space.rate}`}</td>
                <td>{space.minTimeOfBooking} min</td>
                <td>
                  <span className={`space-list__badge space-list__badge--${space.bookingsEnabled ? "on" : "off"}`}>
                    {space.bookingsEnabled ? "Enabled" : "Disabled"}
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
