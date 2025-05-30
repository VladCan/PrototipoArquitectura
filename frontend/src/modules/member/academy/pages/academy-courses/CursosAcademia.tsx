import { useLocation, useNavigate } from "react-router-dom"
import { Academy, AcademyCourse, AcademyPageState } from "../../utils/Academias";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useUser } from "@/shared/context/UserContext";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

const cursosData: AcademyCourse[] = [
    {
        id: 1,
        name: 'Futbol para jóvenes y adultos (18 a más)',
        capacity: 20,
        startDate: '19/03/2020',
        endDate: '20/04/2020',
        allowOutsiders: false,
        isActive: true
    },
    {
        id: 2,
        name: 'Fútbol infantil (6 a 9 años)',
        capacity: 15,
        startDate: '05/04/2020',
        endDate: '10/05/2020',
        allowOutsiders: true,
        isActive: true
    },
    {
        id: 3,
        name: 'Fútbol pre-adolescentes (10 a 13 años)',
        capacity: 18,
        startDate: '12/04/2020',
        endDate: '17/05/2020',
        allowOutsiders: true,
        isActive: true
    },
    {
        id: 4,
        name: 'Fútbol adolescentes (14 a 17 años)',
        capacity: 20,
        startDate: '19/04/2020',
        endDate: '24/05/2020',
        allowOutsiders: false,
        isActive: true
    },
    {
        id: 5,
        name: 'Técnicas de defensa y portería (todas las edades)',
        capacity: 12,
        startDate: '26/04/2020',
        endDate: '31/05/2020',
        allowOutsiders: true,
        isActive: true
    },
    {
        id: 6,
        name: 'Entrenamiento avanzado de delanteros (16 a más)',
        capacity: 10,
        startDate: '03/05/2020',
        endDate: '07/06/2020',
        allowOutsiders: false,
        isActive: true
    },
    {
        id: 7,
        name: 'Fútbol femenino (12 a más)',
        capacity: 16,
        startDate: '10/05/2020',
        endDate: '14/06/2020',
        allowOutsiders: true,
        isActive: true
    },
    {
        id: 8,
        name: 'Tácticas y estrategia en fútbol (15 a más)',
        capacity: 14,
        startDate: '17/05/2020',
        endDate: '21/06/2020',
        allowOutsiders: false,
        isActive: true
    }
]

export default function CursosAcademia() {
    const navigate = useNavigate();
    const location = useLocation();

    // states
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [academy, setAcademy] = useState<Academy | null>(null);
    const [courses, setCourses] = useState<AcademyCourse[]>([]);

    const { user } = useUser();

    // handlers

    // cargar page state
    const loadPageState = useCallback(async () => {
        const acadPageState = location.state as AcademyPageState | undefined;
        if(acadPageState) {
            setAcademy(acadPageState.academySelected);
            return true;
        } else {
            setAcademy(null); // Puede mostrar "academia no encontrado"
            return false;
        }
    }, [location.state]);

    // cargar cursos de la academia
    const fetchCourses = useCallback(async() => {
        setError('');

        try {
            if(!user?.id) throw new Error("No se pudo obtener el ID del usuario autenticado.");

            // simulación
            setTimeout(() => {
                setCourses(cursosData);
                setLoading(false);
            }, 2000);


            // real
            // const res = await fetch('${import.meta.env.VITE_BACKEND_URL}/api/academy-courses', {
            //     method: 'GET',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     credentials: 'include',
            // })

            // if(!res.ok) {
            //     const data = await res.json().catch(() => ({}));
            //     throw new Error(data.message || `Error ${res.status}: No se pudieron obtener las academias`);
            // }

            // const data = await res.json() as AcademyCourse[];
            // setCourses(data);
        }
        catch(err: unknown) {
            const msg = err instanceof Error ? err.message : 'Error desconocido';
            setError(msg);
            console.error("Error al obtener academias: ", msg);
            setLoading(false);
        }

    }, [user?.id])


    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            const academyLoaded = await loadPageState();
            if(academyLoaded) {
                await fetchCourses();
            }
            // setLoading(false); (luego lo pongo)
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
                    <span className="font-normal text-base ">Regresar</span>
                </Button>
            </div>

            {/* Título */}
            <div className="relative w-full max-w-[1343px] dark:text-[var(--primary)]">
                <h1 className="font-bold text-5xl leading-[48px] mb-2">
                    Cursos disponibles
                </h1>
                <p>
                    {academy.name} - {academy.sport || "Deporte no definido"}
                </p>
            </div>

            <Separator className="mb-4"/>

            {/* Número de cursos y filtros (a futuro) */}
            <div className="ml-auto text-right">
                100 cursos disponibles
            </div>

            {/* Lista interactiva de cursos */}
            <div className="w-4/5 flex flex-col items-center gap-5 mb-4">
                { loading ?
                    <>
                        {
                            Array.from({ length: 9}).map((_, index) => {
                                return (
                                    <Skeleton
                                        key={`skeleton-course-${index}`}
                                        className="w-full h-32 rounded-md bg-amber-100/70 dark:bg-gray-700"
                                    />
                                )
                            })
                        }
                    </>
                    :
                    <>
                        {
                            courses.map((course) => {
                                return (
                                    <Card
                                        key={`course-${course.id}`}
                                        className="w-full rounded-md overflow-hidden background-custom cursor-pointer transition-transform hover:scale-105"
                                    >
                                        <div className="pl-4 flex flex-col">
                                            <span className="text-xl font-bold">
                                                {course.name}
                                            </span>
                                            <span>
                                                {course.startDate} - {course.endDate}
                                            </span>
                                        </div>
                                    </Card>
                                )
                            })
                        }
                    </>
                }
            </div>
        </div>
    )
}