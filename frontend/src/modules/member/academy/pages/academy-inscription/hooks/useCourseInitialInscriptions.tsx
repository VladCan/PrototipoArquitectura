import { useEffect, useState } from "react";
import { AcademyCourseInscription } from "../../../utils/Academias";

export default function useCourseInitialInscriptions() {
    const [initialInscriptions, setInitialInscriptions] = useState<AcademyCourseInscription[] | null>(null);
    const [loadingInitialInscriptions, setLoadingInitialInscriptions] = useState(true);

    useEffect(() => {
        const fetchCourseInitialInscriptions = async () => {
            setLoadingInitialInscriptions(true);
            setInitialInscriptions(null);

            setInitialInscriptions([
                {
                    member: {
                        id: 100,
                        name: 'Pedro',
                        lastname: 'Chavez',
                        memberType: 'TITULAR'
                    },
                    timeSlotsSelected: [],
                    pricingToApply: {
                        id: 100,
                        numberDays: "0",
                        inscriptionPriceMember: "100",
                        inscriptionPriceGuest: "200"
                    }
                }
            ])


            setLoadingInitialInscriptions(false);
        }

        fetchCourseInitialInscriptions();
    }, []);

    return { initialInscriptions, loadingInitialInscriptions };
}