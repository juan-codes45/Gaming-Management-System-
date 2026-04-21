import {create} from "zustand";
import {AxiosError} from "axios";

interface useNotificationObj {
    notification: string;
    notify: (notification: string) => void;
    showError: (err: Error | AxiosError) =>void;
}


const useNotification = create<useNotificationObj>((set, get)=>({
    notification: "",
    notify: (notification) => {
        set(prev=>({...prev, notification: notification}))
        setTimeout(()=>{
            set(prev=>({...prev, notification: ""}))
        }, 3000)
    },
    showError: (err)=>{
        if(err instanceof AxiosError && err.isAxiosError) {
            set(prev=>({...prev, notification: err.response?.data.message}))
        }else set(prev=>({...prev, notification: err.message}))
        setTimeout(()=>{
            set(prev=>({...prev, notification: ""}))
        }, 3000)
    }
}))


export default useNotification;
