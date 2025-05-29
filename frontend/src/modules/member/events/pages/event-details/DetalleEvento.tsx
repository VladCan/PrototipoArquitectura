import { useEffect, useState } from "react";
import { useLocation, useNavigate} from "react-router-dom";
import { type EventPagesState, type Event } from "../../utils/Eventos";
import { ArrowLeft, Calendar, Clock, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import ImagenEvento from "../../utils/ImagenEvento";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function DetalleEvento() {
    const navigate = useNavigate();
    const location = useLocation();
    const [event, setEvent] = useState<Event | null>(null);
    const [loading, setLoading] = useState(true);

    // Muy pronto ...
    // useEffect(() => {
    //     const checkAccess = () => {
    //         const userStr = localStorage.getItem('user');
    //         if(!userStr) return;
    //         console.log(userStr);
    //         console.log(localStorage);
    //         // Muy pronto...
    //         // Falta obtener el typeMember del propio usuario
    //         // (Esto sirve para limitar acciones en la página. En este caso,
    //         // solo el titular o la esposa pueden inscribir a alguien)
    //     }

    //     checkAccess();
    // }, []);

    useEffect(() => {
        const loadEvent = async () => {
            setLoading(true);
            const eventPagesState = location.state as EventPagesState | undefined;

            if(eventPagesState) {
                setEvent(eventPagesState.stateEvent);
            }
            else {
                setEvent(null); // Puede mostrar "evento no encontrado"
            }
            setLoading(false);
        }
        
        loadEvent();
    }, [location.state]);

    if (!event) {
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
                    {/* Botón de inscripción */}
                    <Button
                        className="mt-3 w-full text-[var(--text-light)] font-medium rounded-[10px] py-2 cursor-pointer button3-custom"
                        onClick={() => navigate("/eventos/inscripcion", { state: { hasInscriptionInfo: false, stateEvent: event } as EventPagesState })}
                    >
                        <div className="flex items-center justify-center gap-2">
                            <UserCheck />
                            <span>Inscribir invitados</span>
                        </div>
                    </Button>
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
                            <p className="mt-2">
                                {event.description}
                            </p>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
