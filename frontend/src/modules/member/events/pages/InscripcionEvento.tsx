import { useNavigate, useParams } from "react-router-dom";
import { UserPlus, Info, X, Edit } from "lucide-react";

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

export default function InscripcionEvento() {
    const navigate = useNavigate();
    const params = useParams();
    const id = params.id;
    const evento = detallesEventoData.find(ev => ev.id === parseInt(id!));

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
                !bg-transparent !text-[var(--text-dark)] !p-3 !rounded-[10px] !mb-4 !flex !items-center !cursor-pointer
                hover:!bg-[var(--brand-light)]/75 hover:!text-[var(--text-light)] !transition-colors !duration-300
                dark:!text-[var(--text-light)]
                "
                onClick={() => navigate("/eventos/detalle/" + id)}
            >
                <span className="!text-lg !mr-2">←</span> Regresar
            </button>
            {/* Info del evento */}
            <div className="!w-full">
                <h2 className="!text-3xl !font-bold !mx-auto !text-center">
                    {evento.title} {evento.onlyMembers &&
                        <span className="text-sm border rounded-full bg-[var(--bg-info)] !px-2 font-normal dark:text-[var(--text-dark)]">
                            Solo miembros
                        </span>
                    }
                </h2>
                <div className="!flex !justify-center !gap-x-10 !text-[18px] !font-semibold !mx-auto">
                    <p>
                        📅 {evento.date}
                    </p>
                    <p>
                        ⌚ {evento.hours}
                    </p>
                </div>
            </div>
            {/* Páneles de inscripción */}
            <div className="!flex !flex-wrap !justify-center !gap-10 !mt-6">
{/* Inscripción de socios */}
<div className="!bg-[var(--bg-light-alt)] !rounded-[10px] !shadow-lg !w-full !max-w-2xl !p-6 !flex !flex-col !justify-between !h-[420px]">
  <div className="!space-y-4 !overflow-auto">
    <div className="!flex !justify-between !items-center">
      <h2 className="!text-lg !font-semibold !text-[var(--text)]">Inscripción de socios</h2>
      <span className="!text-sm !text-[var(--text)]">S/. 20 por entrada</span>
    </div>

    <div className="!flex !items-center !gap-2">
      <button className="!bg-[var(--primary)] !p-2 !rounded"><UserPlus size={16} /></button>
      <input type="search" placeholder="Ingrese el nombre del socio a inscribir" className="!flex-1 !border rounded !p-2 !text-sm" />
    </div>

    <div className="!border !rounded !max-h-40 !overflow-auto">
      <ul className="!divide-y !text-sm">
        {[
          { id: '001', nombre: 'Pedro Armando Herrera Saenz', relacion: 'Cónyuge' },
          { id: '002', nombre: 'Raul Hernando Martínez Vela', relacion: 'Padre/Madre' },
          { id: '003', nombre: 'Paula Adriana Martínez Tao', relacion: 'Hermano/a' },
          { id: '004', nombre: 'Daniel Marqués Martínez', relacion: 'Hijo/a' },
          { id: '005', nombre: 'Maria Sofía Martínez Tao', relacion: 'Titular' },
        ].map((item) => (
          <li key={item.id} className="!flex !items-center !justify-between !p-2">
            <div className="!flex !flex-col">
              <span className="!font-medium">{item.nombre}</span>
              <span className="!text-gray-500 !text-xs !flex !items-center !gap-1">{item.relacion} <Info size={12} className="!text-gray-400" /></span>
            </div>
            <button className="!text-red-500"><X size={16} /></button>
          </li>
        ))}
      </ul>
    </div>
  </div>

  <div className="!flex !justify-between !text-sm !font-medium !text-[var(--text)] !pt-4">
    <span>Inscritos: <strong>3</strong></span>
    <span>Total: <strong>S/. 60</strong></span>
  </div>
</div>

{/* Inscripción de externos */}
<div className="!bg-[var(--bg-light-alt)] !rounded-[10px] !shadow-lg !w-full !max-w-2xl !p-6 !flex !flex-col !justify-between !h-[420px]">
  <div className="!space-y-4 !overflow-auto">
    <div className="!flex !justify-between !items-center">
      <h2 className="!text-lg !font-semibold !text-[var(--text)]">Inscripción de externos</h2>
      <span className="!text-sm !text-[var(--text)]">S/. 35 por entrada</span>
    </div>

    <div>
      <button className="!bg-[var(--primary)] !px-3 !py-2 !rounded !text-sm !flex !items-center !gap-1">
        <UserPlus size={16} /> Agregar externo
      </button>
    </div>

    <div className="!border !rounded !max-h-40 !overflow-auto">
      <ul className="!divide-y !text-sm">
        {[
          { id: '001', nombre: 'Yamile Navarro Vilchéz', dni: '61528154' },
          { id: '002', nombre: 'Rodrigo Manuel Sánchez Cruz', dni: 'No indicado' },
        ].map((item) => (
          <li key={item.id} className="!flex !items-center !justify-between !p-2">
            <div className="!flex !flex-col">
              <span className="!font-medium">{item.nombre}</span>
              <span className="!text-gray-500 !text-xs">{item.dni}</span>
            </div>
            <div className="!flex gap-2">
              <button className="!text-blue-500"><Edit size={16} /></button>
              <button className="!text-red-500"><X size={16} /></button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </div>

  <div className="flex justify-between text-sm font-medium text-[var(--text)] pt-4">
    <span>Inscritos: <strong>2</strong></span>
    <span>Total: <strong>S/. 70</strong></span>
  </div>
</div>

            </div>
            {/* Botonera de inscripción */}
            <div className="!flex !justify-center !gap-4 !mt-6 !mb-6">
              <button
                className="!px-4 !py-2 !rounded !bg-[var(--brand)] !text-[var(--text-light)] hover:!bg-[var(--brand)]/90 !cursor-pointer !w-72"
              >
                Confirmar inscripciones
              </button>
              <button
                className="!px-4 !py-2 !rounded !bg-[var(--brand-light)] !text-[var(--text-light)] hover:!bg-[var(--brand-light)]/90 !cursor-pointer !w-72"
              >
                Cancelar operación
              </button>
            </div>


        </div>
    )
}