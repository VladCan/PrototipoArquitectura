import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function SearchPanel(){
  return(
    <div className="bg-[#f3f0ea] p-6 rounded-2xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div><Label>Primer Apellido</Label><Input/></div>
      <div><Label>Segundo Apellido</Label><Input/></div>
      <div><Label>Nombres</Label><Input/></div>
      <div><Label>Código de socio</Label><Input/></div>
      <div><Label>Correo</Label><Input/></div>
      {/* … más campos … */}
      <div className="md:col-span-3"><Button className="bg-[#318161]">Buscar</Button></div>
    </div>
  );
}
