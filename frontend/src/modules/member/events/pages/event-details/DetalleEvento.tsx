import { useEffect, useState } from "react";
import { useLocation, useNavigate} from "react-router-dom";
import { type EventPagesState, type Event } from "../../utils/Eventos";
import { Calendar, Clock } from "lucide-react";

export default function DetalleEvento() {
    const navigate = useNavigate();
    const location = useLocation();
    const [event, setEvent] = useState<Event | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        const eventPagesState = location.state as EventPagesState | undefined;

        if(eventPagesState) {
            setEvent(eventPagesState.stateEvent);
        }
         else {
            setEvent(null); // Puede mostrar "evento no encontrado"
        }
        setLoading(false);
    }, [location.state]);

    if (loading) {
        return (
            <div className="max-w-7xl !mx-auto !p-4">
                <h1 className="!text-2xl !font-bold">Cargando...</h1>
            </div>
        );
    }

    if (!event) {
        return (
            <div className="max-w-7xl !mx-auto !p-4">
                <h1 className="!text-2xl !font-bold">Ups! Evento no encontrado</h1>
            </div>
        );
    }

    return (
        <div className="max-w-7xl !mx-auto !p-4">
            {/* Botón Regresar */}
            <button
                className="!bg-transparent !text-[var(--text-dark)] !p-3 !rounded-[10px] !mb-4 !flex !items-center !cursor-pointer
                           hover:!bg-[var(--brand-light)]/75 hover:!text-[var(--text-light)] !transition-colors !duration-300
                           dark:!text-[var(--text-light)]"
                onClick={() => navigate("/eventos")}
            >
                <span className="!text-lg !mr-2">←</span> Regresar
            </button>

            {/* Contenido */}
            <div className="!flex !flex-wrap !justify-center gap-6">
                {/* Imagen y botón */}
                <div className="!flex !flex-col !items-center !w-[60%] xl:!w-[48%] !min-w-md">
                    <img
                        src={event.urlImage}
                        alt="Evento principal"
                        className="!rounded-[10px] !shadow-lg !object-cover !w-full !h-96"
                    />
                    <button
                        className="!mt-3 !w-full !bg-[var(--bg-info)] !text-[var(--text-dark)] !font-medium !rounded-[10px] !py-2
                                   hover:!bg-[var(--bg-info)]/90 !transition-colors !duration-300 cursor-pointer"
                        onClick={() => navigate("/eventos/inscripcion", { state: { hasInscriptionInfo: false, stateEvent: event } as EventPagesState })}
                    >
                        ⓘ Inscribir invitados
                    </button>
                </div>

                {/* Detalles del evento */}
                <div className="!w-[60%] xl:!w-[48%] !min-w-md">
                    <h2 className="!text-3xl !font-bold">
                        {event.name}
                        {!event.allowOutsiders && (
                            <span className="text-sm border rounded-full bg-[var(--bg-info)] !px-2 font-normal dark:text-[var(--text-dark)] ml-2">
                                Solo miembros
                            </span>
                        )}
                    </h2>
                    <div className="!flex !mt-1 !gap-x-10 !text-[18px] !font-semibold !mx-auto">
                        <div className="flex gap-x-2">
                            <Calendar />
                            <span>{event.date}</span>
                        </div>
                        <div className="flex gap-x-2">
                            <Clock />
                            <span>{event.startHour} - {event.endHour}</span>
                        </div>
                    </div>
                    <p className="!mt-2">
                        {event.description}
                    </p>
                </div>
            </div>
        </div>
    );
}
