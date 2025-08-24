import React, { createContext, useContext, useState } from 'react';

const userContext = createContext();

export const useUserContext = () => useContext(userContext);

export const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const contextValue = { user, setUser };

  return (
    <userContext.Provider value={contextValue}>
      {children}
    </userContext.Provider>
  );
};
