import axios from 'axios';
import dotenv from 'dotenv';
import {fixPhoneNumber, send, timeStamp} from "../utils/functions";
import {Payment} from "../types/Types";
dotenv.config();

// @ts-ignore
let mpesaPassword = () => `${Buffer.from(process.env.shortCode + process.env.passKey + timeStamp()).toString('base64')}`


export const getMpesaToken:Payment = async(req, res, next) => {
    const endpoint_url = "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials";
    const consumerKey = process.env.consumerKey;
    const consumerSecret = process.env.consumerSecret;

    const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString('base64');

    await axios.get(endpoint_url, {headers: {
            Authorization: 'Basic ' + auth
        }})
        .then(({data: {access_token}}) => {
            req.mpesa = {...req.mpesa, token: access_token};
            next();
        })
        .catch(({response}) => {
            console.log("auth: ", response)
            send(res, 500, "Sorry, Something went wrong! Try again later!")
        })
}


export const sendStkPush: Payment = async(req, res, next) => {
    // needs amount and phone number
    let path="https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest"

    await axios.post(path, {
            BusinessShortCode: process.env.shortCode,
            Password: mpesaPassword(),
            Timestamp: `${timeStamp()}`,
            TransactionType: 'CustomerPayBillOnline',
            Amount: 1,//Number(req.params.amount),//req.amount,
            PartyA: fixPhoneNumber(req.params.phone), // enter phone number starting with zero
            PartyB: Number(process.env.shortCode),
            PhoneNumber: "254741120439", //fixPhoneNumber(req.params.phone), //req.mpesa?.phone,
            CallBackURL: "https://ticetsphere.onrender.com/api/v1/paymenthook",
            ResultURL: "https://ticetsphere.onrender.com/api/v1/paymenthook",
            AccountReference: "TicketSphere",
            TransactionDesc: `Payment of KSh.${req.params.amount} to GAMERS `
        },
        {
            headers: {
                'Content-Type': 'application/json',
                'Accept': "application/json",
                'Authorization':'Bearer '+req.mpesa?.token
            }
        })
        .then(({data}) => {
            req.mpesa = {...req.mpesa, CheckoutRequestID: data.CheckoutRequestID};
            req.mpesa = {...req.mpesa, MerchantRequestID: data.MerchantRequestID};
            next();
        })
        .catch(err => {
            console.log("err: ", err)
            send(res, 500, 'Sorry, Something went wrong! Try again later.')
        })
}


export const awaitPayment: Payment = async(req, res, next) => {
    let path = "https://sandbox.safaricom.co.ke/mpesa/stkpushquery/v1/query"
    let errorCount: number = 0;

    await listen();

    async function listen(){
        await axios.post(path, {
            BusinessShortCode: process.env.shortCode,
            Password: mpesaPassword(),
            Timestamp: timeStamp(),
            CheckoutRequestID: req.mpesa?.CheckoutRequestID
        }, {headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${req.mpesa?.token}`
            }})
            .then(({data}) => {
                if(data.ResultCode === '1032') return send(res, 402, "You cancelled the transaction!");
                errorCount = 0;
                next();
            })
            .catch(err => {
                // recurse to query again, max call *5
                setTimeout(() => {
                    errorCount ++;
                    if(errorCount < 10) listen();
                    else send(res, 200, "Request timed out")
                }, 2000);
            })
    }

}


export const makeMpesaPayment: Payment = (req, res, next) => {
    getMpesaToken(req, res,
        () => sendStkPush(req, res,
            () => awaitPayment(req, res, next)))
}
