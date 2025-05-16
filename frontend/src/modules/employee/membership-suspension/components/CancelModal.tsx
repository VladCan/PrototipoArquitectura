// src/modules/employee/membership-suspension/components/CancelModal.tsx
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

export default function CancelModal({ socio, onClose }: Props) {
  return (
    <>
      <h2 className="text-2xl font-bold mb-4">Anular Membresía</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div><Label>Nº Socio</Label><Input readOnly value={socio.codigo} /></div>
        <div><Label>Nombre del Socio</Label><Input readOnly value={socio.nombre} /></div>
        <div><Label>Estado actual</Label><Input readOnly value={socio.estado} /></div>
      </div>
      {/* aquí podrías añadir campos específicos de anulación, por ej. motivo */}
      <div className="mb-6">
        <Label>Motivo de Anulación</Label>
        <Input placeholder="Escribe el motivo..." />
      </div>

      <div className="flex justify-end gap-2 mt-6">
        <Button onClick={() => {/* llamada a tu API */}} className="bg-red-600 text-white">
          Anular
        </Button>
        <Button variant="outline" onClick={onClose}>
          Regresar
        </Button>
      </div>
    </>
  );
}
