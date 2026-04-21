import express, {NextFunction} from "express";


export interface TeacherObj {
    firstName: string;
    secondName: string;
    phone: string;
    email: string;
    password: string;
    role: string;
    token?: string;
}
export interface StudentObj extends TeacherObj {
    regNumber: string;
}

interface CustomRequest extends express.Request {
    user?:{
        id: string;
        role: "teacher" | "student"
    }
}

export type Incoming = (req: CustomRequest, res: express.Response, next: NextFunction) => void;

interface paymentReq extends CustomRequest {
    mpesa?:{
        token?: string;
        phone?: string;
        CheckoutRequestID?: string;
        MerchantRequestID?: string;
    }
}
export type Payment = (req: paymentReq, res: express.Response, next: NextFunction) => void;
