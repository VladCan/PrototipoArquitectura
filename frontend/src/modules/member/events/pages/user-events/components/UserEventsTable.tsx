import { EventInfo } from "@/shared/types/Activities";
import useUserEvents from "../hooks/UseUserEvents";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ColumnDef, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { useCallback, useMemo, useState } from "react";
import EventDetails from "../../event-list/modals/EventDetails";
import useMemberType from "@/shared/hooks/UseMemberType";
import { isAllowedMember } from "@/shared/utils/utils";
import { useNavigate } from "react-router-dom";
import { EventPageState } from "../../../utils/Events";

const columnClassMap: Record<string, string> = {
  name: "w-sm md:w-md",
  spaceUsed: "w-sm md:w-md",
  date: "w-32",
  acciones: "w-32 text-center",
};

export default function UserEventsTable() {
  const navigate = useNavigate();

  const [eventToShow, setEventToShow] = useState<EventInfo | null>(null);
  const { userEvents: data, loadingUserEvents } = useUserEvents();

  const { memberType, loadingMemberType } = useMemberType();
  
  const canInscribeAndPay = useMemo(() => {
      if(loadingMemberType) return false;
      return isAllowedMember(memberType);
  }, [loadingMemberType, memberType]);

  const handleGoToInscription = useCallback(() => {
    navigate("/eventos/inscripcion", {
      state: {
        stateEvent: eventToShow
      } as EventPageState
    })
  }, [eventToShow, navigate]);

  const columns: ColumnDef<EventInfo>[] = useMemo(() => [
    {
      accessorKey: "name",
      header: () => <div className="text-[var(--brand)] font-semibold pl-3 md:w-sm">Nombre</div>,
      cell: ({ row }) => (
        <div className="text-left pl-3 truncate text-ellipsis">
          {row.getValue("name")}
        </div>
      )
    },
    {
      accessorKey: "spaceUsed",
      header: () => <div className="text-[var(--brand)] font-semibold pl-3">Espacio</div>,
      cell: ({ row }) => (
        <div className="text-left pl-3 truncate text-ellipsis">
          {row.getValue("spaceUsed")}
        </div>
      )
    },
    {
      accessorKey: "date",
      header: () => <div className="text-[var(--brand)] font-semibold text-center pl-3">Fecha</div>,
      cell: ({ row }) => (
        <div className="text-center pl-3">
          {row.getValue("date")}
        </div>
      )
    },
    {
      accessorKey: "capacity",
      header: () => <div className="text-[var(--brand)] font-semibold pl-3">Inscritos/Capacidad</div>,
      cell: ({ row }) => (
        <div className="text-center m-auto">
          <Badge className="bg-[#318161] dark:text-white">
            {row.original.registerCount + " / " + row.getValue("capacity")}
          </Badge>
        </div>
      ),
    },
    {
      id: "acciones",
      cell: ({ row }) => (
        <div>
          <Button
            size="sm"
            className="button3-custom text-white pl-3"
            onClick={() => setEventToShow(row.original)}
          >
            Ver más
          </Button>
        </div>
      ),
    },
  ], []);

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
    <>
      <div className="w-full max-w-[1339px] p-[30px] rounded-2xl background-custom">
        <div className="overflow-auto rounded-lg py-2">
            <Table>
                <TableHeader>
                    {table.getHeaderGroups().map(headerGroup => (
                        <TableRow key={headerGroup.id}  >
                            {headerGroup.headers.map(header => (
                                <TableHead key={header.id} className={columnClassMap[header.column.id] ?? ""}>{flexRender(
                                    header.column.columnDef.header,
                                    header.getContext()
                                )}</TableHead>
                            ))}
                        </TableRow>
                    ))}
                </TableHeader>
                <TableBody>
                    {table.getRowModel().rows?.length ? (
                        table.getRowModel().rows.map(row => (
                            <TableRow key={row.id}>
                                {row.getVisibleCells().map(cell => (
                                    <TableCell key={cell.id} className={columnClassMap[cell.column.id] ?? ""}>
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
      </div>
      
      { eventToShow &&
        <EventDetails
          event={eventToShow}
          canInscribeAndPay={canInscribeAndPay}
          onGoToInscription={handleGoToInscription}
          onClose={() => setEventToShow(null)}
        />
      }
    </>
    );
}
