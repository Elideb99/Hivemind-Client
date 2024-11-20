import React, { createContext, useState } from 'react';

// Creazione del contesto
export const AuthContext = createContext();

// Provider del contesto
export const AuthProvider = ({ children }) => {
    //const [username, setUsername] = useState(null); // Stato per lo username
    const[user,setUser]=useState(null);

    const login=(username,password) =>
    {
        setUser({username,password});
    };

    const logout = () =>
    {
        setUser(null);
    };


    return (
        <AuthContext.Provider value={{ user, login, logout }}>
        {children}
      </AuthContext.Provider>
        /*<AuthContext.Provider value={{ username, setUsername }}>
            {children}
        </AuthContext.Provider>*/
    );
};
