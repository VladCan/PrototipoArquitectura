// src/modules/employee/billing/components/PendingFeesTable.tsx
import React, { useEffect, useMemo, useState } from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  ColumnFiltersState,
  useReactTable,
} from "@tanstack/react-table";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, Eye } from "lucide-react";
import FeeDetailModal from "./FeeDetailModal";

type Member = { id: number; fullName: string };
type PendingFee = {
  id: number;
  memberId: number;
  description: string;
  finalAmount: string;
  createdAt: string;
  dueDate: string;
};

export default function PendingFeesTable() {
  const backendURL = import.meta.env.VITE_BACKEND_URL;
  const [rows, setRows] = useState<PendingFee[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFee, setSelectedFee] = useState<PendingFee | null>(null);
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

    /* ---------- Fetch titular + pending fees ---------- */
    useEffect(() => {
    const fetchData = async () => {
        try {
        /* ─── 1) Traer TODOS los tipos de miembro ───────────────── */
        const typeRes = await fetch(`${backendURL}/api/member-types`, {
            credentials: "include",
        });
        if (!typeRes.ok) throw new Error("No se pudo cargar /member-types/");
        const memberTypes = await typeRes.json();

        // Busca el que contenga la palabra "TITULAR" (mayúsculas o minúsculas)
        const titularType = memberTypes.find(
            (t: any) =>
            typeof t.name === "string" &&
            t.name.toUpperCase().includes("TITULAR")
        );
        if (!titularType) {
            console.error("No se encontró un tipo de miembro 'TITULAR'");
            setLoading(false);
            return;
        }
        const titularTypeId = titularType.id;
        console.log("titularTypeId =", titularTypeId);

        /* ─── 2) Traer TODOS los miembros ───────────────────────── */
        const memRes = await fetch(`${backendURL}/api/members`, {
            credentials: "include",
        });
        if (!memRes.ok) throw new Error("No se pudo cargar /api/members");
        const allMembers = await memRes.json();

        /* ─── 3) Filtrar solo Titulares dinámicamente ───────────── */
        const titulares = allMembers.filter(
            (m: any) => m.memberTypeId === titularTypeId
        );

        /* ─── 4) Pedir sus fees pendientes ──────────────────────────── */
        const feePromises = titulares.map(async (t: any) => {
        /* NUEVA URL: /api/bill/{memberId}/fees */
        const url = `${backendURL}/api/bill/${t.id}/fees`;
        console.log("[REQUEST]", url);

        const r = await fetch(url, { credentials: "include" });
        if (!r.ok) {
            console.error(`[ERROR ${r.status}] memberId=${t.id}`, await r.text());
            return [];
        }

        /*  (opcional) filtra aquí si el backend aún devuelve PAID + PENDING  */
        const fees = await r.json();
        const onlyPending = fees.filter((f: any) => f.status === "PENDING");

        return onlyPending.map((f: any) => ({
            ...f,
            memberId: t.id,
            memberName: t.fullName ?? t.subCode,
        }));
        });

        const flatFees = (await Promise.all(feePromises)).flat();
        setRows(flatFees);
        } catch (e) {
        console.error("Fallo general:", e);
        } finally {
        setLoading(false);
        }
    };

    fetchData();
    }, [backendURL]);



  /* ---------- Column definition ---------- */
  const columns = useMemo<ColumnDef<PendingFee>[]>(
    () => [
      {
        header: () => (
          <div className="flex items-center">
            Nombre&nbsp;
            <Button
              variant="ghost"
              size="icon"
              onClick={() =>
                setSorting((old) =>
                  old[0]?.id === "memberName" && old[0]?.desc === false
                    ? [{ id: "memberName", desc: true }]
                    : [{ id: "memberName", desc: false }]
                )
              }
            >
              <ArrowUpDown className="w-4 h-4" />
            </Button>
          </div>
        ),
        accessorFn: (row) => row.memberId, // placeholder, se reemplaza más abajo
        id: "memberName",
        cell: (info) => {
          const member = membersMap.get(info.row.original.memberId);
          return member ?? "—";
        },
      },
      {
        header: () => (
          <div className="flex items-center">
            Fecha&nbsp;
            <Button
              variant="ghost"
              size="icon"
              onClick={() =>
                setSorting((old) =>
                  old[0]?.id === "dueDate" && old[0]?.desc === false
                    ? [{ id: "dueDate", desc: true }]
                    : [{ id: "dueDate", desc: false }]
                )
              }
            >
              <ArrowUpDown className="w-4 h-4" />
            </Button>
          </div>
        ),
        accessorKey: "dueDate",
        id: "dueDate",
        cell: (info) =>
          new Date(info.getValue<string>()).toLocaleDateString("es-PE"),
      },
      {
        header: "Descripción",
        accessorKey: "description",
      },
      {
        header: "Estado",
        accessorFn: () => "Pendiente",
        cell: () => (
          <span className="px-3 py-1 rounded-full bg-yellow-200 text-yellow-900 text-xs font-semibold">
            Pendiente
          </span>
        ),
      },
      {
        id: "actions",
        header: "",
        cell: ({ row }) => (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSelectedFee(row.original)}
          >
            <Eye className="w-4 h-4" />
          </Button>
        ),
      },
    ],
    [sorting]
  );

  /* ---------- React-Table instance ---------- */
  const table = useReactTable({
    data: rows,
    columns,
    state: {
      sorting,
      globalFilter,
      columnFilters,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  /* ---------- Lookup map para nombres ---------- */
  const membersMap = useMemo(() => {
    const m: Map<number, string> = new Map();
    rows.forEach((r) => {
      if (!m.has(r.memberId)) {
        m.set(r.memberId, r.description.split(" - ")[0] ?? "—"); // quick fallback
      }
    });
    return m;
  }, [rows]);

  return (
    <>
      <div className="space-y-4">
        <Input
          placeholder="Buscar por nombre"
          value={globalFilter ?? ""}
          onChange={(e) => setGlobalFilter(e.target.value)}
          className="max-w-sm"
        />

        <div className="rounded-2xl border bg-[var(--bg-light-alt)]">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((hg) => (
                <TableRow key={hg.id}>
                  {hg.headers.map((header) => (
                    <TableHead key={header.id} colSpan={header.colSpan}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={columns.length} className="text-center">
                    Cargando…
                  </TableCell>
                </TableRow>
              ) : table.getRowModel().rows.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="text-center">
                    Sin resultados
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {selectedFee && (
        <FeeDetailModal
          fee={selectedFee}
          onClose={() => setSelectedFee(null)}
        />
      )}
    </>
  );
}
