import {create} from "zustand";
import {StationObj} from "../react-app-env";
import reqst from "../utils/axios";
import {AxiosError} from "axios";

interface stationStoreObj {
    stations: StationObj[],

    getStations: ()=>Promise<void>
}

const stationStore = create<stationStoreObj>((set, get)=>({
    stations: [],

    getStations: async ()=>{
        await reqst.get("/stations")
            .then(({data})=>{
                set(prev=>({...prev, stations: data}))
            })
            .catch(err => {
                throw new Error(err)
            })
    }
}))


export default stationStore;

