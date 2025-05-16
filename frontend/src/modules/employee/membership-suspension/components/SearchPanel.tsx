// src/modules/employee/membership-suspension/components/SearchPanel.tsx
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import SocioSearchModal from "./SocioSearchModal";

export default function SearchPanel() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    apellido1: "", apellido2: "", nombres: "",
    codigo: "", correo: "", docTipo: "", docNum: ""
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      {/* El form dispara el overlay */}
      <form
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
        onSubmit={e => {
          e.preventDefault();
          setOpen(true);
        }}
      >
        <div>
          <Label>Primer Apellido</Label>
          <Input
            name="apellido1"
            value={form.apellido1}
            onChange={handleChange}
          />
        </div>
        <div>
          <Label>Segundo Apellido</Label>
          <Input
            name="apellido2"
            value={form.apellido2}
            onChange={handleChange}
          />
        </div>
        <div>
          <Label>Nombres</Label>
          <Input
            name="nombres"
            value={form.nombres}
            onChange={handleChange}
          />
        </div>
        <div>
          <Label>Código de socio</Label>
          <Input
            name="codigo"
            value={form.codigo}
            onChange={handleChange}
          />
        </div>
        <div>
          <Label>Correo</Label>
          <Input
            name="correo"
            value={form.correo}
            onChange={handleChange}
          />
        </div>
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <Label>Tipo de documento</Label>
            <select
              name="docTipo"
              value={form.docTipo}
              onChange={handleChange}
              className="w-full border rounded px-2 py-1"
            >
              <option value="">--</option>
              <option value="DNI">DNI</option>
              <option value="Pasaporte">Pasaporte</option>
            </select>
          </div>
          <div className="flex-1">
            <Label>Número de documento</Label>
            <Input
              name="docNum"
              value={form.docNum}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* botón de búsqueda */}
        <div className="md:col-span-3 text-right">
          <Button type="submit">Buscar</Button>
        </div>
      </form>

      {/* Overlay modal manual */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-[var(--bg-light-alt)] rounded-2xl p-6 max-w-4xl w-full">
            <SocioSearchModal onClose={() => setOpen(false)} />
          </div>
        </div>
      )}

      
    </>
  );
}
