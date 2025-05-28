import { useUser } from "../context/UserContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, User, ShieldCheck, Lock, Link2 } from "lucide-react";

export default function AccountPage() {
  const { account, user, loading } = useUser();

  if (loading) return <p className="text-center">Cargando datos...</p>;
  if (!account || !user) return <p className="text-center">No estás autenticado.</p>;

  // Simulación: cuenta está vinculada a Google si email termina en @gmail.com
  const isGoogleLinked = account.email.endsWith("@gmail.com");

  return (
    <div className="max-w-md mx-auto mt-10">
      <Card className="p-6 space-y-4">
        <h2 className="text-xl font-semibold">Tu perfil</h2>

        <div className="flex items-center gap-3">
          <User className="w-5 h-5" />
          <span>{user.name} {user.lastname}</span>
        </div>

        <div className="flex items-center gap-3">
          <Mail className="w-5 h-5" />
          <span>{account.email}</span>
        </div>

        <div className="flex items-center gap-3">
          <ShieldCheck className="w-5 h-5" />
          <span>{account.role}</span>
        </div>

        <div className="flex items-center gap-3">
          <Lock className="w-5 h-5" />
          <Button variant="outline" disabled onClick={() => alert("Próximamente")}>
            Cambiar contraseña
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <Link2 className="w-5 h-5" />
          {isGoogleLinked ? (
            <span>Vinculado con Google</span>
          ) : (
            <Button variant="secondary" onClick={() => alert("Función de vinculación próximamente")}>
              Vincular con Google
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
