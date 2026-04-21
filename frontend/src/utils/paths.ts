import {pathObj} from "../react-app-env";
import {BiHome, BiStore} from "react-icons/bi";
import {MdLogout} from "react-icons/md";


export const homePaths: pathObj[] = [
    {name: "Home", path: "", icon: BiHome},
    // {name: "Store", path: "", icon: BiStore},
    {name: "Logout", path: "logout", icon: MdLogout},

]

