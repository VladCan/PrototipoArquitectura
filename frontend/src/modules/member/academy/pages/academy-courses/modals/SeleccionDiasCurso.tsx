import { Card } from "@/components/ui/card"
import { type Academy, type AcademyCourse, type DayOfTheWeek } from "@/shared/types/Activities"
import { type AcademyPageState } from "../../../utils/Academias"
import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router-dom"
import { useState } from "react"

type PropsSeleccionDiasCurso = {
    academySelected: Academy
    courseSelected: AcademyCourse,
    onCancel: () => void
}

const days : DayOfTheWeek[] = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"];
const dayLabels: Record<string, string> = {
    MONDAY: 'Lun',
    TUESDAY: 'Mar',
    WEDNESDAY: 'Mié',
    THURSDAY: 'Jue',
    FRIDAY: 'Vie',
    SATURDAY: 'Sáb',
    SUNDAY: 'Dom',
}
const dayBaseClass = "w-12 h-12 rounded-full flex items-center justify-center font-semibold cursor-pointer transition";

export default function SeleccionDiasCurso({ academySelected, courseSelected, onCancel } : PropsSeleccionDiasCurso) {
    const navigate = useNavigate();

    const availableDays = courseSelected.schedule.map((timeSlot) => timeSlot.day);
    
    const [daysSelected, setDaysSelected] = useState<DayOfTheWeek[]>([]);

    // handlers
    const handleDayClick = (day: DayOfTheWeek) => {
        if(!availableDays.includes(day)) return;

        if(daysSelected.includes(day)) {
            setDaysSelected((prev) => prev.filter(d => d !== day));
        } else {
            setDaysSelected((prev) => [...prev, day]);
        }
    }
    
    const handleConfirmSelectionClick = () => {
        if(daysSelected.length === 0) {
            alert("Seleccione por lo menos un día para continuar");
            return;
        }

        navigate("/academias/inscripcion", {
            state: {
                isFlexible: true,
                academySelected,
                courseSelected,
                daysSelected,
                pricingIndex: daysSelected.length - 1
            } as AcademyPageState
        })
    }

    

    return (
        <div className="fixed inset-0 bg-[#000]/60 flex items-center justify-center z-100 h-full">
            <Card className="background-custom rounded-xl shadow-lg w-sm sm:w-2/3 sm:max-w-xl relative p-6">
                {/* Botón X */}
                <button
                    className="absolute top-3 right-3 text-gray-500 hover:text-[var(--text-dark)] dark:text-white dark:hover:text-gray-400"
                    onClick={onCancel}
                >
                    &times;
                </button>

                <h2 className="text-xl font-bold text-[var(--brand)] text-center">
                    Selección de días para el curso
                </h2>
                <p>
                    Selecciona los días a los que te inscribirás para {courseSelected.name}:
                </p>
                <div className="flex gap-5 flex-wrap justify-center">
                    {days.map((day, index) => {
                        const isAvailable = availableDays.includes(day);
                        const isSelected = daysSelected.includes(day);

                        if(!isAvailable) {
                            return (
                                <div
                                    key={`day-${index}`}
                                    className={`${dayBaseClass} bg-gray-200 text-gray-400 cursor-not-allowed`}
                                >
                                    {dayLabels[day]}
                                </div>
                            )
                        } else {
                            const time = (() => {
                                for(const timeSlot of courseSelected.schedule) {
                                    if(timeSlot.day === day) return `${timeSlot.startTime.slice(0, -3)} - ${timeSlot.endTime.slice(0, -3)}`;
                                }
                                return "";
                            })();

                            return (
                                <div key={`day-${index}`} className="flex flex-col items-center min-w-[64px]">
                                    <div
                                        className={`${dayBaseClass}
                                            ${isSelected ?
                                                'bg-blue-600 text-white' :
                                                'bg-white border border-gray-400 text-gray-800 hover:bg-blue-100'
                                            }`
                                        }
                                        onClick={() => handleDayClick(day)}
                                    >
                                        {dayLabels[day]}
                                    </div>
                                    <span className="text-[10px] leading-tight mt-1 text-center">
                                        {time}
                                    </span>
                                </div>
                            )
                        }
                    })}
                </div>
                <Button
                    className="mx-auto text-[var(--text-light)] font-medium rounded-[10px] cursor-pointer button3-custom"
                    size="default"
                    onClick={handleConfirmSelectionClick}
                >
                    Confirmar selección
                </Button>
            </Card>
        </div>
    )
}