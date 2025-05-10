// import { useState } from "react";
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

// type MemberType = "Titular" | "Cónyuge" | "Hijo/a" | "Padre/Madre" | "Hermano/a" | "Otro";

// type MemberToRegister = {
//     id: string;
//     name: string;
//     lastName: string;
//     memberType: MemberType;
// };

// const membershipMembers: MemberToRegister[] = [
//     { id: "001", name: "Pedro Armando", lastName: "Herrera Saenz", memberType: "Cónyuge" },
//     { id: "002", name: "Raul Hernando", lastName: "Martínez Vela", memberType: "Padre/Madre" },
//     { id: "003", name: "Paula Adriana", lastName: "Martínez Tao", memberType: "Hermano/a" },
//     { id: "004", name: "Daniel", lastName: "Marqués Martínez", memberType: "Hijo/a" },
//     { id: "005", name: "Maria Sofía", lastName: "Martínez Tao", memberType: "Titular" },
// ]

// type OutsiderToRegister = {
//     id: string;
//     name: string;
//     lastName: string;
//     documentType: "DNI" | "Pasaporte" | "Carnet de extranjería";
//     documentNumber: string;
// };



export default function InscripcionEvento() {
    const navigate = useNavigate();
    const params = useParams();
    const id = params.id;
    const evento = detallesEventoData.find(ev => ev.id === parseInt(id!));

    // Muy pronto ... (interactuación con el mas info)
    // const [showInfoMember, setShowInfoMember] = useState(false);
    // const [showInfoOutsider, setShowInfoOutsider] = useState(false);

    // let infoMemberTimer : NodeJS.Timeout | undefined;
    // let infoOutsiderTimer : NodeJS.Timeout | undefined;

    // const handleInfoForMemberMouseOver = (e: React.MouseEvent) => {
    //   if(infoMemberTimer) {
    //     clearTimeout(infoMemberTimer);
    //   }

    //   infoMemberTimer = setTimeout(() => {
    //     setShowInfoMember(true);
    //   }, 300);
    // }

    // const handleInfoForOutsiderMouseOver = (e: React.MouseEvent) => {

    // }

    // const [openRemoveMemberModal, setOpenRemoveMemberModal] = useState(false);
    // const [openRemoveOutsiderModal, setRemoveOutsiderModal] = useState(false);
    // const [openAddOutsiderModal, setAddOutsiderModal] = useState(false);
    // const [openModifyOutsiderModal, setModifyOutsiderModal] = useState(false);

    // const [openConfirmModal, setOpenConfirmModal] = useState(false);
    // const [openCancelModal, setOpenCancelModal] = useState(false);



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
                onClick={() => navigate("/eventos/detalle/" + id)}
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

            {/* Páneles de inscripción */}
            <div className="!flex !flex-wrap !justify-center !gap-10 !mt-6">
              {/* Inscripción de socios */}
              <div className="!bg-[var(--bg-light-alt)] !rounded-[10px] !shadow-lg !w-full !max-w-2xl !p-6 !flex !flex-col !justify-between !h-[450px]">
                <div className="!space-y-4">
                  {/* Titulo y precio */}
                  <div className="!flex !justify-between !items-center">
                    <h2 className="!text-xl !font-semibold !text-[var(--brand)]">Inscripción de socios</h2>
                    <span className="!text-lg font-semibold !text-[var(--brand-light)]">S/. {evento.priceXMember} por entrada</span>
                  </div>

                  {/* Agregar socios a la inscripción */}
                  <div className="!flex !items-center !relative">
                    <UserPlus size={40} strokeWidth={3} className="!bg-transparent !p-2 !rounded !text-[var(--text-dark)] !absolute "/>
                    <input type="search" placeholder="Ingrese el nombre del socio a inscribir"
                      className="!flex-1 !rounded !shadow !p-2 !pl-12 !text-sm !text-gray-700" />
                  </div>

                  {/* Listado de socios inscritos */}
                  <div>
                    <h3 className="!text-md !font-semibold !text-[var(--brand-light)] !flex !items-center !gap-1">
                      Lista de inscritos
                      <Info size={14}/>
                    </h3>
                    <ul className="!divide-y !text-sm !text-[var(--text-dark)] !max-h-52 !overflow-auto !mt-2">
                      {[
                        { id: '001', nombre: 'Pedro Armando Herrera Saenz', relacion: 'Cónyuge' },
                        { id: '002', nombre: 'Raul Hernando Martínez Vela', relacion: 'Padre/Madre' },
                        { id: '003', nombre: 'Paula Adriana Martínez Tao', relacion: 'Hermano/a' },
                        { id: '004', nombre: 'Daniel Marqués Martínez', relacion: 'Hijo/a' },
                        { id: '005', nombre: 'Maria Sofía Martínez Tao', relacion: 'Titular' },
                      ].map((item) => (
                        <li key={item.id} className="!flex !items-center !justify-between !p-2 !border-[var(--text-dark)]">
                          <div className="!flex !flex-col">
                            <span className="!font-medium">{item.nombre}</span>
                            <span className="!text-gray-500 !text-xs !flex !items-center !gap-1">{item.relacion}</span>
                          </div>
                          <button className="!cursor-pointer"><X size={16} /></button>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Resumen de inscripción */}
                <div className="!flex !justify-center !gap-6 !text-lg !font-semibold !text-[var(--brand-light)] !pt-4">
                  <span>Inscritos: <strong className="!text-[var(--text-dark)]">3</strong></span>
                  <span>Total: <strong className="!text-[var(--text-dark)]">S/. 60</strong></span>
                </div>

              </div>


              {/* Inscripción de externos */}
              <div className="!bg-[var(--bg-light-alt)] !rounded-[10px] !shadow-lg !w-full !max-w-2xl !p-6 !flex !flex-col !justify-between !h-[450px]">
                <div className="!space-y-4 !overflow-auto">
                  {/* Titulo y precio */}
                  <div className="!flex !justify-between !items-center">
                    <h2 className="!text-xl !font-semibold !text-[var(--brand)]">Inscripción de externos</h2>
                    <span className="!text-lg !font-semibold !text-[var(--brand-light)]">S/. {evento.priceXOutsider} por entrada</span>
                  </div>

                  {/* Agregar externos a la inscripción */}
                  <div>
                    <button className="
                      !bg-[var(--brand-light)] !px-4 !py-2 !rounded !text-sm !text-[var(--text-light)] !flex !items-center !gap-1
                      hover:!bg-[var(--brand-light)]/90 !cursor-pointer
                    ">
                      <UserPlus size={20}/> Agregar externo
                    </button>
                  </div>

                  {/* Listado de externos inscritos */}
                  <div>
                    <h3 className="!text-md !font-semibold !text-[var(--brand-light)] !flex !items-center !gap-1">
                      Lista de inscritos
                      <Info size={14} />
                    </h3>
                    <ul className="!divide-y !text-sm !text-[var(--text-dark)] !max-h-40 !overflow-auto !mt-2">
                      {[
                        { id: '001', nombre: 'Yamile Navarro Vilchéz', dni: '61528154' },
                        { id: '002', nombre: 'Rodrigo Manuel Sánchez Cruz', dni: 'No indicado' },
                      ].map((item) => (
                        <li key={item.id} className="!flex !items-center !justify-between !p-2 !border-[var(--text-dark)]">
                          <div className="!flex !flex-col">
                            <span className="!font-medium">{item.nombre}</span>
                            <span className="!text-gray-500 !text-xs">{item.dni}</span>
                          </div>
                          <div className="!flex gap-2">
                            <button className="!cursor-pointer"><Edit size={16} /></button>
                            <button className="!cursor-pointer"><X size={16} /></button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Resumen de inscripción */}
                <div className="!flex !justify-center !gap-6 !text-lg !font-semibold !text-[var(--brand-light)] !pt-4">
                  <span>Inscritos: <strong className="!text-[var(--text-dark)]">2</strong></span>
                  <span>Total: <strong className="!text-[var(--text-dark)]">S/. 70</strong></span>
                </div>
              </div>

            </div>
            {/* Botonera de inscripción */}
            <div className="!flex !justify-center !gap-4 !mt-6 !mb-6">
              <button
                className="!px-4 !py-2 !rounded !bg-[var(--brand)] !text-[var(--text-light)] hover:!bg-[var(--brand)]/90 !cursor-pointer !w-72"
                onClick={() => navigate("/eventos/pago/" + id)}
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