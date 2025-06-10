import { useEffect, useState } from "react";
import { AcademyCourseInscription } from "../../../utils/Academias";
import { InscriptionActionAllowed } from "@/shared/types/Activities";

export default function useCourseInitialInscriptions(panelsToShow: InscriptionActionAllowed) {
    const [initialInscriptions, setInitialInscriptions] = useState<AcademyCourseInscription[] | null>(null);
    const [loadingInitialInscriptions, setLoadingInitialInscriptions] = useState(true);

    useEffect(() => {
        const fetchCourseInitialInscriptions = async () => {
            setLoadingInitialInscriptions(true);
            setInitialInscriptions(null);

            if(!panelsToShow) return;
            if(panelsToShow === 'only-inscription') {
                setInitialInscriptions([]);
                setLoadingInitialInscriptions(false);
                return;
            }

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
    }, [panelsToShow]);

    return { initialInscriptions, loadingInitialInscriptions };
}