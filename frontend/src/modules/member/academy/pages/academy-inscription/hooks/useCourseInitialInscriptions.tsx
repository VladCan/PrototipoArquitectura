import { useCallback, useEffect, useState } from "react";
import { AcademyCourseInscription } from "../../../utils/Academias";
import { useUser } from "@/shared/context/UserContext";
import { toast } from "sonner";
import { Member } from "@/shared/types/Person";
import { AcademyCourse, DayOfTheWeek } from "@/shared/types/Activities";

type InscriptionData = {
    academyInscriptionId: number,
    day: DayOfTheWeek,
    endHour: string,
    priceGuest: string,
    priceMember: string,
    startHour: string,
    userId: number
}

export default function useCourseInitialInscriptions(members: Member[], course: AcademyCourse) {
    const [initialInscriptions, setInitialInscriptions] = useState<AcademyCourseInscription[] | null>(null);
    const [loadingInitialInscriptions, setLoadingInitialInscriptions] = useState(true);

    const { user } = useUser();

    const transformInscriptionData = useCallback((data: InscriptionData[]): AcademyCourseInscription[] => {
        const map = new Map<number, { userId: number; days: Set<DayOfTheWeek> }>();

        data.forEach(({ academyInscriptionId, userId, day }) => {
            if (!map.has(academyInscriptionId)) {
                map.set(academyInscriptionId, { userId, days: new Set([day]) });
            } else {
                map.get(academyInscriptionId)!.days.add(day);
            }
        });

        return Array.from(map.entries()).map(([id, { userId, days }]) => {
            const member = members.find(m => m.id === userId);
            const timeSlotsSelected = Array.from(days).map((day) => {
                return course.schedule.find(ts => ts.day === day)
            });
            const pricingToApply = course.pricing.find(pr => Number(pr.numberDays) === timeSlotsSelected.length);

            return {
                id,
                member,
                timeSlotsSelected,
                pricingToApply
            }
        });

    }, [course?.pricing, course?.schedule, members]);

    useEffect(() => {
        const fetchCourseInitialInscriptions = async () => {
            setLoadingInitialInscriptions(true);
            setInitialInscriptions(null);

            if(!members || !course) return;

            try {
                if(!user?.id) throw new Error("No se pudo obtener el ID del usuario autenticado.");

                const req = {
                    "userIds": members.map(member => member.id),
                    "academyCourseId": course.id
                }

                const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/academyInscription/inscriptions`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    credentials: 'include',
                    body: JSON.stringify(req)
                });

                if(!res.ok) {
                    const data = await res.json().catch(() => ({}));
                    throw new Error(data.message || `Error ${res.status}: No se pudo obtener las inscripciones previas`);
                }

                const data = await res.json() as InscriptionData[];
                console.log("initialInscripcions (data)", data);

                setInitialInscriptions(transformInscriptionData(data));
            }
            catch(err: unknown) {
                const msg = err instanceof Error ? err.message : 'Error desconocido';
                console.error("Error al obtener cursos de la academia: ", msg);
                toast.error(msg);
            }
            finally {
                setLoadingInitialInscriptions(false);
            }
        }

        fetchCourseInitialInscriptions();
    }, [course, members, transformInscriptionData, user?.id]);

    return { initialInscriptions, loadingInitialInscriptions };
}