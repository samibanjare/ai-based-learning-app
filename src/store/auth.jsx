import {createContext, useContext} from "react";

export const AuthContext = createContext();//context 

export const AuthProvider = ({children})=>{ //provider

    const storeTokenInLS =(accessToken)=>{
        return localStorage.setItem('token', accessToken);
    }; 
    return <AuthContext.Provider value={{storeTokenInLS}}>
        {children}
    </AuthContext.Provider>
}

export const useAuth =()=>{
    const authContextValue = useContext(AuthContext);
    if(!authContextValue){
        throw new Error("useAuth used outside of the provider");
    }
    return authContextValue;
}

