import { EventInfo } from "@/shared/types/Activities";
import useUserEvents from "../hooks/UseUserEvents";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ColumnDef, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Table } from "lucide-react";
import { useMemo } from "react";

export default function UserEventsTable() {
  const { userEvents: data, loadingUserEvents } = useUserEvents();
  const navigate = useNavigate();

  const columns: ColumnDef<EventInfo>[] = useMemo(() => [
    {
      accessorKey: "name",
      header: () => <div>Nombre</div>,
      cell: ({ row }) => {
        <div>
          {row.original.name}
        </div>
      }
    },
    {
      accessorKey: "date",
      header: () => <div>Fecha</div>,
      cell: ({ row }) => {
        <div>
          {row.original.date}
        </div>
      }
    },
    {
      accessorKey: "spaceUsed",
      header: () => <div>Espacio</div>,
      cell: ({ row }) => {
        <div>
          {row.original.spaceUsed}
        </div>
      }
    },
    {
      accessorKey: "capacity",
      header: () => <div>Inscritos/Capacidad</div>,
      cell: ({ row }) => (
        <div className="text-center pr-17">
          <Badge className="bg-[#318161] dark:text-white">
            {row.original.numberOfAssistants + " / " + row.getValue("capacity")}
          </Badge>
        </div>
      ),
    },
    {
      id: "acciones",
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button
            size="sm"
            className="button3-custom text-white"
            onClick={() =>
              navigate(`/employee-event/eventos/${row.original.id}`)
            }
          >
            Ver más
          </Button>
        </div>
      ),
    },
  ], [navigate]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if(loadingUserEvents) {
    return (
        <div>
            Cargando...
        </div>
    )
  }

  console.log(data);

  return (
     <div className="overflow-auto rounded-lg py-10">
        <Table>
            <TableHeader >
                {table.getHeaderGroups().map(headerGroup => (
                    <TableRow key={headerGroup.id}  >
                        {headerGroup.headers.map(header => (
                            <TableHead key={header.id}>{flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                            )}</TableHead>
                        ))}
                    </TableRow>
                ))}
            </TableHeader>
            <TableBody >
                {table.getRowModel().rows?.length ? (
                    table.getRowModel().rows.map(row => (
                        <TableRow key={row.id}>
                            {row.getVisibleCells().map(cell => (
                                <TableCell key={cell.id}>
                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                </TableCell>
                            ))}
                        </TableRow>
                    ))

                ) : (
                    <TableRow>
                        <TableCell
                            colSpan={columns.length}
                            className="h-24 text-center"
                        >
                            No se encontraron resultados.
                        </TableCell>
                    </TableRow>
                )}
            </TableBody>
        </Table>
    </div>
);
}
