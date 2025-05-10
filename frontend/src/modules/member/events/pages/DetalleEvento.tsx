import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const detallesEventoData : DetalleEvento[] = [
    {
        id: 1,
        title: 'Concierto al aire libre',
        onlyMembers: true,
        date:  '13/05/2024',
        hours: '18:00 - 20:00h',
        description: 'Disfruta de una noche mágica con música en vivo bajo las estrellas. Trae tu manta y disfruta de la mejor música.',
        space: 'Parque Central',
      }
]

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
    // TODO:
    // - Verificar si puede abstraerse en un Outlet para eventos (se repite la imagen y su colocacion en Eventos)
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [evento, setEvento] = useState<DetalleEvento | null | undefined>(null);

    const params = useParams();
    const id = params.id;
    console.log("ID del evento:", id);

    const loadContent = useCallback(async (idObt: string | undefined) => {
        if(!idObt || isNaN(parseInt(idObt))) return;
        
        const eventoObtenido = detallesEventoData.find(ev => ev.id === parseInt(idObt));
        if(eventoObtenido !== undefined) {
            setEvento(eventoObtenido);
            console.log("Evento encontrado:");
        } else {
            setEvento(null);
            console.log("Evento no encontrado");
        }
        
    }, [setEvento]);

    useEffect(() => {
        setLoading(true);
        loadContent(id);
        setLoading(false);
    }, [id, loadContent]);

    if(loading) {
        return (
            <div className="max-w-7xl !mx-auto !p-4">
                <h1 className="!text-2xl !font-bold">Cargando...</h1>
            </div>
        );
    }

    if(!evento) {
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
                className="
                !bg-transparent !text-[var(--text-dark)] !p-3 !rounded-[10px] !mb-4 !flex !items-center !cursor-pointer
                hover:!bg-[var(--brand-light)]/75 hover:!text-[var(--text-light)] !transition-colors !duration-300
                dark:!text-[var(--text-light)]
                "
                onClick={() => navigate("/eventos")}
            >
                <span className="!text-lg !mr-2">←</span> Regresar
            </button>
        
            {/* Todo lo demás */}
            <div className="!flex !flex-wrap !justify-center gap-6">
                {/* 1er bloque */}
                <div className="!flex !flex-col !items-center !w-[60%] xl:!w-[48%] !min-w-md">
                <img
                    src="/images/academiapage/natacion.jpg"
                    alt="Evento principal"
                    className="!rounded-[10px] !shadow-lg !object-cover !w-full !h-96"
                />
                <button className="
                    !mt-3 !w-full !bg-[var(--bg-info)] !text-[var(--text-dark)] !font-medium !rounded-[10px] !py-2
                    hover:!bg-[var(--bg-info)]/90 !transition-colors !duration-300 cursor-pointer
                "
                onClick={() => navigate("/eventos/inscripcion/" + evento.id)}
                >
                    ⓘ Inscribir invitados
                </button>
                </div>
                {/* 2do bloque  */}
                <div className="!w-[60%] xl:!w-[48%] !min-w-md">
                    <h2 className="!text-2xl !font-bold">
                        {evento.title} {evento.onlyMembers &&
                            <span className="text-sm border rounded-full bg-[var(--bg-info)] !px-2 font-normal dark:text-[var(--text-dark)]">
                                Solo miembros
                            </span>
                        }
                    </h2>
                    <div className="!flex !gap-3 !text-[18px] !font-semibold">
                        <p>
                            📅 {evento.date}
                        </p>
                        <p>
                            ⌚ {evento.hours}
                        </p>
                    </div>
                    <p className="!mt-2">
                        {evento.description}
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio, reiciendis. Atque architecto sapiente, dolor consectetur labore iste perspiciatis quaerat quam nostrum voluptatum porro, sequi adipisci ullam quis placeat! Maiores, quaerat.
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus architecto quam ad sed iusto mollitia voluptas in placeat, voluptates debitis a illum! Totam dicta ab voluptatem magnam impedit commodi eligendi.
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque neque quam mollitia eveniet quaerat ullam harum totam vitae laudantium modi aliquam, labore maiores sint rerum eum, amet aspernatur officia optio.
                    </p>
                </div>
            </div>
        </div>
    );
}