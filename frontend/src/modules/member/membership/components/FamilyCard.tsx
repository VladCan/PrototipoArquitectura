// src/modules/user/membership/components/FamilyCard.tsx
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export interface Familiar {
  id: string;
  name: string;
  relation: string;
  state: "APPROVED" | "PENDING" | "REJECTED" | null;
  submissionDate: string | null;
  isForInclusion: boolean;
  photoUrl?: string;
}

interface FamilyCardProps extends Familiar {
  /** Callback para que el padre refresque la lista cuando la exclusión fue exitosa */
  onExcluded?: (id: string) => void;
}

export function FamilyCard({
  id,
  photoUrl = "/images/default-avatar.png",
  name,
  relation,
  state,
  onExcluded,
}: FamilyCardProps) {
  const isPending = state === "PENDING";

  /* ───────── estado del diálogo ───────── */
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  /* ───────── llamada al endpoint ───────── */
  async function handleExclude() {
    
    const payload = {
      memberToExclude: Number(id),            // <-- cambio aquí
      reasonToExclude: reason.trim(),
    };

    console.log(payload);
    
    try {
      const res = await fetch(
        `${backendUrl}/api/member-requests/excludeFamiliar`,
        {
          method: "POST",
          credentials: "include", // incluye la cookie con el JWT
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      
     
      if (!res.ok) {
        const { message } = await res.json();
        throw new Error(message ?? `HTTP ${res.status}`);
      }

      toast.success("Solicitud de exclusión creada correctamente");
      setOpen(false);
      setReason("");
      onExcluded?.(id); // notifica al padre para refrescar la lista
    } catch (err: any) {
      toast.error(`No se pudo crear la solicitud: ${err.message}`);
    }
  }

  return (
    <>
      {/* Card */}
      <div
        className={`rounded-2xl p-6 flex flex-col items-center transition-opacity background-custom ${
          isPending ? "opacity-50 pointer-events-none" : ""
        }`}
      >
        <img
          src={photoUrl}
          alt={name}
          className="w-32 h-32 object-cover rounded-full mb-4"
        />

        <h3 className="text-xl font-semibold text-center">{name}</h3>
        <p className="text-center mb-1">{relation}</p>

        <p className="text-xs text-muted-foreground mb-4">
          {isPending ? "Solicitud pendiente" : "Solicitud aprobada"}
        </p>

        <Button
          variant="destructive"
          onClick={() => setOpen(true)}
          disabled={isPending}
        >
          Retirar
        </Button>
      </div>

      {/* Modal para ingresar el motivo */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md background-custom">
          <DialogHeader className="text-[var(--brand)]">
            <DialogTitle>Motivo de la exclusión</DialogTitle>
          </DialogHeader>

          <Input
            placeholder="Describe brevemente el motivo (máx. 250 caracteres)"
            value={reason}
            maxLength={250}
            onChange={(e) => setReason(e.target.value)}
          />

          <DialogFooter className="gap-3 mt-6">
            <Button
              onClick={() => setOpen(false)}
              className="button4-custom text-[var(--text-light)]"
              type="button"
            >
              Cancelar
            </Button>
            <Button
              onClick={handleExclude}
              className="button3-custom text-[var(--text-light)]"
              disabled={reason.trim().length === 0}
              type="button"
            >
              Confirmar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
