import React, { createContext, useState } from "react";

export const AppContext = createContext(null);
const AppContextProvider = (props) => {
    const backendURL = process.env.REACT_APP_BACKEND_URL;
    console.log("Backend URL from env:", backendURL);
  const [token, setToken] = useState("");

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
