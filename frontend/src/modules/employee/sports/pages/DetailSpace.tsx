import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import HelpAndSupportSection from "@/modules/employee/shared/components/HelpAndSupportSection";
import NavigationSection from "../components/NavigationSpaces";
import { useParams, useNavigate } from 'react-router-dom';
import SpacesAcademiesSection from "../components/SpacesAcademiesSection";
import SpaceInfoSection from "../components/SpaceInfoSection";
import { z } from "zod"
import { useState } from "react";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal"

//--------------------------data--------------------------
// Schema definition
export const spaceSchema = z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
    reference: z.string(),
    capacity: z.number(),
    costPerHour: z.number(),
    canBeReserved: z.boolean(),
    isAvailable: z.boolean(),
    type: z.enum(["SPORTS", "LEISURE"]),
})

export type SpaceItem = z.infer<typeof spaceSchema>


const rawSpaces = [
    { id: 1, name: "Sala de Conferencias A", description: "Espacio equipado para conferencias y reuniones grandes.", reference: "CONF-A01", capacity: 50, costPerHour: 120.5, canBeReserved: true, isAvailable: true, type: "SPORTS" },
    { id: 2, name: "Sala de Conferencias B", description: "Sala con capacidad media, ideal para presentaciones.", reference: "CONF-B02", capacity: 40, costPerHour: 100.0, canBeReserved: true, isAvailable: true, type: "LEISURE" },
    { id: 3, name: "Sala de Reuniones VIP", description: "Sala premium con mobiliario ejecutivo y conexión multimedia.", reference: "MR-VIP03", capacity: 20, costPerHour: 200.75, canBeReserved: true, isAvailable: false, type: "LEISURE" },
    { id: 4, name: "Auditorio Principal", description: "Gran auditorio con sistema de sonido profesional.", reference: "AUD-001", capacity: 200, costPerHour: 300.0, canBeReserved: false, isAvailable: false, type: "LEISURE" },
    { id: 5, name: "Auditorio Secundario", description: "Auditorio secundario para eventos de mediano formato.", reference: "AUD-002", capacity: 120, costPerHour: 250.5, canBeReserved: true, isAvailable: true, type: "LEISURE" },
    { id: 6, name: "Patio Externo", description: "Área al aire libre ideal para eventos sociales.", reference: "OUT-001", capacity: 100, costPerHour: 80.75, canBeReserved: true, isAvailable: true, type: "LEISURE" },
    { id: 7, name: "Jardín Central", description: "Espacio con jardinería para una atmósfera relajante.", reference: "OUT-002", capacity: 60, costPerHour: 90.0, canBeReserved: true, isAvailable: false, type: "LEISURE" },
    { id: 8, name: "Terraza Panorámica", description: "Terraza con vista a la ciudad, para pequeños cócteles.", reference: "OUT-003", capacity: 50, costPerHour: 110.25, canBeReserved: true, isAvailable: true, type: "LEISURE" },
    { id: 9, name: "Sala de Talleres", description: "Espacio flexible para talleres y actividades prácticas.", reference: "MR-004", capacity: 30, costPerHour: 95.5, canBeReserved: true, isAvailable: true, type: "LEISURE" },
    { id: 10, name: "Aula de Capacitación", description: "Aula equipada con pizarras y proyectores.", reference: "IN-101", capacity: 35, costPerHour: 70.0, canBeReserved: true, isAvailable: true, type: "SPORTS" },
    { id: 11, name: "Sala de Juntas Ejecutiva", description: "Sala exclusiva para juntas ejecutivas.", reference: "MR-005", capacity: 15, costPerHour: 180.0, canBeReserved: true, isAvailable: false, type: "SPORTS" },
    { id: 12, name: "Gimnasio", description: "Área acondicionada con equipo de ejercicio.", reference: "IN-102", capacity: 25, costPerHour: 60.0, canBeReserved: false, isAvailable: true, type: "SPORTS" },
    { id: 13, name: "Sala de Exposiciones", description: "Espacio para exhibir arte y presentaciones.", reference: "IN-103", capacity: 80, costPerHour: 140.5, canBeReserved: true, isAvailable: true, type: "LEISURE" },
    { id: 14, name: "Espacio de Coworking", description: "Mesas compartidas para trabajo colaborativo.", reference: "IN-104", capacity: 20, costPerHour: 50.0, canBeReserved: true, isAvailable: false, type: "LEISURE" },
    { id: 15, name: "Lobby Principal", description: "Lobby con área de recepción y espera.", reference: "IN-105", capacity: 30, costPerHour: 55.0, canBeReserved: false, isAvailable: true, type: "LEISURE" },
    { id: 16, name: "Cafetería", description: "Zona de comedor con mesas y servicio de café.", reference: "IN-106", capacity: 40, costPerHour: 65.25, canBeReserved: false, isAvailable: true, type: "SPORTS" },
    { id: 17, name: "Salón Social", description: "Espacio social para eventos privados.", reference: "IN-107", capacity: 60, costPerHour: 85.0, canBeReserved: true, isAvailable: false, type: "SPORTS" },
    { id: 18, name: "Sala de Ensayos", description: "Espacio insonorizado para música y ensayos.", reference: "IN-108", capacity: 20, costPerHour: 100.0, canBeReserved: true, isAvailable: true, type: "SPORTS" },
    { id: 19, name: "Rooftop Lounge", description: "Lounge al aire libre en la azotea.", reference: "OUT-004", capacity: 45, costPerHour: 130.0, canBeReserved: true, isAvailable: true, type: "SPORTS" },
    { id: 20, name: "Lobby Secundario", description: "Entrada alternativa con área de descanso.", reference: "IN-109", capacity: 25, costPerHour: 45.0, canBeReserved: false, isAvailable: true, type: "SPORTS" },
    { id: 21, name: "Sala de Proyecciones", description: "Sala con pantalla grande y sistema de proyección.", reference: "IN-110", capacity: 70, costPerHour: 150.5, canBeReserved: true, isAvailable: false, type: "LEISURE" },
    { id: 22, name: "Estacionamiento Cubierto", description: "Zona de estacionamiento techado.", reference: "OUT-005", capacity: 100, costPerHour: 20.0, canBeReserved: false, isAvailable: true, type: "SPORTS" },
    { id: 23, name: "Sala de Juegos", description: "Espacio con mesas de juego y entretenimiento.", reference: "IN-111", capacity: 15, costPerHour: 75.0, canBeReserved: true, isAvailable: true, type: "SPORTS" },
    { id: 24, name: "Zona de Descanso", description: "Área de descanso con sillones y plantas.", reference: "IN-112", capacity: 10, costPerHour: 40.0, canBeReserved: false, isAvailable: true, type: "SPORTS" },
    { id: 25, name: "Sala de Lectura", description: "Espacio silencioso con estanterías y mesas.", reference: "IN-113", capacity: 20, costPerHour: 60.0, canBeReserved: true, isAvailable: false, type: "SPORTS" },
    { id: 26, name: "Aula Magna", description: "Gran aula para seminarios y conferencias.", reference: "AUD-003", capacity: 150, costPerHour: 275.0, canBeReserved: true, isAvailable: true, type: "LEISURE" },
    { id: 27, name: "Laboratorio de Computo", description: "Aula con estaciones de trabajo informático.", reference: "IN-114", capacity: 25, costPerHour: 90.0, canBeReserved: true, isAvailable: true, type: "SPORTS" },
    { id: 28, name: "Sala de Conferencias C", description: "Sala adicional para conferencias pequeñas.", reference: "CONF-C03", capacity: 30, costPerHour: 110.0, canBeReserved: true, isAvailable: false, type: "LEISURE" },
    { id: 29, name: "Auditorio Pequeño", description: "Auditorio compacto para grupos reducidos.", reference: "AUD-004", capacity: 80, costPerHour: 180.0, canBeReserved: true, isAvailable: true, type: "LEISURE" },
    { id: 30, name: "Aula de Seminarios", description: "Aula versátil para seminarios académicos.", reference: "MR-006", capacity: 40, costPerHour: 95.0, canBeReserved: true, isAvailable: true, type: "LEISURE" },
] as const

// Parse and validate hardcoded data
const dataEvent: SpaceItem[] = rawSpaces.map(item => spaceSchema.parse(item))


export default function DetailSpace() {


    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const space = dataEvent.find(s => s.id === Number(id))

    const [isModalOpen, setModalOpen] = useState(false);
    const [toDelete, setToDelete] = useState<{ id: number; name: string } | null>(null);

    if (!space) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-semibold">Espacio no encontrado</h2>
                <Button variant="link" onClick={() => navigate(-1)}>
                    Volver atrás
                </Button>
            </div>
        )
    }

    // Se invoca cuando el usuario hace click en “Eliminar” en la tabla
    const handleRequestDelete = (id: number, name: string) => {
        setToDelete({ id, name });
        setModalOpen(true);
    };

    // Borrado real: llama a tu API, actualiza estado, etc.
    const handleConfirmDelete = async () => {
        if (toDelete == null) return;
        try {
            // await api.deleteParticipant(toDelete.id)
        } finally {
            setModalOpen(false);
            setToDelete(null);
        }
    };
    return (
        <div className="flex flex-col items-center justify-center gap-[35px] px-[34px] py-[57px] ">
            <div className="relative w-full max-w-[1343px]">
                <Button
                    onClick={() => navigate(-1)}
                    variant="ghost"
                    className="navigate-custom"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="font-normal text-base">Regresar</span>
                </Button>
            </div>

            <div className="relative w-full max-w-[1343px] text-center">
                <SpacesAcademiesSection />
            </div>

            <div className="relative w-full max-w-[1343px] text-center">
                <NavigationSection />
            </div>
            <div className="relative w-full max-w-[1343px] flex items-center justify-center text-center">
                <h1 className="font-bold text-5xl leading-[48px]">
                    {space.name}
                </h1>
            </div>
            <main className="flex flex-wrap w-full max-w-[1339px] gap-10 p-[30px]  rounded-2xl overflow-hidden background-custom">
                <SpaceInfoSection space={space} onRequestDeleteReservation={handleRequestDelete} />
            </main>
            <div className="relative w-full max-w-[1343px] text-center">
                <HelpAndSupportSection />
            </div>
            {/* --- Modal --- */}
            {isModalOpen && (
                <div
                    // Backdrop: clic fuera cierra modal
                    className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
                    onClick={() => {
                        setModalOpen(false);
                        setToDelete(null);
                    }}
                >
                    {/* Evitamos que el click en el modal “burbujee” al backdrop */}
                    <div onClick={e => e.stopPropagation()}>
                        <ConfirmDeleteModal
                            name={toDelete?.name || ""}
                            onAccept={handleConfirmDelete}
                            onCancel={() => {
                                setModalOpen(false);
                                setToDelete(null);
                            }}
                        />
                    </div>
                </div>
            )}
        </div >

    );
}