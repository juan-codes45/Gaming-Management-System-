import mongoose, {model, Schema} from "mongoose";
import Stations from "./Stations";


const Booking = new Schema({
    client: { type: {
            name: String, phone: String
        },
        required: true
    },
    station: {type: mongoose.Types.ObjectId, ref: Stations, required: true},
    amount: {type: Number, required: false, default: 150},
    time: {type: {
            from: {type: Date, required: true},
            to: {type: Date, required: true}
        }, required: true },
    extended: {type: Number, required: false},
    status: {type: String, required: false},
    ended: {type: Boolean, required: false, default: false }
})

Booking.post("save", async function (doc, next){
    try{
        await Stations.findByIdAndUpdate(doc.station, {$set: { status: doc.status }})
            .then((n)=>console.log("xx: ",doc.status))
        next()
    }catch (e) {
        next()
    }
})


export default model("Booking", Booking)
