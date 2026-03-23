import type { ReactElement } from "react";
import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store";
import { fetchPersonById, clearSelected } from "../../store/peopleSlice";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";
import PageHeader from "../../components/PageHeader";
import "./PersonDetail.scss";

export default function PersonDetail(): ReactElement {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { selected, loading, error } = useAppSelector((state) => state.people);

  useEffect(() => {
    if (id) void dispatch(fetchPersonById(Number(id)));
    return () => { dispatch(clearSelected()); };
  }, [dispatch, id]);

  if (loading)   return <LoadingSpinner label="Loading person…" />;
  if (error)     return <ErrorMessage message={error} />;
  if (!selected) return <ErrorMessage message="Person not found." />;

  const p = selected;

  return (
    <div className="person-detail">
      <PageHeader
        title={p.name}
        subtitle={p.job_title ?? undefined}
        actions={
          <Link to="/people" className="person-detail__back">
            ← Back to People
          </Link>
        }
      />

      <div className="person-detail__grid">
        <section className="person-detail__card">
          <h2 className="person-detail__card-title">Profile</h2>
          <p className="person-detail__bio">{p.bio || "No bio available."}</p>
        </section>

        <section className="person-detail__card">
          <h2 className="person-detail__card-title">Details</h2>
          <dl className="person-detail__dl">
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${p.email}`} className="person-detail__email-link">
                {p.email}
              </a>
            </dd>
            <dt>Phone</dt>
            <dd>{p.phone_number ?? "—"}</dd>
            <dt>Company</dt>
            <dd>{p.companyName}</dd>
            <dt>Building</dt>
            <dd>{p.buildingComplexName}</dd>
            <dt>Role</dt>
            <dd>{p.role}</dd>
            <dt>Status</dt>
            <dd>
              <span className={`person-detail__badge person-detail__badge--${p.enabled ? "active" : "inactive"}`}>
                {p.enabled ? "Active" : "Inactive"}
              </span>
            </dd>
          </dl>
        </section>
      </div>
    </div>
  );
}
