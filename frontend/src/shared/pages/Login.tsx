import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { CredentialResponse, GoogleLogin } from "@react-oauth/google";
import { Label } from "@/components/ui/label"; // ← asegúrate de que existan
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

/* const roleRoutes: Record<string, string> = {
  admin: "/",
  member: "/",
  guest: "/",
  events: "/",
  sports: "/",
  membership: "/"
}; */

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    console.log('VITE_BACKEND_URL:', import.meta.env.VITE_BACKEND_URL);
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
      //localStorage.setItem("token", data.token);
      //localStorage.setItem("account", JSON.stringify(data.account));
      //localStorage.setItem("user", JSON.stringify(data.user));
      const meRes = await fetch("http://localhost:3000/auth/me", {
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
        /* navigate(roleRoutes[data.account.role.toLowerCase()] || "/"); */
        navigate("/");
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
  const handleGoogleLoginSuccess = async (credentialResponse: CredentialResponse) => {
    console.log("✅ Google credential recibida:", credentialResponse);

    try {
      console.log("📡 Enviando credential al backend...");
      const res = await fetch("http://localhost:3000/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          credentialResponse,
        }),
      });

      console.log("🔁 Respuesta de /auth/google:", res.status);

      if (!res.ok) throw new Error("❌ Error al iniciar sesión con Google");

      console.log("📡 Solicitando datos del usuario desde /auth/me...");
      const meRes = await fetch("http://localhost:3000/auth/me", {
        method: "GET",
        credentials: "include",
      });

      console.log("🔁 Respuesta de /auth/me:", meRes.status);

      if (!meRes.ok) throw new Error("❌ No se pudo obtener el usuario");

      const userData = await meRes.json();
      console.log("👤 Datos del usuario:", userData);

      const { account } = userData;

      window.dispatchEvent(new Event("authChanged"));
      console.log("🔔 Evento 'authChanged' despachado");

      if (account.role === "GUEST") {
        console.log("🚪 Usuario con rol GUEST, redirigiendo a registro...");
        navigate(`/register/form`);
      } else {
        console.log("🏠 Usuario autenticado, redirigiendo a inicio...");
        navigate(`/`);
      }
    } catch (error) {
      console.error("🔥 Error al iniciar con Google:", error);
      alert("Error con Google");
    }
  };

  const handleGoogleLoginError = () => {
    console.log("❌ Falló el inicio con Google");
    alert("Falló el inicio con Google");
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
                onSuccess={handleGoogleLoginSuccess}
                onError={handleGoogleLoginError}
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
