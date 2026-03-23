// BuildingDetail — shows full details for a single building complex.
// Reads :id from the URL, dispatches fetchBuildingById, and renders the result.

import type { ReactElement } from "react";
import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store";
import { fetchBuildingById, clearSelected } from "../../store/buildingsSlice";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";
import PageHeader from "../../components/PageHeader";
import "./BuildingDetail.scss";

export default function BuildingDetail(): ReactElement {
  // useParams returns the URL params as a Record<string, string | undefined>
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { selected, loading, error } = useAppSelector((state) => state.buildings);

  useEffect(() => {
    if (id) {
      // Number() converts the string param to a number for the service call
      void dispatch(fetchBuildingById(Number(id)));
    }

    // Cleanup: clear the selected building when unmounting so the next
    // detail page doesn't briefly flash the previous building's data.
    return () => {
      dispatch(clearSelected());
    };
  }, [dispatch, id]);

  if (loading)   return <LoadingSpinner label="Loading building…" />;
  if (error)     return <ErrorMessage message={error} />;
  if (!selected) return <ErrorMessage message="Building not found." />;

  const b = selected;

  return (
    <div className="building-detail">
      <PageHeader
        title={b.name}
        subtitle={b.address}
        actions={
          <Link to="/buildings" className="building-detail__back">
            ← Back to Buildings
          </Link>
        }
      />

      {b.cover_full_url && (
        <img
          className="building-detail__cover"
          src={b.cover_full_url}
          alt={`${b.name} cover`}
        />
      )}

      <div className="building-detail__grid">
        <section className="building-detail__card">
          <h2 className="building-detail__card-title">About</h2>
          {/* dangerouslySetInnerHTML because the description contains HTML from the API */}
          <p className="building-detail__description">{b.description}</p>
        </section>

        <section className="building-detail__card">
          <h2 className="building-detail__card-title">Contact</h2>
          <dl className="building-detail__dl">
            <dt>Address</dt>
            <dd>{b.address}</dd>
            <dt>Telephone</dt>
            <dd>{b.telephone}</dd>
            <dt>Website</dt>
            <dd>
              <a
                href={b.homepage.startsWith("http") ? b.homepage : `https://${b.homepage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="building-detail__external-link"
              >
                {b.homepage}
              </a>
            </dd>
          </dl>
        </section>

        <section className="building-detail__card">
          <h2 className="building-detail__card-title">Stats</h2>
          <div className="building-detail__stats">
            <div className="building-detail__stat">
              <span className="building-detail__stat-value">{b.buildings}</span>
              <span className="building-detail__stat-label">Buildings</span>
            </div>
            <div className="building-detail__stat">
              <span className="building-detail__stat-value">{b.comps}</span>
              <span className="building-detail__stat-label">Companies</span>
            </div>
            <div className="building-detail__stat">
              <span className="building-detail__stat-value">{b.restaurants}</span>
              <span className="building-detail__stat-label">Restaurants</span>
            </div>
            <div className="building-detail__stat">
              <span className="building-detail__stat-value">{b.bars}</span>
              <span className="building-detail__stat-label">Bars</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
