import { Console, log } from 'console';
import React, { createContext, useEffect, useState } from 'react';

interface Account {
  email: string;
  role: string;
}

interface User {
  id: string;
  name: string;
  lastname: string;
}

interface UserContextType {
  account: Account | null;
  user: User | null;
  reloadUser: () => void;
  loading: boolean;          //estado loading
}

const UserContext = createContext<UserContextType>({
  account: null,
  user: null,
  reloadUser: () => {},
  loading: false,
});

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [account, setAccount] = useState<Account | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);  // <-- estado loading inicial true
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const reloadUser = React.useCallback(async () => {
    setLoading(true);         // <-- comenzar carga
    try {
      const res = await fetch(`${backendUrl}/auth/me`, {
        method: "GET",
        credentials: "include",
      });
      if (!res.ok) throw new Error("No autorizado");
      const data = await res.json();
      setAccount(data.account);
      setUser(data.user);
    } catch (err) {
      console.error("Error obteniendo datos de usuario:", err);
      setAccount(null);
      setUser(null);
    } finally {
      setLoading(false);      // <-- terminar carga
    }
  }, [backendUrl]);

  useEffect(() => {
    window.addEventListener("authChanged", reloadUser);
    reloadUser();
    return () => window.removeEventListener("authChanged", reloadUser);
  }, [reloadUser]);

  return (
    <UserContext.Provider value={{ account, user, reloadUser, loading }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => React.useContext(UserContext);
