import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import HelpAndSupportSection from "@/modules/employee/shared/components/HelpAndSupportSection";
import NavigationSection from "../components/NavigationAcademies";
import { useParams, useNavigate } from 'react-router-dom';
import SpacesAcademiesSection from "../components/SpacesAcademiesSection";
import AcademyInfoSection from "../components/AcademyInfoSection";
import { useState } from "react";
import ConfirmDeleteModal from "../components/ConfirmDeleteModalAcademy";
import { AcademyItem, AcademySchema } from "../components/AcademiesSection";

const rawAcademy = [
    { id: 1, name: "Taller de Fotografía", deporte: "Fotografía", numeroCursos: 5, numeroInscritos: 120, description: "Taller dedicado a técnicas básicas y avanzadas de fotografía." },
    { id: 2, name: "Academia de Fútbol Real", deporte: "Fútbol", numeroCursos: 8, numeroInscritos: 200, description: "Entrenamientos profesionales para todas las edades en fútbol." },
    { id: 3, name: "Centro Natación Splash", deporte: "Natación", numeroCursos: 6, numeroInscritos: 150, description: "Clases de natación recreativa y competitiva para todos los niveles." },
    { id: 4, name: "Escuela Taekwondo Oro", deporte: "Taekwondo", numeroCursos: 4, numeroInscritos: 80, description: "Entrenamiento en artes marciales con énfasis en Taekwondo." },
    { id: 5, name: "Academia Basket Pro", deporte: "Baloncesto", numeroCursos: 7, numeroInscritos: 160, description: "Cursos de baloncesto con entrenadores certificados." },
    { id: 6, name: "Centro de Yoga Serenidad", deporte: "Yoga", numeroCursos: 3, numeroInscritos: 70, description: "Sesiones de yoga para relajación y mejora de la flexibilidad." },
    { id: 7, name: "Escuela de Tenis Elite", deporte: "Tenis", numeroCursos: 5, numeroInscritos: 140, description: "Clases de tenis para principiantes y jugadores avanzados." },
    { id: 8, name: "Academia Karate Tiger", deporte: "Karate", numeroCursos: 4, numeroInscritos: 90, description: "Formación en técnicas de Karate y defensa personal." },
    { id: 9, name: "Taller de Danza Urbana", deporte: "Danza", numeroCursos: 6, numeroInscritos: 110, description: "Clases de danza urbana y coreografías modernas." },
    { id: 10, name: "Escuela Boxeo Champion", deporte: "Boxeo", numeroCursos: 5, numeroInscritos: 130, description: "Entrenamiento de boxeo amateur y profesional." },
    { id: 11, name: "Academia de Gimnasia Fusion", deporte: "Gimnasia", numeroCursos: 4, numeroInscritos: 95, description: "Cursos de gimnasia artística y rítmica para niños." },
    { id: 12, name: "Centro Pilates Equilibrio", deporte: "Pilates", numeroCursos: 3, numeroInscritos: 60, description: "Clases de Pilates enfocadas en fortalecimiento y postura." },
    { id: 13, name: "Escuela de Voleibol Olímpico", deporte: "Voleibol", numeroCursos: 5, numeroInscritos: 125, description: "Entrenamiento competitivo de voleibol en sala y playa." },
    { id: 14, name: "Academia Ciclismo Urbano", deporte: "Ciclismo", numeroCursos: 4, numeroInscritos: 85, description: "Clases de ciclismo en ruta y urbano con salidas programadas." },
    { id: 15, name: "Centro Climbing Vertical", deporte: "Escalada", numeroCursos: 3, numeroInscritos: 75, description: "Pared de escalada y cursos de seguridad para escalar." },
    { id: 16, name: "Escuela Atletismo Veloz", deporte: "Atletismo", numeroCursos: 5, numeroInscritos: 115, description: "Entrenamientos de pista para pruebas de velocidad y resistencia." },
    { id: 17, name: "Academia de Rugby Warriors", deporte: "Rugby", numeroCursos: 4, numeroInscritos: 100, description: "Formación en rugby 7s y 15s para todas las categorías." },
    { id: 18, name: "Centro de Esgrima Estelar", deporte: "Esgrima", numeroCursos: 3, numeroInscritos: 65, description: "Clases de esgrima olímpica con equipamiento profesional." },
    { id: 19, name: "Escuela de Hockey Patines", deporte: "Hockey", numeroCursos: 4, numeroInscritos: 90, description: "Entrenamiento en hockey sobre patines para competiciones locales." },
    { id: 20, name: "Academia Skate & Street", deporte: "Skateboarding", numeroCursos: 5, numeroInscritos: 120, description: "Clases de skate en rampas y trucos de calle." },
    { id: 21, name: "Centro Triatlón Extremo", deporte: "Triatlón", numeroCursos: 3, numeroInscritos: 80, description: "Preparación integral para pruebas de triatlón." },
    { id: 22, name: "Escuela de Badminton Avanzado", deporte: "Bádminton", numeroCursos: 4, numeroInscritos: 95, description: "Clases avanzadas de bádminton con entrenador profesional." },
    { id: 23, name: "Academia de Surf Costa Azul", deporte: "Surf", numeroCursos: 3, numeroInscritos: 70, description: "Clases de surf en playas con instructores certificados." },
    { id: 24, name: "Centro Patinaje Artístico", deporte: "Patinaje", numeroCursos: 4, numeroInscritos: 85, description: "Patinaje artístico sobre hielo y ruedas." },
    { id: 25, name: "Escuela de Golf Masters", deporte: "Golf", numeroCursos: 3, numeroInscritos: 60, description: "Clases de golf en campo y putting green." },
    { id: 26, name: "Academia Escalada Paredes", deporte: "Escalada", numeroCursos: 4, numeroInscritos: 90, description: "Entrenamiento en rocódromo para escalada deportiva." },
    { id: 27, name: "Centro de Pilates Integral", deporte: "Pilates", numeroCursos: 2, numeroInscritos: 50, description: "Pilates reformer y suelo para rehabilitación y tonificación." },
    { id: 28, name: "Escuela Artes Marciales Zen", deporte: "Artes Marciales", numeroCursos: 5, numeroInscritos: 130, description: "Diversas disciplinas de artes marciales tradicionales." },
    { id: 29, name: "Academia de Patinaje Rápido", deporte: "Patinaje", numeroCursos: 3, numeroInscritos: 75, description: "Entrenamiento de velocidad y resistencia en patinaje." },
    { id: 30, name: "Centro de Boxeo Knockout", deporte: "Boxeo", numeroCursos: 4, numeroInscritos: 95, description: "Entrenamiento intensivo en técnicas de boxeo y defensa." }
] as const

// Parse and validate hardcoded data
const dataAcademy: AcademyItem[] = rawAcademy.map(item => AcademySchema.parse(item))

export default function DetailAcademy() {


    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [isModalOpen, setModalOpen] = useState(false);
    const [toDelete, setToDelete] = useState<{ id: number; name: string } | null>(null);

    const AcademyId = Number(id);
    const selectAcademy = dataAcademy.find((item) => item.id === AcademyId);

    if (!selectAcademy) {
        return (
            <div className="flex flex-col items-center justify-center h-full">
                <h2 className="text-2xl font-bold">Academia no encontrada</h2>
                <Button onClick={() => navigate(-1)}>Volver</Button>
            </div>
        );
    }
    // Se invoca cuando el usuario hace click en “Eliminar” en la tabla
    const handleRequestDelete = (id: number, name: string) => {
        setToDelete({ id, name });
        setModalOpen(true);
    };

    // Borrado real: llama a tu API, actualiza estado, etc.
    const handleConfirmDelete = async () => {
        if (!toDelete) return;
        // Aquí iría la llamada real a la API para eliminar
        setModalOpen(false);
        setToDelete(null);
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
                    {selectAcademy.name}
                </h1>
            </div>
            <main className="flex flex-wrap w-full max-w-[1339px] gap-10 p-[30px]  rounded-2xl overflow-hidden background-custom">
                <AcademyInfoSection academy={selectAcademy} onRequestDeleteReservation={handleRequestDelete} />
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