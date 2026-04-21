import {Incoming} from "../types/Types";
import {send} from "../utils/functions";
import jwt from 'jsonwebtoken';


export const authorization: Incoming = async (req, res, next) => {
    try{
        let auth = req.headers.authorization;
        if(!auth) return send(res, 403, "Login or signup to complete this operation!")
        let decoded = jwt.verify(auth, "zigzag");
        if(!decoded || typeof decoded === 'string') throw new Error("Your session has expired! Please login!")
        req.user = {id: decoded?.id, role: decoded.role}
        next()
    }catch (e) {
        send(res, 403, 'Your session has expired, please login!')
    }
}

