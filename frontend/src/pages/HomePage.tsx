import stationStore from "../store/stationStore";
import SpinnerCustom from "../components/SpinnerCustom";
import {useContext, useEffect, useMemo} from "react";
import Station from "../components/Station";
import {SocketContext} from "../socket/SocketProvider";
import bookingStore from "../store/bookingStore";
import useNotification from "../hooks/useNotification";


export default function HomePage(){
    const { showError } = useNotification();
    const { stations, getStations } = stationStore();
    const { bookings, getBookings } = bookingStore();
    const socket = useContext(SocketContext)
    const booked = useMemo(()=>{
        return bookings.filter(b => b.status === 'booked')
    }, [bookings])

    useEffect(()=>{
        getStations().catch(err => showError(err))
        getBookings().catch(err => showError(err))
    }, [])

    return <div className={"w-full grid flex-1 h-max "}>
        <h1>Quick access</h1>
        <div className={"w-full min-h-[40vh] grid grid-cols-2 md:grid-cols-4 bg-gray-200 gap-2 p-2"} >
            {stations.length < 1 && <SpinnerCustom />}
            {stations.map(station => <Station station={station} key={station._id} />)}
        </div>
        <h1>Playing Now</h1>
        <div className={"w-full min-h-[40vh] grid grid-cols-2 md:grid-cols-4 bg-gray-200 gap-2 p-2"}>
            {bookings.filter(b=>b.status === 'gaming').length < 1 && bookings.length < 1 && <SpinnerCustom />}
            {bookings.filter(b=>b.status === 'gaming').map(booking => <Station station={booking.station} key={booking._id} />)}
        </div>
        <h1>Booked</h1>
        <div className={"w-full min-h-[40vh] grid grid-cols-2 md:grid-cols-4 bg-gray-200 gap-2 p-2"}>
            {bookings.filter(b=> b.status === 'booked').length < 1 && bookings.length < 1 && <SpinnerCustom />}
            {booked.filter(b=> b.status === "booked").map(booking => <Station station={booking.station} key={booking._id} />)}
        </div>
    </div>
}

