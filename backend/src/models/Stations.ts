import {Document, model, Schema} from "mongoose";
import Booking from "./Booking";


const Stations = new Schema({
    number: {type: Number, required: true},
    status: {type: String /** booked | free | gaming */, required: false, default: true }
})

Stations.pre("find", async function (next, docs){

})

export default model("Stations", Stations)
