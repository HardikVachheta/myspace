import React, {createContext,useContext,useEffect,useState} from 'react';
import api from '../services/api';
const AuthContext=createContext(null);
export function AuthProvider({children}){const [user,setUser]=useState(null);const [loading,setLoading]=useState(true);useEffect(()=>{if(localStorage.getItem('myspace_token'))api.get('/auth/me').then(r=>setUser(r.data.user)).catch(()=>localStorage.removeItem('myspace_token')).finally(()=>setLoading(false));else setLoading(false);},[]);const login=(data)=>{localStorage.setItem('myspace_token',data.token);setUser(data.user)};const logout=()=>{localStorage.removeItem('myspace_token');setUser(null)};return <AuthContext.Provider value={{user,loading,login,logout}}>{children}</AuthContext.Provider>}
export const useAuth=()=>useContext(AuthContext);
