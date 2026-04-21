import express from "express";
import {sign} from "jsonwebtoken";
import {Incoming} from "../types/Types";

import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config()

export const send = (res: express.Response, status: number, message?: string, extra?: {}) => {
    res.status(status).json({
        message: message,
        ...extra
    })
}

export const logErrors = (err: Error | any) => {
    console.log("\n\n")
    console.log(err)
    console.log("\n\n")
}

export const getToken = (id: string) => {
    let payload = { id: id };
    return sign(payload, "zigzag", {expiresIn: 12 * 60 * 60}); // expires in 12 hours
}


export const timeStamp = () => {
    const date = new Date();
    return date.toISOString().replace(/[-:.TZ]/g, '').slice(0, 14);
}

export const fixPhoneNumber = (phone: string): string => {
// Remove leading '+' or '254' from the phone number
    phone = phone.replace(/^\+?(254)?/, '');

    // Remove any non-digit characters
    phone = phone.replace(/\D/g, '');

    // If the number length is greater than 10, trim it to 10 digits
    if (phone.length > 10) {
        phone = phone.substring(phone.length - 10);
    }

    // Ensure the number starts with '0' and is 10 digits long
    if (phone.length === 10 && phone.charAt(0) !== '0') {
        phone = '0' + phone.substring(1);
    }

    return phone;
};

export const generatePassword = (): Promise<string> => {
    return new Promise((resolve, reject) => {
        let length = 8;
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const randomBytes = crypto.randomBytes(length);
        let password = '';
        for (let i = 0; i < length; i++) {
            const randomIndex = randomBytes[i] % chars.length;
            password += chars[randomIndex];
        }
        resolve(password);
    })
}

export const getResetCode = async (email: string) => {
    let code = await generatePassword();
    let payload = {code: code, email: email}
    let key = process.env.serverKey

    if (typeof (key) !== 'string') getResetCode(email)
    else {
        // sign it
        let reset_code = jwt.sign(payload, key, {expiresIn: '24h'})
        return reset_code;
    }
}
