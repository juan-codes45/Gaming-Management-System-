import {model, Schema} from "mongoose";


const Admin = new Schema({
    userName: {type: String, unique:true},
    password: String
})

export default model("Admin", Admin)

