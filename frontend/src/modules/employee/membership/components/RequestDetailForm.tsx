import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function RequestDetailForm({requestId}:{requestId:string}){
  // fetch aquí…
  return(
    <Card className="bg-[#f3f0ea] w-full max-w-[700px]">
      <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <h2 className="md:col-span-2 text-xl font-bold">Detalle de Solicitud de Membresía</h2>

        <Label>Tipo de documento</Label><Input disabled value="DNI"/>
        <Label>Número</Label><Input disabled value="15926814"/>
        <Label>Fecha de nacimiento</Label><Input disabled value="12/06/1985"/>

        {/* …continúa replicando los campos como en tu mockup… */}
      </CardContent>
    </Card>
  );
}
