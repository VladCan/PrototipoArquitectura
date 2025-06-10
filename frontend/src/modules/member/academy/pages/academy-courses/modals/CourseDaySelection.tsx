import { Card } from "@/components/ui/card"
import { type AcademyCourse, type DayOfTheWeek } from "@/shared/types/Activities"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { type AcademyCourseInscription } from "../../../utils/Academias"
import { type Member } from "@/shared/types/Person"

// Esto se va a reutilizar para la inscripción

type CourseDaySelectionProps = {
    course: AcademyCourse,
    member: Member,
    onConfirm: (inscription: AcademyCourseInscription) => void,
    onClose: () => void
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

export default function CourseDaySelection({ course, member, onConfirm, onClose } : CourseDaySelectionProps) {

    const availableDays = course.schedule.map((timeSlot) => timeSlot.day);
    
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

        const timeSlotsSelected = course.schedule.filter((timeSlot) => {
            return daysSelected.includes(timeSlot.day);
        });

        const pricingToApply = course.pricing.find((pricing) => {
            return daysSelected.length.toString() === pricing.numberDays;
        });

        onConfirm({ member, timeSlotsSelected, pricingToApply });
    }    

    return (
        <div className="fixed inset-0 bg-[#000]/60 flex items-center justify-center z-100 h-full">
            <Card className="background-custom rounded-xl shadow-lg w-sm sm:w-2/3 sm:max-w-xl relative p-6">
                {/* Botón X */}
                <button
                    className="absolute top-3 right-3 text-gray-500 hover:text-[var(--text-dark)] dark:text-white dark:hover:text-gray-400"
                    onClick={onClose}
                >
                    &times;
                </button>

                <h2 className="text-xl font-bold text-[var(--brand)] text-center">
                    Selección de días para el curso
                </h2>
                <p>
                    Selecciona los días a los que te inscribirás para {course.name}:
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
                                for(const timeSlot of course.schedule) {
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