/*
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_BACKEND_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error("Credenciales incorrectas");
      }

      const data = await response.json();

      // Guarda el token y la cuenta
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.account)); // ahora es account, no user

      // Redirige según el rol
      switch (data.account.role) {
        case "employee":
          navigate("/employee");
          break;
        case "member":
          navigate("/member");
          break;
        case "guest":
          navigate("/guest");
          break;
        default:
          alert("Rol no reconocido");
      }

    } catch (error: unknown) {
      if (error instanceof Error) {
        alert(error.message || "Error al iniciar sesión");
      } else {
        alert("Error desconocido al iniciar sesión");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-900">
      <form onSubmit={handleLogin} className="bg-white dark:bg-gray-800 p-8 rounded shadow-md w-full max-w-md space-y-4">
        <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-gray-100">Iniciar sesión</h2>
        
        <div>
          <Label htmlFor="email">Correo electrónico</Label>
          <Input
            id="email"
            type="email"
            placeholder="tucorreo@ejemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <Label htmlFor="password">Contraseña</Label>
          <Input
            id="password"
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Ingresando..." : "Ingresar"}
        </Button>
      </form>
    </div>
  );
};

export default Login;
*/

import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { GoogleLogin } from "@react-oauth/google";
import { Label } from "@/components/ui/label"; // ← asegúrate de que existan
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

/*const roleRoutes: Record<string, string> = {
  admin: "/",
  member: "/employee-membership/dashboard",
  guest: "/",
  events: "/",
  sports: "/",
  membership: "/"
};*/

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/auth/login`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) throw new Error("Credenciales incorrectas");
      //comentario que valida que si hicimos login
      const data = await res.json();
      console.log("Login exitoso:", data);
      const meRes = await fetch(`${import.meta.env.VITE_BACKEND_URL}/auth/me`, {
        method: "GET",
        credentials: "include", // ← muy importante
      });

      if (!meRes.ok) throw new Error("No se pudo obtener el usuario");

      const userData = await meRes.json();
      const { account } = userData;
      window.dispatchEvent(new Event("authChanged"));
      if (account.role === "GUEST") {
        navigate(`/register/form`);
      } else
        /*navigate(roleRoutes[data.account.role.toLowerCase()] || "/");*/
        if(await memberPaidFirstFee()) //si ya pagó
          
          navigate("/");
        else{ //si aun no pagó
            navigate("/first-payment");
        }
    } catch (err: unknown) {
      if (err instanceof Error) {
        alert(err.message);
      } else {
        alert("Ocurrió un error desconocido");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-background">
      <div className="auth-card">
        {/* ─── FORM PANEL ─── */}
        <div className="form-panel">
          <h2 className="text-3xl font-bold text-[var(--text-light:] mb-6">
            Inicio de Sesión
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Botón de Google */}
            <div className="flex justify-center">
              <GoogleLogin
                onSuccess={async (credentialResponse) => {
                  try {
                    const res = await fetch(
                      `${import.meta.env.VITE_BACKEND_URL}/auth/google`,
                      {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        credentials: "include",
                        body: JSON.stringify({
                          credential: credentialResponse.credential,
                        }),
                      }
                    );

                    if (!res.ok)
                      throw new Error("Error al iniciar sesión con Google");
                    const meRes = await fetch(`${import.meta.env.VITE_BACKEND_URL}/auth/me`, {
                      method: "GET",
                      credentials: "include",
                    });

                    if (!meRes.ok)
                      throw new Error("No se pudo obtener el usuario");

                    const userData = await meRes.json();
                    const { account } = userData;

                    window.dispatchEvent(new Event("authChanged"));
                    if (account.role === "GUEST") {
                      navigate(`/register/form`);
                    } else {

                      if(await memberPaidFirstFee()){ //si pagó, pasa nomás
                        navigate(`/`);
                      }else{
                        navigate(`/first-payment`);
                      }
                      
                    }
                  } catch (error) {
                    console.error("Error al iniciar con Google:", error);
                    alert("Error con Google");
                  }
                }}
                onError={() => {
                  console.log("Login Failed");
                  alert("Falló el inicio con Google");
                }}
              />
            </div>
            {/* Email */}
            <div>
              <Label htmlFor="email">Correo electrónico</Label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="pl-10 bg-gray-100"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <Label htmlFor="password">Contraseña</Label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="pl-10 pr-10 bg-gray-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label={
                    showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                  }
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Forgot */}
            <p className="text-sm text-right">
              <Link
                to="/forgot-password"
                className="text-[var(--brand)] hover:underline"
              >
                ¿Olvidaste la contraseña?
              </Link>
            </p>

            {/* Submit */}
            <Button
              type="submit"
              className="w-full py-3 bg-[var(--brand)] text-white rounded-full hover:bg-[var(--brand-light)] transition"
              disabled={loading}
            >
              {loading ? "Ingresando…" : "Ingresar"}
            </Button>

            {/* Switch */}
            <p className="text-sm text-center">
              ¿No tienes una cuenta?{" "}
              <Link
                to="/register"
                className="text-[var(--brand)] hover:underline"
              >
                Regístrate ahora
              </Link>
            </p>
          </form>
        </div>

        {/* ─── MEDIA PANEL ─── */}
        <div className="media-panel">
          <video src="/videos/login.mp4" autoPlay loop muted />
          <div className="media-overlay">
            <h2 className="text-5xl md:text-6xl font-extrabold text-white mb-4">
              Cada amigo es una nueva aventura.
            </h2>
            <p className="text-xl md:text-2xl font-bold text-white/90 mb-6">
              Conectémonos
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login; // ← sin coma

async function  memberPaidFirstFee() :Promise<boolean> {
  try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/members/first-payment`, {
        method: "GET",
        credentials: "include",
        //headers: { "Content-Type": "application/json" },
      });
      console.log("res: ",res)
      
      if (!res.ok) throw new Error("Error");

      const data = await res.json();
      console.log("data: ",data)
      console.log("return : ",data.paid)
      return data.paid ;
    } catch (err: unknown) {
      if (err instanceof Error) {
        alert(err.message + " pero te dejaré pasar, por ahora");
      } else {
        alert("Ocurrió un error desconocido, pero te dejaré pasar, por ahora");
      }
      
    } finally {
      //  return true; //por que está comentado???-Ariel
     // throw new Error("No se pudo determinar si pagó o no la cuota de ingreso");
    }
}

