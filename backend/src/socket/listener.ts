import {Server, Socket} from "socket.io";
import {overTime, socketMonitor, startGaming} from "./Handlers1";


const listener = (socket: Socket, mySocket: Server)=> {
    console.log("connected...")
    socket.on('book', (data)=>socketMonitor(socket, data))
    socket.on('over-time', (data)=>overTime(data))
    socket.on('start-gaming', (data)=>startGaming(data))
}
export default listener;
