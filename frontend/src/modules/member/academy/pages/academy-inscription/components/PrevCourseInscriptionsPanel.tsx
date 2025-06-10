import { Card } from "@/components/ui/card";
import { AcademyCourseInscription } from "../../../utils/Academias";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type PrevCourseInscriptionsPanelProps = {
    oldInscriptions: AcademyCourseInscription[],
    cancelledInscriptions: AcademyCourseInscription[]
    onCancelInscription: (inscription: AcademyCourseInscription) => void,
    onRecoverInscription: (inscription: AcademyCourseInscription) => void
}

export default function PrevCourseInscriptionsPanel({ oldInscriptions, cancelledInscriptions, onCancelInscription, onRecoverInscription} : PrevCourseInscriptionsPanelProps) {


    return (
        <Card className="background-custom rounded-[10px] shadow-lg w-full max-w-2xl p-6 flex flex-col justify-between h-[450px]">
            <div className="space-y-4">
                
                {/* Titulo */}
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold text-[var(--brand)]">Antiguas inscripciones</h2>
                </div>

                {/* Listados de inscripciones */}
                <Tabs defaultValue="old">
                    <TabsList>
                        <TabsTrigger value="old">Inscripciones previas</TabsTrigger>
                        <TabsTrigger value="cancelled">Inscripciones previas</TabsTrigger>
                    </TabsList>
                    <TabsContent value="old">
                        {oldInscriptions.length}
                    </TabsContent>
                    <TabsContent value="cancelled">
                        {cancelledInscriptions.length}
                    </TabsContent>
                </Tabs>

                <div>
                    <div>
                        <h3 className="text-md font-semibold text-[var(--brand-light)] flex items-center gap-1">
                            Inscripciones previas
                        </h3>
                        
                    </div>
                    <div>
                        <h3 className="text-md font-semibold text-[var(--brand-light)] flex items-center gap-1">
                            Inscripiones canceladas
                        </h3>
                    </div>
                </div>


            </div>
        </Card>
    )
}