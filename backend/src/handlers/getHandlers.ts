import {Incoming} from "../types/Types";
import {logErrors, send} from "../utils/functions";
import Stations from "../models/Stations";
import Products from "../models/Products";
import Booking from "../models/Booking";
import {mySocket} from "../index";


export const getProducts: Incoming = async (req, res) => {
    try {
        let products = await Products.find({})
        res.status(200).send(products)
    }catch (e) {
        logErrors(e)
        send(res, 500, "Sorry, something went wrong!")
    }
}

export const getStations: Incoming = async(req, res) => {
    try{
        let stations = await Stations.find({}).sort({number: 1})
        res.status(200).send(stations)
    }catch (err){
        logErrors(err)
        send(res, 500, "Sorry something went wrong!")
    }
}

export const getBookings: Incoming = async (req, res) => {
    try{
        await Booking.find({ended: false})
            .sort({"time.to": 1})
            .populate('station')
            .exec()
            .then(results => {
                res.status(200).send(results)
                mySocket.emit('status', {})
            })
            .catch(err => {throw new Error(err)})
    }catch (e) {
        logErrors(e)
        send(res, 500, 'Sorry, something went wrong!')
    }
}



