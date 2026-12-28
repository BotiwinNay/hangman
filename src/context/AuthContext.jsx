import { createContext, useContext, useState } from "react";

const SESSION_KEY = "hangman.username";
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Read the saved session during the first render, so routes never
  // redirect before the session has been checked.
  const [username, setUsername] = useState(
    () => localStorage.getItem(SESSION_KEY) ?? "",
  );

  const login = (name) => {
    localStorage.setItem(SESSION_KEY, name);
    setUsername(name);
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setUsername("");
  };

  return (
    <AuthContext.Provider
      value={{ username, isLoggedIn: username !== "", login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
