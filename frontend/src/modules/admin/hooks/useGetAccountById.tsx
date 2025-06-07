import { useQuery } from "@tanstack/react-query";
import { getAccountById } from "../services/AccountsService";
import { AccountWithUser } from "../schema/AccountSchema";

export function useGetAccountById(accountId:number){
  return useQuery<AccountWithUser, Error>({
    queryKey: ['accounts',accountId],
    queryFn: () => getAccountById(accountId),
});
};