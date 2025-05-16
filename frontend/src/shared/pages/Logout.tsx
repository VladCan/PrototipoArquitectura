import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    // Borra todo lo que usas para sesión
    localStorage.removeItem("token");
    localStorage.removeItem("account");
    localStorage.removeItem("user");
    localStorage.removeItem("role");

    // Dispara evento de cambio de sesión
    window.dispatchEvent(new Event("authChanged"));

    // Redirige al home
    navigate("/");
  }, [navigate]);

  return null; //No renderiza nada
}
