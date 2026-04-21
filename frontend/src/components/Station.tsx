import {StationObj} from "../react-app-env";
import {Button, FormLabel, Input} from "@chakra-ui/react";
import React, {useContext, useEffect, useRef, useState} from "react";
import stationBg from '../assets/conroller.jpeg'
import {SocketContext} from "../socket/SocketProvider";
import useBooking from "../hooks/useBooking";
import {stat} from "fs";
import {FaCheck} from "react-icons/fa";
import usePlaying from "../hooks/usePlaying";
import {useNavigate} from "react-router-dom";
import reqst from "../utils/axios";
import useNotification from "../hooks/useNotification";
import bookingStore from "../store/bookingStore";
import stationStore from "../store/stationStore";

interface props {
    station: StationObj
}

export default function Station({station}:props){
    const showBookingRef = useRef<HTMLFormElement>(null)
    const [status, setStatus] = useState<StationObj["status"]>("free")
    const [showBooking, setBooking] = useState(false)
    const socket = useContext(SocketContext)
    const { form, setForm, change, submit } = useBooking();
    const { booking, diff, timeTo } = usePlaying({stationId: station._id})
    const { notify, showError } = useNotification()
    const navigate = useNavigate();
    const { getBookings } = bookingStore()
    const { getStations } = stationStore()

    const color = () => status === 'free' ? "bg-green-500" :
        status === 'booked' ? "bg-orange-500" :
            "bg-red-500";

    socket?.on('status', (data)=>{
        if(data.id === station._id)setStatus(data.status)
    })

    const cancelBooking = async () => {
        await reqst.post(`/cancel/${booking?._id}`)
            .then(({data})=>{
                notify(data.message)
                getBookings().catch(err => {})
                getStations().catch(err =>{})
            })
            .catch(err => showError(err))
    }

    useEffect(()=>{
        // getStatus().catch(err => {})
        setStatus(station.status)
        setForm(p => ({...p, stationId: station._id}))
        const handleClickOutside = (event: any) => {
            if (showBookingRef.current && !showBookingRef.current.contains(event.target)) {
                setBooking(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [])


    return <div className={"w-full grid bg-white shadow-xl"}>
        <div style={{backgroundImage: `url(${stationBg})`}} className={"w-full h-[10vmax] bg-cover bg-center darken text-white  leading-[10vmax] bg-blue-100 "}>
            <span className={"w-max flex flex-wrap m-auto"} >
                <p>Station {station.number}</p>
                {booking?.status === 'gaming' && <p className={`text-[1.5rem] font-bold ${diff < 0 ? "text-red-500" : "text-white"}`}>({diff} min)</p>}
                {booking?.status === 'booked' && <p className={`text-[1.5rem] font-bold ${diff < 0 ? "text-red-500" : "text-white"}`}>({timeTo} min)</p>}
            </span>
        </div>
        <span className={"w-full grid p-1 gap-2"}>
            <span className={`w-max h-max pl-2 pr-2 text-white font-bold ${color()}`}>Status: {status}</span>
            {station.status === 'free' ?
                <Button onClick={()=>setBooking(!showBooking)} className={"bg-blue-900 hover:bg-blue-700 active:bg-blue-950"} colorScheme={""} >
                    {showBooking ? "Cancel" : "Book"}
                </Button>
                :
                station.status === 'gaming' ?
                    <Button onClick={()=>navigate("/checkout", {state: {stationId: station._id }})} leftIcon={<FaCheck/>} colorScheme={"teal"} >
                        Checkout
                    </Button>
                    :
                    <Button onClick={cancelBooking} >Cancel</Button>
            }
        </span>
        {showBooking && <form ref={showBookingRef} className={"w-full z-[100] grid gap-2 p-2 absolute bg-white top-[100%] drop-shadow-3xl"}>
            <span className={"w-full text-left font-bold grid grid-cols-2"}>
                <p>STATION {station.number}</p>
            </span>
            <Input placeholder={"Name"} name={"name"} value={form.name} onChange={change} />
            <Input placeholder={"Phone"} name={"phone"} value={form.phone} onChange={change} />
            <FormLabel>Starting date and time</FormLabel>
            <Input placeholder={"Date"} name={"dateFrom"} value={form.dateFrom} onChange={change} type={"date"} />
            <Input placeholder={"Start time"} name={"timeFrom"} type={"time"} value={form.timeFrom} onChange={change} />
            <span className={"grid grid-cols-2 gap-2"}>
                <Button onClick={()=>submit("booked")} colorScheme={"blue"} >Book</Button>
                <Button onClick={()=>submit("gaming")} colorScheme={"blue"} >Game now</Button>
            </span>
        </form>}
    </div>
}

