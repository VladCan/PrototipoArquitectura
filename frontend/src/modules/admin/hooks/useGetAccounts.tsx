// Suponiendo que estés utilizando Tanstack Query (React Query)
import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { getAllAccounts } from "../services/AccountsService";
import { AccountWithUser } from "../schema/AccountSchema";
import { useEffect } from "react";

export function useGetAccounts() {
  const query = useQuery({
    queryKey: ['accounts'],
    queryFn: getAllAccounts,
  });

  useEffect(() => {
    if (query.error) {
      console.error("❌ Error al obtener las cuentas:", query.error.message);
    }
  }, [query.error]);

  return query;
}