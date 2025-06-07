import { useNavigate } from "react-router-dom";
import { AccountsTable } from "../components/AccountsTable";
import { useGetAccounts } from "../hooks/useGetAccounts";


export default function AccountsAdmin() {
    const { data: accounts, isLoading, isError, error } = useGetAccounts();
    const navigate = useNavigate();
    
  // Si está cargando o hubo un error, puedes mostrar un mensaje o un spinner
    if (isLoading) {
        return <div className="text-center">Cargando cuentas...</div>;
    }

    if (isError) {
        return <div className="text-center">Hubo un error: {error?.message}</div>;
    }

    return (
        <div className="min-h-screen px-4 py-6">
        <div className="max-w-screen-xl mx-auto space-y-6">
            <h1 className='text-2xl text-center'>Cuentas</h1>
            <AccountsTable data={accounts} onEdit={function (id: number): void {
                    throw new Error("Function not implemented.");
                } } onDelete={function (id: number): void {
                    throw new Error("Function not implemented.");
                } }
                onView={function(id:number):void{navigate(`/admin/accounts/${id}`)}}
                />
        </div>
        </div>
    );
}
