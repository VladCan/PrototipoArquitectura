import { Member } from "@/shared/types/Person";
import { useEffect, useState } from "react";

export default function useEventInitialInscriptions(members: Member[]) {
    const [initialInscriptions, setInitialInscriptions] = useState<Member[] | null>(null);
    const [loadingInitialInscriptions, setLoadingInitialInscriptions] = useState(true);

    useEffect(() => {
        const fetchInitialInscriptions = async () => {
            setLoadingInitialInscriptions(true);
            setInitialInscriptions(null);

            if(!members) return;

            setTimeout(() => {
                setInitialInscriptions([members[0]]);
                setLoadingInitialInscriptions(false);
            }, 1000);
        }

        fetchInitialInscriptions();
    }, [members]);

    return { initialInscriptions, loadingInitialInscriptions};
}