// Suponiendo que estés utilizando Tanstack Query (React Query)
import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { getAllAccounts } from "../services/AccountsService";
import { AccountWithUser } from "../schema/AccountSchema";
import { useEffect } from "react";

export function useGetAccounts() {
  return useQuery<AccountWithUser[], Error>({
    queryKey: ['accounts'], // Clave única para la consulta
    queryFn: getAllAccounts, // La función que obtiene los datos
  });
}