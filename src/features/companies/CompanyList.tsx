import type { ReactElement } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store";
import { fetchCompanies } from "../../store/companiesSlice";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";
import PageHeader from "../../components/PageHeader";
import "./CompanyList.scss";

export default function CompanyList(): ReactElement {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector((state) => state.companies);

  useEffect(() => {
    if (items.length === 0) {
      void dispatch(fetchCompanies());
    }
  }, [dispatch, items.length]);

  if (loading) return <LoadingSpinner label="Loading companies…" />;
  if (error)   return <ErrorMessage message={error} onRetry={() => void dispatch(fetchCompanies())} />;

  return (
    <div className="company-list">
      <PageHeader
        title="Companies"
        subtitle={`${items.length} tenant${items.length !== 1 ? "s" : ""}`}
      />

      <div className="company-list__table-wrapper">
        <table className="company-list__table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Country</th>
              <th>Currency</th>
              <th>Connected</th>
              <th>Provider</th>
            </tr>
          </thead>
          <tbody>
            {items.map((company) => (
              <tr key={company.id}>
                <td>
                  <Link to={`/companies/${company.id}`} className="company-list__link">
                    {company.name}
                  </Link>
                </td>
                <td>{company.country}</td>
                <td>{company.currency}</td>
                <td>{company.connected}</td>
                <td>
                  <span className={`company-list__badge company-list__badge--${company.provider ? "yes" : "no"}`}>
                    {company.provider ? "Yes" : "No"}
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
