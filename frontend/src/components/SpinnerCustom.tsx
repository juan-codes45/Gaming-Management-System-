import spinner from '../assets/spinner.png'
import {Spinner} from "@chakra-ui/react";


export default function SpinnerCustom(){


    return <div className={"w-[15vmin] h-max absolute top-0 bottom-0 left-0 right-0 m-auto"}>
        <img src={spinner} alt={"spin"}
             className={" animate-pulse transition-[all linear 0.5s] object-contain "}
        />
        <Spinner className={"absolute animate-bounce top-0 bottom-0 left-0 right-0 m-auto text-blue-500 !rounded-full"} colorScheme={""} />
    </div>
}

