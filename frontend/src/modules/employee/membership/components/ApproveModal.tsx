// ApproveModal.tsx
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ApproveModal({name,onClose}:{name:string,onClose:()=>void}){
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <Card className="w-96 bg-[#f3f0ea] rounded-xl border-none">
        <CardContent className="p-6 flex flex-col gap-4">
          <h2 className="text-xl font-bold text-[#318161]">
            Estás a punto de aprobar la solicitud de {name}.
          </h2>
          <p className="text-sm">El usuario será activado como miembro.</p>
          <div className="flex gap-4 justify-center mt-2">
            <Button className="bg-[#318161]" onClick={()=>{alert("Aprobado");onClose();}}>Aprobar Solicitud</Button>
            <Button variant="outline" onClick={onClose}>Regresar</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
