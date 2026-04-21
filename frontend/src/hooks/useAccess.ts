import {create} from "zustand";

interface useAccessObj {
    loggedIn: string|null;
    saveToken: (token: string)=>void;
    removeToken: ()=>void;
}

const useAccess = create<useAccessObj>((set, get)=>({
    loggedIn: sessionStorage.getItem("gamerTk"),

    saveToken: (token)=>{
        sessionStorage.setItem("gamerTk", token)
        set(prev=>({...prev, loggedIn: sessionStorage.getItem("gamerTk")}))
    },
    removeToken: () => {
        sessionStorage.removeItem("gamerTk")
        set(prev=>({...prev, loggedIn: sessionStorage.getItem("gamerTk")}))
    }
}))


export default useAccess;

