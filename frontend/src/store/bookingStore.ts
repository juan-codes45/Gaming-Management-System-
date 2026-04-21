import {create} from "zustand";
import reqst from "../utils/axios";
import {BookingObj} from "../react-app-env";

interface bookingStoreObj {
    bookings: BookingObj[],
    getBookings: ()=>Promise<void>
}

const bookingStore = create<bookingStoreObj>((set, get)=>({
    bookings: [],

    getBookings: async ()=>{
        await reqst.get("/bookings")
            .then(({data})=>set(prev=>({...prev, bookings: data})))
            .catch(err => {
                throw new Error(err)
            })
    }
}))


export default bookingStore