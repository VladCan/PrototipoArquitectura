import { Link, useLocation } from "react-router-dom";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function MemberNavbar() {
  const location = useLocation();

  // Simula un rol de usuario (esto lo puedes reemplazar con el estado de tu app, como un contexto o global state)
  const userRole = null; // Cambiar esto a `null` para el estado no autenticado

  const navItems = [
    { name: "Reservas", path: "/reservas" },
    { name: "Eventos", path: "/eventos" },
    { name: "Academias", path: "/academias" },
    { name: "Membresía", path: "/membresia" },
  ];

  return (
    <nav className="w-full bg-white dark:bg-[#0e2a32] shadow-sm">
      <div className="mx-auto max-w-7xl px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          {/* Aquí debería ir el logo como imagen */}
          <span className="text-lg font-semibold text-emerald-700 dark:text-white">Club Bedrock</span>
        </Link>

        {/* Verificar si hay un rol de usuario */}
        {userRole ? (
          // Si el usuario tiene un rol, muestra los links de navegación
          <ul className="flex gap-6 items-center">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={`px-3 py-1 rounded-md text-sm font-medium ${
                    location.pathname === item.path
                      ? "bg-white text-[#0e2a32] dark:bg-[#f3f0ea] dark:text-[#0e2a32]"
                      : "text-gray-600 dark:text-white hover:text-black dark:hover:text-[#b9e0d8]"
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          // Si no hay rol, muestra los botones de Login y Register
          <div className="flex gap-4 items-center">
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-medium border border-[var(--brand)] text-[var(--brand)] rounded-md hover:bg-[var(--brand)] hover:text-white"
            >
              Iniciar sesión
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 text-sm font-medium bg-[var(--brand)] text-white rounded-md hover:bg-[var(--brand)]"
            >
              Registrarse
            </Link>
          </div>
        )}

        {/* Modo oscuro y Avatar (solo si hay un rol de usuario) */}
        {userRole && (
          <div className="flex items-center gap-4">
            <ModeToggle />
            <div className="flex flex-col items-end">
              <span className="text-sm font-medium text-white">Cuenta</span>
              <Link to="/logout" className="text-xs text-gray-300 hover:underline">
                Logout
              </Link>
            </div>
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>US</AvatarFallback>
            </Avatar>
          </div>
        )}
      </div>
    </nav>
  );
}
