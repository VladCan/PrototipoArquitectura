// src/modules/employee/billing/components/FeeDetailModal.tsx
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface Props {
  fee: {
    description: string;
    finalAmount: string;
    createdAt: string;
    dueDate: string;
    status: string;
  };
  onClose: () => void;
}

export default function FeeDetailModal({ fee, onClose }: Props) {
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Detalle de la factura</DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="font-semibold">Descripción:</span>
            <span>{fee.description}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Monto:</span>
            <span>S/ {parseFloat(fee.finalAmount).toFixed(2)}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Fecha de emisión:</span>
            <span>
              {new Date(fee.createdAt).toLocaleDateString("es-PE")}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Fecha de vencimiento:</span>
            <span>
              {new Date(fee.dueDate).toLocaleDateString("es-PE")}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Estado:</span>
            <span className="px-2 py-0.5 rounded-full bg-yellow-200 text-yellow-900 text-xs font-semibold">
              Pendiente
            </span>
          </div>
        </div>

        <DialogFooter>
          <Button onClick={onClose}>Cerrar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
