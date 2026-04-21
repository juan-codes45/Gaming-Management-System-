import {Incoming} from "../types/Types";
import {getToken, send} from "../utils/functions";
import Admin from "../models/Admin";
import mongoose from "mongoose";


export const createAccount: Incoming = async (req, res) => {
    let { userName, password, confirm } = req.body;
    console.log("CREATE ACCOUNT REQUEST BODY:", req.body);
    if(!userName || !password || !confirm) {
        console.log("Validation failed: missing fields");
        return send(res, 400, "ALl fields are required!");
    }
    if(password !== confirm) {
        console.log("Validation failed: passwords don't match");
        return send(res, 400, 'Passwords do not match!');
    }
    let newUser = new Admin(req.body)
    await newUser.save()
        .then((admin)=> {
            console.log("Account created successfully");
            send(res, 200, "Welcome", {token: getToken(admin._id.toString())})
        })
        .catch(err => {
            console.log("Database error:", err);
            if(err instanceof mongoose.Error) return send(res, 400, "Please check your input and try again!")
            send(res, 500, "Sorry, something went wrong!")
        })
}

export const signIn: Incoming = async (req, res) => {
    let { userName, password } = req.body;
    if(!userName || !password) return send(res, 400, "All fields are required!")
    let found = await Admin.findOne({$and: [
            {userName: userName}, {password: password}
        ]})
    if(!found) return send(res, 403, "Wrong password or username")
    send(res, 200, "Welcome back", {token: getToken(found._id.toString())})
}

