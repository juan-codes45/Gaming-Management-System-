import {useContext, useEffect, useMemo, useState} from "react";
import bookingStore from "../store/bookingStore";
import {SocketContext} from "../socket/SocketProvider";
import BookingStore from "../store/bookingStore";

interface props {
    stationId: string;
}

export default function usePlaying({stationId}:props){
    const { bookings } = bookingStore();
    const [diff, setDiff] = useState(0)
    const socket = useContext(SocketContext)
    const [timeTo, setTimeTo] = useState(0)
    const { getBookings } = BookingStore()
    const booking = useMemo(()=>{
        return bookings.find(b=>b.station._id === stationId)
    }, [bookings])


    useEffect(()=>{
        const intervalId = setInterval(()=>{
            if(booking){
                let difference = Math.floor((new Date(booking.time.to).getTime() - new Date(Date.now()).getTime())/60000);
                let tt = Math.floor(( new Date(booking.time.from).getTime() - new Date(Date.now()).getTime())/60000)
                if(difference < 0 && booking.status === 'gaming') { // beyond time
                    socket?.emit("over-time", {bookingId: booking._id, time: difference})
                }

                if(tt < 0 && booking.status === 'booked'){
                    console.log("here")
                    socket?.emit('start-gaming', {bookingId: booking._id, stationId: booking.station._id })
                    getBookings().catch(err => {})
                }
                console.log("xx: ", booking.status)
                if(booking.status === 'gaming')setDiff(difference)
                else setTimeTo(tt)
            } else setDiff(0)
        }, 1000)
        return () => clearInterval(intervalId);
    }, [booking, Date.now()])

    return { booking, diff, timeTo }
}

