import { FC, useEffect, useState } from "react";
import { useGetAccountById } from "../hooks/useGetAccountById";
import { AccountForm } from "../components/AccountForm"; 
import { AccountWithUser } from "../schema/AccountSchema";
import { Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import { useUpdateAccount } from "../hooks/useUpdateAccount";
import { toast } from "sonner";


const AccountPageAdmin: FC = () => {
    const { accountId } = useParams<{ accountId: string }>(); // El tipo puede ser string por defecto
    const location = useLocation();
    const navigate = useNavigate();
    const isEditMode = location.pathname.endsWith("/edit");

    if (!accountId) {
        return <div>Error: No se proporcionó un ID de cuenta.</div>;
    }
    const id = Number(accountId);
  // Estado para almacenar los datos de la cuenta
  const { data, isLoading, error } = useGetAccountById(id);
  const { mutate: update, isPending } = useUpdateAccount();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error || !data) {
    return <div>Error loading account data.</div>;
  }

  const accountData: AccountWithUser = data;

  return (
    <div>
      <h1 className="text-center text-2xl m-4">Detalles de la cuenta</h1>
      {/* Aquí estamos pasando los datos obtenidos de la API como initialData */}
      <AccountForm 
        mode={isEditMode ? "update" : "view"}
        initialData={accountData} 
         onSubmit={(formData) => {
          console.log("click!");
          if (isEditMode) {
            console.log("data del form: ", formData);
            update(
              { accountId: id, formData },
              {
                onSuccess: () => {
                  toast.success("Cuenta actualizada correctamente");
                  navigate(`/admin/accounts`);
                },
                onError: (error) => {
                  toast.error("Error al actualizar la cuenta: " + error.message);
                },
              }
            );
          }
        }}
      />
    </div>
  );
};

export default AccountPageAdmin;