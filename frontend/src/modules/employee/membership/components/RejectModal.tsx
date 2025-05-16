// RejectModal.tsx
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

export default function RejectModal({name,onClose}:{name:string,onClose:()=>void}){
  const [reason,setReason]=useState("");
  return(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <Card className="w-96 bg-[#f3f0ea] rounded-xl border-none">
        <CardContent className="p-6 flex flex-col gap-4">
          <h2 className="text-xl font-bold text-[#318161]">
            Estás a punto de rechazar la solicitud de {name}.
          </h2>
          <Textarea placeholder="Motivo del rechazo" value={reason} onChange={e=>setReason(e.target.value)}/>
          <div className="flex gap-4 justify-center">
            <Button className="bg-[#318161]" onClick={()=>{alert("Rechazado");onClose();}}>Rechazar solicitud</Button>
            <Button variant="outline" onClick={onClose}>Regresar</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
