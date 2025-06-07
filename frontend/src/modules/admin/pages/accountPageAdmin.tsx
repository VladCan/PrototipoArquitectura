import { FC, useEffect, useState } from "react";
import { useGetAccountById } from "../hooks/useGetAccountById";
import { AccountForm } from "../components/AccountForm"; 
import { AccountWithUser } from "../schema/AccountSchema";
import { useParams } from "react-router-dom";


const AccountPageAdmin: FC = () => {
    const { accountId } = useParams<{ accountId: string }>(); // El tipo puede ser string por defecto

    // Verifica si el accountId es válido
    if (!accountId) {
        return <div>Error: No se proporcionó un ID de cuenta.</div>;
    }
  // Estado para almacenar los datos de la cuenta
  const { data, isLoading, error } = useGetAccountById(Number(accountId));
  
  // Asegúrate de que los datos estén listos antes de renderizar el formulario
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
        mode="view" // Le decimos que está en modo vista
        initialData={accountData} 
        onSubmit={(data) => console.log(data)} // Este es solo un ejemplo, ya que no se puede editar en ViewMode
      />
    </div>
  );
};

export default AccountPageAdmin;