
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
      const response = await fetch("http://localhost:3000/auth/login", {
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

import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Mail, Lock } from 'lucide-react'

const Login: React.FC = () => {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading]   = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify({ email, password }),
      })
      if (!res.ok) throw new Error('Credenciales incorrectas')
      const data = await res.json()
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.account))
      navigate(`/${data.account.role}`)
    } catch (err: any) {
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-background">
      <div className="auth-card">

        {/* ─── FORM PANEL ─── */}
        <div className="form-panel">
          <form onSubmit={handleSubmit}>
            <h2>Inicio de Sesión</h2>
            <div className="underline" />

            {/* Email */}
            <div className="field">
              <Mail />
              <input
                type="email"
                placeholder="       Correo Electrónico"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password */}
            <div className="field">
              <Lock />
              <input
                type="password"
                placeholder="       Contraseña"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>

            {/* Forgot */}
            <p className="extra text-right">
              <Link to="/forgot-password">¿Olvidaste la contraseña?</Link>
            </p>

            {/* Submit */}
            <button type="submit" disabled={loading}>
              {loading ? 'Cargando' : 'Ingresar'}
            </button>

            {/* Switch */}
            <p className="extra text-center">
              ¿No tienes una cuenta?{' '}
              <Link to="/register">Registrate ahora</Link>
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
  )
}

export default Login



