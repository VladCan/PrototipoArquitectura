import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { ClubConfig } from "../interfaces/ClubConfig";

const defaultValues: ClubConfig = {
  name: "",
  address: null,
  phone: null,
  email: null,
  slogan: "",
  logoUrl: "",
  portadaURL: "",
  moratoriumRate: 0.0, // <- antes era "0.00"
  maxGuestsNumberPerMonth: 0,
  maxMemberReservationHoursPerDayAndSpace: 0,
  maxMemberReservationHoursPerDay: 0,
  devolutionReservationRate: 0.0,
  devolutionEventInscriptionRate: 0.0,
  devolutionAcademyInscriptionRate: 0.0,
  openHours: null,
};

export const useClubConfig = () => {
  const [config, setConfig] = useState<ClubConfig | null>(null);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);

  const form = useForm<ClubConfig>({
    defaultValues,
  });
  const { register, handleSubmit, reset, watch, setValue, getValues } = form;

  const loadConfig = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/config/club`);
      const data: ClubConfig = await res.json();
  
      setConfig(data);
      reset(data);
    } catch (e) {
      console.error("Error al cargar configuración", e);
    }
  };

  const uploadImage = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/files/upload`, {
      method: "POST",
      body: formData,
    });

    if (!res.ok) throw new Error("Error al subir imagen");

    const data = await res.json(); // asumiendo { filename: "nombre_hasheado.jpg" }
    return data.filename;
  };

  const saveConfig = async () => {
    try {
      const formData = getValues();

      if (logoFile) {
        const filename = await uploadImage(logoFile);
        formData.logoUrl = filename;
      }

      if (coverFile) {
        const filename = await uploadImage(coverFile);
        formData.portadaURL = filename;
      }

      
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/config/club`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        credentials: "include"
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Error al guardar configuración: ${response.status} ${errorText}`);
      }
      else{alert("Configuración guardad exitosamente!");}

    } catch (e) {
      console.error("Error al guardar configuración", e);
      alert("Error al guardar configuración");
    }
  };

  useEffect(() => {
    loadConfig();
  }, []);

  return {
    ...form,
    config,
    saveConfig,
    logoFile,
    setLogoFile,
    coverFile,
    setCoverFile,
  };
};
