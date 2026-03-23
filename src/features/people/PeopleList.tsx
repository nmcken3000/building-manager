import type { ReactElement } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store";
import { fetchPeople } from "../../store/peopleSlice";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";
import PageHeader from "../../components/PageHeader";
import "./PeopleList.scss";

export default function PeopleList(): ReactElement {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector((state) => state.people);

  useEffect(() => {
    if (items.length === 0) {
      void dispatch(fetchPeople());
    }
  }, [dispatch, items.length]);

  if (loading) return <LoadingSpinner label="Loading people…" />;
  if (error)   return <ErrorMessage message={error} onRetry={() => void dispatch(fetchPeople())} />;

  return (
    <div className="people-list">
      <PageHeader
        title="People"
        subtitle={`${items.length} resident${items.length !== 1 ? "s" : ""}`}
      />

      <div className="people-list__table-wrapper">
        <table className="people-list__table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Job title</th>
              <th>Email</th>
              <th>Company</th>
              <th>Building</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {items.map((person) => (
              <tr key={person.id}>
                <td>
                  <Link to={`/people/${person.id}`} className="people-list__link">
                    {person.name}
                  </Link>
                </td>
                <td>{person.job_title ?? "—"}</td>
                <td>{person.email}</td>
                <td>{person.companyName}</td>
                <td>{person.buildingComplexName}</td>
                <td>
                  <span className={`people-list__badge people-list__badge--${person.enabled ? "active" : "inactive"}`}>
                    {person.enabled ? "Active" : "Inactive"}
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
