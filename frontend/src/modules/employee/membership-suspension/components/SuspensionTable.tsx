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

type Suspension = {
  id: number;
  memberName: string;
  memberId: string;
  reason: string;
  monthsDue: string;   // "—" o número
  lastPayment: string; // "10/04/2025"
};

const mock: Suspension[] = [
  { id:1, memberName:"Ana Martínez", memberId:"1023", reason:"Solicitud voluntaria", monthsDue:"—", lastPayment:"10/04/2025" },
  { id:2, memberName:"Ana Martínez", memberId:"1023", reason:"Solicitud voluntaria", monthsDue:"—", lastPayment:"10/04/2025" },
  { id:3, memberName:"Carla Gómez", memberId:"1122", reason:"Por mora", monthsDue:"5", lastPayment:"12/12/2024" },
  /* … añade más … */
];

const columns: ColumnDef<Suspension>[] = [
  { id:"sel", header:()=>null, cell:()=> <input type="checkbox" className="h-4 w-4" />},
  {
    accessorKey:"memberName",
    header:({column})=>(
      <Button variant="ghost" onClick={()=>column.toggleSorting(column.getIsSorted()==="asc")}
        className="text-[#318161] font-semibold">
        Nombre del Socio <ArrowUpDown className="h-4 w-4 ml-1"/>
      </Button>
    ),
  },
  { accessorKey:"memberId", header:"N° Socio" },
  { accessorKey:"reason",   header:"Motivo" },
  { accessorKey:"monthsDue",header:"Meses en Mora" },
  {
    accessorKey:"lastPayment",
    header:({column})=>(
      <Button variant="ghost" onClick={()=>column.toggleSorting(column.getIsSorted()==="asc")}
        className="text-[#318161] font-semibold">
        Último Pago <ArrowUpDown className="h-4 w-4 ml-1"/>
      </Button>
    ),
  },
  {
    id:"actions",
    cell:({row})=> <RowActions suspension={row.original}/>
  },
];

function RowActions({suspension}:{suspension:Suspension}){
  const [open,setOpen]=React.useState(false);
  return(
    <>
      <Button variant="ghost" size="icon" className="h-6 w-6" onClick={()=>setOpen(true)}>
        <MoreVertical className="h-4 w-4"/>
      </Button>
      {open && <ConfirmSuspendModal data={suspension} onClose={()=>setOpen(false)}/>}
    </>
  );
}

export default function SuspensionTable(){
  const [sorting,setSorting]=React.useState<SortingState>([]);
  const [filters,setFilters]=React.useState<ColumnFiltersState>([]);

  const table = useReactTable({
    data: mock,
    columns,
    state:{sorting,columnFilters:filters},
    onSortingChange:setSorting,
    onColumnFiltersChange:setFilters,
    getCoreRowModel:getCoreRowModel(),
    getFilteredRowModel:getFilteredRowModel(),
    getSortedRowModel:getSortedRowModel(),
    getPaginationRowModel:getPaginationRowModel(),
  });

  return (
    <div className="w-full">
      <Input
        placeholder="Buscar por nombre"
        className="max-w-xs mb-4"
        value={(table.getColumn("memberName")?.getFilterValue() as string)||""}
        onChange={e=>table.getColumn("memberName")?.setFilterValue(e.target.value)}
      />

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
                      : (cell.getValue() as any)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* paginación */}
      <div className="flex justify-end gap-1 mt-4">
        <PageBtn icon={<ChevronsLeftIcon/>} onClick={()=>table.setPageIndex(0)} disabled={!table.getCanPreviousPage()}/>
        <PageBtn icon={<ChevronLeftIcon/>}  onClick={()=>table.previousPage()} disabled={!table.getCanPreviousPage()}/>
        <PageBtn icon={<ChevronRightIcon/>} onClick={()=>table.nextPage()} disabled={!table.getCanNextPage()}/>
        <PageBtn icon={<ChevronsRightIcon/>}onClick={()=>table.setPageIndex(table.getPageCount()-1)} disabled={!table.getCanNextPage()}/>
      </div>
    </div>
  );
}

function PageBtn({icon,onClick,disabled}:{icon:React.ReactNode,onClick:()=>void,disabled:boolean}){
  return <Button size="icon" variant="outline" className="h-8 w-8" onClick={onClick} disabled={disabled}>{icon}</Button>
}
