import { useLocation, useNavigate } from "react-router-dom"
import { Academy, AcademyCourse, AcademyPageState } from "../../utils/Academias";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useUser } from "@/shared/context/UserContext";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import SeleccionDiasCurso from "./modals/SeleccionDiasCurso";
import { dayMap } from "../../utils/utils";

// const cursosData: AcademyCourse[] = [
//     {
//         id: 1,
//         name: 'Futbol para jóvenes y adultos (18 a más)',
//         capacity: 20,
//         startDate: '19/03/2020',
//         endDate: '20/04/2020',
//         allowOutsiders: false,
//         isActive: true
//     },
//     {
//         id: 2,
//         name: 'Fútbol infantil (6 a 9 años)',
//         capacity: 15,
//         startDate: '05/04/2020',
//         endDate: '10/05/2020',
//         allowOutsiders: true,
//         isActive: true
//     },
//     {
//         id: 3,
//         name: 'Fútbol pre-adolescentes (10 a 13 años)',
//         capacity: 18,
//         startDate: '12/04/2020',
//         endDate: '17/05/2020',
//         allowOutsiders: true,
//         isActive: true
//     },
//     {
//         id: 4,
//         name: 'Fútbol adolescentes (14 a 17 años)',
//         capacity: 20,
//         startDate: '19/04/2020',
//         endDate: '24/05/2020',
//         allowOutsiders: false,
//         isActive: true
//     },
//     {
//         id: 5,
//         name: 'Técnicas de defensa y portería (todas las edades)',
//         capacity: 12,
//         startDate: '26/04/2020',
//         endDate: '31/05/2020',
//         allowOutsiders: true,
//         isActive: true
//     },
//     {
//         id: 6,
//         name: 'Entrenamiento avanzado de delanteros (16 a más)',
//         capacity: 10,
//         startDate: '03/05/2020',
//         endDate: '07/06/2020',
//         allowOutsiders: false,
//         isActive: true
//     },
//     {
//         id: 7,
//         name: 'Fútbol femenino (12 a más)',
//         capacity: 16,
//         startDate: '10/05/2020',
//         endDate: '14/06/2020',
//         allowOutsiders: true,
//         isActive: true
//     },
//     {
//         id: 8,
//         name: 'Tácticas y estrategia en fútbol (15 a más)',
//         capacity: 14,
//         startDate: '17/05/2020',
//         endDate: '21/06/2020',
//         allowOutsiders: false,
//         isActive: true
//     }
// ]

export default function CursosAcademia() {
    const navigate = useNavigate();
    const location = useLocation();

    // states
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [academy, setAcademy] = useState<Academy | null>(null);
    const [courses, setCourses] = useState<AcademyCourse[]>([]);
    const [flexibleCourseSelected, setFlexibleCourseSelected] = useState<AcademyCourse | null>(null);

    const { user } = useUser();

    // handlers
    const handleCourseInscriptionClick = (index: number) => {
        const courseSelected = courses[index];
        if(courseSelected.courseType === 'FIXED') {
            navigate("/academias/inscripcion");
        } else {
            setFlexibleCourseSelected(courseSelected);
        }
    }

    const handleDaySelectionClose = () => {
        setFlexibleCourseSelected(null);
    }

    // cargar page state
    const loadPageState = useCallback(async () => {
        const acadPageState = location.state as AcademyPageState | undefined;
        if(acadPageState) {
            setAcademy(acadPageState.academySelected);
        } else {
            setAcademy(null); // Puede mostrar "academia no encontrado"
        }
        return acadPageState?.academySelected;

    }, [location.state]);

    // cargar cursos de la academia
    const fetchCourses = useCallback(async(acad: Academy | undefined) => {
        setError('');
        if(!acad) return;

        try {
            if(!user?.id) throw new Error("No se pudo obtener el ID del usuario autenticado.");
            
            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/academy/course/${acad.id}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
            })

            if(!res.ok) {
                const data = await res.json().catch(() => ({}));
                throw new Error(data.message || `Error ${res.status}: No se pudieron obtener los cursos de la academia`);
            }

            const data = await res.json() as AcademyCourse[];
            console.log("Lista de cursos", data);
            console.log(acad);
            setCourses(data);
        }
        catch(err: unknown) {
            const msg = err instanceof Error ? err.message : 'Error desconocido';
            setError(msg);
            console.error("Error al obtener academias: ", msg);
        }

    }, [user?.id])

    // effect
    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            const academyLoaded = await loadPageState();
            await fetchCourses(academyLoaded);
            setLoading(false);
        }

        loadData();
    }, [loadPageState, fetchCourses]);

    if(!academy) {
        return (
            <div className="gap-8 px-4 sm:px-6 lg:px-12 py-8">
                Ups! Academia no encontrada
            </div>
        )
    }

    if(error) {
        return (
            <div className="gap-8 px-4 sm:px-6 lg:px-12 py-8 text-red-500">
                ERROR: {error}
            </div>
        )
    }

    return (
        <div className="flex flex-col items-center justify-center gap-8 px-4 sm:px-6 lg:px-12 py-8">
            {/* Botón Regresar */}
            <div className="relative w-full max-w-[1343px] ">
                <Button
                    onClick={() => navigate("/academias")}
                    variant="ghost"
                    className="navigate-custom"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="font-normal text-base">Regresar</span>
                </Button>
            </div>

            {/* Título */}
            <div className="relative w-full max-w-[1343px] dark:text-[var(--primary)]">
                <h1 className="font-bold text-5xl leading-[48px] mb-2">
                    Cursos disponibles
                </h1>
                <h2 className="text-2xl mb-1">
                    {academy.name} - {academy.sport || "Deporte no definido"}
                </h2>
                <p>
                    {academy.description}
                </p>
            </div>

            <Separator className="mb-4"/>

            {/* Número de cursos y filtros (a futuro) */}
            <div className="ml-auto text-right">
                { loading ? "?" : courses.length} curso(s) disponible(s)
            </div>

            {/* Lista interactiva de cursos */}
            <div className="w-4/5 flex flex-col items-center gap-5 mb-4">
                {loading ? (
                    <>
                    {Array.from({ length: 9 }).map((_, index) => (
                        <Skeleton
                            key={`skeleton-course-${index}`}
                            className="w-full h-32 rounded-md bg-amber-100/70 dark:bg-gray-700"
                        />
                    ))}
                    </>
                ) : (
                    <>
                    {courses.map((course, index) => (
                        <Card
                            key={`course-${course.id}`}
                            className="w-full p-6 rounded- shadow-md bg-[#f3f0ea] dark:bg-gray-800 transition-transform hover:scale-[1.02]"
                        >
                            <div className="flex justify-between">
                                <div className="flex flex-col gap-1">
                                    <h2 className="text-2xl font-semibold">
                                        {course.name}
                                    </h2>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        {course.startDate} {">"} {course.endDate}
                                    </p>
                                    <p className="text-sm text-gray-700 dark:text-gray-300">
                                        {course.description}
                                    </p>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        Capacidad: {course.capacity}
                                    </p>
                                </div>

                                {/* Horario */}
                                <div className="text-sm mt-2">
                                    <h3 className="font-bold">
                                        Horario:
                                    </h3>
                                    {course.courseType === 'FLEXIBLE' && (
                                        <p className="italic text-blue-700 dark:text-blue-300 mb-1">Elige tus días entre:</p>
                                    )}
                                    <ul className="space-y-0.5">
                                        {course.schedule.map((slot, index) => (
                                            <li key={index}>
                                                <span className="font-medium">{dayMap[slot.day]}:</span>{' '}
                                                {slot.startTime.slice(0, 5)} - {slot.endTime.slice(0, 5)}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                        
                                {/* Badge por tipo de curso */}
                                <div className="flex flex-col items-end gap-2">
                                    {course.courseType === 'FIXED' ? (
                                        <span className="bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200 text-xs font-semibold px-3 py-1 rounded-full">
                                            FIJO
                                        </span>
                                     ) : (
                                        <span className="bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                                            FLEXIBLE
                                        </span>
                                    )}

                                    {/* Botón de Inscripción */}
                                    <Button
                                        className="mt-2 w-full text-[var(--text-light)] font-medium rounded-[10px] cursor-pointer button3-custom"
                                        size="sm"
                                        onClick={() => handleCourseInscriptionClick(index)}
                                    >
                                        Ir a Inscripción
                                    </Button>
                                </div>

                            </div>
                        </Card>
                    ))}
                    </>
                )}
                </div>

                { flexibleCourseSelected &&
                    <SeleccionDiasCurso
                        flexibleCourse={flexibleCourseSelected}
                        onCancel={handleDaySelectionClose}
                    />
                }
        </div>
    )
}