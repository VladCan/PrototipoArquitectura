import { data, useNavigate } from "react-router-dom";
import { AccountsTable } from "../components/AccountsTable";
import { useGetAccounts } from "../hooks/useGetAccounts";
import { useLogicalDeleteAccount } from "../hooks/useLogicalDeleteAccount";
import { toast } from 'sonner';
import { Button } from "@/components/ui/button"; // Asegúrate de importar el componente Button de shadcn/ui
import { da } from "date-fns/locale";
import { ErrorAlert } from "../components/ErrorAlert";

import React, { useState } from "react";
import { EditUserForm } from "../components/EditUserForm";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/components/ui/dialog";

export default function AccountsAdmin() {
    const { data: accounts, isLoading, isError, error } = useGetAccounts();
    const { mutate: deleteAccount, isPending: isDeleting } = useLogicalDeleteAccount();
    const navigate = useNavigate();
    const [formValues, setFormValues] = useState<any>(null);

    const handleDelete = (id: number) => {
        if (window.confirm('¿Estás seguro de que deseas desactivar esta cuenta?')) {
            deleteAccount(id, {
                onError: (error) => {
                    toast.error(`Error al desactivar: ${error.message}`);
                }
            });
        }
    };

    // Si está cargando o hubo un error, puedes mostrar un mensaje o un spinner
    if (isLoading) {
        return <div className="text-center">Cargando cuentas...</div>;
    }

    const [openModal, setOpenModal] = useState(false);

    if (accounts?.invalid?.length > 0) {
        return (
            <>
                <ErrorAlert
                    error={{
                        message: "Se encontraron cuentas inválidas.",
                        invalidUsers: accounts.invalid.map((item) => ({
                            user: item.item.user,
                            errors: item.errors,
                        })),
                    }}
                    onFix={(user) => {
                        setFormValues(user);
                        setOpenModal(true);
                    }}
                />

                <Dialog open={openModal} onOpenChange={setOpenModal}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Corregir datos del usuario</DialogTitle>
                        </DialogHeader>
                        {formValues && (
                            <EditUserForm
                                initialData={formValues}
                                onClose={() => setOpenModal(false)}
                            />
                        )}
                    </DialogContent>
                </Dialog>
            </>
        );
    }


    return (
        <div className="min-h-screen px-4 py-6">
            <div className="max-w-screen-xl mx-auto space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl">Cuentas</h1>
                    <Button
                        onClick={() => navigate('/admin/accounts/register')}
                        className="bg-primary hover:bg-primary/90"
                    >
                        Registrar Nueva Cuenta
                    </Button>
                </div>

                <AccountsTable
                    data={accounts?.valid || []}
                    onEdit={(id) => navigate(`/admin/accounts/${id}/edit`)}
                    onDelete={handleDelete}
                    onView={(id: number) => navigate(`/admin/accounts/${id}`)}
                />
            </div>
        </div>
    );
}