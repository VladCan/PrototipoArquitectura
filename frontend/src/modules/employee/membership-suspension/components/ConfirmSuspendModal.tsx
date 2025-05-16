// src/modules/employee/membership-suspension/components/ConfirmSuspendModal.tsx
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Props {
  data: {
    member: string;   // Nombre completo del titular
    id: number;       // ID de la membresía o del cambio
    reason: string;   // Motivo seleccionado
  };
  onClose: () => void;
}

export default function ConfirmSuspendModal({ data, onClose }: Props) {
  const [loading, setLoading] = useState(false);

  const handleSuspend = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Token no encontrado");

      const body = {
        membership: data.id,
        type: "SUSPENSION",
        managerNotes: data.reason,                     // podrías permitir editarlo si quieres
        changeStartDate: new Date().toISOString().slice(0, 10), // hoy en YYYY-MM-DD
        changeEndDate: null,                           // opcional
      };

      const res = await fetch("/api/membership-change-requests/managerRequest", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      if (res.status !== 201) {
        const err = await res.json();
        throw new Error(err.error || `HTTP ${res.status}`);
      }

      // Si todo ok cierra y recarga
      onClose();
      window.location.reload();
    } catch (err: any) {
      alert("Error al suspender: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <Card className="w-[450px] bg-[#f3f0ea]">
        <CardContent className="p-6 flex flex-col gap-4">
          <h2 className="text-lg font-bold text-[#318161]">
            ¿Estás seguro de que deseas suspender la membresía de{" "}
            <strong>{data.member}</strong> (ID: {data.id})?
          </h2>
          <p className="text-sm">
            Motivo seleccionado: <em>{data.reason}</em>
          </p>
          <div className="flex gap-4 justify-center mt-4">
            <Button
              className="bg-[#142e38]"
              onClick={handleSuspend}
              disabled={loading}
            >
              {loading ? "Procesando…" : "Suspender"}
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
