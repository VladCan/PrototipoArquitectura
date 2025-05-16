// src/modules/employee/membership-suspension/components/SuspensionTable.tsx
import * as React from "react";
import {
  ColumnDef,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  SortingState,
  ColumnFiltersState,
} from "@tanstack/react-table";
import {
  Table, TableHeader, TableRow,
  TableHead, TableBody, TableCell,
} from "@/components/ui/table";
import { ArrowUpDown, ChevronLeftIcon, ChevronRightIcon,
         ChevronsLeftIcon, ChevronsRightIcon, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ConfirmSuspendModal from "./ConfirmSuspendModal";

type ApiChangeReq = {
  id: number;
  membership: number;
  requestState: "PENDING" | "APPROVED" | "REJECTED";
  type: "SUSPENSION" | "DISAFFILIATION";
  madeByAMember: boolean;
  memberReason: string | null;
  submissionDate: string;    // ISO timestamp
  changeStartDate: string;   // "YYYY-MM-DD"
  changeEndDate: string | null;
};

type ChangeReq = {
  id: number;
  membership: string;      // muestra el número o código
  requestState: string;
  type: string;
  memberReason: string;
  submissionDate: string;  // fecha formateada
  changeStartDate: string;
  changeEndDate: string;
};

export default function SuspensionTable() {
  const [data, setData] = React.useState<ChangeReq[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [filters, setFilters] = React.useState<ColumnFiltersState>([]);

  React.useEffect(() => {
    (async () => {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem("token");
      if (!token) {
        setError("No se encontró token de autenticación");
        setLoading(false);
        return;
      }

      try {
        const res = await fetch("/api/membership-change-requests", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json: ApiChangeReq[] = await res.json();

        // Mapear a nuestro tipo para la tabla
        const mapped: ChangeReq[] = json
          .sort((a,b) => 
            new Date(b.submissionDate).getTime() - 
            new Date(a.submissionDate).getTime()
          )
          .map((item) => ({
            id: item.id,
            membership: String(item.membership),
            requestState: item.requestState === "PENDING"
              ? "Pendiente"
              : item.requestState === "APPROVED"
              ? "Aprobada"
              : "Rechazada",
            type: item.type === "SUSPENSION" ? "Suspensión" : "Desafiliación",
            memberReason: item.memberReason || "—",
            submissionDate: new Date(item.submissionDate).toLocaleDateString("es-PE"),
            changeStartDate: item.changeStartDate,
            changeEndDate: item.changeEndDate ?? "—"
          }));
        setData(mapped);
      } catch (err: any) {
        console.error(err);
        setError(err.message || "Error cargando datos");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const columns: ColumnDef<ChangeReq>[] = [
    { id:"sel", header:()=>null, cell:()=> <input type="checkbox" className="h-4 w-4" /> },
    {
      accessorKey: "membership",
      header: ({ column }) => (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted()==="asc")} className="text-[#318161] font-semibold">
          Nº Membresía <ArrowUpDown className="ml-1 h-4 w-4"/>
        </Button>
      )
    },
    { accessorKey:"type", header:"Tipo" },
    { accessorKey:"requestState", header:"Estado" },
    { accessorKey:"memberReason", header:"Motivo" },
    { accessorKey:"submissionDate", header:"Enviada el" },
    { accessorKey:"changeStartDate", header:"Inicio" },
    { accessorKey:"changeEndDate", header:"Fin" },
    { id:"actions", cell:({row})=> <RowActions req={row.original}/> }
  ];

  const table = useReactTable({
    data,
    columns,
    state:{ sorting, columnFilters: filters },
    onSortingChange: setSorting,
    onColumnFiltersChange: setFilters,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  if (loading) return <div>Cargando solicitudes…</div>;
  if (error)   return <div className="text-red-600">Error: {error}</div>;

  return (
    <div className="w-full">
      <Input
        placeholder="Buscar por membresía o motivo"
        className="max-w-xs mb-4"
        value={(table.getColumn("membership")?.getFilterValue() as string)||""}
        onChange={e => table.getColumn("membership")?.setFilterValue(e.target.value)}
      />

      <div className="overflow-auto rounded-lg bg-[#f3f0ea]">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(hg=>(
              <TableRow key={hg.id}>
                {hg.headers.map(h=>(
                  <TableHead key={h.id} className="whitespace-nowrap">
                    {h.isPlaceholder
                      ? null
                      : typeof h.column.columnDef.header==="function"
                      ? h.column.columnDef.header(h.getContext())
                      : h.column.columnDef.header}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map(row=>(
              <TableRow key={row.id}>
                {row.getVisibleCells().map(cell=>(
                  <TableCell key={cell.id}>
                    {typeof cell.column.columnDef.cell==="function"
                      ? cell.column.columnDef.cell(cell.getContext())
                      : (cell.getValue() as any)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Paginación */}
      <div className="flex justify-end gap-1 mt-4">
        <PageBtn icon={<ChevronsLeftIcon/>} onClick={()=>table.setPageIndex(0)} disabled={!table.getCanPreviousPage()}/>
        <PageBtn icon={<ChevronLeftIcon/>}  onClick={()=>table.previousPage()} disabled={!table.getCanPreviousPage()}/>
        <PageBtn icon={<ChevronRightIcon/>} onClick={()=>table.nextPage()} disabled={!table.getCanNextPage()}/>
        <PageBtn icon={<ChevronsRightIcon/>}onClick={()=>table.setPageIndex(table.getPageCount()-1)} disabled={!table.getCanNextPage()}/>
      </div>
    </div>
  );
}

function RowActions({ req }: { req: ChangeReq }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="ghost" size="icon" onClick={()=>setOpen(true)}>
        <MoreVertical className="h-4 w-4"/>
      </Button>
      {open && <ConfirmSuspendModal data={req} onClose={()=>setOpen(false)} />}
    </>
  );
}

function PageBtn({icon,onClick,disabled}:{
  icon: React.ReactNode;
  onClick: ()=>void;
  disabled: boolean;
}) {
  return (
    <Button size="icon" variant="outline" onClick={onClick} disabled={disabled} className="h-8 w-8">
      {icon}
    </Button>
  );
}
