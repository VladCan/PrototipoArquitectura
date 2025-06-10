import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { InscriptionActionAllowed, type AcademyCourse } from "@/shared/types/Activities"
import { Calendar, Users } from "lucide-react"
import { useEffect, useState } from "react"

type CourseDetailsProps = {
    course: AcademyCourse,
    canInscribeAndPay: boolean
    onGoToInscription: (panelsToShow: InscriptionActionAllowed) => void,
    onClose: () => void
}

export default function CourseDetails({ course, canInscribeAndPay, onGoToInscription, onClose } : CourseDetailsProps) {
    const [actionAllowed, setActionAllowed] = useState<InscriptionActionAllowed | null>(null);
    const [loadingAction, setLoadingAction] = useState(true);

    const determineActionAllowed = async () => {
        if(!canInscribeAndPay) setActionAllowed('no-action');

        // sino, hacer una llamada para verificar si se debe modificar o solo inscribir
        setActionAllowed('inscription-modification');
    }

    useEffect(() => {
        const loadData = async () => {
            setLoadingAction(true);
            await determineActionAllowed();
            setLoadingAction(false);
        }

        loadData();
    })

    const handleGoToInscriptionClick = () => {
        if(actionAllowed === 'no-action') return;
        onGoToInscription(actionAllowed);
    }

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
                    <div className="flex flex-col h-[397px] items-center justify-center gap-2.5 p-2.5" >
                        <div>
                            <img
                                className="w-[446px] h-[324px] object-cover rounded-xl image-custom"
                                alt={course.name}
                                src="/images/academiapage/natacion.jpg"
                            />
                        </div>
                        <div>
                            { loadingAction ? (
                                    <Skeleton/>
                                ) : ( actionAllowed && actionAllowed !== 'no-action' &&
                                        <Button
                                            className={
                                                `mt-2 text-[var(--text-light)] font-medium rounded-[10px] cursor-pointer
                                                ${ actionAllowed === 'only-inscription' ? "button3-custom" : "bg-[var(--brand-light)]"}
                                            `}
                                            onClick={handleGoToInscriptionClick}
                                        >
                                            { actionAllowed === 'only-inscription' ? "Ir a inscripción" : "Modificar inscripción"}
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
