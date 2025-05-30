// src/modules/user/membership/components/AddFamiliarModal.tsx
import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/Dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export interface NewFamiliar { photoUrl: string; name: string; relation: string; }

interface AddFamiliarModalProps { open: boolean; onClose: () => void; onSave: (f: NewFamiliar) => void; }

export default function AddFamiliarModal({ open, onClose, onSave }: AddFamiliarModalProps) {
  const [form, setForm] = useState<NewFamiliar>({ photoUrl: "", name: "", relation: "" });
  const handleSave = () => { onSave(form); onClose(); };
  return (
    <Dialog open={open} onOpenChange={(val) => !val && onClose()}>
      <DialogContent className="space-y-4">
        <DialogHeader><DialogTitle>Agregar familiar</DialogTitle></DialogHeader>
        <div className="space-y-2">
          <label>Nombre completo</label>
          <Input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
        </div>
        <div className="space-y-2">
          <label>Relación</label>
          <Input value={form.relation} onChange={(e) => setForm((f) => ({ ...f, relation: e.target.value }))} />
        </div>
        <div className="space-y-2">
          <label>URL de la foto</label>
          <Input value={form.photoUrl} onChange={(e) => setForm((f) => ({ ...f, photoUrl: e.target.value }))} />
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={onClose} className="mr-2">Cancelar</Button>
          <Button onClick={handleSave}>Guardar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
