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
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isPending ? "Pago de cuotas" : "Detalle del recibo"}
          </DialogTitle>
        </DialogHeader>

        {/* ---------- DETALLE ---------- */}
        <section className="grid grid-cols-2 gap-y-1 text-sm">
          <span className="font-semibold">Importe total:</span>
          <span>S/. {(quota.amount + quota.lateFee).toFixed(2)}</span>

          <span className="font-semibold">Concepto/descripcion:</span>
          <span>{quota.description}</span>

          <span className="font-semibold">Importes parciales:</span>
          <span></span>

          <span className="pl-4">Cuota</span>
          <span>S/. {quota.amount.toFixed(2)}</span>

          <span className="pl-4">Mora</span>
          <span>
            {quota.lateFee > 0 ? `S/. ${quota.lateFee.toFixed(2)}` : "-"}
          </span>
        </section>

        {/* ---------- MÉTODO DE PAGO (solo si está pendiente) ---------- */}
        {isPending && (
          <section className="mt-6 space-y-4">
            <h3 className="text-base font-semibold">
              Métodos de Pago
            </h3>

            {/* Tarjeta débito/crédito */}
            <details
              open
              className="rounded-xl border px-4 py-3 bg-muted/30"
            >
              <summary className="cursor-pointer list-none flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <i className="lucide lucide-credit-card" /> Tarjeta de Débito /
                  Crédito
                </span>
                <i className="lucide lucide-chevron-right" />
              </summary>

              <div className="grid gap-3 mt-4">
                <input
                  className="input"
                  placeholder="XXXX-XXXX-XXXX-XXXX"
                  maxLength={19}
                />
                <div className="grid grid-cols-2 gap-3">
                  <input className="input" placeholder="CVV" maxLength={4} />
                  <input className="input" placeholder="mm/aaaa" />
                </div>
                <input className="input" placeholder="Nombre" />
              </div>
            </details>
          </section>
        )}

        {/* ---------- FOOTER ---------- */}
        <DialogFooter className="pt-4">
          {isPending && (
            <Button>Realizar pago</Button>
          )}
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
