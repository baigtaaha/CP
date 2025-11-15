import React, { createContext, useState, useEffect } from "react";

export const AppContext = createContext(null);
const AppContextProvider = (props) => {
  const backendURL = process.env.REACT_APP_BACKEND_URL;
  console.log("Backend URL from env:", backendURL);
  // Load token from localStorage on first load
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");

  // Sync token state to localStorage
  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);
  const contextValue = {
    backendURL,
    token,
    setToken,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {props.children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
