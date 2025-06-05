// src/modules/user/membership/components/QuotaReceiptModal.tsx
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Quota } from "./QuotasTable";

interface Props {
  open: boolean;
  quota: Quota | null;
  onClose: () => void;
}

export default function QuotaReceiptModal({ open, quota, onClose }: Props) {
  if (!quota) return null;

  const isPending = quota.status === "PENDIENTE";

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        /* o === false → usuario clic fuera o presionó Esc */
        if (!o) onClose();
      }}
    >
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isPending ? "Pago de cuotas" : "Detalle del recibo"}
          </DialogTitle>
        </DialogHeader>

        {/* ---------- DETALLE ---------- */}
        <section className="grid grid-cols-2 gap-y-1 text-sm">
          <span className="font-semibold">Importe total:</span>
          <span>S/. {quota.amount.toFixed(2)}</span>

          <span className="font-semibold">Concepto/Descripción:</span>
          <span>{quota.description}</span>
        </section>

        {/* ---------- MÉTODO DE PAGO (solo si está pendiente/vencido) ---------- */}
        {isPending && (
          <section className="mt-6 space-y-4">
            <h3 className="text-base font-semibold">Método de pago</h3>
            {/*  ─ Datos de tarjeta de ejemplo ─  */}
            <div className="grid gap-3">
              <input className="input" placeholder="XXXX-XXXX-XXXX-XXXX" />
              <div className="grid grid-cols-2 gap-3">
                <input className="input" placeholder="CVV" />
                <input className="input" placeholder="mm/aaaa" />
              </div>
              <input className="input" placeholder="Nombre" />
            </div>
          </section>
        )}

        {/* ---------- FOOTER ---------- */}
        <DialogFooter className="pt-4">
          {isPending && <Button>Realizar pago</Button>}
          <Button
            variant={isPending ? "secondary" : "default"}
            onClick={onClose}
          >
            {isPending ? "Cancelar" : "Cerrar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}