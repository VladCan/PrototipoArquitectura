// src/hooks/useUpdateAccount.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateAccount } from "../services/AccountsService";
import { accountWithUserSchema, AccountWithUser, updateAccountSchema, UpdateAccountInput } from "../schema/AccountSchema";
import type { z } from "zod";

type Variables = {
  accountId: number;
  formData: AccountWithUser;
};

export function useUpdateAccount() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ accountId, formData }:Variables) => {
    //console.log("[Hook] formData recibido:", formData);

    try {
        const updates = updateAccountSchema.parse({auth:formData.account});
        //console.log("[Hook] updates parseados:", updates); // ← Solo si pasa
        return updateAccount(accountId, updates);
    } catch (error) {
        console.error("[Zod] Falló el parseo de formData:", error);
        throw error; // <- Deja que React Query lo capture también
    }
    },

    onSuccess: (updatedAccount, variables) => {
      // 1. Actualiza la cuenta específica en caché
      queryClient.setQueryData(["accounts", variables.accountId], updatedAccount);

      // 2. Refresca la lista completa si es necesario
      queryClient.invalidateQueries({ queryKey: ["accounts"] });
    },

    onError: (error) => {
      console.error("Hook dice Error al actualizar la cuenta:", error.message);
    },
  });
}
