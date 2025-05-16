// src/modules/employee/membership-suspension/components/SuspendMembershipModal.tsx
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import ConfirmSuspendModal from "./ConfirmSuspendModal";
import { Member } from "./SocioSearchModal";

export default function SuspendMembershipModal({
  member,
  onClose,
}: {
  member: Member;
  onClose: () => void;
}) {
  const [startDate, setStartDate] = useState("");   
  const [endDate, setEndDate] = useState("");       
  const [notes, setNotes] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <>
      {/* --- tu modal original --- */}
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div className="bg-[var(--bg-light-alt)] rounded-2xl shadow-lg w-full max-w-2xl overflow-hidden">
          <header className="px-6 py-4 border-b">
            <h2 className="text-2xl font-bold">Suspender Membresía</h2>
          </header>
          <div className="p-6 space-y-6">
            {/* … campos de N° Membresía, Nombre, Fechas, Notas … */}
            <section className="grid grid-cols-3 gap-4">
              <div>
                <Label>Nº Membresía</Label>
                <Input readOnly value={member.subCode} />
              </div>
              <div>
                <Label>Nombre del titular</Label>
                <Input readOnly value={member.fullName} />
              </div>
              <div>
                <Label>Estado actual</Label>
                <Input readOnly value="Activo" />
              </div>
            </section>
            <section className="grid grid-cols-3 gap-4">
              <div>
                <Label>Fecha de inicio</Label>
                <Input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div>
                <Label>Fecha de fin (opcional)</Label>
                <Input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
              <div>
                <Label>Detalles adicionales</Label>
                <Textarea
                  placeholder="Anotaciones del gestor"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </section>
          </div>
          <footer className="px-6 py-4 border-t flex justify-end gap-2">
            {/* En lugar de llamar al API, abrimos el modal de confirmación */}
            <Button
              className="bg-[#0f3443]"
              onClick={() => setShowConfirm(true)}
            >
              Suspender
            </Button>
            <Button variant="outline" onClick={onClose}>
              Regresar
            </Button>
          </footer>
        </div>
      </div>

      {/* --- 2) Modal de confirmación --- */}
      {showConfirm && (
        <ConfirmSuspendModal
          data={{
            member: member.fullName,
            id: member.subCode,     // o el ID numérico que prefieras
            reason: notes || "—",
          }}
          onClose={() => {
            setShowConfirm(false);
            onClose();
          }}
        />
      )}
    </>
  );
}
