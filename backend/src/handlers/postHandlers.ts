import {Incoming} from "../types/Types";
import {logErrors, send} from "../utils/functions";
import Booking from "../models/Booking";
import mongoose from "mongoose";
import {mySocket} from "../index";
import Stations from "../models/Stations";


export const bookStation: Incoming = async (req, res)=>{
    let { name, phone, stationId, dateFrom, timeFrom, status } = req.body;
    if(!name || !phone || !dateFrom || !timeFrom || !stationId) return send(res, 400, "All fields are required!")

    console.log(req.body)
    let time_from = new Date(dateFrom)
    time_from.setHours(Number(timeFrom.split(":")[0]))
    time_from.setMinutes(Number(timeFrom.split(":")[1]))
    let time_to = time_from
    time_to.setHours(time_from.getHours()+1)
    let newBooking = new Booking({
        station: new mongoose.Types.ObjectId(stationId),
        time: {
            from: time_from, to: time_to // + 1hr
        },
        client: {
            name: name, phone: phone
        },
        status: status,
        extended: 0,
    })
    await newBooking.save()
        .then((booking)=>{
            mySocket.emit("status", {status: booking.status, id: stationId})
            send(res, 200, "Completed!")
        })
        .catch(err=>{
            logErrors(err)
            send(res, 500, 'Sorry something went wrong')
        })
}

export const cancelBooking: Incoming = async(req, res, next)=>{
    await Booking.findByIdAndUpdate(req.params.id, {$set: { status: "free", ended: true }}, {new: true})
        .then(doc => {
            send(res, 200, "Cancelled")
            Stations.findByIdAndUpdate(doc?.station, {$set: { status: doc?.status }})
                .catch(err => {logErrors(err)})
        })
        .catch(err => {
            logErrors(err)
            send(res, 500, "Sorry, something went wrong")
        })
}

export const checkOutOfStation: Incoming = async (req, res) => {
    let endBooking = req.params;
    if(!endBooking.id || !endBooking.amount) return send(res, 400, "Something went wrong with your request!");
    let id:any;
    await Booking.findByIdAndUpdate(endBooking.id, { $set: { status: 'free', ended: true, amount: Number(endBooking.amount) } })
        .then((doc)=>{
            id=doc?.station
            send(res, 200, "Checked out complete")
            mySocket.emit('status', {status: doc?.status, id: doc?.station.toString() })
        })
        .catch(err => {
            logErrors(err)
            send(res, 500, "Sorry something went wrong!")
        })
        .finally(async ()=>{
            Stations.findByIdAndUpdate(id, {$set: {status: 'free'}})
                .catch(err => logErrors(err))
        })
}

