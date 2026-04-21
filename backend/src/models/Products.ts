import {model, Schema} from "mongoose";


const Products = new Schema({
    image: String,
    price: Number,
    title: String,
    description: String
})


export default model("Products", Products)

