import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:3000/auth/logout", {
      method: "GET",
      credentials: "include", // Muy importante para enviar la cookie
    })
      .catch((err) => console.error("Error cerrando sesión:", err))
      .finally(() => {
        localStorage.removeItem("account");
        localStorage.removeItem("user");
        localStorage.removeItem("role");
        console.log("Sesión cerrada y datos eliminados del localStorage");

        window.dispatchEvent(new Event("authChanged"));
        navigate("/");
      });
  }, [navigate]);

  return null;
}
