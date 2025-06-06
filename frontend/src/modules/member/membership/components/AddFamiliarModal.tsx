import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

interface MemberType {
  id: number;
  name: string;
  inclusionCost: number;
}

interface DocumentFormat {
  id: number;
  name: string;
  description: string;
  isForInclusion: boolean;
  memberTypeForDocument: number;
}

interface AddFamiliarModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (payload: any) => void;
}

export default function AddFamiliarModal({ open, onClose, onSubmit }: AddFamiliarModalProps) {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [memberTypes, setMemberTypes] = useState<MemberType[]>([]);
  const [selectedMemberTypeId, setSelectedMemberTypeId] = useState<number | null>(null);
  const [documentFormats, setDocumentFormats] = useState<DocumentFormat[]>([]);
  const [uploadedFiles, setUploadedFiles] = useState<Record<number, File | null>>({});
  const [form, setForm] = useState({
    docType: "DNI",
    docNumber: "",
    birthDate: "",
    names: "",
    surnames: "",
    relationReason: "",
    email: "",
    phone: "",
    username: "",
    password: "",
  });

  const selectedType = memberTypes.find(m => m.id === selectedMemberTypeId);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${backendUrl}/api/member-types`, { credentials: "include" });
        if (!res.ok) return;
        const list: MemberType[] = await res.json();
        const filtered = list.filter(m => !m.name.toUpperCase().includes("TITULAR"));
        setMemberTypes(filtered);
      } catch (err) {
        console.error("Error cargando member-types", err);
      }
    })();
  }, [backendUrl]);

  useEffect(() => {
    if (!selectedMemberTypeId) return;
    (async () => {
      try {
        const res = await fetch(
          `${backendUrl}/api/member-types/${selectedMemberTypeId}/document-formats`,
          { credentials: "include" }
        );
        if (res.ok) {
          const docs = await res.json();
          setDocumentFormats(docs);
        }
      } catch (err) {
        console.error("Error cargando formatos", err);
      }
    })();
  }, [selectedMemberTypeId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFile = (id: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadedFiles((prev) => ({ ...prev, [id]: e.target.files?.[0] ?? null }));
  };

  const handleSubmit = async () => {
    if (!selectedMemberTypeId) return;

    const {
      docType, docNumber, birthDate,
      names, surnames, email, username,
      password, phone, relationReason
    } = form;

    // Validación mínima
    if (!docType || !docNumber || !birthDate || !names || !surnames ||
        !email || !username || !password || !relationReason) {
      alert("Completa todos los campos obligatorios");
      return;
    }

    const payload = {
      documentType: docType,
      documentId: docNumber,
      birthDate,
      names,
      lastnames: surnames,
      memberTypeId: selectedMemberTypeId,
      email,
      username,
      password,
      phone,
      reason: relationReason,
    };

    try {
      const res = await fetch(`${backendUrl}/api/member-requests/new-familiar`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error("Error:", errText);
        alert(`Error al registrar familiar: ${res.statusText}`);
        return;
      }

      alert("Familiar registrado correctamente");
      onClose();
    } catch (error) {
      console.error("Error de red:", error);
      alert("Error de red al registrar familiar");
    }
  };

  return (
    <Dialog open={open} onOpenChange={(val) => !val && onClose()}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            Solicitud de Inclusión de Familiares
          </DialogTitle>
        </DialogHeader>

        <p className="text-sm text-muted-foreground mb-2">
          Se cobrará S/. {selectedType?.inclusionCost ? (selectedType.inclusionCost / 100).toFixed(2) : "X.XX"}
        </p>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label>Tipo de documento</label>
            <Select value={form.docType} onValueChange={(v) => setForm((f) => ({ ...f, docType: v }))}>
              <SelectTrigger><SelectValue placeholder="Seleccione" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="DNI">DNI</SelectItem>
                <SelectItem value="PASSPORT">Pasaporte</SelectItem>
                <SelectItem value="CE">Carnet de Extranjería</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label>Número de documento</label>
            <Input name="docNumber" value={form.docNumber} onChange={handleChange} />
          </div>
          <div>
            <label>Fecha de nacimiento</label>
            <Input type="date" name="birthDate" value={form.birthDate} onChange={handleChange} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <label>Nombres</label>
            <Input name="names" value={form.names} onChange={handleChange} />
          </div>
          <div>
            <label>Apellidos</label>
            <Input name="surnames" value={form.surnames} onChange={handleChange} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <label>Tipo de vínculo</label>
            <Select
              onValueChange={(val) => setSelectedMemberTypeId(Number(val))}
            >
              <SelectTrigger><SelectValue placeholder="Seleccione" /></SelectTrigger>
              <SelectContent>
                {memberTypes.map(mt => (
                  <SelectItem key={mt.id} value={mt.id.toString()}>{mt.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label>Correo de contacto</label>
            <Input name="email" value={form.email} onChange={handleChange} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <label>RAZÓN de la solicitud</label>
            <Input name="relationReason" value={form.relationReason} onChange={handleChange} />
          </div>
          <div>
            <label>Teléfono de contacto</label>
            <Input name="phone" value={form.phone} onChange={handleChange} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-6">
          {documentFormats.map(df => (
            <div key={df.id}>
              <label>
                {df.name}{df.isForInclusion && <span className="text-red-500">*</span>}
              </label>
              <Input type="file" onChange={handleFile(df.id)} />
              {df.description && (
                <p className="text-xs text-muted-foreground">{df.description}</p>
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <label>usuario</label>
            <Input name="username" value={form.username} onChange={handleChange} />
          </div>
          <div>
            <label>contraseña</label>
            <Input name="password" type="password" value={form.password} onChange={handleChange} />
          </div>
        </div>

        <DialogFooter className="mt-6">
          <Button variant="ghost" onClick={onClose}>Cancelar</Button>
          <Button onClick={handleSubmit} disabled={!selectedMemberTypeId}>Enviar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
