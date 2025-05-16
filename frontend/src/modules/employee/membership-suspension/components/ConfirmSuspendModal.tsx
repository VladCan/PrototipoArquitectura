import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ConfirmSuspendModal({data,onClose}:{data:{member:string,id:string},onClose:()=>void}){
  return(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <Card className="bg-[#f3f0ea] w-[450px]">
        <CardContent className="p-6 flex flex-col gap-4">
          <h2 className="text-lg font-bold text-[#318161]">
            ¿Estás seguro de que deseas suspender la membresía de {data.member} (ID: {data.id})?
          </h2>
          <p className="text-sm">Motivo seleccionado: …</p>
          <div className="flex gap-4 justify-center">
            <Button className="bg-[#142e38]" onClick={()=>{alert("Suspensión creada");onClose();}}>Suspender</Button>
            <Button variant="outline" onClick={onClose}>Regresar</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
