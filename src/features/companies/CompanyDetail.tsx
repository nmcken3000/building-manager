import type { ReactElement } from "react";
import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store";
import { fetchCompanyById, clearSelected } from "../../store/companiesSlice";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";
import PageHeader from "../../components/PageHeader";
import "./CompanyDetail.scss";

export default function CompanyDetail(): ReactElement {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { selected, loading, error } = useAppSelector((state) => state.companies);

  useEffect(() => {
    if (id) void dispatch(fetchCompanyById(Number(id)));
    return () => { dispatch(clearSelected()); };
  }, [dispatch, id]);

  if (loading)   return <LoadingSpinner label="Loading company…" />;
  if (error)     return <ErrorMessage message={error} />;
  if (!selected) return <ErrorMessage message="Company not found." />;

  const c = selected;

  return (
    <div className="company-detail">
      <PageHeader
        title={c.name}
        subtitle={`${c.country} · ${c.currency}`}
        actions={
          <Link to="/companies" className="company-detail__back">
            ← Back to Companies
          </Link>
        }
      />

      <div className="company-detail__grid">
        <section className="company-detail__card">
          <h2 className="company-detail__card-title">About</h2>
          <p className="company-detail__description">
            {c.description ?? "No description available."}
          </p>
        </section>

        <section className="company-detail__card">
          <h2 className="company-detail__card-title">Details</h2>
          <dl className="company-detail__dl">
            <dt>Country</dt>
            <dd>{c.country}</dd>
            <dt>Currency</dt>
            <dd>{c.currency}</dd>
            <dt>Connected users</dt>
            <dd>{c.connected}</dd>
            <dt>Service provider</dt>
            <dd>{c.provider ? "Yes" : "No"}</dd>
          </dl>
        </section>

        {c.building_complex.length > 0 && (
          <section className="company-detail__card company-detail__card--full">
            <h2 className="company-detail__card-title">Building Complexes</h2>
            <ul className="company-detail__buildings">
              {c.building_complex.map((b) => (
                <li key={b.id}>{b.name}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
