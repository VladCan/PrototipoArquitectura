import React, { createContext, useContext, useEffect, useState } from 'react';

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

  const reloadRole = () => {
    const accountStr = localStorage.getItem("account");
    if (accountStr) {
      const account = JSON.parse(accountStr);
      setRole(account.role);
    } else {
      setRole(null);
    }
  };

  useEffect(() => {
    const onAuthChanged = () => reloadRole();
    window.addEventListener("authChanged", onAuthChanged);
    reloadRole();
    return () => window.removeEventListener("authChanged", onAuthChanged);
  }, []);

  return (
    <UserContext.Provider value={{ role, reloadRole }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
