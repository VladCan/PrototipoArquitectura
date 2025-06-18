// src/modules/employee/membership/components/ApproveModal.tsx
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function ApproveModal({
  id,
  name,
  onClose,
}: {
  id: number;
  name: string;
  onClose: () => void;
}) {
  const [loading, setLoading] = useState(false);

  const handleApprove = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/membership-applications/${id}/approve`, {
        method: "POST",
        credentials: "include", // ← importante para enviar cookies
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      console.log("Approved:", json);
      // TODO: refresca tu tabla o notifica al padre aquí
    } catch (err) {
      console.error("Error aprobando:", err);
      toast.error("No se pudo aprobar la solicitud.");
    } finally {
      setLoading(false);
      onClose();
      window.location.reload();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <Card className="w-150 bg-[#f3f0ea] rounded-xl border-none">
        <CardContent className="p-6 flex flex-col gap-4">
          <h2 className="text-xl font-bold text-[#318161]">
            Estás a punto de aprobar la solicitud de
            <br /> {name}
          </h2>
          <p className="text-sm">El usuario será activado como miembro.</p>
          <div className="flex gap-4 justify-center mt-2">
            <Button
              className="bg-[#318161]"
              onClick={handleApprove}
              disabled={loading}
            >
              {loading ? "Aprobando…" : "Aprobar Solicitud"}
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
