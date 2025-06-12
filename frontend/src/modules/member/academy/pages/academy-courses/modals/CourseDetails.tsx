import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useUser } from "@/shared/context/UserContext"
import { type AcademyCourse } from "@/shared/types/Activities"
import { Calendar, Users } from "lucide-react"
import { useCallback, useEffect, useMemo, useState } from "react"
import { toast } from "sonner"

type CourseDetailsProps = {
    course: AcademyCourse,
    canInscribeAndPay: boolean
    onGoToInscription: () => void,
    onClose: () => void
}

export default function CourseDetails({ course, canInscribeAndPay, onGoToInscription, onClose } : CourseDetailsProps) {
    const [loadingAction, setLoadingAction] = useState(true);
    const [inscribedList, setInscribedList] = useState<Record<string, boolean> | null>(null);

    const { user } = useUser();

    const fetchInscribedList = useCallback(async () => {
        setInscribedList(null);

        try {
            if(!user?.id) throw new Error("No se pudo obtener el ID del usuario autenticado.");
            
            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/academyInscription/check`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({
                    "userId": user.id,
                    "academyCourseId": course.id
                })
            });
            
            if(!res.ok) {
                const data = await res.json().catch(() => ({}));
                throw new Error(data.message || `Error ${res.status}: No se pudo verificar las inscripciones del curso`);
            }

            const data = await res.json() as Record<string, boolean>;
            console.log("aver el inscribedList:", data);
            setInscribedList(data);
        }
        catch(err: unknown) {
            const msg = err instanceof Error ? err.message : 'Error desconocido';
            console.error("Error al verificar las inscripciones del curso: ", msg);
            toast.error(msg);
        }
    }, [course.id, user?.id]);

    useEffect(() => {
        const loadData = async () => {
            setLoadingAction(true);
            await fetchInscribedList();
            setLoadingAction(false);
        }

        loadData();
    }, [fetchInscribedList]);

    // const isUserInscribed = useMemo(() => {
    //     if(!user.id || !inscribedList) return false;
    //     return inscribedList[user.id.toString()];
    // }, [inscribedList, user?.id]);

    const isAnyoneInscribed = useMemo(() => {
        if(!inscribedList) return false;
        for(const userId in inscribedList) if(inscribedList[userId]) return true;
        return false;
    }, [inscribedList]);
    
    return (
        <div className="fixed inset-0 bg-[#000]/60 flex items-center justify-center z-100 h-full">
            <Card className="background-custom rounded-xl shadow-lg relative p-6">
                {/* Botón X */}
                <button
                    className="absolute top-3 right-3 text-gray-500 hover:text-[var(--text-dark)] dark:text-white dark:hover:text-gray-400"
                    onClick={onClose}
                >
                    &times;
                </button>

                {/* Título */}
                <div className="flex items-center justify-between pl-5 pr-0 py-px">
                    <h1 className="font-bold text-[40.5px] text-[#142e38] tracking-[-1.22px] leading-[48.6px] dark:text-[var(--primary)]">
                        {course.name}
                    </h1>                    
                </div>

                <div className="flex items-start gap-2.5 px-2.5 ">
                    {/* Imagen e inscripción*/}
                    <div className="flex flex-col h-[397px] items-center justify-center gap-2.5 p-2.5">
                        <div>
                            <img
                                className="w-[446px] h-[324px] object-cover rounded-xl image-custom"
                                alt={course.name}
                                src="/images/academiapage/natacion.jpg"
                            />
                        </div>
                        <div>
                            { loadingAction ? (
                                    <Button
                                        className="w-[446px] mt-2 background-custom text-[var(--text-dark)] dark:text-[var(--text-light)]"
                                        disabled
                                    >
                                        ...
                                    </Button>
                                ) : ( canInscribeAndPay &&
                                        <Button
                                            className={`w-[446px] mt-2 text-[var(--text-light)] font-medium rounded-[10px] cursor-pointer
                                                ${ isAnyoneInscribed ? "button4-custom" : "button3-custom"}`}
                                            onClick={onGoToInscription}
                                        >
                                            { isAnyoneInscribed ? "Modificar inscripción" : "Ir a inscripción"}
                                        </Button>
                                )
                            }
                        </div>
                    </div>

                    {/* Información */}
                    <div className="flex flex-col w-[458px] items-start p-2.5 justify-center">
                        <div className="flex items-center gap-2.5 px-3 ">
                            <div className="inline-flex items-center gap-2.5 pl-0 pr-2.5 py-2.5 w-full">
                                <Calendar size={18}/>
                                <span className="font-bold text-base text-[#142e38] tracking-[-0.48px] leading-[19.2px] dark:text-[var(--primary)]">
                                    {course.startDate} &gt; {course.endDate}
                                </span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2.5 px-3 w-full">
                            <div className="inline-flex items-center gap-2.5 pl-0 pr-2.5 py-2.5">
                                <Users className="w-6 h-6" />
                                <span className="font-bold text-base text-[#142e38] tracking-[-0.48px] leading-[19.2px] dark:text-[var(--primary)] ">
                                    {course.capacity + " personas"}
                                </span>
                            </div>
                        </div>
                        <div className="flex items-start justify-center gap-2.5 p-2.5 w-full">
                            <p className="w-[410px] font-medium text-sm text-[#142e38] tracking-[-0.42px] leading-[19.6px]  text-justify dark:text-[var(--primary)]">
                                {course.description}
                            </p>
                        </div>
                    </div>
                </div>


            </Card>
        </div>
    )
}
