import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { configSchema, ClubConfig } from "../schema/ConfigSchema";
import * as clubConfigService from "../services/ClubConfigService";

export const useClubConfig = () => {
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);

  const form = useForm<ClubConfig>({
    resolver: zodResolver(configSchema),
  });

  const { reset, getValues } = form;

  useEffect(() => {
    (async () => {
      try {
        const config = await clubConfigService.fetchClubConfig();
        reset(config);
      } catch (e) {
        console.error("Error al cargar configuración", e);
      }
    })();
  }, [reset]);

  const saveConfig = async () => {
    try {
      const formData = getValues();

      if (logoFile) {
        formData.logoUrl = await clubConfigService.uploadFile(logoFile);
      }

      if (coverFile) {
        formData.portadaURL = await clubConfigService.uploadFile(coverFile);
      }

      await clubConfigService.updateClubConfig(formData);
      alert("¡Configuración guardada exitosamente!");
    } catch (e) {
      console.error("Error al guardar configuración", e);
      alert("Error al guardar configuración");
    }
  };

  return {
    ...form,
    saveConfig,
    logoFile,
    setLogoFile,
    coverFile,
    setCoverFile,
  };
};
