import { useEffect, useState } from "react";
import { useLocation, useNavigate} from "react-router-dom";

type DetalleEvento = {
    id: number;
    title: string;
    onlyMembers: boolean;
    date: string;
    hours: string;
    description: string;
    space: string;
};

export default function DetalleEvento() {
    const navigate = useNavigate();
    const location = useLocation();
    const [evento, setEvento] = useState<DetalleEvento | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        const stateEvento = location.state as DetalleEvento | undefined;
        if (stateEvento) {
            setEvento(stateEvento);
        } else {
            setEvento(null); // Puede mostrar "evento no encontrado"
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

    if (!evento) {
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
                        src="/images/academiapage/natacion.jpg"
                        alt="Evento principal"
                        className="!rounded-[10px] !shadow-lg !object-cover !w-full !h-96"
                    />
                    <button
                        className="!mt-3 !w-full !bg-[var(--bg-info)] !text-[var(--text-dark)] !font-medium !rounded-[10px] !py-2
                                   hover:!bg-[var(--bg-info)]/90 !transition-colors !duration-300 cursor-pointer"
                        onClick={() => navigate(`/eventos/inscripcion/${evento.id}`)}
                    >
                        ⓘ Inscribir invitados
                    </button>
                </div>

                {/* Detalles del evento */}
                <div className="!w-[60%] xl:!w-[48%] !min-w-md">
                    <h2 className="!text-2xl !font-bold">
                        {evento.title}
                        {evento.onlyMembers && (
                            <span className="text-sm border rounded-full bg-[var(--bg-info)] !px-2 font-normal dark:text-[var(--text-dark)] ml-2">
                                Solo miembros
                            </span>
                        )}
                    </h2>
                    <div className="!flex !gap-3 !text-[18px] !font-semibold mt-1">
                        <p>📅 {evento.date}</p>
                        <p>⌚ {evento.hours}</p>
                    </div>
                    <p className="!mt-2">
                        {evento.description}
                    </p>
                </div>
            </div>
        </div>
    );
}
