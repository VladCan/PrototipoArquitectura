import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate} from "react-router-dom";
import { type EventInfo } from "@/shared/types/Activities";
import { type EventPagesState } from "../../utils/Eventos";
import { ArrowLeft, Calendar, Clock, UserCheck, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import ImagenEvento from "../../utils/ImagenEvento";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useUser } from "@/shared/context/UserContext";
import { type Member } from "@/shared/types/Person";

// Si da el tiempo, hacer que el Details sea un modal nomás

type AlreadyInscribed = Record<string, boolean>;
type Action = "inscription" | "no-inscription" | "no-action";

export default function DetalleEvento() {
    const navigate = useNavigate();
    const location = useLocation();
    
    const [event, setEvent] = useState<EventInfo | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [membershipMembers, setMembershipMembers] = useState<Member[] | null>(null);
    // esto solo si se va a modificar inscripción
    // const [previouslyRegisteredMembers, setPreviouslyRegisteredMembers] = useState<Member[] | null>(null);
    const [allowedAction, setAllowedAction] = useState<Action | null>(null);
    
    // dos cosas: 1. obtener membership members para ver permisos 2. mostrar inscrip/modif/nada dependiendo de eso
    const { user } = useUser();
    
    const loadEvent = useCallback(async () => {
        const state = location.state as EventPagesState | null;
        if(state?.stateEvent) {
            setEvent(state.stateEvent); // se verifica que el 'stateEvent' esté en el state
        } else {
            setEvent(null); // para evento no encontrado
        }
        return state?.stateEvent; // se retorna el evento o undefined
    },[location.state]);

    const fetchMembershipMembers = useCallback(async () => {
        setMembershipMembers(null);
        
        try {
            if(!user?.id) throw new Error("No se pudo obtener el ID del usuario autenticado.");

            const res1 = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/membershipXMember/${user.id}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include'
            })
                  
            if(!res1.ok) {
                const data = await res1.json().catch(() => ({}))
                throw new Error(data.message || `Error ${res1.status}: No se pudo obtener los miembros de la membresía`)
            }
            
            const data1 = await res1.json() as Member[];
            setMembershipMembers(data1);
            return data1;

        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Error desconocido';
            setError(msg);
            console.error('Error al obtener miembros de membresía:', msg);
        }

        return null;
    },[user?.id]);
    
    const checkInscription = useCallback(async (obtainedEvent: EventInfo, obtainedMembers: Member[]): Promise<Action> => {
        if(obtainedMembers.length < 1) return null;
        try {
            const res2 = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/eventInscription/check`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({
                    "userIds": obtainedMembers.map(member => member.id),
                    "eventId": obtainedEvent.id
                })
            });

            if(!res2.ok) {
                const data = await res2.json().catch(() => ({}))
                throw new Error(data.message || `Error ${res2.status}: No se pudo verificar la inscripción de los socios de la membresía`)
            }

            const data2 = await res2.json();
            const alreadyInscribedList = data2.result as AlreadyInscribed;
            
            for(const idStr in alreadyInscribedList) {
                if(alreadyInscribedList[idStr]) return "no-inscription";
            }
            
            return "inscription";

        } catch(err: unknown) {
            const msg = err instanceof Error ? err.message : 'Error desconocido';
            setError(msg);
            console.error('Error al verificar inscripción:', msg);
        }

        return null;
    }, [])

    const determineAllowedAction = useCallback(async (obtainedEvent: EventInfo, obtainedMembers: Member[]) => {
        for(const member of obtainedMembers) {
            if(member.id === user.id) {
                if(member.memberType !== 'TITULAR' && member.memberType !== 'CÓNYUGUE') {
                    setAllowedAction("no-action");
                    console.log("No es ni titular, ni cónyuge: Acciones no permitidas");
                } else {
                    const action: Action | null = await checkInscription(obtainedEvent, obtainedMembers);
                    setAllowedAction(action);
                    console.log("Acción determinada para miembro:", action);
                }
                break;
            } 
        }

    }, [user.id, checkInscription]);

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            setError("");
            const [obtainedEvent, obtainedMembers] = await Promise.all([loadEvent(), fetchMembershipMembers()]);
            console.log(obtainedEvent);
            console.log(obtainedMembers);
            if (!obtainedEvent || !obtainedMembers) {
                setLoading(false);
                return;
            }
            await determineAllowedAction(obtainedEvent, obtainedMembers);
            setLoading(false);
        }

        loadData();
    },[determineAllowedAction, fetchMembershipMembers, loadEvent]);
    
    if(error) return <p className="p-4 text-red-500">Error: {error}</p>;

    if (!event) {
        console.log("membershipMem wasa",membershipMembers);
        return (
            <div className="max-w-7xl mx-auto p-4">
                <h1 className="text-2xl font-bold">Ups! Evento no encontrado</h1>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto p-4">
            {/* Botón Regresar */}
            <Button
                onClick={() => navigate("/eventos")}
                variant="ghost"
                className="navigate-custom"
            >
                <ArrowLeft className="w-4 h-4" />
                <span className="font-normal text-base">Regresar</span>
            </Button>

            {/* Contenido */}
            <div className="flex flex-wrap justify-center gap-6 mt-4">
                {/* Imagen y botón de inscripción */}
                <div className="flex flex-col items-center w-[60%] xl:w-[48%] min-w-md">
                    {/* Imagen de evento */}
                    <ImagenEvento
                        event={event}
                        loading={loading}
                    />
                    {/* Botón de acción */}
                    { allowedAction && allowedAction === "inscription" &&
                        <Button
                            className="mt-3 w-full text-[var(--text-light)] font-medium rounded-[10px] py-2 cursor-pointer button3-custom"
                            onClick={() => navigate("/eventos/inscripcion", { state: { stateEvent: event, membershipMembers } as EventPagesState })}
                        >
                            <div className="flex items-center justify-center gap-2">
                                <UserCheck />
                                <span>Inscribir invitados</span>
                            </div>
                        </Button>
                    }
                    { allowedAction && allowedAction === "no-inscription" &&
                        <Button
                            className="mt-3 w-full text-[var(--text-light)] font-medium rounded-[10px] py-2 cursor-not-allowed button4-custom"
                        >
                            <div className="flex items-center justify-center gap-2">
                                <Check />
                                <span>Ya estás inscrito</span>
                            </div>
                        </Button>
                    }
                </div>

                {/* Detalles del evento */}
                <div className="w-[60%] xl:w-[48%] min-w-md">
                    { loading ? (
                        <Skeleton />
                    ) : (
                        <>
                            <h2 className="text-3xl font-bold flex items-center">
                                <span>
                                    {event.name}
                                </span>
                                {!event.allowOutsiders && (
                                    <Badge variant="outline" className="text-sm rounded-full bg-[var(--bg-info)] px-2 font-normal dark:text-[var(--text-dark)] ml-2">
                                        Solo miembros
                                    </Badge>
                                )}
                            </h2>
                            <div className="flex mt-1 gap-x-10 text-[18px] font-semibold mx-auto">
                                <div className="flex gap-x-2">
                                    <Calendar />
                                    <span>{event.date}</span>
                                </div>
                                <div className="flex gap-x-2">
                                    <Clock />
                                    <span>{event.startHour} - {event.endHour}</span>
                                </div>
                            </div>
                            <p className="mt-2 break-words whitespace-pre-line">
                                {event.description}
                            </p>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
