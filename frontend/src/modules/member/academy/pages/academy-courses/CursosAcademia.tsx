import { useLocation, useNavigate } from "react-router-dom"
import { CoursePricingByDays, CourseTimeSlot, type Academy, type AcademyCourse } from "@/shared/types/Activities";
import { type AcademyPageState } from "../../utils/Academias";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useUser } from "@/shared/context/UserContext";
import { Skeleton } from "@/components/ui/skeleton";
import SeleccionDiasCurso from "./modals/SeleccionDiasCurso";
import { Member } from "@/shared/types/Person";
import CourseCard from "./components/CourseCard";
import CourseDetails from "./modals/CourseDetails";
import { previousDay } from "date-fns";

type CourseToShow = {
    id: null,
} | {
    id: number,
    loadingState: 'loading' | 'success' | 'error'
}

export default function CursosAcademia() {
    const navigate = useNavigate();
    const location = useLocation();

    // states
    const [loading, setLoading] = useState(true);
    const [error1, setError1] = useState('');
    const [error2, setError2] = useState('');
    const [error3, setError3] = useState('');
    const [academy, setAcademy] = useState<Academy | null>(null);
    const [courses, setCourses] = useState<AcademyCourse[]>([]);
    const [membershipMembers, setMembershipMembers] = useState<Member[] | null>(null);
    const [courseToShow, setCourseToShow] = useState<CourseToShow>({ id: null });
    const [flexibleCourseSelected, setFlexibleCourseSelected] = useState<AcademyCourse | null>(null);
    const [alreadyInscribedMembers, setAlreadyInscribedMembers] = useState<Member[]>([]);
    const [notInscribedMembers, setNotInscribedMembers] = useState<Member[]>([]);

    const [courseModalOpen, setCourseModalOpen] = useState<"details" | "selection" | null>(null);

    const { user } = useUser();

    // cargar page state
    const loadPageState = useCallback(async () => {
        const state = location.state as AcademyPageState | null;
        if(!state || state.hasCourseInfo) {
            setAcademy(null);
        } else {
            setAcademy(state.selectedAcademy);
        }
        return state?.selectedAcademy;
    }, [location.state]);

    // cargar cursos de la academia
    const fetchCourses = useCallback(async (acad: Academy | undefined) => {
        setError1('');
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
            console.log("aver los cursos", data1);
            setCourses(data1);
        }
        catch(err: unknown) {
            const msg = err instanceof Error ? err.message : 'Error desconocido';
            setError1(msg);
            console.error("Error al obtener cursos de la academia: ", msg);
        }

    }, [user?.id]);

    const loadCourses = useCallback(async () => {
        const academyLoaded = await loadPageState();
        await fetchCourses(academyLoaded);
    }, [fetchCourses, loadPageState]);

    const fetchMembershipMembers = useCallback(async () => {
        setError2('');
        setMembershipMembers(null);
            
        try {
            if(!user?.id) throw new Error("No se pudo obtener el ID del usuario autenticado.");

            const res2 = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/membershipXMember/${user.id}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include'
            })
                    
            if(!res2.ok) {
                const data = await res2.json().catch(() => ({}))
                throw new Error(data.message || `Error ${res2.status}: No se pudo obtener los miembros de la membresía`)
            }
            
            const data2 = await res2.json() as Member[];
            setMembershipMembers(data2);
        }
        catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Error desconocido';
            setError2(msg);
            console.error('Error al obtener miembros de membresía:', msg);
        }
    },[user?.id]);

    // effect
    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            await Promise.allSettled([loadCourses(), fetchMembershipMembers()]);
            setLoading(false);
        }

        loadData();
    }, [loadCourses, fetchMembershipMembers]);

    const checkInscription = useCallback(async (courseId: number) => {
        setError3('');

        try {
            if(!user?.id) throw new Error("No se pudo obtener el ID del usuario autenticado.");
            if (!membershipMembers) throw new Error("Miembros de membresía no encontrados.");

            const res3 = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/academyInscription/check`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({
                    "userIds": membershipMembers.map(member => member.id),
                    "academyCourseId": courseId
                })
            });

            if(!res3.ok) {
                const data = await res3.json().catch(() => ({}));
                throw new Error(data.message || `Error ${res3.status}: No se consiguió el check de academias`);
            }

            const data3 = await res3.json() as Record<string, boolean>;
            console.log("Aver el check de academias", data3);

            const notInscribedArray = membershipMembers.filter((member) => {
                return !data3[member.id.toString()];
            });

            setNotInscribedMembers(notInscribedArray);
            return notInscribedArray;
        }
        catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Error desconocido';
            setError3(msg);
            console.error('Error al obtener miembros de membresía:', msg);

            return { error: msg };
        }
    }, [membershipMembers, user?.id])

    const navigateToCourseInscription = useCallback((
        selectedCourse: AcademyCourse,
        membersToInscribe: Member[],
        inscribedMembers: Member[],
        selectedDays: CourseTimeSlot[],
        selectedPricing: CoursePricingByDays
    ) => {
        const baseState = {
            selectedAcademy: academy,
            hasCourseInfo: true,
            selectedCourse,
            inscribedMembers,
            membersToInscribe,
        }

        let variableState;
        if(selectedCourse.courseType === 'FIXED') {
            variableState = {
                isFlexible: false
            }
        } else {
            variableState = {
                isFlexible: true,
                selectedDays,
                selectedPricing
            }
        }

        const state : AcademyPageState = { ...baseState, ...variableState};

        navigate("/academias/inscripcion",{ state });
    }, [academy, navigate]);
    
    // handlers
    const handleCourseInscription = useCallback(async (course: AcademyCourse) => {
        if(courseToShow.id !== null) return;
        setCourseToShow({
            id: course.id,
            loadingState: 'loading'
        });

        const notInscribedArray = await checkInscription(course.id);

        if('error' in notInscribedArray) {
            alert(`Ocurrió el siguiente error en el chequeo de inscripciones: ${notInscribedArray.error}. Intente de nuevo.`);
            setCourseToShow((prev) => {
                return {
                    ...prev,
                    loadingState: 'error'
                }
            });
            return;
        }
        
        if(notInscribedArray.length > 0) {
            if(course.courseType === 'FIXED') {
                navigateToCourseInscription(course, notInscribedArray);    
            } else {
                setFlexibleCourseSelected(course);
            }
        } else {
            alert("No tiene más socios que pueda inscribir. Pruebe en otra academia.");
        }
    },[checkInscription, courseToShow, error3, navigateToCourseInscription])

    const handleDaySelectionClose = () => {
        setFlexibleCourseSelected(null);
    }

    if(!academy) {
        return (
            <div className="gap-8 px-4 sm:px-6 lg:px-12 py-8">
                Ups! Academia no encontrada
            </div>
        )
    }

    if(error1 || error2) {
        return (
            <div className="gap-8 px-4 sm:px-6 lg:px-12 py-8 text-red-500">
                { error1  && <p>Error: {error1}</p>}
                { error2  && <p>Error: {error2}</p>}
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
                        {courses.map((course) => (
                            <>
                                <CourseCard
                                    course={course}
                                    idOfCourseDetailsLoading={idOfCourseDetailsLoading}
                                    onSeeMore={() => setCourseModalOpen("details")}
                                />

                                { idOfCourseDetailsLoading && idOfCourseDetailsLoading === course.id && courseModalOpen && courseModalOpen === 'details' && 
                                    <CourseDetails />
                                }

                                { idOfCourseDetailsLoading && idOfCourseDetailsLoading === course.id && courseModalOpen &&  courseModalOpen === 'selection' &&
                                    <SeleccionDiasCurso
                                        courseSelected={course}
                                        onConfirm={() => navigateToCourseInscription(flexibleCourseSelected, notInscribedMembers)}
                                        onCancel={handleDaySelectionClose}
                                    />
                                }
                            </>
                        ))}
                    </>
                )}
                </div>

        </div>
    )
}