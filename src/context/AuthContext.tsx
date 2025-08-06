import React, {
  createContext,
  useState,
  useEffect,
  useContext,
  type ReactNode,
} from "react";
// import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import axios from "../api/axios";

// Define the shape of our user data
interface User {
  id: string;
  email: string;
  role: "admin" | "user";
}

// Define the shape of the context's state and functions
interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (token: string, user: User) => void;
  logout: () => void;
}

// Create the context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Define the props for the provider
interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token") || null
  );
  const navigate = useNavigate();

  // Axios Interceptor
  // This will automatically attach the JWT token to every API request
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${localStorage.getItem("token")}`;
    } else {
      delete axios.defaults.headers.common["Authorization"];
    }
  }, [token]);

  // Decode the token and set user data on mount or when token changes
  // useEffect(() => {
  //   if (token) {
  //     try {
  //       const decodedToken = jwtDecode<User>(token);
  //       setUser(decodedToken);
  //     } catch (error) {
  //       console.error("Invalid token:", error);
  //       setToken(null);
  //       localStorage.removeItem("token");
  //       setUser(null);
  //       navigate("/login");
  //     }
  //   } else {
  //     setUser(null);
  //   }
  // }, [token, navigate]);

  const login = (jwtToken: string, user: User) => {
    localStorage.setItem("token", jwtToken);
    setToken(jwtToken);
    setUser(user);
    // Redirect to the dashboard after successful login
    navigate("/dashboard");
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    // Redirect to the home page after logging out
    navigate("/");
  };

  const value = {
    user,
    token,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to use the Auth Context
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
