// src/hooks/useRegisterAccount.ts
import { useMutation } from "@tanstack/react-query";
import { registerAccount } from "../services/AccountsService";
import { registerAccountSchema, RegisterAccountInput, AccountWithUser } from "../schema/AccountSchema";
import type { z } from "zod";
import { toast } from "sonner";

export function useRegisterAccount() {
  return useMutation({
    mutationFn: (registerData:AccountWithUser) => {
      //console.log("[Hook] Datos de registro recibidos:", registerData);

      try {
        const parsedData = registerAccountSchema.parse({auth:registerData.account,user:registerData.user});
        //console.log("[Hook] Datos parseados para registro:", parsedData);
        return registerAccount(parsedData);
      } catch (error) {
        console.error("[Zod] Falló el parseo de los datos de registro:", error);
        throw error;
      }
    },

    onError: (error: Error) => {
      console.error(`Hook dice Error al registrar la cuenta: ${error.message}`);
    },

    onSuccess: (data) => {
      //console.log("Registro exitoso:", data);
    },
  });
}