import RoleNavbar from "./RoleNavbar";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex bg-[var(--bg-light)] dark:bg-[var(--bg-dark)]">
      {/* Logo: fondo igual al body */}
      <div className="flex items-center px-6 py-4">
        <Link to="/" className="text-lg font-bold text-emerald-700 dark:text-white">
          Club Bedrock
        </Link>
      </div>

      {/* Espacio en medio */}
      <div className="flex-1 bg-transparent" />

      {/* Navbar: pegada derecha con borde izquierdo redondeado */}
      <div className="bg-white dark:bg-[#0e2a32] shadow-sm px-6 py-4 rounded-bl-2xl min-h-[72px] flex items-center">
        <RoleNavbar />
      </div>
    </header>
  );
}
