import useAccess from "../hooks/useAccess";
import {useEffect} from "react";
import {useNavigate} from "react-router-dom";


export default function LogoutPage(){
    const { loggedIn, removeToken } = useAccess()
    const navigate = useNavigate();

    useEffect(()=>{
        if(loggedIn) {
            removeToken()
        }
        setTimeout(()=>navigate("/"), 3000)
    }, [])
    return <></>
}

