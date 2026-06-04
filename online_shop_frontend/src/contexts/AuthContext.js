import { createContext, useContext, useEffect, useRef, useState } from "react";

export let AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const timerRef = useRef(null);

  const [isDark, setIsDark] = useState(false);
  
  useEffect(() => {
    setIsDark(localStorage.getItem("isDark") === "true")
  }, [])
  
  useEffect(() => {
    if (isDark) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [isDark]);
  
  const handleToggle = () => {
    setIsDark((prev) => {
      const newValue = !prev;
      localStorage.setItem("isDark", newValue); 
      return newValue;
    });
  };

  useEffect(() => {
    const token = window.localStorage.getItem("token");
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        if (payload.exp * 1000 < Date.now()) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");

          return;
        }
      } catch {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        return;
      }

      fetch("http://localhost/online_shop/public/api/user", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          scheduleTokenRemoval(token);
        });
    }
  }, []);

  const scheduleTokenRemoval = (token) => {
    if (timerRef.current) clearTimeout(timerRef.current);

    const payload = JSON.parse(atob(token.split(".")[1]));
    const expiresIn = payload.exp * 1000 - Date.now();

    if (expiresIn > 0) {
      timerRef.current = setTimeout(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        console.log("Token expired and removed!");
        window.location.href = "/login";
      }, expiresIn);
    }
  };

  const saveTokenAndUser = (token, user) => {
    localStorage.setItem("token", token);
    scheduleTokenRemoval(token);

    localStorage.setItem("user", JSON.stringify(user));
  };

  const login = (token, user) => {
    saveTokenAndUser(token, user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    if (timerRef.current) clearTimeout(timerRef.current);
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider value={{ login, logout, handleToggle, isDark }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  return useContext(AuthContext);
}
