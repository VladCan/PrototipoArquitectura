// src/modules/employee/membership-suspension/components/MemberInitiatedSuspensionTable.tsx
import * as React from "react";
import {
  ColumnDef,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  useReactTable,
  SortingState,
  ColumnFiltersState,
} from "@tanstack/react-table";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowUpDown, ChevronLeftIcon, ChevronRightIcon, ChevronsLeftIcon, ChevronsRightIcon } from "lucide-react";

type ApiInitiated = {
  requestId: number;
  membershipCode: string;
  titularSubCode: string;
  titularFullName: string;
  memberReason: string | null;
  requestState: "PENDING" | "APPROVED" | "REJECTED";
  type: "SUSPENSION" | "DISAFFILIATION";
  submissionDate: string;
  changeStartDate: string;
  changeEndDate: string | null;
  resolutionDate: string | null;
  managerNotes: string | null;
};

type Row = {
  requestId: number;
  membershipCode: string;
  reason: string;
  state: string;
  start: string;
  end: string;
};

export default function MemberInitiatedSuspensionTable() {
  const [data, setData] = React.useState<Row[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [filters, setFilters] = React.useState<ColumnFiltersState>([]);

  React.useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/membership-change-requests/member-initiated", {
          method: "GET",
          credentials: "include", // ← esencial para enviar cookies
          headers: {
            "Content-Type": "application/json", // opcional, pero recomendado
          },
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json: ApiInitiated[] = await res.json();
        const rows: Row[] = json
          .filter((r) => r.type === "SUSPENSION")
          .map((r) => ({
            requestId: r.requestId,
            membershipCode: r.membershipCode,
            reason: r.memberReason || "—",
            state: r.requestState === "PENDING"   ? "Pendiente"
                 : r.requestState === "APPROVED"  ? "Aprobada"
                 :                                "Rechazada",
            start: r.changeStartDate,
            end:   r.changeEndDate ?? "—",
          }));
        setData(rows);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const columns: ColumnDef<Row>[] = [
    { id: "sel", header: () => null, cell: () => <input type="checkbox" className="h-4 w-4" /> },
    {
      accessorKey: "membershipCode",
      header: () => <span className="font-semibold text-[#318161]">Nº Membresía</span>,
    },
    {
      accessorKey: "state",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="text-[#318161] font-semibold"
        >
          Estado <ArrowUpDown className="ml-1 h-4 w-4" />
        </Button>
      ),
      cell: (info) => <span className="px-2 py-0.5 rounded-lg text-xs bg-yellow-100">{info.getValue<string>()}</span>,
    },
    {
      accessorKey: "reason",
      header: () => <span className="font-semibold text-[#318161]">Motivo</span>,
    },
    {
      accessorKey: "start",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="text-[#318161] font-semibold"
        >
          Inicio <ArrowUpDown className="ml-1 h-4 w-4" />
        </Button>
      ),
    },
    {
      accessorKey: "end",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="text-[#318161] font-semibold"
        >
          Fin <ArrowUpDown className="ml-1 h-4 w-4" />
        </Button>
      ),
    },
  ];

  const table = useReactTable({
    data,
    columns,
    state: { sorting, columnFilters: filters },
    onSortingChange: setSorting,
    onColumnFiltersChange: setFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  if (loading) return <div>Cargando…</div>;

  return (
    <div className="w-full">
      <Input
        placeholder="Buscar por membresía o motivo"
        className="max-w-xs mb-4"
        value={(table.getColumn("membershipCode")?.getFilterValue() as string) || ""}
        onChange={(e) => {
          // aplica filtro en membershipCode y reason
          table.getColumn("membershipCode")?.setFilterValue(e.target.value);
          table.getColumn("reason")?.setFilterValue(e.target.value);
        }}
      />

      <div className="overflow-auto rounded-lg bg-[#f3f0ea]">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id}>
                {hg.headers.map((h) => (
                  <TableHead key={h.id} className="whitespace-nowrap">
                    {h.isPlaceholder
                      ? null
                      : typeof h.column.columnDef.header === "function"
                      ? h.column.columnDef.header(h.getContext())
                      : h.column.columnDef.header}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {typeof cell.column.columnDef.cell === "function"
                      ? cell.column.columnDef.cell(cell.getContext())
                      : (cell.getValue() as string | number | null)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Paginación */}
      <div className="flex justify-end gap-1 mt-4">
        <Button
          size="icon"
          variant="outline"
          className="h-8 w-8"
          onClick={() => table.setPageIndex(0)}
          disabled={!table.getCanPreviousPage()}
        >
          <ChevronsLeftIcon />
        </Button>
        <Button
          size="icon"
          variant="outline"
          className="h-8 w-8"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          <ChevronLeftIcon />
        </Button>
        <Button
          size="icon"
          variant="outline"
          className="h-8 w-8"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          <ChevronRightIcon />
        </Button>
        <Button
          size="icon"
          variant="outline"
          className="h-8 w-8"
          onClick={() => table.setPageIndex(table.getPageCount() - 1)}
          disabled={!table.getCanNextPage()}
        >
          <ChevronsRightIcon />
        </Button>
      </div>
    </div>
  );
}
