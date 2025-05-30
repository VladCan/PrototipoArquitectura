// services/clubConfigService.ts
import { configSchema, ClubConfig } from "../schema/ConfigSchema";

export async function fetchClubConfig(): Promise<ClubConfig> {
  const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/config/club`);
  const data = await res.json();
  return configSchema.parse(data); // valida y transforma
}

export async function uploadFile(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/files/upload`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) throw new Error("Error al subir imagen");
  
  const data = await res.json();
  
  // Asegúrate de acceder a la propiedad correcta (fileName en camelCase)
  if (!data.fileName) throw new Error("Formato de respuesta inválido: falta 'fileName'");
  
  return `${import.meta.env.VITE_BACKEND_URL}/files/download/${data.fileName}`;; // Usa SIEMPRE este valor hasheado del backend
}

export async function updateClubConfig(config: ClubConfig): Promise<void> {
  const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/config/club`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(config),
    credentials: "include",
  });
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Error al guardar configuración: ${res.status} ${errorText}`);
  }
}
