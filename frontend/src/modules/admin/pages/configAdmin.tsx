import React, { useState, ChangeEvent } from "react";
import BackButton from "@/shared/components/BackButton";
import EmployeeNavBar from "@/shared/components/EmployeeNavBar";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function ConfigAdminFormStub() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [logo, setLogo] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  const handleLogoChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setLogo(file);
      setLogoPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow max-w-xl mx-auto mt-8 space-y-6">
      <h2 className="text-2xl font-bold mb-4">Configuración General del Club (Stub)</h2>

      <div>
        <Label htmlFor="club-name">Nombre del club</Label>
        <Input
          id="club-name"
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Ej: Club La Esperanza"
          className="mt-1"
        />
      </div>

      <div>
        <Label htmlFor="club-address">Dirección</Label>
        <Input
          id="club-address"
          type="text"
          value={address}
          onChange={e => setAddress(e.target.value)}
          placeholder="Ej: Av. Principal 123"
          className="mt-1"
        />
      </div>

      <div>
        <Label htmlFor="club-phone">Teléfono</Label>
        <Input
          id="club-phone"
          type="text"
          value={phone}
          onChange={e => setPhone(e.target.value)}
          placeholder="Ej: +51 987654321"
          className="mt-1"
        />
      </div>

      <div className="flex items-center gap-6">
        <div className="flex-1">
          <Label htmlFor="club-logo">Logo del club</Label>
          <Input
            id="club-logo"
            type="file"
            accept="image/*"
            onChange={handleLogoChange}
            className="mt-1"
          />
        </div>

        {logoPreview && (
          <div className="w-36 h-36 flex items-center justify-center border rounded p-2 bg-gray-50">
            <img
              src={logoPreview}
              alt="Vista previa del logo"
              className="max-w-full max-h-full object-contain"
            />
          </div>
        )}
      </div>

      <Button
        onClick={() => alert("Guardar cambios (stub)")}
        className="mt-4"
      >
        Guardar configuración
      </Button>
    </div>
  );
}

export default function ConfigAdmin() {
  return (
    <div className="relative w-full max-w-[1343px] mx-auto p-4">
      <BackButton />
      <EmployeeNavBar />
      <ConfigAdminFormStub />
    </div>
  );
}
