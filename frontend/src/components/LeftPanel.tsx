import {pathObj} from "../react-app-env";
import {Button} from "@chakra-ui/react";
import bg2 from '../assets/bg2.jpeg'
import {useNavigate} from "react-router-dom";

interface props {
    paths: pathObj[]
}

export default function LeftPanel({paths}:props){
    const navigate = useNavigate()

    const goto = (path: string) => navigate(`/${path}`)

    return <nav className={"w-[250px] h-full bg-cover darken bg-center grid auto-rows-max gap-2 p-2 "} style={{backgroundImage: `url(${bg2})`}} >
        {paths.map((path, i) => (
            <Button onClick={()=>goto(path.path)} colorScheme={""} className={"bg-opacity-5 bg-blue-600 backdrop-blur-2xl"} leftIcon={path.icon && <path.icon />} key={i}>
                {path.name}
            </Button>
        ))}
    </nav>
}

