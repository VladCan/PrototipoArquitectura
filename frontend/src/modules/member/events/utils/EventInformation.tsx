import { EventInfo } from "@/shared/types/Activities"
import { Calendar, Clock } from "lucide-react"

type EventInformationProps = {
    event: EventInfo
}

export default function EventInformation({ event } : EventInformationProps) {
    return (
        <div className="w-full dark:text-[var(--primary)]">
            <h2 className="text-3xl font-bold mx-auto mt-4 mb-3 text-center leading-6">
                {event.name} {!event.allowOutsiders &&
                    <span className="text-sm border rounded-full bg-[var(--bg-info)] px-2 font-normal text-[var(--text-dark)] text-nowrap">
                        Solo socios
                    </span>
                }
            </h2>
            <div className="flex justify-center gap-x-10 text-[18px] font-semibold mx-auto">
                <div className="flex gap-x-2">
                    <Calendar />
                    <span>{event.date}</span>
                </div>
                <div className="flex gap-x-2">
                    <Clock />
                    <span>{event.startHour} - {event.endHour}</span>
                </div>
            </div>
        </div>
    )
}