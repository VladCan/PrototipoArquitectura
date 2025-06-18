import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useCallback, useMemo, useState } from "react";
import useUserCourses from "../hooks/UseUserCourses";
import { ColumnDef, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import CourseDetails from "../../academy-courses/modals/CourseDetails";
import { AcademyPageState, UserCourseInscription } from "../../../utils/Academies";
import CourseSchedule from "../../academy-inscription/components/CourseSchedule";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import useMemberType from "@/shared/hooks/UseMemberType";
import { isAllowedMember } from "@/shared/utils/utils";

const columnClassMap: Record<string, string> = {}

export default function UserCoursesTable() {
    const navigate = useNavigate();
    const [userCourseToShow, setUserCourseToShow] = useState<UserCourseInscription | null>(null);
    const { userCourses: data, loadingUserCourses } = useUserCourses();

    const handleGoToInscription = useCallback(() => {
        navigate("/academias/inscripcion", {
            state: {
                selectedAcademy: userCourseToShow.academy,
                hasCourseInfo: true,
                selectedCourse: userCourseToShow.course
            } as AcademyPageState
        })
    }, [navigate, userCourseToShow?.academy, userCourseToShow?.course]);

    const { memberType, loadingMemberType } = useMemberType();

    const canInscribeAndPay = useMemo(() => {
          if(loadingMemberType) return false;
          return isAllowedMember(memberType);
      }, [loadingMemberType, memberType]);

    const columns: ColumnDef<UserCourseInscription>[] = useMemo(() => [
        {
            accessorKey: "name",
            header: () => <div className="text-[var(--brand)] font-semibold pl-3">Curso</div>,
            cell: ({ row }) => (
                <div className="text-left pl-3 truncate text-ellipsis">
                    {row.original.course.name}
                </div>
            )
        },
        {
            accessorKey: "academy",
            header: () => <div className="text-[var(--brand)] font-semibold pl-3">Academia (deporte)</div>,
            cell: ({ row }) => (
                <div className="text-left pl-3 truncate text-ellipsis">
                    {`${row.original.academy.name} (${row.original.academy.sport ?? "Sin deporte definido"})`}
                </div>
            )
        },
        {
            accessorKey: "timeSlotsSelected",
            header: () => <div className="text-[var(--brand)] font-semibold pl-3 text-center">Horario inscrito</div>,
            cell: ({ row }) => (
                <div className="pl-3">
                    <CourseSchedule
                        course={row.original.course}
                        timeSlotsSelected={row.original.timeSlotsSelected}
                    />
                </div>
            )
        },
        {
            id: "acciones",
            cell: ({ row }) => (
            <div>
                <Button
                    size="sm"
                    className="button3-custom text-white pl-3"
                    onClick={() => setUserCourseToShow(row.original)}
                >
                Ver más
                </Button>
            </div>
            ),
        }
    ], []);


    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });
    
    if(loadingUserCourses) {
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
      
      { userCourseToShow &&
        <CourseDetails
            course={userCourseToShow.course}
            canInscribeAndPay={canInscribeAndPay}
            onGoToInscription={handleGoToInscription}
            onClose={() => setUserCourseToShow(null)}
        />
      }
    </>
    );
}