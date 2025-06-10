import { useLocation, useNavigate } from "react-router-dom"
import { InscriptionActionAllowed, type Academy, type AcademyCourse } from "@/shared/types/Activities";
import { type AcademyPageState } from "../../utils/Academias";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useUser } from "@/shared/context/UserContext";
import { Skeleton } from "@/components/ui/skeleton";
import CourseCard from "./components/CourseCard";
import CourseDetails from "./modals/CourseDetails";
// import { isAllowedMember } from "@/shared/utils/utils";

export default function CursosAcademia() {
    const navigate = useNavigate();
    const location = useLocation();
    
    // states
    const [loadingPage, setLoadingPage] = useState(true);
    const [errors, setErrors] = useState({
        courses: '',
        members: '',
        check: ''
    });
    
    // Datos de la academia (traído del nav state)
    const [academy, setAcademy] = useState<Academy | null>(null);
    
    // Datos de los cursos (traído de llamada al backend)
    const [courses, setCourses] = useState<AcademyCourse[]>([]);
    
    // State que indica que curso se selecciono, el mismo que loadingCourseId
    const [courseToShow, setCourseToShow] = useState<AcademyCourse | null>(null);
    
    // const canInscribeAndPay = useMemo(() => {
    //     if(!user?.id || !membershipMembers) return false;
    //     return isAllowedMember(user.id, membershipMembers);
    // }, [membershipMembers, user.id]);
    
    // un memo que ha determinado si el usuario actual puede, o no, realizar acciones
    // inscripción/edición (o sea si es titular o cónyugue)
    const canInscribeAndPay = true;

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
        setErrors((prev) => ({ ...prev, courses: '' }));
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

            const coursesData = await res1.json() as AcademyCourse[];
            console.log("aver los cursos", coursesData);
            setCourses(coursesData);
        }
        catch(err: unknown) {
            const msg = err instanceof Error ? err.message : 'Error desconocido';
            setErrors((prev) => ({ ...prev, courses: msg }));
            console.error("Error al obtener cursos de la academia: ", msg);
            alert(msg);
        }

    }, [user?.id]);

    const loadCourses = useCallback(async () => {
        const academyLoaded = await loadPageState();
        await fetchCourses(academyLoaded);
    }, [fetchCourses, loadPageState]);

    // effect
    useEffect(() => {
        const loadData = async () => {
            setLoadingPage(true);
            await loadCourses();
            setLoadingPage(false);
        }

        loadData();
    }, [loadCourses]);


    // const checkInscription = useCallback(async (courseId: number) => {
    //     setErrors((prev) => ({ ...prev, check: '' }));

    //     try {
    //         if(!user?.id) throw new Error("No se pudo obtener el ID del usuario autenticado.");
    //         if (!membershipMembers) throw new Error("Miembros de membresía no encontrados previamente."); // null o length == 0

    //         const res3 = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/academyInscription/check`, {
    //             method: 'POST',
    //             headers: {
    //                 'Content-Type': 'application/json',
    //             },
    //             credentials: 'include',
    //             body: JSON.stringify({
    //                 "userIds": membershipMembers.map(member => member.id),
    //                 "academyCourseId": courseId
    //             })
    //         });

    //         if(!res3.ok) {
    //             const data = await res3.json().catch(() => ({}));
    //             throw new Error(data.message || `Error ${res3.status}: No se consiguió el check de academias`);
    //         }

    //         const isInscribed = await res3.json() as Record<string, boolean>;
    //         console.log("Aver el check de academias", isInscribed);

    //         const notInscribedArray: Member[] = [];
    //         const inscribedArray: Member[] = [];
    //         membershipMembers.forEach((member) => {
    //             if(isInscribed[member.id.toString()])
    //                 inscribedArray.push(member);
    //             else notInscribedArray.push(member);
    //         })

    //         return { notInscribedArray, inscribedArray };
    //     }
    //     catch (err: unknown) {
    //         const msg = err instanceof Error ? err.message : 'Error desconocido';
    //         setErrors((prev) => ({ ...prev, check: msg }));
    //         console.error('Error al obtener miembros de membresía:', msg);

    //         return { error: msg };
    //     }
    // }, [membershipMembers, user?.id])

    const navigateToCourseInscription = useCallback((panelsToShow: InscriptionActionAllowed) => {
        const state : AcademyPageState = {
            selectedAcademy: academy,
            hasCourseInfo: true,
            selectedCourse: courseToShow,
            panelsToShow
        }

        navigate("/academias/inscripcion",{ state });
    }, [academy, courseToShow, navigate]);
    
    // handlers
    const handleSeeMore = useCallback(async (course: AcademyCourse) => {
        if(courseToShow !== null) return;
        setCourseToShow(course);
    },[courseToShow]);

    
    // Lógica de renderizado
    if(!academy) {
        return (
            <div className="gap-8 px-4 sm:px-6 lg:px-12 py-8">
                Ups! Academia no encontrada
            </div>
        )
    }

    if(errors.courses || errors.members || errors.check) {
        return (
            <div className="gap-8 px-4 sm:px-6 lg:px-12 py-8 text-red-500">
                { errors.courses  && <p>Error: {errors.courses}</p>}
                { errors.members  && <p>Error: {errors.members}</p>}
                { errors.check  && <p>Error: {errors.check}</p>}
            </div>
        )
    }

    /* RETORNO */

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
                {/* <p>
                    {academy.description}
                </p> */}
            </div>

            <Separator className="mb-4"/>

            {/* Número de cursos y filtros (a futuro) */}
            <div className="ml-auto text-right">
                { loadingPage ? "?" : courses.length} curso(s) disponible(s)
            </div>

            {/* Lista de cursos */}
            <div className="w-4/5 flex flex-col items-center gap-5 mb-4">
                {loadingPage ? (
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
                            <CourseCard
                                course={course}
                                onSeeMore={() => handleSeeMore(course)}
                            />
                        ))}
                    </>
                )}
            </div>

            { courseToShow && 
                <CourseDetails
                    course={courseToShow}
                    canInscribeAndPay={canInscribeAndPay}
                    onGoToInscription={navigateToCourseInscription}
                    onClose={() => setCourseToShow(null)}
                />
            }
        </div>
    )
}