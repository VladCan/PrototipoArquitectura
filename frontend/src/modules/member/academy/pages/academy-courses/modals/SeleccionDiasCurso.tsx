import { Card } from "@/components/ui/card"
import { AcademyCourse } from "../../../utils/Academias"
import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router-dom"

type PropsSeleccionDiasCurso = {
    flexibleCourse: AcademyCourse,
    onCancel: () => void
}

export default function SeleccionDiasCurso({ flexibleCourse, onCancel } : PropsSeleccionDiasCurso) {
    const navigate = useNavigate();

    return (
        <div className="fixed inset-0 bg-[#000]/60 flex items-center justify-center z-100 h-full">
            <Card className="background-custom rounded-xl shadow-lg w-sm sm:w-2/3 sm:max-w-xl relative p-6">
                {/* Botón X */}
                <button
                    className="absolute top-3 right-3 text-gray-500 hover:text-[var(--text-dark)] dark:text-white dark:hover:text-gray-400"
                    onClick={onCancel}
                >
                    &times;
                </button>

                <h2 className="text-xl font-bold text-[var(--brand)] text-center">
                    Selección de días para el curso
                </h2>
                <p>
                    Acá seleccionas tus días para {flexibleCourse.name}
                </p>
                <Button
                    className="mx-auto text-[var(--text-light)] font-medium rounded-[10px] cursor-pointer button3-custom"
                    size="default"
                    onClick={() => navigate("/academias/inscripcion")}
                >
                    Confirmar selección
                </Button>
            </Card>
        </div>
    )
}