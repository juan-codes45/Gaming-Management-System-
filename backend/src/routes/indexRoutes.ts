import {Router} from "express";
import {authorization} from "../middleware/Authorization";
import {getBookings, getProducts, getStations} from "../handlers/getHandlers";
import {createAccount, signIn} from "../handlers/Access";
import {bookStation, cancelBooking, checkOutOfStation} from "../handlers/postHandlers";
import {makeMpesaPayment} from "../middleware/mpesa";


const indexRoutes = Router();

indexRoutes
    .post("/create-account", createAccount)
    .post("/login", signIn)
    .get("/products", getProducts)
    .use(authorization)
    .get("/stations", getStations)
    .get("/bookings", getBookings)

    .post("/book", bookStation)
    .post("/cancel/:id", cancelBooking)
    .post("/checkout/:id/:amount", checkOutOfStation)
    .post('/mpesa-checkout/:id/:amount/:phone', makeMpesaPayment, checkOutOfStation)

export default indexRoutes;

