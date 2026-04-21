import {useState} from "react";
import useNotification from "../hooks/useNotification";


export default function Notification(){
    const {notification} = useNotification();

    if (!notification) return <></>
    return <div className={"min-[300px] min-h-[10vh] left-0 right-0 top-1 w-max m-auto p-5 fixed bg-blue-950 z-[500] text-white "}>
        <span className={"text-2xl"}>Notification</span>
        <p>{notification}</p>
    </div>
}

