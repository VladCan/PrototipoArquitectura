// src/hooks/useUpdateAccount.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateAccount } from "../services/AccountsService";
import { updateAccountInputWithUser, UpdateAccountInputWithUser} from "../schema/AccountSchema";

type Variables = {
  accountId: number;
  formData: UpdateAccountInputWithUser;
};

export function useUpdateAccount() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ accountId, formData }:Variables) => {
    //console.log("[Hook] formData recibido:", formData);

    try {
        const updates = updateAccountInputWithUser.parse({formData});
        if(!updates.auth?.id) {
            throw new Error("El ID de la cuenta no está presente en los datos de actualización.");
        }
        accountId = updates.auth.id; // Extrae el ID del objeto formData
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
