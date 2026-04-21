import dotenv from 'dotenv';
import * as mongoose from "mongoose";
import cors from 'cors'
import express from 'express'
import indexRoutes from "./routes/indexRoutes";
import { createServer } from 'node:http'
import {Server} from "socket.io";
import listener from "./socket/listener";

dotenv.config()

const App = express();
const nodeServer = createServer(App);
export const mySocket = new Server(nodeServer, {
    cors: {origin: "http://localhost:3000"}
})

App.use(cors({
    origin: "*"
}))
App.use(express.json())

nodeServer.listen(process.env.PORT||5000, ()=>{
    console.log(`Server running on port: ${process.env.PORT}`)
})
mongoose.connect(process.env.MONGO_URI??"")
    .then(()=>console.log("Database connected"))
    .catch((err)=>{
        console.log("Error connecting database: ", err)
    })
let db = mongoose.connection
    if(db){
        db.on("error", ()=>{
            mongoose.connect(process.env.MONGO_URI??"")
                .then(()=>console.log("Database connected"))
                .catch((err)=>{
                    console.log("Error connecting database: ", err)
                })
        })
    }

mySocket.on("connection", (socket)=>listener(socket, mySocket))

App.use("/api", indexRoutes)

