import { useState } from "react";
import { ChevronRight, CreditCard } from "lucide-react";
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
      priceXMember: 20,
      priceXOutsider: 35,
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
    priceXMember: number;
    priceXOutsider: number;
};

export default function PagoInscripcionEvento() {
    const navigate = useNavigate();
    const params = useParams();
    const id = params.id;
    const evento = detallesEventoData.find(ev => ev.id === parseInt(id!));

    const [abierto, setAbierto] = useState(false);

    if(!evento) {
        return (
            <div className="max-w-7xl !mx-auto !p-4">
                <h1 className="!text-2xl !font-bold">Ups! Evento no encontrado</h1>
            </div>
        );
    }

    return (
        <div className="!bg-gradient-to-b !from-[var(--brand)] !to-[var(--bg-dark)] !p-4">
            {/* Botón Regresar */}
            <button
                className="
                !bg-transparent !text-[var(--text-light)] !p-3 !rounded-[10px] !mb-4 !flex !items-center !cursor-pointer
                hover:!bg-[var(--brand-light)]/75 hover:!text-[var(--text-light)] !transition-colors !duration-300
                dark:!text-[var(--text-light)]
                "
                onClick={() => navigate("/eventos/inscripcion/" + id)}
            >
                <span className="!text-lg !mr-2">←</span> Regresar
            </button>

            {/* Info del evento */}
            <div className="!w-full">
                <h2 className="!text-3xl !font-bold !mx-auto !text-center !text-[var(--text-light)]">
                    {evento.title} {evento.onlyMembers &&
                        <span className="text-sm border rounded-full bg-[var(--bg-info)] !px-2 font-normal !text-[var(--text-dark)]">
                            Solo miembros
                        </span>
                    }
                </h2>
                <div className="!flex !justify-center !gap-x-10 !text-[18px] !font-semibold !mx-auto !text-[var(--text-light)]">
                    <p>
                        📅 {evento.date}
                    </p>
                    <p>
                        ⌚ {evento.hours}
                    </p>
                </div>
            </div>

            {/* Panel de pago */}
            <div className="!bg-[var(--bg-light-alt)] !rounded-[10px] !shadow-lg !w-full !max-w-2xl !h-min-[512px] !p-6 !flex !flex-col !justify-between !mx-auto !my-6">
                <div className="!space-y-4">
                    {/* Titulo */}
                    <h2 className="!text-xl !font-semibold !text-[var(--brand)] !text-center">Pago de entradas</h2>

                    {/* Contenido del panel */}
                    <div className="!text-[var(--text-dark)] dark:!text-[var(--text-dark)]">
                        {/* Detalles de la compra */}
                        <div className="!space-y-4 !mb-6 !border-b !border-[#DCDCDC] !pb-4">
                            {/* Subtitulo */}
                            <h3 className="!text-lg !font-semibold !text-[var(--brand-light)] dark:!text-[var(--brand-light)]">
                                Detalles de la compra
                            </h3>
                            
                            {/* Detalles - contenido */}
                            <div className="!flex !gap-5">
                                {/* Importe */}
                                <div>
                                    <label className="!block !text-sm !font-medium mb-1">
                                        Importe:
                                    </label>
                                    <p>
                                        S/. 50.00
                                    </p>
                                </div>
                                {/* Concepto */}
                                <div>
                                    <label className="!block !text-sm !font-medium mb-1">
                                        Concepto:
                                    </label>
                                    <p>
                                        3 socios + 2 invitados "Concierto al aire libre" - Club Bedrock
                                    </p>
                                </div>
                            </div>

                        </div>
                        {/* Métodos de pago */}
                        <div className="!space-y-4 !mb-6">
                            {/* Subtitulo */}
                            <h3 className="!text-lg !font-semibold !text-[var(--brand-light)] dark:!text-[var(--brand-light)]">
                                Métodos de pago
                            </h3>
                            {/* Métodos de pago - contenido (solo tarjeta por ahora) */}
                            <div className="!bg-gray-100 !rounded-md !p-4 !mx-auto !text-[var(--text-dark)] dark:!text-[var(--text-dark)]">
                                {/* Tarjeta */}
                                <div className="!shadow !rounded-[10px]">
                                    {/* Cabecera del acordeón */}
                                    <button
                                        onClick={() => setAbierto(!abierto)}
                                        className={`
                                            !w-full !flex !items-center !justify-between !bg-gray-200 !p-3 hover:!bg-gray-300 !transition
                                            ${abierto ? "!rounded-t-[10px]" : "!rounded-[10px]"}
                                        `}
                                    >
                                        <div className="!flex !items-center !gap-2">
                                            <CreditCard size={20} />
                                            <span className="!font-medium">Tarjeta de Débito / Crédito</span>
                                        </div>
                                        <ChevronRight
                                            size={20}
                                            className={`!transition-transform ${abierto ? '!rotate-90' : ''}`}
                                        />
                                    </button>

                                    {/* Contenido desplegable */}
                                    {abierto && (
                                        <div className="!space-y-3 !bg-[var(--bg-light)] !p-4 !rounded-b-[10px]">
                                            <div>
                                                <label className="!text-sm !font-medium">Número de Tarjeta</label>
                                                <input type="text" placeholder="XXXX-XXXX-XXXX-XXXX" className="!w-full !border !rounded !px-3 !py-2 !border-gray-300 !mt-1" />
                                            </div>

                                            <div className="!flex !gap-2">
                                                <div className="!flex-1">
                                                    <label className="!text-sm !font-medium">No. CVV/CVC</label>
                                                    <input type="text" placeholder="XXX" className="!w-full !border !rounded !px-3 !py-2 !border-gray-300 !mt-1" />
                                                </div>
                                                <div className="!flex-1">
                                                    <label className="!text-sm !font-medium">Válido hasta</label>
                                                    <input type="text" placeholder="mm/yyyy" className="!w-full !border !rounded !px-3 !py-2 !border-gray-300 !mt-1" />
                                                </div>
                                            </div>

                                            <div>
                                                <label className="!text-sm !font-medium">Nombre</label>
                                                <input type="text" placeholder="Nombre" className="!w-full !border !rounded !px-3 !py-2 !border-gray-300 !mt-1" />
                                            </div>

                                            <button className="!w-full !bg-[var(--brand)] !text-[var(--text-light)] !py-2 !rounded-[10px] hover:!bg-[var(--brand)]/90 !cursor-pointer !transition">
                                                Realizar pago
                                            </button>
                                        </div>
                                    )}
                                </div>

                                {/* Otros métodos (si llega a haber) */}

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>  
    );
}