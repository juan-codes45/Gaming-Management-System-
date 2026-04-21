import React, {useState} from "react";
import reqst from "../utils/axios";
import useNotification from "./useNotification";
import BookingStore from "../store/bookingStore";
import StationStore from "../store/stationStore";


export default function useBooking(){
    const {notify, showError} = useNotification()
    const { getBookings } = BookingStore()
    const {getStations} = StationStore()
    const [form, setForm] = useState({
        stationId: "", name: "", phone: "", dateFrom: "", timeFrom: "",
    })


    const submit = async (action:"booked"|"gaming") => {
        try {
            if(!form.dateFrom || !form.timeFrom ) return notify("All time and date fields are required!")
            let data = form;
            Object.assign(data, {status: action})
            await reqst.post(`/book`, data)
                .then(({data})=>{
                    notify(data.message)
                    getBookings().catch(err =>{})
                    getStations().catch(err =>{})
                })
                .catch(err => showError(err))
        } catch (e: any) {
            showError(e)
        }
    }
    const change = (e:React.ChangeEvent<HTMLInputElement>) => {
        setForm(prev=>({...prev, [e.target.name]:e.target.value}))
    }
    return {form, setForm, change, submit}
}

