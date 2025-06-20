// src/modules/employee/membership/components/RejectModal.tsx
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export default function RejectModal({
  id,
  name,
  onClose,
}: {
  id: number;
  name: string;
  onClose: () => void;
}) {
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReject = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/membership-applications/${id}/reject`, {
        method: "POST",
        credentials: "include", // ← necesario para enviar la cookie JWT
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || `HTTP ${res.status}`);
      }
      const json = await res.json();
      console.log("Rejected:", json);
      // TODO: refresca tu tabla o notifica al padre aquí
    } catch (err: unknown) {
      console.error("Error rechazando:", err);
      const errorMessage =
        err && typeof err === "object" && "message" in err
          ? (err as { message: string }).message
          : String(err);
      toast.error("No se pudo rechazar la solicitud: " + errorMessage);
    } finally {
      setLoading(false);
      onClose();
      window.location.reload();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <Card className="w-96 bg-[#f3f0ea] rounded-xl border-none">
        <CardContent className="p-6 flex flex-col gap-4">
          <h2 className="text-xl font-bold text-[#318161]">
            Estás a punto de rechazar la solicitud de
            <br /> {name}
          </h2>
          <Textarea
            placeholder="Motivo del rechazo (opcional)"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
          <div className="flex gap-4 justify-center">
            <Button
              className="bg-[#318161]"
              onClick={handleReject}
              disabled={loading}
            >
              {loading ? "Rechazando…" : "Rechazar Solicitud"}
            </Button>
            <Button variant="outline" onClick={onClose} disabled={loading}>
              Regresar
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
