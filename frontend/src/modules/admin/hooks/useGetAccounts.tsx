// Suponiendo que estés utilizando Tanstack Query (React Query)
import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { getAllAccounts } from "../services/AccountsService";
import { AccountWithUser } from "../schema/AccountSchema";
import { useEffect } from "react";
import z from "zod";

export function useGetAccounts() {
  return useQuery<{
    valid: AccountWithUser[];
    invalid: { item: AccountWithUser; errors: z.ZodIssue[] }[];
  }, Error>({
    queryKey: ['accounts'],
    queryFn: getAllAccounts,
  });
}
