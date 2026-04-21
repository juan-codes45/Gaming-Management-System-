import {Socket} from "socket.io";
import Booking from "../models/Booking";
import {logErrors, send} from "../utils/functions";
import Stations from "../models/Stations";


export const socketMonitor = (socket: Socket, data: any) => {
    try{
        console.log(data)
        const getStationStatus = async () => {
            return Booking.find({});
        }
        getStationStatus()
            .then(data=>socket.broadcast.emit("status-results", {data: data}))
            .catch(err => {
                throw new Error(err)
            })
    } catch (e) {
        logErrors(e)
    }
}

export const overTime = async ( data: any) => {
    // console.log(data)
    await Booking.findByIdAndUpdate(data.bookingId, {$set: { extended: (data.time * -1) }})
        .catch(err => logErrors(err))
}


export const startGaming = async(data: any) => {
    console.log("start_", data)
    await Booking.findByIdAndUpdate(data.bookingId, {$set: { status: 'gaming' }})
        .then(async(doc)=>{
            await Stations.findByIdAndUpdate(data.stationId, {$set: { status: doc?.status }})
                .catch(err => logErrors(err))
        })
        .catch(err => logErrors(err))
}

