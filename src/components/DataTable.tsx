import type { ReactElement } from "react";
import type { ColumnDef } from "../types/index";

export default function DataTable<T extends { id: number }>({
  items,
  columns,
}: {
  items: T[];
  columns: ColumnDef<T>[];
}): ReactElement {
  return (
    <table className="building-list__table">
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={String(col.key)}>{col.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {items.map((row) => (
          <tr key={row.id}>
            {columns.map((col) => (
              <td key={String(col.key)}>
                {col.render
                  ? col.render(row[col.key], row)
                  : String(row[col.key])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
1;
