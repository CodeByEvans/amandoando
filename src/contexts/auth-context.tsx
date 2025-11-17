"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import axios, { type AxiosResponse, type AxiosError } from "axios";

// Tipos para el usuario y autenticación
interface User {
  id: string;
  username: string;
  email: string;
  role: "admin" | "user" | "moderator";
  createdAt: string;
  lastLogin?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<AuthResult>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<boolean>;
}

interface LoginCredentials {
  username: string;
  password: string;
}

interface AuthResult {
  success: boolean;
  message: string;
  user?: User;
}

// Configuración de Axios para HTTP-Only cookies
const axiosConfig = {
  baseURL: process.env.NEXT_PUBLIC_API_URL || "/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // CRÍTICO: Para enviar cookies automáticamente
};

// Crear instancia de Axios
const apiClient = axios.create(axiosConfig);

// Interceptor para responses - manejo de errores de autenticación
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Limpia estado si quieres, pero no redirijas automáticamente
      // Por ejemplo, podrías emitir un evento o usar un callback
      console.warn("Usuario no autenticado");
    }
    return Promise.reject(error);
  }
);

// API Class simplificada para HTTP-Only
class AuthAPI {
  static async login(credentials: LoginCredentials): Promise<AuthResult> {
    try {
      if (!credentials.username || !credentials.password) {
        return {
          success: false,
          message: "Username y password son requeridos",
        };
      }

      const response: AxiosResponse = await apiClient.post("/auth/login", {
        username: credentials.username.trim(),
        password: credentials.password,
      });

      const { data } = response;

      return {
        success: data.success,
        message: "Login exitoso",
        user: {
          id: data.admin.id,
          username: data.admin.username,
          email: data.admin.email,
          role: data.admin.role,
          createdAt: data.admin.createdAt,
          lastLogin: data.admin.lastLogin,
        },
      };
    } catch (error) {
      const axiosError = error as AxiosError<{ error: string }>;

      let errorMessage = "Error de conexión";

      if (axiosError.response?.status === 400) {
        errorMessage = "Datos inválidos";
      } else if (axiosError.response?.status === 401) {
        errorMessage = "Credenciales incorrectas";
      } else if (axiosError.response?.data?.error) {
        errorMessage = axiosError.response.data.error;
      }

      return {
        success: false,
        message: errorMessage,
      };
    }
  }

  static async logout(): Promise<void> {
    try {
      await apiClient.post("/auth/logout");
    } catch (error) {
      console.error("Error en logout:", error);
    }
    // Las cookies se limpian automáticamente por el servidor
  }

  static async getCurrentUser(): Promise<User | null> {
    try {
      const response: AxiosResponse = await apiClient.get("/auth/me");

      // Ajusta según tu respuesta del backend
      const admin = response.data.admin || response.data.user;

      return {
        id: admin.id,
        username: admin.username,
        email: admin.email,
        role: admin.role,
        createdAt: admin.createdAt,
        lastLogin: admin.lastLogin,
      };
    } catch (error) {
      return null;
    }
  }

  static async checkAuth(): Promise<boolean> {
    try {
      await apiClient.get("/auth/verify"); // Endpoint simple para verificar auth
      return true;
    } catch (error) {
      return false;
    }
  }
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isAuthenticated = !!user;

  // Inicializar autenticación al cargar
  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      setIsLoading(true);
      const currentUser = await AuthAPI.getCurrentUser();
      setUser(currentUser);
    } catch (error) {
      console.error("Error inicializando auth:", error);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (credentials: LoginCredentials): Promise<AuthResult> => {
    try {
      setIsLoading(true);
      const result = await AuthAPI.login(credentials);

      if (result.success && result.user) {
        setUser(result.user);
      }

      return result;
    } catch (error) {
      console.error("Error en login:", error);
      return {
        success: false,
        message: "Error interno. Intenta de nuevo.",
      };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async (): Promise<void> => {
    try {
      setIsLoading(true);
      await AuthAPI.logout();
      setUser(null);
    } catch (error) {
      console.error("Error en logout:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const checkAuth = async (): Promise<boolean> => {
    try {
      const isValid = await AuthAPI.checkAuth();
      if (!isValid && user) {
        setUser(null);
      }
      return isValid;
    } catch (error) {
      return false;
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    checkAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return context;
}

// Hook para permisos (simplificado)
export function usePermissions() {
  const { user } = useAuth();

  const hasRole = (role: User["role"]): boolean => {
    return user?.role === role;
  };

  const isAdmin = (): boolean => hasRole("admin");
  const isModerator = (): boolean => hasRole("moderator");

  return { hasRole, isAdmin, isModerator };
}

// Componente para proteger rutas
interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole?: User["role"];
  fallback?: ReactNode;
}

export function ProtectedRoute({
  children,
  requiredRole,
  fallback = <div>No tienes permisos para ver esta página</div>,
}: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return <div>Cargando...</div>;
  }

  if (!isAuthenticated) {
    return <div>Debes iniciar sesión para ver esta página</div>;
  }

  if (requiredRole && user?.role !== requiredRole) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}

// Export simplificado para requests autenticados
export const authRequest = apiClient;
