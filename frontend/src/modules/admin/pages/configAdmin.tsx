import React, { useState, useEffect, ChangeEvent } from "react";
import BackButton from "@/shared/components/BackButton";
import EmployeeNavBar from "@/shared/components/EmployeeNavBar";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface ClubConfig {
  name: string;
  address: string;
  horarios: string;
  logoUrl?: string;
  portadaURL?: string;
}

function ConfigAdminForm() {
  const [config, setConfig] = useState<ClubConfig>({
    name: "",
    address: "",
    horarios: "",
    logoUrl: undefined,
    portadaURL: undefined,
  });

  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  const [portadaFile, setPortadaFile] = useState<File | null>(null);
  const [portadaPreview, setPortadaPreview] = useState<string | null>(null);

  // Carga inicial de datos
  useEffect(() => {
    async function fetchConfig() {
      try {
        const res = await fetch("http://localhost:3000/config/club");
        if (!res.ok) throw new Error("Error al obtener configuración");
        const data = await res.json();
  
        setConfig({
          name: data.name || "",
          address: data.address || "",
          horarios: data.horarios || "",
          logoUrl: data.logoFileName ? `http://localhost:3000/files/download/${data.logoFileName}` : undefined,
          portadaURL: data.portadaFileName ? `http://localhost:3000/files/download/${data.portadaFileName}` : undefined,
        });
  
        setLogoPreview(data.logoFileName ? `http://localhost:3000/files/download/${data.logoFileName}` : null);
        setPortadaPreview(data.portadaFileName ? `http://localhost:3000/files/download/${data.portadaFileName}` : null);
      } catch (e) {
        alert((e as Error).message);
      }
    }
    fetchConfig();
  }, []);

  // Manejo inputs texto
  const handleChange = (field: keyof ClubConfig) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setConfig(prev => ({ ...prev, [field]: e.target.value }));
  };

  // Manejo logo
  const handleLogoChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      const file = e.target.files[0];
      setLogoFile(file);
      setLogoPreview(URL.createObjectURL(file));
    }
  };

  // Manejo portada
  const handlePortadaChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      const file = e.target.files[0];
      setPortadaFile(file);
      setPortadaPreview(URL.createObjectURL(file));
    }
  };

  // Guardar cambios texto (PUT)
  async function handleSaveConfig() {
    try {
      const body = {
        name: config.name,
        address: config.address,
        horarios: config.horarios,
        // otros campos si quieres
      };
      const res = await fetch("http://localhost:3000/config/club", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("Error al guardar configuración");
      alert("Configuración guardada correctamente");
    } catch (e) {
      alert((e as Error).message);
    }
  }

  // Subir logo
  async function handleUploadLogo() {
    if (!logoFile) return alert("Selecciona un logo primero");
    try {
      const formData = new FormData();
      formData.append("file", logoFile); // CAMBIO: ahora la key es 'file'
  
      const res = await fetch("http://localhost:3000/files/upload", {
        method: "POST",
        body: formData,
      });
  
      if (!res.ok) throw new Error("Error al subir logo");
      const { fileName } = await res.json();
  
      // Actualiza config con la nueva ruta
      const updatedConfig = { ...config, logoUrl: fileName };
      setConfig(updatedConfig);
  
      // Llama al PUT para guardar en base de datos
      await fetch("http://localhost:3000/config/club", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedConfig),
      });
  
      alert("Logo subido y guardado correctamente");
    } catch (e) {
      alert((e as Error).message);
    }
  }

  // Subir portada
  async function handleUploadPortada() {
    if (!portadaFile) return alert("Selecciona una imagen de portada primero");
    try {
      const formData = new FormData();
      formData.append("file", portadaFile); // CAMBIO: ahora la key es 'file'
  
      const res = await fetch("http://localhost:3000/files/upload", {
        method: "POST",
        body: formData,
      });
  
      if (!res.ok) throw new Error("Error al subir portada");
      const { fileName } = await res.json();
  
      // Actualiza config con la nueva ruta
      const updatedConfig = { ...config, portadaURL: fileName };
      setConfig(updatedConfig);
  
      // Llama al PUT para guardar en base de datos
      await fetch("http://localhost:3000/config/club", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedConfig),
      });
  
      alert("Portada subida y guardada correctamente");
    } catch (e) {
      alert((e as Error).message);
    }
  }

  return (
    <div className="bg-white p-6 rounded shadow max-w-xl mx-auto mt-8 space-y-6 background-custom">
      <h2 className="text-2xl font-bold mb-4">Configuración General del Club</h2>

      <div>
        <Label htmlFor="club-name">Nombre oficial</Label>
        <Input
          id="club-name"
          type="text"
          value={config.name}
          onChange={handleChange("name")}
          placeholder="Ej: Club La Esperanza"
          className="mt-1"
        />
      </div>

      <div>
        <Label htmlFor="club-address">Dirección</Label>
        <Input
          id="club-address"
          type="text"
          value={config.address}
          onChange={handleChange("address")}
          placeholder="Ej: Av. Principal 123"
          className="mt-1"
        />
      </div>

      <div>
        <Label htmlFor="club-horarios">Horarios de atención</Label>
        <Input
          id="club-horarios"
          type="text"
          value={config.horarios}
          onChange={handleChange("horarios")}
          placeholder="Ej: Lun-Vie 9:00-18:00"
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
          <Button onClick={handleUploadLogo} className="mt-2" disabled={!logoFile}>
            Subir logo
          </Button>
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

      <div className="flex items-center gap-6">
        <div className="flex-1">
          <Label htmlFor="club-portada">Imagen de portada</Label>
          <Input
            id="club-portada"
            type="file"
            accept="image/*"
            onChange={handlePortadaChange}
            className="mt-1"
          />
          <Button onClick={handleUploadPortada} className="mt-2" disabled={!portadaFile}>
            Subir imagen de portada
          </Button>
        </div>
        {portadaPreview && (
          <div className="w-64 h-36 flex items-center justify-center border rounded p-2 bg-gray-50">
            <img
              src={portadaPreview}
              alt="Vista previa de la portada"
              className="max-w-full max-h-full object-contain"
            />
          </div>
        )}
      </div>

      <Button onClick={handleSaveConfig} className="mt-4">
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
      <ConfigAdminForm />
    </div>
  );
}
