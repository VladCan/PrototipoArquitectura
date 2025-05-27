import React, { createContext, useEffect, useState } from 'react';

interface UserContextType {
  role: string | null;
  reloadRole: () => void;
}

const UserContext = createContext<UserContextType>({
  role: null,
  reloadRole: () => {},
});

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [role, setRole] = useState<string | null>(null);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  console.log(backendUrl)
  const reloadRole = React.useCallback(async () => {
    try {
      const res = await fetch(`${backendUrl}/auth/me`, {
        method: "GET",
        credentials: "include", // Muy importante para enviar la cookie
      });

      if (!res.ok) throw new Error("No autorizado");

      const data = await res.json();
      setRole(data.account.role);
    } catch (err) {
      console.error("Error obteniendo el rol:", err);
      setRole(null);
    }
  }, [backendUrl]);

  useEffect(() => {
    const onAuthChanged = () => reloadRole();
    window.addEventListener("authChanged", onAuthChanged);
    reloadRole();
    return () => window.removeEventListener("authChanged", onAuthChanged);
  }, [reloadRole]);

  return (
    <UserContext.Provider value={{ role, reloadRole }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => React.useContext(UserContext);
