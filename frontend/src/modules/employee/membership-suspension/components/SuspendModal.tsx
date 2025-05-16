// src/modules/employee/membership-suspension/components/SuspendModal.tsx
import { Button } from "@/components/ui/button";
import { Input }  from "@/components/ui/input";
import { Label }  from "@/components/ui/label";

export interface Socio {
  codigo: string;
  nombre: string;
  estado: string;
}

interface Props {
  socio: Socio;
  onClose(): void;
}

export default function SuspendModal({ socio, onClose }: Props) {
  return (
    <>
      <h2 className="text-2xl font-bold mb-4">Suspender Membresía</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div>
          <Label>Nº Socio</Label>
          <Input readOnly value={socio.codigo} />
        </div>
        <div>
          <Label>Nombre del Socio</Label>
          <Input readOnly value={socio.nombre} />
        </div>
        <div>
          <Label>Estado actual</Label>
          <Input readOnly value={socio.estado} />
        </div>
      </div>

      {/* …el resto de tu formulario de suspensión… */}

      <div className="flex justify-end gap-2 mt-6">
        <Button onClick={/* llama a tu API */} className="bg-red-600 text-white">
          Suspender
        </Button>
        <Button variant="outline" onClick={onClose}>
          Regresar
        </Button>
      </div>
    </>
  );
}
