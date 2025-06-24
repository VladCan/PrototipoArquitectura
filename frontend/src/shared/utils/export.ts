import { ColumnDef } from "@tanstack/react-table";
import * as XLSX from "xlsx";
export type MyColumnDef<T> = ColumnDef<T> & {
  headerText?: string;
};
export function exportTableToExcel<T>(
  data: T[],
  columns: MyColumnDef<T>[],
  filename = "export.xlsx"
) {
  if (!data.length) return;

  // Filtrar columnas exportables
  const exportableColumns = columns.filter(
    (col) => "accessorKey" in col && col.accessorKey
  );

  // Generar encabezados
  const headers = exportableColumns.map((col) => {
    if (typeof col.headerText === "string") return col.headerText;
    if (typeof col.header === "function") {
      const headerRendered = col.header({ column: { id: col.id || "" } } as never);
      if (typeof headerRendered === "string") return headerRendered;
      return col.id || "";
    }
    return col.id || "";
  });

  // Generar filas
  const rows = data.map((row) =>
    exportableColumns.map((col) => {
      let value: unknown = "";
      if ("accessorKey" in col && col.accessorKey) {
        value = (row as any)[col.accessorKey];
      }
      if (typeof value === "boolean") {
        return value ? "Sí" : "No";
      }
      return value ?? "";
    })
  );

  // Crear hoja de cálculo
  const worksheet = XLSX.utils.aoa_to_sheet([headers, ...rows]);

  // Crear libro de Excel
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Datos");

  // Descargar archivo
  XLSX.writeFile(workbook, filename);
}
export function exportTableToCSV<T>(
  data: T[],
  columns: MyColumnDef<T>[],
  filename = "export.csv"
) {
  if (!data.length) return;

  // Filtrar columnas que se pueden exportar (por ejemplo, omitir las que no tienen accessorKey)
  const exportableColumns = columns.filter(
    (col) => 'accessorKey' in col && col.accessorKey
  );
    //console.log("Exporting columns:", exportableColumns);
  // Obtener headers (nombres de columnas)
  const headers = exportableColumns.map((col) => {
    if (typeof col.headerText === "string") return col.headerText;
    if (typeof col.header === "function") {
      // Puede ser función que devuelve JSX, intentar obtener string (fallback)
      const headerRendered = col.header({ column: { id: col.id || "" } } as never);
      // Si es string, retornarlo, si no, fallback a id o vacío
      if (typeof headerRendered === "string") return headerRendered;
      return col.id || "";
    }
    return col.id || "";
  });

  const csvRows = [headers.join(",")];

  // Construir filas
  for (const row of data) {
    const rowValues = exportableColumns.map((col) => {
      let value: unknown = "";
      if ('accessorKey' in col && col.accessorKey) {
        value = (row as unknown)[col.accessorKey];
      }

      // Si es booleano, convertir a Sí/No para mejor legibilidad
      if (typeof value === "boolean") {
        value = value ? "Sí" : "No";
      }

      // Escapar comillas y comas
      const escaped = ("" + value).replace(/"/g, '""');
      return `"${escaped}"`;
    });
    csvRows.push(rowValues.join(","));
  }

  const csvString = csvRows.join("\n");
  const blob = new Blob([csvString], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
}