import {useLocation, useNavigate} from "react-router-dom";
import {useEffect, useMemo, useRef, useState} from "react";
import BookingStore from "../store/bookingStore";
import useNotification from "../hooks/useNotification";
import {Button} from "@chakra-ui/react";
import reqst from "../utils/axios";


export default function CheckoutPage(){
    const navigate = useNavigate();
    const receipt = useRef<HTMLDivElement>(null);
    const { bookings, getBookings } = BookingStore()
    const { showError, notify } = useNotification()
    const [spin, setSpin] = useState(false);
    const data = useLocation();

    const booking = useMemo(()=>{
        return bookings.find(b => b.station._id === data.state.stationId)
    }, [bookings, data.state.stationId])

    const amount = useMemo(()=>{
        return 150 + (booking?.extended ? (booking.extended * 5) : 0)
    }, [booking?.extended])

    useEffect(() => {
        getBookings().catch(err => showError(err))
        if(!data.state.stationId || !booking) setTimeout(()=>navigate("/"), 3000)
    }, []);

    const checkout = async(mpesa:boolean) => {
        setSpin(true)
        let path = mpesa ? `/mpesa-checkout/${booking?._id}/${amount}/${booking?.client.phone}` : `/checkout/${booking?._id}/${amount}`
        await reqst.post(path)
            .then(({data})=>notify(data.message))
            .then(()=>{
                setSpin(false)
                if(receipt){
                    window.print()
                    // let original = document.body.innerHTML;
                    // document.body.innerHTML = receipt.current ? receipt.current.innerHTML : original
                    // window.print()
                    // document.body.innerHTML = original;
                    // window.location.href = window.location.host
                    setTimeout(()=>navigate(-1), 3000)
                }
            })
            .catch(err => showError(err))
            .finally(()=>setSpin(false))
    }

    if(!booking) return <></>
    return <div className={"w-full h-full flex p-2"}>
        <div ref={receipt} className={"w-full p-2 receipt bg-white shadow-2xl max-w-md grid m-auto"}>
            <h2>Checkout</h2>
            <div className={"w-full grid grid-cols-2"}>
                <div className={"grid text-left gap-2"}>
                    <h3 className={"text-xl grid text-left gap-2 font-bold"}>Player</h3>
                    <p>{booking?.client.name}</p>
                    <p>{booking?.client.phone}</p>
                </div>
                <div className={"grid text-left gap-2"}>
                    <h3 className={"text-xl font-bold"}>Cost</h3>
                    <p>Default: Ksh. 150</p>
                    <p>Extra time: {booking.extended} min</p>
                    {booking.extended && <p>Extra cost: Ksh.{booking.extended * 5}</p>}
                    <p>TOTAL: {150 + (booking.extended ?( booking.extended * 5) : 0 )}</p>
                </div>
            </div>
            <span className={"w-full grid grid-flow-col gap-2"}>
                <Button className={"!print:hidden"} onClick={()=>checkout(false)} colorScheme={"blue"} isLoading={spin} disabled={spin} >
                    Cash checkout
                </Button>
                <Button className={"!print:hidden"} onClick={()=>checkout(true)} colorScheme={"green"} isLoading={spin} disabled={spin} >
                    Mpesa checkout
                </Button>

            </span>
        </div>
    </div>
}

