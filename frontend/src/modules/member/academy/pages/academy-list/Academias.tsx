import { Button } from "@/components/ui/button"
import { Academia } from "../../utils/Academias"
import { ArrowLeft } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import { Separator } from "@/components/ui/separator"
import { Card } from "@/components/ui/card"

const academiasData : Academia[] = [
  {
    id: 1,
    name: "Pepito FC",
    sport: "fútbol",
    isActive: true
  },
{
    id: 2,
    name: "Raquetas del Sol",
    sport: "tenis",
    isActive: true
  },
  {
    id: 3,
    name: "Nadando ando",
    sport: "natación",
    isActive: false
  },
  {
    id: 4,
    name: "Canastas Doradas",
    sport: "baloncesto",
    isActive: true
  },
  {
    id: 5,
    name: "El Fast",
    sport: "atletismo",
    isActive: true
  },
  {
    id: 6,
    name: "Voleibol Cece",
    sport: "voleibol",
    isActive: true
  },
  {
    id: 7,
    name: "Dojo Dragón",
    sport: "karate",
    isActive: true
  },
  {
    id: 8,
    name: "Patinaje Extremo",
    sport: "patinaje",
    isActive: true
  },
  {
    id: 9,
    name: "Ojala tengas seguro",
    sport: "escalada",
    isActive: true
  },
  {
    id: 10,
    name: "Golf Masters",
    sport: "golf",
    isActive: true
  }
]


export default function Academias() {
    const navigate = useNavigate();

    // algunos states
    const [loading, setLoading] = useState(true);
    const [academies, setAcademies] = useState<Academia[]>([]);

    // simulación de obtención de academias
    useEffect(() => {
        const fetchAcademies = async () => {
            setLoading(true);

            // simulamos que se demora en obtener las academias...
            setTimeout(() => {
                setAcademies(academiasData);
                setLoading(false);
            }, 2000);
        }

        fetchAcademies();
    }, [])

    return (
        <div className="flex flex-col items-center justify-center gap-8 px-4 sm:px-6 lg:px-12 py-8">
            {/* Botón Regresar */}
            <div className="relative w-full max-w-[1343px] ">
                <Button
                    onClick={() => navigate("/")}
                    variant="ghost"
                    className="navigate-custom"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="font-normal text-base ">Regresar</span>
                </Button>
            </div>

            {/* Título */}
            <div className="relative w-full max-w-[1343px] dark:text-[var(--primary)]">
                <h1 className="font-bold text-5xl leading-[48px] ">
                    Academias
                </h1>
            </div>

            <Separator className="mb-3"/>

            {/* Listado de academias */}
            <div className="flex flex-wrap justify-center gap-10">
                { loading ?
                    <>
                        {
                            Array.from({ length: 9}).map((_, index) => {
                                return (
                                    <Skeleton
                                        key={`skeleton-${index}`}
                                        className="w-sm h-64 rounded-md bg-amber-100/40 dark:bg-gray-700"
                                    />
                                )
                            })
                        }
                    </>
                    :
                    <>
                        {
                            academies.map((acad, index) => {
                                return (
                                    <Card key={`academy-${index}`} className="w-sm rounded-md pt-0 overflow-hidden background-custom">
                                        <img
                                            src="http://localhost:3000/files/download/Placeholder.png"
                                            alt={acad.name}
                                            className="m-auto w-full h-60 object-cover rounded-t-md"
                                        />
                                        <div className="pl-4 flex flex-col">
                                            <span className="text-xl font-bold">
                                                {acad.name}
                                            </span>
                                            <span className="capitalize">
                                                {acad.sport}
                                            </span>
                                        </div>
                                    </Card>
                                )
                            })
                        }
                    </>
                }
            </div>

        </div>
    )
}