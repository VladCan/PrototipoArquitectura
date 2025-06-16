// src/modules/user/membership/components/DisaffiliateMembershipModal.tsx
import React, { useState } from "react";
import {
  Dialog,
  DialogOverlay,
  DialogContent,
  DialogHeader,
  DialogTitle,  
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { useUser } from "@/shared/context/UserContext";
import { toast } from "sonner";

interface Props {
  open: boolean;
  onClose: () => void;
  membershipId: number;
}

export default function DisaffiliateMembershipModal({
  open,
  onClose,
  membershipId,
}: Props) {
  const { account } = useUser();
  const [reason, setReason] = useState("");
  const [startDate, setStartDate] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const res = await fetch(
        `${backendUrl}/api/membership-change-requests/disaffiliateByMember`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            // Authorization: `Bearer ${account?.token}`, ESTA MAL, NO HAY TOKEN
          },
          body: JSON.stringify({
            membership: membershipId,
            memberReason: reason,
            changeStartDate: startDate,
          }),
        }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      toast.success("Solicitud de anulación enviada correctamente.");
      onClose();
    } catch (err) {
      console.error(err);
      toast.error("Error al solicitar anulación");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(val) => !val && onClose()}>
      {/* Overlay transparente */}
      <DialogOverlay  />
      <DialogContent >
        <DialogHeader>
          <DialogTitle>Solicitud de anulación</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <p className="font-medium">Razón y detalle</p>
            <Textarea
              placeholder="Explique..."
              value={reason}
              onChange={(e) => setReason(e.currentTarget.value)}
            />
          </div>
          <div>
            <p className="font-medium">Fecha inicio:</p>
            <Input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="ghost"
            onClick={onClose}
            disabled={submitting}
          >
            Cancelar
          </Button>
          <Button onClick={handleSubmit} disabled={submitting}>
            Enviar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
