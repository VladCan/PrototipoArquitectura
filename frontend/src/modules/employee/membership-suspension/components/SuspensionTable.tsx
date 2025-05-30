// src/modules/employee/membership-suspension/components/SuspensionTable.tsx
import React, { useEffect, useState } from "react";
import {
  ColumnDef,
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  SortingState,
  ColumnFiltersState,
  flexRender,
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
import {
  ArrowUpDown,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
} from "lucide-react";

type ApiInitiated = {
  requestId:       number;
  membershipCode:  string;
  titularFullName: string;
  memberReason:    string | null;
  requestState:    "PENDING" | "APPROVED" | "REJECTED";
  type:            "SUSPENSION" | "DISAFFILIATION";
  changeStartDate: string;
  changeEndDate:   string | null;
};

type Row = {
  requestId:       number;
  membershipCode:  string;
  titularFullName: string;
  reason:          string;
  state:           string;
  start:           string;
  end:             string;
};

interface Props {
  action: "suspend" | "annul";
}

export default function SuspensionTable({ action }: Props) {
  const [data, setData]       = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [filters, setFilters] = useState<ColumnFiltersState>([]);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/membership-change-requests/member-initiated`, {
          credentials: "include",
          headers: { "Content-Type": "application/json" },
        });
        if (!res.ok) throw new Error(res.statusText);
        const json: ApiInitiated[] = await res.json();
        const rows: Row[] = json
          .filter(r => r.type === (action === "annul" ? "DISAFFILIATION" : "SUSPENSION"))
          .map(r => ({
            requestId:       r.requestId,
            membershipCode:  r.membershipCode,
            titularFullName: r.titularFullName,
            reason:          r.memberReason ?? "—",
            state:           r.requestState === "PENDING"  ? "Pendiente"
                             : r.requestState === "APPROVED" ? "Aprobada"
                             : "Rechazada",
            start:           r.changeStartDate,
            end:             r.changeEndDate   ?? "—",
          }));
        setData(rows);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, [action]);

  const columns = React.useMemo<ColumnDef<Row>[]>(() => [
    {
      id:   "sel",
      header: () => null,
      cell:   () => <input type="checkbox" className="h-4 w-4" />,
    },
    {
      accessorKey: "titularFullName",
      header:      () => <span className="font-semibold text-[#318161]">Nombre del Socio</span>,
    },
    {
      accessorKey: "membershipCode",
      header:      () => <span className="font-semibold text-[#318161]">Nº Membresía</span>,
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
      cell: info => (
        <span className="px-2 py-0.5 rounded-lg text-xs bg-yellow-100">
          {info.getValue<string>()}
        </span>
      ),
    },
    {
      accessorKey: "reason",
      header:      () => <span className="font-semibold text-[#318161]">Motivo</span>,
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
  ], []);

  const table = useReactTable({
    data,
    columns,
    state: { sorting, columnFilters: filters },
    onSortingChange: setSorting,
    onColumnFiltersChange: setFilters,
    getCoreRowModel:    getCoreRowModel(),
    getSortedRowModel:  getSortedRowModel(),
    getFilteredRowModel:getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  if (loading) return <div>Cargando…</div>;

  return (
    <div className="w-full">
      <h2 className="text-3xl font-bold mb-4">
        {action === "annul"
          ? "Solicitudes de Anulación de Membresía"
          : "Solicitudes de Suspensión de Membresía"}
      </h2>

      <Input
        placeholder="Buscar por membresía, socio o motivo"
        className="max-w-xs mb-4"
        value={(table.getColumn("membershipCode")?.getFilterValue() as string) || ""}
        onChange={e => {
          const v = e.target.value;
          table.getColumn("membershipCode")?.setFilterValue(v);
          table.getColumn("titularFullName")?.setFilterValue(v);
          table.getColumn("reason")?.setFilterValue(v);
        }}
      />

      <div className="overflow-auto rounded-lg bg-[#f3f0ea]">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(hg => (
              <TableRow key={hg.id}>
                {hg.headers.map(header => (
                  <TableHead key={header.id} className="whitespace-nowrap">
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())
                    }
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map(row => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map(cell => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex justify-end gap-1 mt-4">
        <Button size="icon" variant="outline" onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()}>
          <ChevronsLeftIcon />
        </Button>
        <Button size="icon" variant="outline" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
          <ChevronLeftIcon />
        </Button>
        <Button size="icon" variant="outline" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
          <ChevronRightIcon />
        </Button>
        <Button size="icon" variant="outline" onClick={() => table.setPageIndex(table.getPageCount() - 1)} disabled={!table.getCanNextPage()}>
          <ChevronsRightIcon />
        </Button>
      </div>
    </div>
  );
}
