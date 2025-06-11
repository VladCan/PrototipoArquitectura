import { ReactNode } from "react";
import { AcademyCourseInscription } from "../../../utils/Academias";
import { dayLabels } from "../../../utils/utils";
import { useCourseInscriptionContext } from "./CourseInscriptionContext";

type CourseInscriptionListProps = {
    inscriptions: AcademyCourseInscription[]
    children: ReactNode
}

export default function CourseInscriptionList({ inscriptions, children } : CourseInscriptionListProps) {
    const { course } = useCourseInscriptionContext();

    return (
        <ul className="divide-y text-sm max-h-52 overflow-auto mt-2">
            {inscriptions.map((ins) => (
                <li key={ins.member.id} className="flex items-center justify-between p-2 border-gray-500 dark:border-gray-400">
                    <div className="flex flex-col">
                        <span className="font-medium">{ins.member.name} {ins.member.lastname}</span>
                        <span className="text-gray-500 dark:text-gray-400 text-xs flex items-center gap-1">{ins.member.memberType}</span>
                    </div>
                    <div className="flex flex-nowrap gap-8">
                        { course.courseType === 'FLEXIBLE' && (
                            <ul className="flex justify-center gap-5">
                                { course.schedule
                                    .map((timeSlot) => {
                                        const wasSelected = ins.timeSlotsSelected.includes(timeSlot);
                                        return (
                                            <li
                                                key={timeSlot.id}
                                                className={`rounded-full w-10 h-10 text-center pt-2
                                                    ${wasSelected ?
                                                        'bg-[var(--brand)] text-white' :
                                                        'bg-gray-300 dark:bg-gray-600 border text-gray-700 dark:text-gray-300'
                                                }`
                                            }>
                                                {dayLabels[timeSlot.day]}
                                            </li>
                                        )
                                    })
                                }
                            </ul>
                        )}
                        { children }
                    </div>
                </li>
            ))}
        </ul>
    );
}