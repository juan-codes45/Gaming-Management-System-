/// <reference types="react-scripts" />

import {IconType} from "react-icons";

declare interface pathObj {
    name: string;
    path: string;
    icon?: IconType
}

declare interface StationObj {
    _id: string;
    number: number;
    status: 'free' | 'booked' | 'gaming';
}

declare interface ClientObj {
    name: string;
    phone: string;
}
declare interface BookingObj {
    _id: string;
    client: ClientObj;
    station: StationObj;
    amount: number;
    time: {
        from: Date;
        to: Date;
    };
    status: string;
    extended?: number;
}

