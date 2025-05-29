import { useEffect } from "react";
import { useClubConfig } from "@/modules/admin/hooks/useClubConfig";

export default function TitleSetter() {
  const { config } = useClubConfig();

  useEffect(() => {
    if (config?.name) {
      document.title = config.name;
    }

    if (config?.logoUrl) {
      const favicon = document.querySelector("link[rel='icon']") as HTMLLinkElement;
      if (favicon) {
        favicon.href = config?.logoUrl
      }
    }
  }, [config]);

  return null;
}
