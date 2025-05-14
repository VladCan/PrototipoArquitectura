import * as React from "react";
import {
  ColumnDef, getCoreRowModel, getPaginationRowModel,
  getSortedRowModel, getFilteredRowModel,
  useReactTable, SortingState, ColumnFiltersState,
} from "@tanstack/react-table";
import {
  Table, TableBody, TableCell, TableHead,
  TableHeader, TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowUpDown, ChevronLeftIcon, ChevronRightIcon,
         ChevronsLeftIcon, ChevronsRightIcon, MoreVertical } from "lucide-react";
import RequestsActionMenu from "./RequestsActionMenu"; // lo creamos abajo

type Request = {
  id: number; fullName: string; createdAt: string; refs: string;
  status: "Pendiente" | "En revisión" | "Aprobada" | "Rechazada";
};

const mock: Request[] = Array.from({ length: 68 }, (_, i) => ({
  id: i + 1, fullName: "Diego Herrera", createdAt: "12‑04‑2025",
  refs: "2/2", status: i % 2 ? "Pendiente" : "En revisión",
}));

const columns: ColumnDef<Row>[]=[
  {id:"sel",header:()=>null,cell:()=> <input type="checkbox" className="h-4 w-4"/>},
  {accessorKey:"memberName",header:"Nombre del socio"},
  {accessorKey:"familyName",header:"Nombre del Familiar"},
  {accessorKey:"type",header:"Tipo de Solicitud"},
  {accessorKey:"relation",header:"Parentesco"},
  {accessorKey:"date",header:"Fecha de Solicitud"},
  {accessorKey:"status",header:"Estado"},
  {id:"actions",cell:({row})=> <RequestsActionMenu request={row.original}/>},
]

export default function FamilyTable(){
  const [sorting,setSorting]=React.useState<SortingState>([]);
  const [filters,setFilters]=React.useState<ColumnFiltersState>([]);

  const table=useReactTable({
    data:mock, columns,
    state:{sorting,columnFilters:filters},
    onSortingChange:setSorting, onColumnFiltersChange:setFilters,
    getCoreRowModel:getCoreRowModel(),
    getSortedRowModel:getSortedRowModel(),
    getFilteredRowModel:getFilteredRowModel(),
    getPaginationRowModel:getPaginationRowModel(),
  });

  return(
    <div className="w-full">
      <div className="flex gap-2 mb-4">
        <Input placeholder="Buscar por nombre"
          value={(table.getColumn("fullName")?.getFilterValue() as string)||""}
          onChange={e=>table.getColumn("fullName")?.setFilterValue(e.target.value)}
          className="max-w-xs"/>
        <Button variant="outline">Acciones</Button>
      </div>

      <div className="overflow-auto rounded-lg bg-[#f3f0ea]">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(hg=>(
              <TableRow key={hg.id}>
                {hg.headers.map(h=>(
                  <TableHead key={h.id} className="whitespace-nowrap">
                    {h.isPlaceholder?null:
                     typeof h.column.columnDef.header==="function"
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
                      : cell.column.columnDef.cell}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex justify-between items-center mt-4">
        <span className="text-sm">Página {table.getState().pagination.pageIndex+1} de {table.getPageCount()}</span>
        <div className="flex gap-1">
          <IconBtn icon={<ChevronsLeftIcon/>} onClick={()=>table.setPageIndex(0)} disabled={!table.getCanPreviousPage()}/>
          <IconBtn icon={<ChevronLeftIcon/>}  onClick={()=>table.previousPage()} disabled={!table.getCanPreviousPage()}/>
          <IconBtn icon={<ChevronRightIcon/>} onClick={()=>table.nextPage()} disabled={!table.getCanNextPage()}/>
          <IconBtn icon={<ChevronsRightIcon/>}onClick={()=>table.setPageIndex(table.getPageCount()-1)} disabled={!table.getCanNextPage()}/>
        </div>
      </div>
    </div>
  );
}

function IconBtn({icon,onClick,disabled}:{icon:React.ReactNode,onClick:()=>void,disabled:boolean}){
  return <Button size="icon" variant="outline" onClick={onClick} disabled={disabled} className="h-8 w-8">{icon}</Button>
}
