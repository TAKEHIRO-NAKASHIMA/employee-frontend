import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { jwtDecode } from "jwt-decode";

type AuthContextType = {
  token: string | null;
  email: string | null;
  role: "ADMIN" | "USER" | null;
  isAuthenticated: boolean;
  login: (token: string) => void;
  logout: () => void;
};

type DecodedToken = {
  sub: string;
  role: "ADMIN" | "USER";
  exp: number;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type Props = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: Props) => {
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem("token");
  });

  const getRoleFromToken = (token: string | null): "ADMIN" | "USER" | null => {
    if (!token) return null;

    try {
      const decoded = jwtDecode<DecodedToken>(token);
      return decoded.role;
    } catch {
      return null;
    }
  };
  const getEmailFromToken = (token: string | null): string | null => {
  if (!token) return null;

  try {
    const decoded = jwtDecode<DecodedToken>(token);
    return decoded.sub;
  } catch {
    return null;
  }
    };

  const role = getRoleFromToken(token);
  const email = getEmailFromToken(token);
  const login = (token: string) => {
    localStorage.setItem("token", token);
    setToken(token);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider
      value={{
        token,
        role,
        email,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};