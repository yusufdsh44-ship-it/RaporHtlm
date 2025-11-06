interface DataTableColumn {
  header: string;
  key: string;
  align?: "left" | "center" | "right";
}

interface DataTableRow {
  [key: string]: string | number | "danger" | "warning" | "success" | undefined;
  _highlight?: "danger" | "warning" | "success";
}

interface DataTableProps {
  columns: DataTableColumn[];
  data: DataTableRow[];
}

export default function DataTable({ columns, data }: DataTableProps) {
  const getRowClass = (row: DataTableRow) => {
    if (row._highlight === "danger") return "bg-danger/10";
    if (row._highlight === "warning") return "bg-warning/10";
    if (row._highlight === "success") return "bg-success/10";
    return "";
  };

  return (
    <div className="overflow-x-auto rounded-lg border border-border table-wrapper-protected">
      <table className="w-full table-protected" data-testid="table-data">
        <thead className="bg-muted">
          <tr>
            {columns.map((col, idx) => (
              <th
                key={idx}
                className={`px-4 py-3 text-sm font-semibold text-foreground ${
                  col.align === "right" ? "text-right" :
                  col.align === "center" ? "text-center" :
                  "text-left"
                }`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {data.map((row, rowIdx) => (
            <tr
              key={rowIdx}
              className={`${getRowClass(row)} hover-elevate`}
              data-testid={`row-${rowIdx}`}
            >
              {columns.map((col, colIdx) => (
                <td
                  key={colIdx}
                  className={`px-4 py-3 text-sm ${
                    col.align === "right" ? "text-right" :
                    col.align === "center" ? "text-center" :
                    "text-left"
                  }`}
                >
                  {row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
