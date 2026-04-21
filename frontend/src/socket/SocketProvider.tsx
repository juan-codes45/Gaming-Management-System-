import React, {useEffect, useState} from "react";
import io,{ Socket} from "socket.io-client";


export const SocketContext = React.createContext<Socket|null>(null)


export default function SocketProvider({children}:{children: any}){
    const [socket, setSocket] = useState<Socket|null>(null)

    useEffect(() => {
        const socketInstance = io('http://localhost:5000', {autoConnect: true});
        setSocket(socketInstance);
        if(socket) {
            socket.connect()
        }
    }, []);

    return <SocketContext.Provider value={socket} >
        {children}
    </SocketContext.Provider>
}