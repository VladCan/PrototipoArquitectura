// import { useUser } from "@/shared/context/UserContext";
import { EventInfo } from "@/shared/types/Activities";
import { useEffect, useState } from "react";

export default function useUserEvents() {
    const [userEvents, setUserEvents] = useState<EventInfo[]>([]);
    const [loadingUserEvents, setLoadingUserEvents] = useState(true);

    // const { user } = useUser();

    useEffect(() => {
        const fetchUserEvents = async () => {
            setLoadingUserEvents(true);
            setUserEvents(null);

            setTimeout(() => {
                setUserEvents(Array.from({ length: 30 }).map(() => {
                    return {
                        id: 1,
                        name: "Concierto piola acaso no crees que es piola",
                        capacity: 20,
                        allowOutsiders: false,
                        description: "aosaiineedindndsdosnd",
                        date: "17/10/2020",
                        startHour: "17:00",
                        endHour: "20:00",
                        numberOfAssistants: 2,
                        registerCount: 2,
                        spaceUsed: "mi casa",
                        ticketPriceMember: 20,
                        ticketPriceGuest: 100,
                        urlImage: "/images/academiapage/natacion.jpg"
                    }
                }));
                setLoadingUserEvents(false);
            }, 1000);


        };

        fetchUserEvents();
    }, []);

    return { userEvents, loadingUserEvents };
}