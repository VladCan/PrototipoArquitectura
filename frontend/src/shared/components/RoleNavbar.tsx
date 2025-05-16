import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const NAV_ITEMS_USER = [
  { name: "Reservas", path: "/reservas" },
  { name: "Eventos", path: "/eventos" },
  { name: "Academias", path: "/academias" },
  { name: "Membresía", path: "/membresia" },
];

const TEXTS = {
  accountLabel: "Cuenta",
  logout: "Logout",
  login: "Iniciar sesión",
  register: "Registrarse",
};

function getNavLinkClasses(isActive: boolean) {
  if (isActive) {
    return "bg-white text-[#0e2a32] dark:bg-[#f3f0ea] dark:text-[#0e2a32] px-3 py-1 rounded-md text-sm font-medium";
  }
  return "text-gray-600 dark:text-white hover:text-black dark:hover:text-[#b9e0d8] px-3 py-1 rounded-md text-sm font-medium";
}

export default function RoleNavbar() {
  const location = useLocation();
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    const onAuthChanged = () => {
      const accountStr = localStorage.getItem("account");
      if (accountStr) {
        const account = JSON.parse(accountStr);
        setUserRole(account.role);
      } else {
        setUserRole(null);
      }
    };
    window.addEventListener("authChanged", onAuthChanged);
    onAuthChanged();
    return () => window.removeEventListener("authChanged", onAuthChanged);
  }, []);

  const avatarUrl = "https://github.com/shadcn.png";

  return (
    <div className="flex items-center gap-6">
      {/* NAV SEGÚN ROL */}
      {!userRole && (
        <>
          <Link
            to="/login"
            className="px-4 py-2 text-sm font-medium border border-[var(--brand)] text-[var(--brand)] rounded-md hover:bg-[var(--brand)] hover:text-white"
          >
            {TEXTS.login}
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 text-sm font-medium bg-[var(--brand)] text-white rounded-md hover:bg-[var(--brand)]"
          >
            {TEXTS.register}
          </Link>
        </>
      )}

      {userRole === "USER" && (
        <ul className="flex gap-4 items-center">
          {NAV_ITEMS_USER.map(({ name, path }) => (
            <li key={name}>
              <Link
                to={path}
                className={getNavLinkClasses(location.pathname === path)}
              >
                {name}
              </Link>
            </li>
          ))}
        </ul>
      )}

      {(userRole === "ADMIN" || userRole === "EMPLOYEE") && (
        <div className="text-sm text-gray-800 dark:text-white font-medium">
          Panel de administración
        </div>
      )}

      {/* CUENTA + TOGGLE */}
      <div className="flex items-center gap-4">
        {userRole && (
          <>
            <div className="flex flex-col items-end">
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {TEXTS.accountLabel}
              </span>
              <Link
                to="/logout"
                className="text-xs text-gray-600 hover:underline dark:text-gray-300 dark:hover:text-white"
              >
                {TEXTS.logout}
              </Link>
            </div>
            <Avatar>
              <AvatarImage src={avatarUrl} />
              <AvatarFallback>US</AvatarFallback>
            </Avatar>
          </>
        )}
        <ModeToggle />
      </div>
    </div>
  );
}
