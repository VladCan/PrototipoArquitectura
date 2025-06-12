import { useEffect, useState } from "react";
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
                
                const isFlexible = course.courseType === 'FLEXIBLE';
                // => el reduce es necesario para quitar los repetidos (temporalmente)
                setInitialInscriptions(
                    data
                    .reduce((acc, current) => {
                        if (acc.findIndex(item => item.userId === current.userId) === -1) {
                            acc.push(current);
                        }
                        return acc;
                    }, [])
                    .map(insData => {
                        return {
                            id: insData.academyInscriptionId,
                            member: members.find(m => m.id === insData.userId),
                            timeSlotsSelected: isFlexible ? [] : [],
                            pricingToApply: isFlexible ? course.pricing[0] : course.pricing[0]
                        }
                    })
                )
            }
            catch(err: unknown) {
                const msg = err instanceof Error ? err.message : 'Error desconocido';
                console.error("Error al obtener cursos de la academia: ", msg);
                toast.error(msg);
            }
            finally {
                setLoadingInitialInscriptions(false);
            }

            // setInitialInscriptions([
            //     {
            //         member: {
            //             id: 100,
            //             name: 'Pedro',
            //             lastname: 'Chavez',
            //             memberType: 'TITULAR'
            //         },
            //         timeSlotsSelected: [],
            //         pricingToApply: {
            //             id: 100,
            //             numberDays: "0",
            //             inscriptionPriceMember: "100",
            //             inscriptionPriceGuest: "200"
            //         }
            //     }
            // ])
        }

        fetchCourseInitialInscriptions();
    }, [course, members, user?.id]);

    return { initialInscriptions, loadingInitialInscriptions };
}