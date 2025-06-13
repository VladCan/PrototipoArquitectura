import { FC } from "react";
import { useForm, Controller } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { SelectItem } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { zodResolver } from "@hookform/resolvers/zod";
import { SelectContent } from "@/components/ui/select";
import { SelectTrigger } from "@/components/ui/select";
import { z } from "zod";
import { accountWithUserSchema, AccountWithUser } from "../schema/AccountSchema";

interface AccountFormProps {
  mode: "register" | "update" | "view";
  initialData?: AccountWithUser;
  onSubmit: (data: AccountWithUser) => void;
}

export const AccountForm: FC<AccountFormProps> = ({ mode, initialData, onSubmit }) => {
  const { control, handleSubmit, formState: { errors } } = useForm<AccountWithUser>({
    defaultValues: initialData || { account: {}, user: {} },  // Aseguramos que tenga valores por defecto
    resolver: zodResolver(accountWithUserSchema),
    mode: "onSubmit",
  });

  const isViewMode = mode === "view";
  const isUpdateMode = mode === "update";
  const isRegisterMode = mode === "register";

  // Helper para los campos del formulario
  
  const renderInput = (name, label: string, disabled: boolean = false) => (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <Input
            {...field}
            id={name}
            disabled={disabled || isViewMode}
            placeholder={label}
          />
        )}
      />
      {errors[name] && <span className="text-red-500">{errors[name]?.message}</span>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mx-auto w-[600px]">
      {/* Account Fields */}
      {renderInput("account.email", "Correo")}
      {renderInput("account.username", "Nombre de usuario")}
      {renderInput("account.password", "Contraseña", !isUpdateMode)}
      
     <div className="space-y-2">
        <Label htmlFor="account.role">Rol</Label>
        <Controller
            control={control}
            name="account.role"
            render={({ field }) => (
            <Select {...field} disabled={isViewMode}>
                <SelectTrigger>
                {mapRole(field.value) || "Elige Rol"}
                </SelectTrigger>
                <SelectContent>
                <SelectItem value="ADMIN">Administrador</SelectItem>
                <SelectItem value="SPORTS">Deportes</SelectItem>
                <SelectItem value="EVENTS">Eventos</SelectItem>
                <SelectItem value="MEMBERSHIP">Membresía</SelectItem>
                <SelectItem value="MEMBER">Miembro</SelectItem>
                <SelectItem value="GUEST">Externo</SelectItem>
                </SelectContent>
            </Select>
            )}
        />
        {errors.account?.role && <span className="text-red-500">{errors.account?.role?.message}</span>}
        </div>

      {/* User Fields */}
      {renderInput("user.lastname", "Apellidos", isViewMode)}
      {renderInput("user.name", "Nombres", isViewMode)}
      {renderInput("user.documentID", "Documento de Identidad", isViewMode)}
      {renderInput("user.phoneNumber", "Número de teléfono", isViewMode)}
      {renderInput("user.birthDate", "Fecha de nacimiento", isViewMode)}
      {renderInput("user.gender", "Género", isViewMode)}
      {renderInput("user.address", "Dirección", isViewMode)}
      {renderInput("user.profilePictureURL", "Url de Foto de Perfil", isViewMode)}
      {/* Mostrar la imagen solo si la URL es válida */}
      <img
        src={initialData.user.profilePictureURL}
        className="w-50 h-50 object-cover rounded-full"
        onError={(e) => {
          const target = e.target as HTMLImageElement;  // Aseguramos que el target es una imagen
          target.src = "";  // Placeholder o en este caso vacío de no haber imagen
        }}
      />
      <Button type="submit" disabled={isViewMode}>
        {isRegisterMode ? "Registrar Cuenta" : isUpdateMode ? "Actualizar Cuenta" : "Vista de Cuenta"}
      </Button>
    </form>
  );
};


function mapRole(role: string) {
  return {
    SPORTS: "Responsable de deportes",
    EVENTS: "Responsable de eventos",
    MEMBERSHIP: "Responsable de membresías",
    ADMIN: "Administrador",
    MEMBER: "Miembro",
    GUEST: "Invitado"
  }[role];
}