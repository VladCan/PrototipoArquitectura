import { useLocation, useNavigate } from "react-router-dom"
import { type Academy, type AcademyCourse, type CoursePricingByDays } from "@/shared/types/Activities";
import { type AcademyPageState } from "../../utils/Academias";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Users } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useUser } from "@/shared/context/UserContext";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import SeleccionDiasCurso from "./modals/SeleccionDiasCurso";
import { dayMap } from "../../utils/utils";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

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
            navigate("/academias/inscripcion",{
                state: {
                    isFlexible: false,
                    academySelected: academy,
                    courseSelected: courseSelected
                } as AcademyPageState
            });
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
            
            const res1 = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/academy/course/${acad.id}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
            });
            
            if(!res1.ok) {
                const data = await res1.json().catch(() => ({}));
                throw new Error(data.message || `Error ${res1.status}: No se pudieron obtener los cursos de la academia`);
            }

            const data1 = await res1.json() as AcademyCourse[];
            console.log("Lista de cursos", data1);


            for(let i = 0; i < data1.length; i++) {
                const res2 = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/academyCourse/pricing/${data1[i].id}`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    credentials: 'include',
                });
                
                if(!res2.ok) {
                    const data = await res2.json().catch(() => ({}));
                    throw new Error(data.message || `Error ${res2.status}: No se pudo obtener datos del nuevo endpoint`);
                }
                
                const data2 = await res2.json() as CoursePricingByDays[];
                console.log("pricing de curso:", data2);

                data1[i].pricing = data2;
            }

            console.log("lista de cursos tras la wbd", data1);
            console.log(acad);
            setCourses(data1);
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

            {/* Lista de cursos */}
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
                            className="w-full p-6 rounded-md shadow-md bg-[#f3f0ea] dark:bg-gray-800 transition-transform hover:scale-[1.02]"
                        >
                        {/* Header */}
                        <div className="flex justify-between items-start mb-1">
                            <div>
                            <h2 className="text-2xl font-semibold">
                                {course.name}
                            </h2>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <Calendar size={18}/>
                                    <span className="text-sm text-gray-600 dark:text-gray-400">
                                        {course.startDate} &gt; {course.endDate}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Users size={18}/>
                                    <span className="text-sm text-gray-600 dark:text-gray-400">
                                        {course.capacity} vacantes
                                    </span>
                                </div>
                            </div>
                            </div>
                            <span className={`text-xs font-semibold px-3 py-1 rounded-full shadow-sm
                                ${course.courseType === 'FIXED'
                                    ? 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                                    : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'}`}
                            >
                                {course.courseType}
                            </span>
                        </div>

                        {/* Cuerpo */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm mb-4">
                            {/* Descripción */}
                            <p className="text-gray-700 dark:text-gray-300 mb-2">
                                {course.description}
                            </p>

                            <Accordion type="single" collapsible className="w-full mt-2">
                                {/* Horarios */}
                                <AccordionItem value={`horario-${course.id}`}>
                                    <AccordionTrigger className="text-left text-sm font-medium">
                                        Horario del curso
                                    </AccordionTrigger>
                                    <AccordionContent className="text-sm text-gray-700 dark:text-gray-300 ml-1">
                                        {course.courseType === 'FLEXIBLE' && (
                                            <p className="italic text-blue-700 dark:text-blue-300 mb-1">
                                                Elige tus días entre:
                                            </p>
                                        )}
                                        <ul className="space-y-0.5">
                                            {course.schedule.map((slot) => (
                                            <li key={slot.id}>
                                                <span className="font-medium">{dayMap[slot.day]}:</span>{' '}
                                                {slot.startTime.slice(0, 5)} - {slot.endTime.slice(0, 5)}
                                            </li>
                                            ))}
                                        </ul>
                                    </AccordionContent>
                                </AccordionItem>

                                {/* Precios */}
                                <AccordionItem value={`precios-${course.id}`}>
                                    <AccordionTrigger className="text-left text-sm font-medium">
                                        Ver precios
                                    </AccordionTrigger>
                                    <AccordionContent className="text-sm text-gray-700 dark:text-gray-300 ml-1">
                                    {course.courseType === 'FIXED' && course.pricing.length === 1 ? (
                                        <ul className="space-y-0.5">
                                            <li>
                                                <span className="font-medium">Socios:</span> ${course.pricing[0].inscriptionPriceMember}
                                            </li>
                                            <li>
                                                <span className="font-medium">Externos:</span> ${course.pricing[0].inscriptionPriceGuest}
                                            </li>
                                        </ul>
                                    ) : (
                                        <ul className="divide-y">
                                            {course.pricing.map((price) => {
                                                return (
                                                    <li key={price.id} className="ml-1 py-0.5 border-gray-400 dark:border-gray-500">
                                                        <span className="font-medium">{price.numberDays} día(s)/semana:</span><br />
                                                        <span className="ml-2">Socios: ${price.inscriptionPriceMember}</span>,{' '}
                                                        <span>Externos: ${price.inscriptionPriceGuest}</span>
                                                    </li>
                                                )
                                            })}
                                        </ul>
                                    )}
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        </div>

                        {/* Botón de inscripción */}
                        <div className="flex justify-end">
                            <Button
                                className="mt-2 text-[var(--text-light)] font-medium rounded-[10px] cursor-pointer button3-custom"
                                size="sm"
                                onClick={() => handleCourseInscriptionClick(index)}
                            >
                                Ir a Inscripción
                            </Button>
                        </div>
                        </Card>
                    ))}
                    </>
                )}
                </div>

                { flexibleCourseSelected &&
                    <SeleccionDiasCurso
                        academySelected={academy}
                        courseSelected={flexibleCourseSelected}
                        onCancel={handleDaySelectionClose}
                    />
                }
        </div>
    )
}