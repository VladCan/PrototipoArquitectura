import { FC } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { z } from "zod";
import { accountWithUserSchema, AccountWithUser } from "../schema/AccountSchema";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { format } from 'date-fns';
import { zodResolver } from "@hookform/resolvers/zod";

interface AccountFormProps {
  mode: "register" | "update" | "view";
  initialData?: AccountWithUser;
  onSubmit: (data: AccountWithUser) => void;
}

const roleMap = {
  SPORTS: "Responsable de deportes",
  EVENTS: "Responsable de eventos",
  MEMBERSHIP: "Responsable de membresías",
  ADMIN: "Administrador",
  MEMBER: "Miembro",
  GUEST: "Invitado"
} as const;

const genderMap = {
  MALE: "Masculino",
  FEMALE: "Femenino",
  OTHER: "Otro"
} as const;

export const AccountForm: FC<AccountFormProps> = ({ mode, initialData, onSubmit }) => {
  const isViewMode = mode === "view";
  
  const form = useForm<AccountWithUser>({
    defaultValues: initialData || { account: {}, user: {} },
    resolver: zodResolver(accountWithUserSchema),
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mx-auto w-[600px]">
        {/* Account Fields */}
        <FormField
          control={form.control}
          name="account.email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Correo</FormLabel>
              <FormControl>
                <Input {...field} disabled={isViewMode} placeholder="Correo electrónico" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="account.username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nombre de usuario</FormLabel>
              <FormControl>
                <Input {...field} disabled={isViewMode} placeholder="Nombre de usuario" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {mode !== "update" && (
          <FormField
            control={form.control}
            name="account.password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Contraseña</FormLabel>
                <FormControl>
                  <Input {...field} type="password" disabled={isViewMode} placeholder="Contraseña" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <FormField
          control={form.control}
          name="account.role"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Rol</FormLabel>
              <Select onValueChange={field.onChange} value={field.value} disabled={isViewMode}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un rol">
                      {field.value ? roleMap[field.value as keyof typeof roleMap] : "Elige Rol"}
                    </SelectValue>
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {Object.entries(roleMap).map(([value, label]) => (
                    <SelectItem key={value} value={value}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* User Fields */}
        <FormField
          control={form.control}
          name="user.lastname"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Apellidos</FormLabel>
              <FormControl>
                <Input {...field} disabled={isViewMode} placeholder="Apellidos" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="user.name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nombres</FormLabel>
              <FormControl>
                <Input {...field} disabled={isViewMode} placeholder="Nombres" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="user.documentID"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Documento de Identidad</FormLabel>
              <FormControl>
                <Input {...field} disabled={isViewMode} placeholder="Documento de identidad" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="user.phoneNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Número de teléfono</FormLabel>
              <FormControl>
                <Input {...field} disabled={isViewMode} placeholder="Número de teléfono" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="user.gender"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Género</FormLabel>
              <Select onValueChange={field.onChange} value={field.value} disabled={isViewMode}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona género">
                      {field.value ? genderMap[field.value as keyof typeof genderMap] : null}
                    </SelectValue>
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {Object.entries(genderMap).map(([value, label]) => (
                    <SelectItem key={value} value={value}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="user.birthDate"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Fecha de nacimiento</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={"outline"}
                      disabled={isViewMode}
                      className="w-full justify-start text-left font-normal"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {field.value ? format(new Date(field.value), "PPP") : "Selecciona una fecha"}
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={field.value ? new Date(field.value) : undefined}
                    onSelect={(date) => field.onChange(date?.toISOString())}
                    disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="user.address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Dirección</FormLabel>
              <FormControl>
                <Input {...field} disabled={isViewMode} placeholder="Dirección" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="user.profilePictureURL"
          render={({ field }) => (
            <FormItem>
              <FormLabel>URL de Foto de Perfil</FormLabel>
              <FormControl>
                <Input {...field} disabled={isViewMode} placeholder="URL de foto de perfil" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {initialData?.user?.profilePictureURL && (
          <div className="flex justify-center">
            <img
              src={initialData.user.profilePictureURL}
              className="w-32 h-32 object-cover rounded-full"
              onError={(e) => (e.currentTarget.src = "")}
              alt="Foto de perfil"
            />
          </div>
        )}

        {!isViewMode && (
          <Button type="submit" className="w-full">
            {mode === "register" ? "Registrar Cuenta" : "Actualizar Cuenta"}
          </Button>
        )}
      </form>
    </Form>
  );
};