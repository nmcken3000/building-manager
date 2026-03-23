// BuildingList — shows all building complexes in a table.
// On mount, dispatches fetchBuildings to load data from the MSW-intercepted API.

import type { ReactElement } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import DataTable from "../../components/DataTable";
import ErrorMessage from "../../components/ErrorMessage";
import LoadingSpinner from "../../components/LoadingSpinner";
import PageHeader from "../../components/PageHeader";
import { useAppDispatch, useAppSelector } from "../../store";
import { fetchBuildings } from "../../store/buildingsSlice";
import type { ColumnDef } from "../../types";
import type { Building } from "../../types/building";
import "./BuildingList.scss";

const tableColumns: ColumnDef<Building>[] = [
  {
    key: "name",
    label: "Name",
    render: (value, row) => (
      <Link to={`/buildings/${row.id}`} className="building-list__link">
        {value}
      </Link>
    ),
  },
  { key: "address", label: "Address" },
  { key: "comps", label: "Companies" },
  { key: "restaurants", label: "Restaurants" },
  { key: "bars", label: "Bars" },
  { key: "telephone", label: "Telephone" },
];

export default function BuildingList(): ReactElement {
  const dispatch = useAppDispatch();
  // Select just the slice of state this component needs
  const { items, loading, error } = useAppSelector((state) => state.buildings);

  // useEffect with an empty dependency array runs once on mount —
  // the same moment componentDidMount fired in class components.
  useEffect(() => {
    // Only fetch if we don't already have data (avoids redundant requests
    // when the user navigates back to this page).
    if (items.length === 0) {
      void dispatch(fetchBuildings());
    }
  }, [dispatch, items.length]);

  if (loading) return <LoadingSpinner label="Loading buildings…" />;
  if (error)
    return (
      <ErrorMessage
        message={error}
        onRetry={() => void dispatch(fetchBuildings())}
      />
    );

  return (
    <div className="building-list">
      <PageHeader
        title="Buildings"
        subtitle={`${items.length} building complex${items.length !== 1 ? "es" : ""}`}
      />

      <div className="building-list__table-wrapper">
        <DataTable items={items} columns={tableColumns} />
      </div>
    </div>
  );
}
